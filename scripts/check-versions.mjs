import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const clientsPath = path.join(root, 'data/clients/clients.json');
const versionsPath = path.join(root, 'data/versions/versions.json');
const logPath = path.join(root, 'reports/version-sync.log');

const clients = JSON.parse(fs.readFileSync(clientsPath, 'utf8'));
const existingVersions = fs.existsSync(versionsPath)
  ? JSON.parse(fs.readFileSync(versionsPath, 'utf8'))
  : { updatedAt: '', records: [] };

function extractGitHubRepo(url) {
  if (!url || !url.startsWith('https://github.com/')) return null;
  const parts = url.replace('https://github.com/', '').split('/').filter(Boolean);
  if (parts.length < 2) return null;
  return `${parts[0]}/${parts[1]}`;
}

async function fetchLatestRelease(repo) {
  const api = `https://api.github.com/repos/${repo}/releases/latest`;
  const headers = {
    'User-Agent': 'kehuanduanwiki-version-checker/1.0',
    Accept: 'application/vnd.github+json'
  };
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }
  const res = await fetch(api, { headers, signal: AbortSignal.timeout(8000) });
  if (!res.ok) {
    throw new Error(`HTTP ${res.status} ${res.statusText}`);
  }
  const data = await res.json();
  return {
    tag: data.tag_name || '',
    name: data.name || data.tag_name || '',
    publishedAt: data.published_at ? data.published_at.slice(0, 10) : '',
    htmlUrl: data.html_url || `https://github.com/${repo}/releases`,
    prerelease: Boolean(data.prerelease),
    notesExcerpt: (data.body || '').replace(/\r\n/g, '\n').split('\n').slice(0, 6).join(' ').slice(0, 260)
  };
}

async function main() {
  const now = new Date().toISOString().slice(0, 10);
  const logs = [`[${new Date().toISOString()}] Version sync started`];
  const records = [];

  for (const client of clients) {
    const repo = extractGitHubRepo(client.repositoryUrl);
    if (!repo || client.maintenanceStatus === 'archived') {
      records.push({
        clientId: client.clientId,
        name: client.name,
        version: client.latestVerifiedVersion,
        releaseDate: client.releaseDate,
        channel: client.maintenanceStatus === 'archived' ? 'archived' : 'manual',
        sourceType: client.repositoryUrl?.startsWith('https://') ? 'official-store-or-manual' : 'archived',
        sourceUrl: client.officialDownloadUrl,
        fetchStatus: client.maintenanceStatus === 'archived' ? 'archived-no-fetch' : 'manual-review-required',
        verifiedAt: now,
        highlights: client.maintenanceStatus === 'archived'
          ? '项目已于 2023 年底停止维护，不再检查上游新版本。'
          : '闭源或商店分发应用，需通过 App Store / 官方网站人工核实版本变化。'
      });
      continue;
    }

    try {
      const rel = await fetchLatestRelease(repo);
      logs.push(`OK ${client.clientId} (${repo}) -> ${rel.tag} (${rel.publishedAt})`);
      client.latestVerifiedVersion = rel.tag || client.latestVerifiedVersion;
      client.releaseDate = rel.publishedAt || client.releaseDate;
      client.verifiedAt = now;
      client.updatedAt = now;
      records.push({
        clientId: client.clientId,
        name: client.name,
        repo,
        version: rel.tag,
        releaseTitle: rel.name,
        releaseDate: rel.publishedAt,
        channel: rel.prerelease ? 'prerelease' : 'stable',
        sourceType: 'github-releases-api',
        sourceUrl: rel.htmlUrl,
        fetchStatus: 'verified',
        verifiedAt: now,
        highlights: rel.notesExcerpt || '已从官方 GitHub Releases 核实最新发行版。'
      });
    } catch (err) {
      const prev = existingVersions.records?.find((r) => r.clientId === client.clientId);
      logs.push(`WARN ${client.clientId} (${repo}) -> ${err.message}`);
      records.push({
        clientId: client.clientId,
        name: client.name,
        repo,
        version: prev?.version || client.latestVerifiedVersion,
        releaseDate: prev?.releaseDate || client.releaseDate,
        channel: prev?.channel || 'pending-verification',
        sourceType: 'github-releases-api',
        sourceUrl: client.officialDownloadUrl,
        fetchStatus: `fetch-failed: ${err.message}`,
        verifiedAt: prev?.verifiedAt || now,
        highlights: '本次自动抓取未成功，保留待核实或上次核实状态；请以官方 Releases 页面为准。'
      });
    }
  }

  fs.writeFileSync(clientsPath, JSON.stringify(clients, null, 2) + '\n', 'utf8');
  fs.writeFileSync(
    versionsPath,
    JSON.stringify({ generatedAt: new Date().toISOString(), total: records.length, records }, null, 2) + '\n',
    'utf8'
  );
  fs.mkdirSync(path.dirname(logPath), { recursive: true });
  fs.writeFileSync(logPath, logs.join('\n') + '\n', 'utf8');
  console.log(`Processed ${records.length} version records.`);
}

main();
