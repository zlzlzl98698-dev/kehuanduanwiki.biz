import fs from 'node:fs';
import path from 'node:path';

const distDir = path.join(process.cwd(), 'docs/.vitepress/dist');

function walkHtml(dir) {
  const out = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) {
      if (e.name === 'assets' || e.name === 'pagefind') continue;
      out.push(...walkHtml(full));
    } else if (e.name.endsWith('.html')) {
      out.push(full);
    }
  }
  return out;
}

const ignoreTargets = [
  'class="VPSidebar"',
  'class="VPLocalNav"',
  'class="VPDocAside"',
  'class="VPDocFooter"',
  'class="VPFooter"'
];

let modified = 0;
for (const file of walkHtml(distDir)) {
  let html = fs.readFileSync(file, 'utf8');
  const isNoindex = html.includes('name="robots" content="noindex');

  if (isNoindex) {
    html = html.replace('<body', '<body data-pagefind-ignore="all"');
    fs.writeFileSync(file, html, 'utf8');
    modified++;
    continue;
  }

  let changed = false;
  for (const marker of ignoreTargets) {
    if (html.includes(marker) && !html.includes(`${marker} data-pagefind-ignore`)) {
      html = html.replaceAll(marker, `${marker} data-pagefind-ignore="all"`);
      changed = true;
    }
  }
  if (changed) {
    fs.writeFileSync(file, html, 'utf8');
    modified++;
  }
}

console.log(`Pre-Pagefind cleanup updated ${modified} HTML files.`);
