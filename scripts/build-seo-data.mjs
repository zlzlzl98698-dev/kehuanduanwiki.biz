import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const clients = JSON.parse(fs.readFileSync(path.join(root, 'data/clients/clients.json'), 'utf8'));
const brands = JSON.parse(fs.readFileSync(path.join(root, 'data/brands/brands.json'), 'utf8'));
const outDir = path.join(root, 'data/seo');
fs.mkdirSync(outDir, { recursive: true });

// 1. entities.json
const entities = [
  ...clients.map((c) => ({
    entityId: `client:${c.clientId}`,
    type: c.entityType,
    name: c.name,
    englishName: c.englishName,
    aliases: c.aliases,
    canonicalUrl: c.entityType === 'core' ? `/cores/${c.slug}` : `/clients/${c.slug}/`,
    verifiedAt: c.verifiedAt
  })),
  ...brands.map((b) => ({
    entityId: `brand:${b.brandId}`,
    type: 'service-brand',
    name: b.name,
    englishName: b.englishName,
    aliases: b.aliases,
    canonicalUrl: `/brands/${b.slug}`,
    verifiedAt: b.verifiedAt
  }))
];

// 2. topic-clusters.json
const topicClusters = [
  { clusterId: 'clients-core', pillar: '/clients/', title: '网络客户端软件百科集群', primaryIntent: 'informational', count: clients.length },
  { clusterId: 'os-platforms', pillar: '/clients/windows/', title: '六大操作系统客户端专题', primaryIntent: 'informational', count: 6 },
  { clusterId: 'official-downloads', pillar: '/downloads/', title: '官方软件下载导航集群', primaryIntent: 'navigational', count: clients.length },
  { clusterId: 'software-versions', pillar: '/versions/', title: '软件版本档案与更新机制', primaryIntent: 'informational', count: clients.length },
  { clusterId: 'compatibility', pillar: '/compatibility/', title: '客户端兼容性数据库', primaryIntent: 'commercial-investigation', count: 4 },
  { clusterId: 'client-compare', pillar: '/compare/clients/', title: '客户端横向对比研究', primaryIntent: 'commercial-investigation', count: 12 },
  { clusterId: 'brands-review', pillar: '/brands/', title: '32家机场品牌独立评测矩阵', primaryIntent: 'commercial-investigation', count: brands.length },
  { clusterId: 'recommend-hub', pillar: '/recommend/', title: '机场推荐与兼容选型体系', primaryIntent: 'transactional', count: 13 },
  { clusterId: 'pricing-hub', pillar: '/pricing/', title: '价格与套餐分析体系', primaryIntent: 'commercial-investigation', count: 14 },
  { clusterId: 'guides-troubleshooting', pillar: '/guides/', title: '安装教程、技术原理与故障排查', primaryIntent: 'informational', count: 42 }
];

// 3. keywords.json & keyword-url-map.json (one primary URL per intent to prevent cannibalization)
const keywords = [
  { keyword: '客户端百科', variants: ['Client Wiki', '代理客户端百科'], intent: 'navigational', entity: 'site:root', platform: '全平台', targetUrl: '/', stage: 'awareness', upstream: '/', downstream: '/clients/', status: 'published', priority: 'P0', source: 'site-architecture', updatedAt: '2026-11-26' },
  { keyword: '代理客户端推荐', variants: ['好用的代理客户端', '网络客户端大全'], intent: 'informational', entity: 'cluster:clients', platform: '全平台', targetUrl: '/clients/', stage: 'consideration', upstream: '/', downstream: '/downloads/', status: 'published', priority: 'P0', source: '第三方代理客户端.txt', updatedAt: '2026-11-26' },
  { keyword: '客户端官方下载', variants: ['代理软件官网下载', 'GitHub Releases 下载'], intent: 'navigational', entity: 'cluster:downloads', platform: '全平台', targetUrl: '/downloads/', stage: 'decision', upstream: '/clients/', downstream: '/guides/install', status: 'published', priority: 'P0', source: '第三方代理客户端.txt', updatedAt: '2026-11-26' },
  { keyword: 'Windows 代理客户端', variants: ['Clash for Windows 替代', 'Windows 机场客户端'], intent: 'informational', entity: 'os:windows', platform: 'Windows', targetUrl: '/clients/windows/', stage: 'consideration', upstream: '/clients/', downstream: '/clients/clash-verge-rev/', status: 'published', priority: 'P0', source: '第三方代理客户端.txt', updatedAt: '2026-11-26' },
  { keyword: '安卓代理客户端', variants: ['Android 客户端下载', '安卓机场软件'], intent: 'informational', entity: 'os:android', platform: 'Android', targetUrl: '/clients/android/', stage: 'consideration', upstream: '/clients/', downstream: '/clients/v2rayng/', status: 'published', priority: 'P0', source: '第三方代理客户端.txt', updatedAt: '2026-11-26' },
  { keyword: 'iOS 代理客户端', variants: ['苹果客户端', 'iPhone 小火箭下载'], intent: 'informational', entity: 'os:ios', platform: 'iOS', targetUrl: '/clients/ios/', stage: 'consideration', upstream: '/clients/', downstream: '/clients/shadowrocket/', status: 'published', priority: 'P0', source: '第三方代理客户端.txt', updatedAt: '2026-11-26' },
  { keyword: 'macOS 代理客户端', variants: ['Mac 机场软件', 'Apple Silicon 客户端'], intent: 'informational', entity: 'os:macos', platform: 'macOS', targetUrl: '/clients/macos/', stage: 'consideration', upstream: '/clients/', downstream: '/clients/clash-verge-rev/macos', status: 'published', priority: 'P0', source: '第三方代理客户端.txt', updatedAt: '2026-11-26' },
  { keyword: 'Linux 代理客户端', variants: ['Linux AppImage DEB 代理', 'v2rayA 透明代理'], intent: 'informational', entity: 'os:linux', platform: 'Linux', targetUrl: '/clients/linux/', stage: 'consideration', upstream: '/clients/', downstream: '/clients/v2raya/', status: 'published', priority: 'P1', source: '第三方代理客户端.txt', updatedAt: '2026-11-26' },
  { keyword: 'OpenWrt 软路由代理', variants: ['OpenClash PassWall2 Nikki HomeProxy'], intent: 'informational', entity: 'os:openwrt', platform: 'OpenWrt', targetUrl: '/clients/openwrt/', stage: 'consideration', upstream: '/clients/', downstream: '/clients/openclash/', status: 'published', priority: 'P1', source: '第三方代理客户端.txt', updatedAt: '2026-11-26' },
  { keyword: '客户端兼容性查询', variants: ['机场支持什么客户端', '协议兼容矩阵'], intent: 'commercial-investigation', entity: 'cluster:compatibility', platform: '全平台', targetUrl: '/compatibility/', stage: 'decision', upstream: '/clients/', downstream: '/recommend/third-party-compatible/', status: 'published', priority: 'P0', source: 'site-architecture', updatedAt: '2026-11-26' },
  { keyword: '机场推荐', variants: ['靠谱机场推荐', '支持 Clash 的机场'], intent: 'transactional', entity: 'cluster:recommend', platform: '全平台', targetUrl: '/recommend/', stage: 'decision', upstream: '/compatibility/', downstream: '/brands/guangsuyun', status: 'published', priority: 'P0', source: '推广机场品牌清单.txt', updatedAt: '2026-11-26' },
  { keyword: '光速云评测', variants: ['光速云官网', '光速云优惠码 AMM', '光速云客户端'], intent: 'commercial-investigation', entity: 'brand:guangsuyun', platform: '全平台', targetUrl: '/brands/guangsuyun', stage: 'decision', upstream: '/recommend/', downstream: '/brands/guangsuyun-clients', status: 'published', priority: 'P0', source: '主推光速云品牌信息.txt', updatedAt: '2026-11-26' }
];

for (const c of clients) {
  const base = c.entityType === 'core' ? `/cores/${c.slug}` : `/clients/${c.slug}/`;
  keywords.push({
    keyword: `${c.name} 介绍`,
    variants: [...(c.aliases || []), `${c.name} 评测`, `${c.name} 是什么`],
    intent: 'informational',
    entity: `client:${c.clientId}`,
    platform: c.operatingSystems.join('/'),
    targetUrl: base,
    stage: 'awareness',
    upstream: '/clients/',
    downstream: c.entityType === 'core' ? '/guides/' : `/clients/${c.slug}/download`,
    status: 'published',
    priority: ['clash-verge-rev', 'v2rayn', 'shadowrocket', 'v2rayng', 'flclash', 'hiddify', 'karing'].includes(c.clientId) ? 'P0' : 'P1',
    source: 'clients.json',
    updatedAt: '2026-11-26'
  });
  if (c.entityType !== 'core') {
    keywords.push({
      keyword: `${c.name} 下载`,
      variants: [`${c.name} 官网下载`, `${c.name} 最新版本`],
      intent: 'navigational',
      entity: `client:${c.clientId}`,
      platform: c.operatingSystems.join('/'),
      targetUrl: `/clients/${c.slug}/download`,
      stage: 'decision',
      upstream: base,
      downstream: '/guides/install',
      status: 'published',
      priority: 'P1',
      source: 'clients.json',
      updatedAt: '2026-11-26'
    });
  }
}

for (const b of brands) {
  keywords.push({
    keyword: `${b.name} 评测`,
    variants: [`${b.name} 机场`, `${b.name} 客户端支持`, `${b.name} 套餐价格`],
    intent: 'commercial-investigation',
    entity: `brand:${b.brandId}`,
    platform: b.supportedOS.join('/'),
    targetUrl: `/brands/${b.slug}`,
    stage: 'decision',
    upstream: '/brands/',
    downstream: b.clientMode === 'custom-only' ? '/recommend/custom-client/' : '/recommend/third-party-compatible/',
    status: 'published',
    priority: b.tier === 1 ? 'P0' : 'P1',
    source: 'brands.json',
    updatedAt: '2026-11-26'
  });
}

const keywordUrlMap = Object.fromEntries(keywords.map((k) => [k.keyword, k.targetUrl]));

// 4. geo-questions.json
const geoQuestions = [
  { q: '什么是网络代理客户端，它和机场服务有什么区别？', answerTarget: '/clients/', cluster: 'clients-core' },
  { q: 'Clash for Windows 停更后应该迁移到哪个客户端？', answerTarget: '/clients/clash-for-windows/', cluster: 'clients-core' },
  { q: 'Clash Verge Rev、v2rayN 和 FlClash 在 Windows 上有什么区别？', answerTarget: '/compare/clients/clash-verge-rev-vs-v2rayn', cluster: 'client-compare' },
  { q: '苹果 iOS 端 Shadowrocket、Stash、Quantumult X 都是免费软件吗？', answerTarget: '/clients/ios/', cluster: 'os-platforms' },
  { q: 'Mihomo 内核与 sing-box 核心有什么技术差异？', answerTarget: '/compare/clients/mihomo-vs-sing-box', cluster: 'client-compare' },
  { q: '光速云支持哪些客户端，99元/年折合每月多少？', answerTarget: '/brands/guangsuyun', cluster: 'brands-review' },
  { q: '支持第三方订阅的机场和只提供专属客户端的机场有什么区别？', answerTarget: '/compare/clients/custom-vs-third-party', cluster: 'recommend-hub' },
  { q: '为什么部分机场支持 VLESS 却不能直接导入 Clash for Windows？', answerTarget: '/compatibility/', cluster: 'compatibility' },
  { q: 'OpenWrt 软路由安装 Nikki 对系统版本有什么硬性要求？', answerTarget: '/clients/nikki/', cluster: 'os-platforms' },
  { q: '订阅更新失败或节点全部超时如何排查？', answerTarget: '/troubleshooting/subscription-failed', cluster: 'guides-troubleshooting' }
];

// 5. internal-links.json
const internalLinks = [
  { from: '/', to: '/clients/', anchor: '浏览全部客户端百科' },
  { from: '/clients/', to: '/downloads/', anchor: '进入官方软件下载中心' },
  { from: '/downloads/', to: '/guides/install', anchor: '查看安全安装指南' },
  { from: '/guides/install', to: '/compatibility/', anchor: '核对客户端与机场兼容性' },
  { from: '/compatibility/', to: '/recommend/third-party-compatible/', anchor: '筛选支持第三方订阅的服务品牌' },
  { from: '/recommend/', to: '/brands/guangsuyun', anchor: '查看光速云旗舰品牌评测' },
  { from: '/brands/guangsuyun', to: '/brands/guangsuyun-clients', anchor: '查看光速云客户端适配专题' },
  { from: '/risks/unmaintained-software', to: '/clients/clash-verge-rev/', anchor: '迁移至 Clash Verge Rev' }
];

// 6. content-backlog.json & search-performance.json
const contentBacklog = [
  { id: 'BL-01', topic: 'Nikki 与 HomeProxy 在 OpenWrt 24.10 apk 包管理器下的实操配置补充', priority: 'P1', status: 'planned', owner: 'client-wiki-editorial' },
  { id: 'BL-02', topic: '16 家缺测速截图品牌（暮光、大佬云、闪电鼠等）独立实测排期', priority: 'P0', status: 'pending-measurement', owner: 'network-lab' },
  { id: 'BL-03', topic: '光速云自研客户端版本号与独立下载校验文件复核', priority: 'P0', status: 'pending-verification', owner: 'brand-audit' }
];

const searchPerformance = {
  schemaVersion: '1.0',
  note: '供定期导入 Google Search Console (GSC)、Bing Webmaster Tools 及站内 Pagefind 无结果查询词记录；当前初始化为空基线，禁止伪造点击与展示量。',
  lastImportedAt: null,
  gscQueries: [],
  bingQueries: [],
  siteZeroHitQueries: []
};

fs.writeFileSync(path.join(outDir, 'entities.json'), JSON.stringify(entities, null, 2) + '\n', 'utf8');
fs.writeFileSync(path.join(outDir, 'topic-clusters.json'), JSON.stringify(topicClusters, null, 2) + '\n', 'utf8');
fs.writeFileSync(path.join(outDir, 'keywords.json'), JSON.stringify(keywords, null, 2) + '\n', 'utf8');
fs.writeFileSync(path.join(outDir, 'keyword-url-map.json'), JSON.stringify(keywordUrlMap, null, 2) + '\n', 'utf8');
fs.writeFileSync(path.join(outDir, 'geo-questions.json'), JSON.stringify(geoQuestions, null, 2) + '\n', 'utf8');
fs.writeFileSync(path.join(outDir, 'internal-links.json'), JSON.stringify(internalLinks, null, 2) + '\n', 'utf8');
fs.writeFileSync(path.join(outDir, 'content-backlog.json'), JSON.stringify(contentBacklog, null, 2) + '\n', 'utf8');
fs.writeFileSync(path.join(outDir, 'search-performance.json'), JSON.stringify(searchPerformance, null, 2) + '\n', 'utf8');

console.log(`Generated 8 SEO/GEO JSON files (${entities.length} entities, ${keywords.length} keywords).`);
