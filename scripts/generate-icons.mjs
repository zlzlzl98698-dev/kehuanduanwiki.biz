import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const clients = JSON.parse(fs.readFileSync(path.join(root, 'data/clients/clients.json'), 'utf8'));
const iconsDir = path.join(root, 'docs/public/images/icons');
fs.mkdirSync(iconsDir, { recursive: true });

// Brand logo SVG: abstract client window + wiki book page + network node
const brandLogoSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none">
  <rect x="4" y="8" width="56" height="48" rx="12" fill="#F8FAFC" stroke="#3B5BDB" stroke-width="3"/>
  <path d="M4 20H60" stroke="#3B5BDB" stroke-width="2.5"/>
  <circle cx="14" cy="14" r="2.2" fill="#3B5BDB"/>
  <circle cx="22" cy="14" r="2.2" fill="#64748B"/>
  <path d="M18 30C23 28 28 28 32 31C36 28 41 28 46 30V46C41 44 36 44 32 47C28 44 23 44 18 46V30Z" fill="#EEF2FF" stroke="#3B5BDB" stroke-width="2.5" stroke-linejoin="round"/>
  <path d="M32 31V47" stroke="#3B5BDB" stroke-width="2.2"/>
  <circle cx="25" cy="37" r="2" fill="#3B5BDB"/>
  <circle cx="39" cy="37" r="2" fill="#0D9488"/>
</svg>
`;
fs.writeFileSync(path.join(root, 'docs/public/logo.svg'), brandLogoSvg, 'utf8');
fs.writeFileSync(path.join(root, 'docs/public/favicon.svg'), brandLogoSvg, 'utf8');

const palette = [
  ['#3B5BDB', '#EEF2FF'],
  ['#1E40AF', '#EFF6FF'],
  ['#0F766E', '#F0FDFA'],
  ['#4338CA', '#EEF2FF'],
  ['#0369A1', '#F0F9FF'],
  ['#334155', '#F8FAFC']
];

function getInitials(name, id) {
  if (id === 'clash-verge-rev') return 'CV';
  if (id === 'clash-meta-for-android') return 'CM';
  if (id === 'clash-nyanpasu') return 'CN';
  if (id === 'clash-for-windows') return 'CFW';
  if (id === 'quantumult-x') return 'QX';
  if (id === 'v2rayn') return 'VN';
  if (id === 'v2rayng') return 'VG';
  if (id === 'v2raya') return 'VA';
  if (id === 'sing-box') return 'SB';
  if (id === 'xray-core') return 'XR';
  const letters = name.replace(/[^A-Za-z0-9]/g, '').toUpperCase();
  return letters.slice(0, 2) || 'CW';
}

for (let i = 0; i < clients.length; i++) {
  const c = clients[i];
  const fileName = path.basename(c.logo);
  const [fg, bg] = c.maintenanceStatus === 'archived'
    ? ['#64748B', '#F1F5F9']
    : palette[i % palette.length];
  const badge = getInitials(c.name, c.clientId);
  const isCore = c.entityType === 'core';
  const isRouter = c.entityType === 'router-plugin';

  const glyph = isCore
    ? `<polygon points="32,12 50,22 50,42 32,52 14,42 14,22" fill="${bg}" stroke="${fg}" stroke-width="3" stroke-linejoin="round"/>`
    : isRouter
      ? `<rect x="12" y="18" width="40" height="28" rx="6" fill="${bg}" stroke="${fg}" stroke-width="3"/><path d="M22 18V12M42 18V12" stroke="${fg}" stroke-width="3" stroke-linecap="round"/>`
      : `<rect x="10" y="10" width="44" height="44" rx="12" fill="${bg}" stroke="${fg}" stroke-width="3"/>`;

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none">
  ${glyph}
  <text x="32" y="38" text-anchor="middle" font-family="ui-sans-serif, system-ui, -apple-system, sans-serif" font-size="16" font-weight="700" fill="${fg}">${badge}</text>
</svg>
`;
  fs.writeFileSync(path.join(iconsDir, fileName), svg, 'utf8');
}

console.log(`Generated logo.svg, favicon.svg, and ${clients.length} client icons.`);
