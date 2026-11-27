import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const docsDir = path.join(root, 'docs');
const distDir = path.join(root, 'docs/.vitepress/dist');

const clients = JSON.parse(fs.readFileSync(path.join(root, 'data/clients/clients.json'), 'utf8'));
const brands = JSON.parse(fs.readFileSync(path.join(root, 'data/brands/brands.json'), 'utf8'));

function walkMd(dir, base = '') {
  const out = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, e.name);
    const rel = path.posix.join(base, e.name);
    if (e.isDirectory()) {
      if (e.name === '.vitepress' || e.name === 'public') continue;
      out.push(...walkMd(full, rel));
    } else if (e.name.endsWith('.md')) {
      out.push({ full, rel });
    }
  }
  return out;
}

function mdRelToUrl(rel) {
  if (rel === 'index.md') return '/';
  if (rel.endsWith('/index.md')) return `/${rel.slice(0, -'index.md'.length)}`;
  return `/${rel.slice(0, -'.md'.length)}`;
}

function parseFrontmatter(raw) {
  const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!m) return {};
  const fm = {};
  for (const line of m[1].split(/\r?\n/)) {
    const kv = line.match(/^([A-Za-z0-9_]+):\s*(.+)$/);
    if (kv) {
      fm[kv[1]] = kv[2].replace(/^["']|["']$/g, '').trim();
    }
  }
  return fm;
}

function main() {
  const errors = [];
  const warnings = [];

  // 1. Entity uniqueness
  const clientIds = new Set();
  const clientSlugs = new Set();
  for (const c of clients) {
    if (clientIds.has(c.clientId)) errors.push(`Duplicate clientId: ${c.clientId}`);
    if (clientSlugs.has(c.slug)) errors.push(`Duplicate client slug: ${c.slug}`);
    clientIds.add(c.clientId);
    clientSlugs.add(c.slug);
    if (!c.maintenanceStatus) errors.push(`Missing maintenanceStatus for ${c.clientId}`);
    if (c.logo && !fs.existsSync(path.join(docsDir, 'public', c.logo.replace(/^\//, '')))) {
      errors.push(`Missing client icon file: ${c.logo}`);
    }
  }

  const brandIds = new Set();
  const brandSlugs = new Set();
  for (const b of brands) {
    if (brandIds.has(b.brandId)) errors.push(`Duplicate brandId: ${b.brandId}`);
    if (brandSlugs.has(b.slug)) errors.push(`Duplicate brand slug: ${b.slug}`);
    brandIds.add(b.brandId);
    brandSlugs.add(b.slug);
    if (!b.registerUrl || !b.registerUrl.startsWith('https://')) {
      errors.push(`Invalid registerUrl for ${b.brandId}: ${b.registerUrl}`);
    }
    if (b.logo && !fs.existsSync(path.join(docsDir, 'public', b.logo.replace(/^\//, '')))) {
      errors.push(`Missing brand logo file: ${b.logo}`);
    }
    for (const a of b.speedtests?.measuredAssets || []) {
      if (!fs.existsSync(path.join(docsDir, 'public', a.file.replace(/^\//, '')))) {
        errors.push(`Missing measured asset file: ${a.file}`);
      }
    }
    if (b.dataConflicts?.length) {
      warnings.push(`Brand ${b.name} (${b.slug}) has ${b.dataConflicts.length} documented data conflict(s).`);
    }
  }

  // 2. Markdown pages checks (titles, descriptions, H1, internal links)
  const mdFiles = walkMd(docsDir);
  const validRoutes = new Set(mdFiles.map((f) => mdRelToUrl(f.rel)));
  const titleMap = new Map();
  const descMap = new Map();
  const inboundCount = new Map();
  for (const r of validRoutes) inboundCount.set(r, 0);

  for (const f of mdFiles) {
    const raw = fs.readFileSync(f.full, 'utf8');
    const url = mdRelToUrl(f.rel);
    const fm = parseFrontmatter(raw);
    const isHome = fm.layout === 'page' || fm.pageLayout === 'home';

    if (!fm.title) errors.push(`Missing frontmatter title: ${f.rel}`);
    if (!fm.description) errors.push(`Missing frontmatter description: ${f.rel}`);

    if (fm.title && !fm.noindex) {
      if (titleMap.has(fm.title)) {
        errors.push(`Duplicate title "${fm.title}" in ${f.rel} and ${titleMap.get(fm.title)}`);
      }
      titleMap.set(fm.title, f.rel);
    }
    if (fm.description && !fm.noindex) {
      if (descMap.has(fm.description)) {
        errors.push(`Duplicate description in ${f.rel} and ${descMap.get(fm.description)}`);
      }
      descMap.set(fm.description, f.rel);
    }

    if (!isHome && !/^#\s+.+/m.test(raw)) {
      errors.push(`Missing H1 heading in ${f.rel}`);
    }

    // Check internal links in markdown [text](/path) and href: '/path'
    const linkMatches = [
      ...raw.matchAll(/\]\((\/[^)#\s]+)(?:#[^)\s]*)?\)/g),
      ...raw.matchAll(/href["']?\s*:\s*["'](\/[^"'#\s]+)["']/g)
    ];
    for (const m of linkMatches) {
      const target = m[1];
      if (target.startsWith('/images/') || target === '/feed.xml') continue;
      if (!validRoutes.has(target)) {
        errors.push(`Broken internal link "${target}" in ${f.rel}`);
      } else {
        inboundCount.set(target, (inboundCount.get(target) || 0) + 1);
      }
    }
  }

  // Also validate nav.ts & sidebar.ts links
  for (const cfgFile of ['docs/.vitepress/config/nav.ts', 'docs/.vitepress/config/sidebar.ts']) {
    const raw = fs.readFileSync(path.join(root, cfgFile), 'utf8');
    for (const m of raw.matchAll(/link:\s*'(\/[^']+)'/g)) {
      if (!validRoutes.has(m[1])) {
        errors.push(`Broken navigation/sidebar link "${m[1]}" in ${cfgFile}`);
      } else {
        inboundCount.set(m[1], (inboundCount.get(m[1]) || 0) + 1);
      }
    }
  }

  // 3. Post-build artifacts check (if dist exists)
  let distPages = 0;
  let pagefindOk = false;
  let sitemapOk = false;
  if (fs.existsSync(distDir)) {
    const sitemapPath = path.join(distDir, 'sitemap.xml');
    sitemapOk = fs.existsSync(sitemapPath);
    if (!sitemapOk) {
      errors.push('Missing sitemap.xml in docs/.vitepress/dist');
    } else {
      const sm = fs.readFileSync(sitemapPath, 'utf8');
      if (sm.includes('/404') || sm.includes('/draft')) {
        errors.push('Draft or 404 page leaked into sitemap.xml');
      }
    }
    pagefindOk = fs.existsSync(path.join(distDir, 'pagefind/pagefind.js'));
    if (!pagefindOk) errors.push('Missing Pagefind index at docs/.vitepress/dist/pagefind/pagefind.js');
    if (!fs.existsSync(path.join(distDir, '.htaccess'))) errors.push('Missing .htaccess in dist');
    if (!fs.existsSync(path.join(distDir, 'robots.txt'))) errors.push('Missing robots.txt in dist');
    if (!fs.existsSync(path.join(distDir, 'feed.xml'))) errors.push('Missing feed.xml in dist');
    distPages = mdFiles.length;
  } else {
    warnings.push('dist folder not built yet; build output checks skipped.');
  }

  const report = {
    checkedAt: new Date().toISOString(),
    totals: {
      markdownPages: mdFiles.length,
      clientEntities: clients.length,
      brandEntities: brands.length,
      distPages,
      sitemapOk,
      pagefindOk
    },
    errorsCount: errors.length,
    warningsCount: warnings.length,
    errors,
    warnings
  };

  fs.mkdirSync(path.join(root, 'reports'), { recursive: true });
  fs.writeFileSync(path.join(root, 'reports/qa-report.json'), JSON.stringify(report, null, 2) + '\n', 'utf8');

  console.log(`QA Summary: ${mdFiles.length} pages, ${clients.length} clients, ${brands.length} brands | Errors: ${errors.length}, Warnings: ${warnings.length}`);
  if (errors.length > 0) {
    console.error('QA ERRORS:\n' + errors.slice(0, 30).join('\n'));
    process.exit(1);
  }
}

main();
