import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const distDir = path.join(root, 'docs/.vitepress/dist');
const SITE_URL = 'https://kehuanduanwiki.biz';

function collectHtmlFiles(dir, base = '') {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    const rel = path.posix.join(base, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === 'assets' || entry.name === 'pagefind') continue;
      out.push(...collectHtmlFiles(full, rel));
    } else if (entry.name.endsWith('.html') && entry.name !== '404.html') {
      out.push({ full, rel });
    }
  }
  return out;
}

function escapeXml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function main() {
  if (!fs.existsSync(distDir)) {
    console.error('dist directory missing; run vitepress build first.');
    process.exit(1);
  }

  const pages = collectHtmlFiles(distDir);
  const feedItems = [];

  for (const p of pages.slice(0, 60)) {
    const html = fs.readFileSync(p.full, 'utf8');
    if (html.includes('name="robots" content="noindex')) continue;
    const titleMatch = html.match(/<title>([^<]+)<\/title>/i);
    const descMatch = html.match(/<meta name="description" content="([^"]*)"/i);
    const urlPath = p.rel === 'index.html'
      ? '/'
      : p.rel.endsWith('/index.html')
        ? `/${p.rel.replace(/index\.html$/, '')}`
        : `/${p.rel.replace(/\.html$/, '')}`;
    feedItems.push({
      title: titleMatch ? titleMatch[1] : urlPath,
      link: `${SITE_URL}${urlPath}`,
      description: descMatch ? descMatch[1] : ''
    });
  }

  const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>客户端百科 (Client Wiki)</title>
    <link>${SITE_URL}/</link>
    <description>网络客户端软件百科、官方下载导航、兼容性数据库与机场品牌评测平台</description>
    <language>zh-CN</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
${feedItems
  .map(
    (it) => `    <item>
      <title>${escapeXml(it.title)}</title>
      <link>${escapeXml(it.link)}</link>
      <guid>${escapeXml(it.link)}</guid>
      <description>${escapeXml(it.description)}</description>
    </item>`
  )
  .join('\n')}
  </channel>
</rss>
`;

  fs.writeFileSync(path.join(distDir, 'feed.xml'), rss, 'utf8');
  console.log(`Generated feed.xml with ${feedItems.length} entries. Total HTML files: ${pages.length}`);
}

main();
