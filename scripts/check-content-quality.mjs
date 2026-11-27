import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const docsDir = path.join(root, 'docs');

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

function parseFm(raw) {
  const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  if (!m) return { fmRaw: '', body: raw, fm: {} };
  const fm = {};
  for (const line of m[1].split(/\r?\n/)) {
    const kv = line.match(/^([A-Za-z0-9_]+):\s*(.+)$/);
    if (kv) fm[kv[1]] = kv[2].replace(/^["']|["']$/g, '').trim();
  }
  return { fmRaw: m[1], body: m[2], fm };
}

function countHan(body) {
  const clean = body
    .replace(/<[A-Z][A-Za-z0-9]*[\s\S]*?\/>/g, '')
    .replace(/<\/?[a-zA-Z][^>]*>/g, '')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/[`*_#|>-]/g, ' ');
  return (clean.match(/[\u4e00-\u9fff]/g) || []).length;
}

function main() {
  const files = walkMd(docsDir);
  const titleMap = new Map();
  const h1Map = new Map();
  const pkMap = new Map();
  const issues = [];
  const stats = {
    totalFiles: files.length,
    answerSummaryRawSyntax: 0,
    thinUnder250Han: [],
    duplicateTitles: [],
    duplicateH1s: [],
    keywordCollisions: []
  };

  for (const f of files) {
    const raw = fs.readFileSync(f.full, 'utf8');
    const { fmRaw, body, fm } = parseFm(raw);
    if (fm.noindex === 'true' || f.rel === '404.md' || f.rel === 'index.md') continue;

    if (fm.title) {
      if (titleMap.has(fm.title)) {
        stats.duplicateTitles.push({ title: fm.title, files: [titleMap.get(fm.title), f.rel] });
      }
      titleMap.set(fm.title, f.rel);
    }

    const h1 = (body.match(/^#\s+(.+)$/m) || [])[1]?.trim();
    if (!h1) {
      issues.push(`Missing H1: ${f.rel}`);
    } else {
      if (h1Map.has(h1)) {
        stats.duplicateH1s.push({ h1, files: [h1Map.get(h1), f.rel] });
      }
      h1Map.set(h1, f.rel);
    }

    if (fm.primaryKeyword) {
      if (pkMap.has(fm.primaryKeyword)) {
        stats.keywordCollisions.push({
          keyword: fm.primaryKeyword,
          files: [pkMap.get(fm.primaryKeyword), f.rel]
        });
      }
      pkMap.set(fm.primaryKeyword, f.rel);
    }

    const asBlock = body.match(/<AnswerSummary[\s\S]*?\/>/);
    if (asBlock && (/\*\*[^*]+\*\*/.test(asBlock[0]) || /\]\(\//.test(asBlock[0]) || /<PlanTable>/.test(asBlock[0]))) {
      stats.answerSummaryRawSyntax++;
      issues.push(`Raw Markdown/tag inside AnswerSummary prop: ${f.rel}`);
    }

    // Check FAQ visibility parity when faq exists in frontmatter
    const faqMatches = [...fmRaw.matchAll(/^\s*-\s*q:\s*["']?(.+?)["']?\s*$/gm)];
    if (faqMatches.length > 0 && !/###\s+/.test(body) && !/<ToolsSuite\s/.test(body)) {
      issues.push(`FAQ declared in frontmatter without visible FAQ headings: ${f.rel}`);
    }

    const han = countHan(body);
    if (han < 250) {
      stats.thinUnder250Han.push({ file: f.rel, han });
    }
  }

  console.log(JSON.stringify({
    totalFiles: stats.totalFiles,
    duplicateTitlesCount: stats.duplicateTitles.length,
    duplicateH1sCount: stats.duplicateH1s.length,
    keywordCollisions: stats.keywordCollisions,
    answerSummaryRawSyntax: stats.answerSummaryRawSyntax,
    thinUnder250HanCount: stats.thinUnder250Han.length,
    issues
  }, null, 2));

  if (issues.length > 0 || stats.duplicateTitles.length > 0 || stats.duplicateH1s.length > 0) {
    process.exitCode = 1;
  }
}

main();
