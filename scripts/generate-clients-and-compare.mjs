import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const docsDir = path.join(root, 'docs');
const clients = JSON.parse(fs.readFileSync(path.join(root, 'data/clients/clients.json'), 'utf8'));
const versionsData = JSON.parse(fs.readFileSync(path.join(root, 'data/versions/versions.json'), 'utf8'));

function writeMd(relPath, content, overwrite = true) {
  const full = path.join(docsDir, relPath);
  if (!overwrite && fs.existsSync(full)) return;
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, content, 'utf8');
}

function esc(s) {
  return String(s || '').replace(/"/g, '&quot;');
}

function yq(s) {
  return JSON.stringify(String(s || ''));
}

const coreClusterIds = ['clash-verge-rev', 'v2rayn', 'shadowrocket', 'v2rayng', 'flclash', 'hiddify', 'karing'];

const osPlatformSubpages = {
  'clash-verge-rev': [
    { slug: 'windows', label: 'Windows', detail: '支持 x64 / arm64，提供 .exe 与 .msi 安装包；开启 TUN 模式需在设置中安装 Service Mode 系统服务并授予管理员权限。' },
    { slug: 'macos', label: 'macOS', detail: '严格区分 Apple Silicon (aarch64/arm64) 与 Intel (x64) 两个 .dmg 安装包；首次打开如遇签名提示需按系统安全性指引核实授权。' },
    { slug: 'linux', label: 'Linux', detail: '提供 .deb、.rpm 与 .AppImage 格式，覆盖 Ubuntu/Debian/Fedora 等主流发行版；TUN 模式需具备系统网络权限或 setcap 配置。' }
  ],
  v2rayn: [
    { slug: 'windows', label: 'Windows', detail: '提供含核压缩包（With-Core）与无核包；解压至非系统保护目录运行，支持系统代理与基于 sing-box 的 TUN 模式。' },
    { slug: 'macos', label: 'macOS', detail: '新版 v2rayN 已提供原生跨平台桌面构建，需区分 Apple Silicon 与 Intel 安装包并配备对应内核。' },
    { slug: 'linux', label: 'Linux', detail: '提供 .deb 与 .AppImage 构建，适合在桌面 Linux 上直接调度 Xray-core 与 sing-box。' }
  ],
  shadowrocket: [
    { slug: 'ios', label: 'iOS / iPadOS', detail: '通过非中国大陆区 App Store（ID: 932747118）付费买断下载，基于系统 NEPacketTunnelProvider 实现全局/规则接管。' },
    { slug: 'macos', label: 'macOS (Apple Silicon)', detail: 'M 系列芯片 Mac 可直接在 App Store 已购项目中运行 iOS 版 Shadowrocket，但部分桌面级代理控制不如原生 macOS 客户端精细。' }
  ],
  v2rayng: [
    { slug: 'android', label: 'Android', detail: 'GitHub Releases 提供 arm64-v8a、armeabi-v7a、x86_64 与 universal 安装包；国产定制安卓系统建议关闭电池优化并锁定后台。' }
  ],
  flclash: [
    { slug: 'windows', label: 'Windows', detail: '提供标准 .exe 安装与便携包，内置 Mihomo 内核，支持系统代理与 TUN 模式。' },
    { slug: 'android', label: 'Android', detail: '提供 arm64-v8a / armeabi-v7a APK，支持分应用代理与 WebDAV 跨设备配置同步。' },
    { slug: 'macos', label: 'macOS', detail: '提供对应芯片架构的 .dmg 安装包，界面与桌面端和移动端高度统一。' },
    { slug: 'linux', label: 'Linux', detail: '提供 .deb 与 .AppImage，适合桌面 Linux 用户快速导入 Clash 订阅。' }
  ],
  hiddify: [
    { slug: 'windows', label: 'Windows', detail: '基于 sing-box 核心，提供 .exe 与 .msix 安装包，支持自动地区分流。' },
    { slug: 'android', label: 'Android', detail: '提供多架构 APK，可同时解析 sing-box JSON、Clash YAML 与通用订阅。' },
    { slug: 'ios', label: 'iOS / iPadOS', detail: '支持通过 App Store 官方渠道获取，免费提供基础多协议代理能力。' },
    { slug: 'macos', label: 'macOS', detail: '提供原生桌面安装包，自动适配多协议节点。' },
    { slug: 'linux', label: 'Linux', detail: '提供 .AppImage 与 .deb 安装包。' }
  ],
  karing: [
    { slug: 'windows', label: 'Windows', detail: '提供桌面端安装包，内置新手模式与进阶模式双视图。' },
    { slug: 'android', label: 'Android', detail: '支持多订阅合并与分应用控制。' },
    { slug: 'ios', label: 'iOS / iPadOS', detail: '海外区 App Store 免费下载，是 iOS 端少有的免费全协议替代方案之一。' },
    { slug: 'macos', label: 'macOS', detail: '支持 Apple Silicon 与 Intel 架构。' },
    { slug: 'linux', label: 'Linux', detail: '提供 .deb / .rpm 等安装包。' }
  ]
};

// 1. Generate Client Main & Subpages
for (const c of clients) {
  if (c.entityType === 'core') continue;
  const verRec = versionsData.records.find((r) => r.clientId === c.clientId);
  const isCoreCluster = coreClusterIds.includes(c.clientId);
  const clusterLinks = isCoreCluster
    ? [
        { title: `${c.name} 官方下载渠道与架构选择`, href: `/clients/${c.slug}/download`, desc: '区分 GitHub Releases / App Store 与第三方风险' },
        { title: `${c.name} 核心功能与配置解析`, href: `/clients/${c.slug}/features`, desc: '网络内核、TUN、DNS 与分流规则能力' },
        { title: `${c.name} 软件版本与更新记录`, href: `/clients/${c.slug}/versions`, desc: `当前核实版本：${c.latestVerifiedVersion}` },
        { title: `${c.name} 协议与服务兼容性`, href: `/clients/${c.slug}/compatibility`, desc: '支持协议、配置格式与兼容机场清单' },
        { title: `${c.name} 常见故障排查`, href: `/clients/${c.slug}/troubleshooting`, desc: '订阅失败、超时、TUN 与权限异常解决' },
        { title: `${c.name} 同类替代方案`, href: `/clients/${c.slug}/alternatives`, desc: '按平台与使用场景挑选备用客户端' }
      ]
    : [
        { title: `${c.name} 官方下载来源`, href: `/clients/${c.slug}/download`, desc: '核实发布仓库、商店页面与安全警告' },
        { title: '全站软件版本档案', href: '/versions/', desc: `当前核实版本：${c.latestVerifiedVersion}` },
        { title: '客户端兼容性数据库', href: '/compatibility/', desc: '查询支持协议与兼容机场服务商' }
      ];

  const mainMd = `---
title: ${yq(`${c.name}（${c.englishName}）软件百科 — 官方下载、内核、协议与使用评测`)}
shortTitle: ${yq(c.name)}
description: ${yq(c.summary)}
pageLayout: wiki
schemaType: SoftwareApplication
softwareName: ${yq(c.name)}
softwareDeveloper: ${yq(c.developer)}
softwareVersion: ${yq(c.latestVerifiedVersion)}
operatingSystems: ${JSON.stringify(c.operatingSystems)}
officialDownloadUrl: ${yq(c.officialDownloadUrl)}
dataStatus: ${verRec?.fetchStatus === 'verified' ? 'verified' : 'review-checked'}
author: 客户端百科研究组
pubDate: 2026-11-26
updatedDate: 2026-11-26
verifiedAt: ${c.verifiedAt}
sources:
${c.sources.map((s) => `  - label: ${yq(s.label)}\n    url: ${yq(s.url)}`).join('\n')}
faq:
  - q: ${yq(`${c.name} 支持哪些操作系统和底层网络内核？`)}
    a: ${yq(`${c.name} 支持 ${c.operatingSystems.join('、')}，底层使用 ${c.networkCore.join('、')} 核心，支持 ${c.supportedProtocols.join('、')} 等协议。`)}
  - q: ${yq(`${c.name} 是免费软件还是付费软件？在哪里安全下载？`)}
    a: ${yq(`授权与收费模式为：${c.pricingModel}（${c.license}）。${c.securityNotes}`)}
---

# ${c.name}（${c.englishName}）软件百科全档案

<AnswerSummary
  title="软件核心定义与定位"
  answer="${esc(c.summary)}"
  scope="支持平台：${c.operatingSystems.join('、')} ｜ 底层核心：${c.networkCore.join('、')} ｜ 维护状态：${c.maintenanceStatus === 'active' ? '活跃维护' : c.maintenanceStatus === 'limited' ? '维护资源有限' : '已停止维护'}"
  status="${c.maintenanceStatus}"
  verifiedAt="${c.verifiedAt}"
/>

## 一、软件基础实体档案

<SoftwareInfoTable client-id="${c.clientId}" />

## 二、开发者、维护状态与已核实版本

- **开发与维护主体**：${c.developer}（${c.sourceAvailability}，授权协议：${c.license}）。
- **当前核实版本**：\`${c.latestVerifiedVersion}\`（发布日期：${c.releaseDate}；核实方式：${verRec?.sourceType || '人工核实'}）。
- **维护状态评估**：${
    c.maintenanceStatus === 'active'
      ? '该项目保持常规版本迭代与问题修复，可作为当前对应平台的主力推荐选项。'
      : c.maintenanceStatus === 'limited'
        ? '请注意：该项目当前维护资源有限或存在版本归属变动风险，使用前请务必核实官方安全提示并了解替代方案。'
        : '高危警示：该项目已停止维护且官方仓库已下线，请立即停止从第三方非授权站下载并迁移至活跃替代客户端。'
  }

## 三、核心功能、网络内核与协议兼容性

${c.name} 依托 **${c.networkCore.join(' / ')}** 内核处理加密流量与本地分流，实际协议与配置特性如下：

- **支持网络协议**：${c.supportedProtocols.join('、')}
- **配置文件与订阅**：${c.configurationFormats.join('、')} — ${c.subscriptionSupport}
- **TUN / 透明虚拟网卡**：${c.tunSupport}
- **DNS 处理特性**：${c.dnsFeatures.join('、')}
- **路由与分流能力**：${c.routingFeatures.join('、')}
- **常见安装包架构与格式**：支持 ${c.architectures.join('、')}，分发格式包括 ${c.packageFormats.join('、')}

## 四、优点、局限性与已知注意事项

### 核心优势
${c.pros.map((p) => `- ${p}`).join('\n')}

### 局限性与已知问题
${c.cons.map((x) => `- ${x}`).join('\n')}
${c.knownIssues.map((k) => `- 已知注意：${k}`).join('\n')}

## 五、官方下载来源与安全校验

<DownloadCard client-id="${c.clientId}" />

## 六、本专题集群与相关知识导航

<RelatedDocs :links='${JSON.stringify(clusterLinks)}' />

${isCoreCluster && osPlatformSubpages[c.clientId] ? `### 平台专篇指南\n\n${osPlatformSubpages[c.clientId].map((p) => `- [${c.name} ${p.label} 版安装与架构说明](/clients/${c.slug}/${p.slug})`).join('\n')}\n` : ''}

## 七、兼容服务品牌与替代软件

${
    c.compatibleBrands.length
      ? `依据客户端百科兼容性数据库，支持第三方订阅导入的兼容服务商示例（购买前请核对订阅格式与协议匹配）：`
      : `该实体当前无直接匹配的第三方兼容品牌推荐清单（或已归档停更）。`
  }

${c.compatibleBrands.length ? `<RelatedBrands :slugs='${JSON.stringify(c.compatibleBrands)}' />` : ''}

### 同类替代软件参考
<RelatedClients :ids='${JSON.stringify(c.alternatives)}' />

## 八、常见问题（FAQ）

### ${c.name} 支持哪些操作系统和底层网络内核？
${c.name} 支持 ${c.operatingSystems.join('、')}，底层使用 ${c.networkCore.join('、')} 核心，支持 ${c.supportedProtocols.join('、')} 等协议。

### ${c.name} 是免费软件还是付费软件？在哪里安全下载？
授权与收费模式为：${c.pricingModel}（${c.license}）。${c.securityNotes}
`;

  writeMd(`clients/${c.slug}/index.md`, mainMd);

  // Download subpage for every client
  const downloadMd = `---
title: ${yq(`${c.name} 官方下载指南 — 最新核实版本、安装包架构与防骗校验`)}
shortTitle: ${yq(`${c.name} 下载`)}
description: ${yq(`获取 ${c.name} 官方正版下载入口（GitHub Releases / App Store / 官方网站），核对 CPU 架构、安装包格式与防投毒提示。`)}
pageLayout: directory
dataStatus: verified
author: 客户端百科研究组
pubDate: 2026-11-26
updatedDate: 2026-11-26
verifiedAt: ${c.verifiedAt}
---

# ${c.name} 官方下载来源与安装校验

<AnswerSummary
  title="官方下载核实结论"
  answer="${c.maintenanceStatus === 'archived' ? `${c.name} 已正式停止维护，互联网上任何自称“最新版/中文汉化版”的网盘或下载站均非官方发布，存在极高木马风险，请直接切换替代客户端。` : `${c.name} 唯一可信分发来源为 ${c.officialDownloadUrl}，收费模式为 ${c.pricingModel}，当前核实版本为 ${c.latestVerifiedVersion}。`}"
  scope="支持系统：${c.operatingSystems.join(' / ')} ｜ 包格式：${c.packageFormats.join(' / ')}"
  status="${c.maintenanceStatus}"
  verifiedAt="${c.verifiedAt}"
/>

<DownloadCard client-id="${c.clientId}" />

## 一、如何辨别官方正版与第三方修改版

1. **核对域名与仓库拥有者**：确认仓库地址为 \`${c.repositoryUrl}\` 或官方商店页面 \`${c.officialWebsite}\`，不要点击搜索引擎赞助广告中的仿冒拼音域名站。
2. **核对 CPU 架构后缀**：当前支持架构包括 ${c.architectures.join('、')}。macOS 苹果芯片选 \`arm64/aarch64\`，Intel 选 \`x64\`；Android 现代机型选 \`arm64-v8a\`。
3. **警惕所谓“内置免费节点版”**：任何开源或商业正版客户端均不附带机场节点；打着“内置永久节点”旗号的改包极可能窃取配置或植入挖矿木马。

## 二、安装后下一步

- 返回 [${c.name} 主百科档案](/clients/${c.slug}/)
- 阅读 [客户端安全安装检查清单](/tools/install-checklist) 与 [订阅导入全流程教程](/guides/subscription)
- 查询 [客户端与机场品牌兼容性](/compatibility/)
`;
  writeMd(`clients/${c.slug}/download.md`, downloadMd);

  // Extra subpages for the 7 core clusters
  if (isCoreCluster) {
    for (const p of osPlatformSubpages[c.clientId] || []) {
      writeMd(`clients/${c.slug}/${p.slug}.md`, `---
title: ${c.name} ${p.label} 版使用指南 — 架构选择、安装权限与配置要点
shortTitle: ${p.label} 平台指南
description: 针对 ${p.label} 系统使用 ${c.name} 的安装包选择、系统权限、TUN/VPN 接口与常见平台问题解析。
pageLayout: docs
dataStatus: verified
author: 客户端百科研究组
pubDate: 2026-11-26
updatedDate: 2026-11-26
verifiedAt: ${c.verifiedAt}
---

# ${c.name} 在 ${p.label} 平台的安装与配置要点

<AnswerSummary
  title="${p.label} 平台核心要点"
  answer="${esc(p.detail)}"
  scope="核实版本：${c.latestVerifiedVersion} ｜ 底层内核：${c.networkCore.join(' / ')}"
  status="${c.maintenanceStatus}"
  verifiedAt="${c.verifiedAt}"
/>

<DownloadCard client-id="${c.clientId}" />

## 平台适配重点

- **平台环境说明**：${p.detail}
- **配置格式与订阅**：${c.subscriptionSupport}
- **排障延伸**：如遇启动失败、权限提示或连接超时，请对照 [${c.name} 故障排查](/clients/${c.slug}/troubleshooting) 与 [${p.label} 专题汇总](/clients/${p.slug === 'ios' ? 'ios' : p.slug}/)。
`);
    }

    writeMd(`clients/${c.slug}/features.md`, `---
title: ${c.name} 核心功能深度解析 — 内核、TUN、DNS 与规则分流
shortTitle: 功能解析
description: 全面拆解 ${c.name} 的网络内核、TUN 模式、DNS 防污染及规则分流特性。
pageLayout: docs
dataStatus: verified
author: 客户端百科研究组
pubDate: 2026-11-26
updatedDate: 2026-11-26
verifiedAt: ${c.verifiedAt}
---

# ${c.name} 核心功能与网络机制解析

<AnswerSummary
  title="功能定位概览"
  answer="${c.name} 基于 ${c.networkCore.join('/')} 内核运行，支持 ${c.supportedProtocols.join('、')} 协议，在本地通过 ${c.tunSupport} 与 ${c.dnsFeatures.join('、')} 实现精细化流量分流。"
  verifiedAt="${c.verifiedAt}"
/>

## 功能矩阵详表

<SoftwareInfoTable client-id="${c.clientId}" />

## 重点特性说明

- **路由与策略组能力**：${c.routingFeatures.join('、')}。
- **DNS 处理能力**：${c.dnsFeatures.join('、')}。
- **TUN 虚拟网卡模式**：${c.tunSupport}。详细原理请参阅 [系统代理与 TUN 模式原理解析](/guides/tun-mode)。
`);

    writeMd(`clients/${c.slug}/versions.md`, `---
title: ${c.name} 版本更新历史与发布来源核实
shortTitle: 版本档案
description: 查询 ${c.name} 最新已核实版本号、发布日期及官方发布源记录。
pageLayout: directory
dataStatus: verified
author: 客户端百科研究组
pubDate: 2026-11-26
updatedDate: 2026-11-26
verifiedAt: ${c.verifiedAt}
---

# ${c.name} 软件版本档案

<AnswerSummary
  title="当前核实版本"
  answer="${c.name} 当前已核实版本为 ${c.latestVerifiedVersion}（发布日期：${c.releaseDate}），升级前建议阅读官方 Changelog 并备份本地配置文件。"
  verifiedAt="${c.verifiedAt}"
/>

<VersionHistory client-id="${c.clientId}" />

## 升级注意事项

1. 跨版本升级前请先通过软件导出功能做好配置备份（见 [配置备份指南](/guides/backup)）。
2. 如升级后出现配置解析报错，请检查是否因底层内核（${c.networkCore.join('/')}）字段规范更新所致。
`);

    writeMd(`clients/${c.slug}/compatibility.md`, `---
title: ${c.name} 兼容性查询 — 协议支持与兼容机场服务商清单
shortTitle: 兼容性查询
description: 核实 ${c.name} 对 VLESS、VMess、Trojan、Hysteria2 等协议及各大机场订阅的兼容性。
pageLayout: directory
dataStatus: verified
author: 客户端百科研究组
pubDate: 2026-11-26
updatedDate: 2026-11-26
verifiedAt: ${c.verifiedAt}
---

# ${c.name} 协议与服务商兼容性研究

<AnswerSummary
  title="兼容性边界说明"
  answer="${c.name} 支持 ${c.supportedProtocols.join('、')} 协议与 ${c.configurationFormats.join('、')} 格式；但能否导入特定机场取决于该服务商是否提供第三方通用订阅（仅限专属客户端的机场不可导入）。"
  verifiedAt="${c.verifiedAt}"
/>

<ProtocolMatrix filter-client-id="${c.clientId}" />

## 已匹配兼容的参考服务品牌

<RelatedBrands :slugs='${JSON.stringify(c.compatibleBrands)}' />
`);

    writeMd(`clients/${c.slug}/troubleshooting.md`, `---
title: ${c.name} 常见故障排查指南 — 订阅失败、节点超时与权限异常
shortTitle: 故障排查
description: 整理 ${c.name} 使用过程中高频出现的订阅更新失败、节点超时、TUN 异常及端口占用解决方案。
pageLayout: docs
dataStatus: verified
author: 客户端百科研究组
pubDate: 2026-11-26
updatedDate: 2026-11-26
verifiedAt: ${c.verifiedAt}
---

# ${c.name} 常见故障排查与排错步骤

<AnswerSummary
  title="排障黄金四步"
  answer="遇到 ${c.name} 无法联网时，请按顺序排查：① 核对本地系统时间偏差不超过 90 秒；② 测试订阅地址在浏览器能否打开及节点是否全超时；③ 检查是否存在其他 VPN/代理软件或端口占用冲突；④ 确认配置文件未被损坏。"
  verifiedAt="${c.verifiedAt}"
/>

## 本软件高频已知问题

${c.knownIssues.map((k) => `- **${k}**`).join('\n')}

## 关联通用排障文档

<RelatedDocs :links="[
  { title: '订阅更新失败排查', href: '/troubleshooting/subscription-failed', desc: 'HTTP 401/403/404 与拉取超时原因' },
  { title: '节点全部超时解决思路', href: '/troubleshooting/all-timeout', desc: '排除机场过期、本地系统时间与防火墙阻断' },
  { title: 'TUN 模式异常排查', href: '/troubleshooting/tun-error', desc: 'Windows 服务权限与虚拟网卡路由冲突' },
  { title: '网络日志脱敏工具', href: '/tools/log-sanitizer', desc: '求助前先去除订阅 Token 与真实 IP' }
]" />
`);

    writeMd(`clients/${c.slug}/alternatives.md`, `---
title: ${c.name} 替代软件推荐 — 同平台与跨平台平替方案对比
shortTitle: 替代方案
description: 为 ${c.name} 用户提供按系统平台、开源透明度与配置习惯筛选的同级替代客户端。
pageLayout: wiki
dataStatus: verified
author: 客户端百科研究组
pubDate: 2026-11-26
updatedDate: 2026-11-26
verifiedAt: ${c.verifiedAt}
---

# ${c.name} 替代客户端推荐与迁移参考

<AnswerSummary
  title="什么时候需要寻找 ${c.name} 的替代软件？"
  answer="当你需要覆盖 ${c.name} 未支持的操作系统、希望切换不同网络内核（如在 Mihomo 与 sing-box 之间转换），或偏好更轻量的界面时，可优先评估以下活跃维护的同类客户端。"
  verifiedAt="${c.verifiedAt}"
/>

## 推荐替代客户端列表

<RelatedClients :ids='${JSON.stringify(c.alternatives)}' />

## 迁移建议

- 若配置同属 Clash YAML 生态（如 Clash Verge Rev ↔ FlClash ↔ Clash Mi），绝大多数订阅链接可直接通用。
- 若从 Xray/v2rayN 体系迁移至 Mihomo 体系，建议使用机场后台专门提供的 Clash/Mihomo 订阅地址，避免人工转换丢失分流策略。
`);
  }
}

// 2. 6 OS Platform Index Pages
const osSpecs = [
  { slug: 'windows', title: 'Windows 客户端百科与下载导航', os: 'Windows', desc: '系统梳理 Clash Verge Rev、v2rayN、FlClash、Clash Nyanpasu、Hiddify、Karing、Clash Mi 与 Mihomo Party 在 Windows 10/11 下的架构、服务权限与选型差异。', ids: ['clash-verge-rev', 'v2rayn', 'flclash', 'clash-nyanpasu', 'hiddify', 'karing', 'clash-mi', 'mihomo-party', 'clash-for-windows'] },
  { slug: 'android', title: 'Android 安卓客户端百科与官方 APK 下载', os: 'Android', desc: '完整对比 v2rayNG、FlClash、Clash Meta for Android、Hiddify、Karing、Clash Mi 与 NekoBox 在安卓系统下的版本兼容性、后台保活与安全警示。', ids: ['v2rayng', 'flclash', 'clash-meta-for-android', 'hiddify', 'karing', 'clash-mi', 'nekobox'] },
  { slug: 'ios', title: 'iOS / iPadOS 苹果客户端百科与付费模式说明', os: 'iOS', desc: '详述 Shadowrocket、Stash、Quantumult X、Surge 5、Karing、Clash Mi、Hiddify、Streisand、Potatso 与 OneClick 的 App Store 获取渠道、收费差异与功能定位。', ids: ['shadowrocket', 'stash', 'quantumult-x', 'surge', 'karing', 'clash-mi', 'hiddify', 'streisand', 'potatso', 'oneclick'] },
  { slug: 'macos', title: 'macOS 苹果电脑客户端百科与芯片架构指南', os: 'macOS', desc: '针对 Intel 与 Apple Silicon (M1-M4) 区分 Clash Verge Rev、FlClash、Clash Nyanpasu、v2rayN、Hiddify、Karing、Clash Mi、Surge Mac 与 Stash 安装包与系统扩展授权。', ids: ['clash-verge-rev', 'flclash', 'clash-nyanpasu', 'v2rayn', 'hiddify', 'karing', 'clash-mi', 'surge', 'stash'] },
  { slug: 'linux', title: 'Linux 客户端百科 — DEB / RPM / AppImage 与 Web 控制台', os: 'Linux', desc: '覆盖桌面 Linux（Clash Verge Rev、v2rayN、FlClash、Hiddify、Karing）与无头服务器/NAS 透明代理方案（v2rayA、sing-box）。', ids: ['clash-verge-rev', 'v2rayn', 'flclash', 'clash-nyanpasu', 'hiddify', 'karing', 'clash-mi', 'v2raya', 'sing-box'] },
  { slug: 'openwrt', title: 'OpenWrt 软路由客户端与透明代理插件专题', os: 'OpenWrt', desc: '深度对比 OpenClash、PassWall2、Nikki、HomeProxy 与 v2rayA 的 OpenWrt 版本要求（如 Nikki 需 24.10+）、fw3/fw4 防火墙依赖与路由器内存占用。', ids: ['openclash', 'passwall2', 'nikki', 'homeproxy', 'v2raya'] }
];

for (const spec of osSpecs) {
  writeMd(`clients/${spec.slug}/index.md`, `---
title: ${spec.title}
shortTitle: ${spec.os} 客户端
description: ${spec.desc}
pageLayout: directory
dataStatus: verified
author: 客户端百科研究组
pubDate: 2026-11-26
updatedDate: 2026-11-26
verifiedAt: 2026-11-26
---

# ${spec.title}

<AnswerSummary
  title="${spec.os} 平台选型核心建议"
  answer="${spec.desc}"
  scope="${spec.os === 'iOS' ? '特别提示：iOS 端 Shadowrocket、Stash、Quantumult X 为付费应用，Surge 含内购，并非全部免费。' : spec.os === 'OpenWrt' ? '特别提示：路由器安装前必须核实固件版本、CPU 架构、RAM 容量与 firewall4(nftables) 依赖；如 Nikki 明确要求 OpenWrt 24.10 及以上。' : '下载前务必核对对应系统的 CPU 架构并从官方 GitHub Releases 或官方主页获取安装包。'}"
  status="Platform Guide"
  verifiedAt="2026-11-26"
/>

## ${spec.os} 平台核心客户端一览

<div class="cw-grid-2">
${spec.ids.map((id) => `<ClientCard client-id="${id}" />`).join('\n')}
</div>

## 按条件实时筛选 ${spec.os} 软件

<ClientDirectory default-os="${spec.os}" />
`);
}

// 3. Software Type & Research Subpages under /clients/
const clientCategoryPages = [
  { slug: 'third-party', title: '第三方通用代理客户端专题', desc: '开源或商业通用代理客户端不绑定单一机场服务商，允许自由导入 Clash、Xray 或 sing-box 订阅。' },
  { slug: 'custom-clients', title: '服务商专属客户端分析', desc: '解析专属客户端“账号登录即用”的易用性优势，以及无法接入软路由、不支持自定义规则和生态锁定的局限。' },
  { slug: 'open-source', title: '开源网络客户端完整清单', desc: '汇总 GPL-3.0 / MPL-2.0 / AGPL-3.0 等开源许可客户端与核心，便于代码审计与从官方 Releases 获取。' },
  { slug: 'commercial', title: '商业付费代理客户端分析', desc: '梳理 Shadowrocket、Stash、Quantumult X、Surge 等闭源付费软件的授权方式、购买区服与适用人群。' },
  { slug: 'free', title: '免费开源与免费下载客户端汇总', desc: '整理桌面端、Android 与 iOS（含 Karing、Clash Mi、Hiddify、Streisand）真正可免费使用的合法客户端。' },
  { slug: 'cross-platform', title: '多平台统一体验客户端推荐', desc: '聚焦 FlClash、Hiddify、Karing、Clash Mi 与 Clash Verge Rev 等跨系统配置复用客户端。' },
  { slug: 'gui', title: '图形界面（GUI）客户端设计架构对比', desc: '比较 Tauri（Clash Verge Rev）、Flutter（FlClash/Karing）、原生 UI（Shadowrocket/v2rayNG）与 Electron（Mihomo Party）差异。' },
  { slug: 'cli-and-cores', title: '网络核心与命令行工具百科', desc: '厘清 Mihomo、sing-box 与 Xray-core 作为底层引擎与 GUI 客户端的上下游关系。' },
  { slug: 'router-tools', title: '路由器与软路由网络工具专题', desc: '针对 OpenWrt 固件对比 OpenClash、PassWall2、Nikki 与 HomeProxy 的依赖与硬件要求。' },
  { slug: 'recommend', title: '2026 客户端推荐决策指南', desc: '按设备、技术基础与机场订阅格式提供不堆砌广告的理性推荐矩阵。' },
  { slug: 'ranking', title: '客户端排行榜评估方法论', desc: '说明客户端评估只基于维护活跃度、协议完整度、安全透明度与平台覆盖，绝不编造虚假跑分榜单。' },
  { slug: 'compare', title: '客户端功能对比总入口', desc: '跳转至 12 篇深度客户端与内核对比研究。' },
  { slug: 'compatibility', title: '客户端兼容性研究综述', desc: '如何核实软件、内核、协议、配置文件与机场服务商的五层兼容链条。' },
  { slug: 'updates', title: '客户端版本更新与发行机制', desc: '说明 GitHub Releases 自动核实流程与商店闭源应用人工复核标准。' },
  { slug: 'history', title: '客户端历史演进与停更版本档案', desc: '记录 Clash for Windows 停更后的生态分化，以及 Mihomo/sing-box 接棒演进历程。' },
  { slug: 'security', title: '客户端安全校验与防投毒准则', desc: '涵盖哈希校验、假冒官网识别、NekoBox Google Play 警告与闭源软件信任边界。' },
  { slug: 'alternatives', title: '停更与受限客户端替代迁移方案', desc: '针对 Clash for Windows、老旧 CFA 与维护受限端提供平滑替代路线图。' }
];

for (const cp of clientCategoryPages) {
  writeMd(`clients/${cp.slug}.md`, `---
title: ${cp.title} — 客户端百科
shortTitle: ${cp.title.replace(/专题|分析|汇总|指南|研究/, '')}
description: ${cp.desc}
pageLayout: wiki
dataStatus: verified
author: 客户端百科研究组
pubDate: 2026-11-26
updatedDate: 2026-11-26
verifiedAt: 2026-11-26
---

# ${cp.title}

<AnswerSummary
  title="专题核心结论"
  answer="${cp.desc}"
  scope="所属体系：客户端百科软件研究架构"
  verifiedAt="2026-11-26"
/>

## 相关核心工具与目录入口

<ClientDirectory />

## 深度延伸阅读

<RelatedDocs :links="[
  { title: '官方软件下载中心', href: '/downloads/', desc: '核实 GitHub Releases 与官方商店分发渠道' },
  { title: '客户端兼容性数据库', href: '/compatibility/', desc: '系统、协议、功能与品牌四维矩阵' },
  { title: '客户端横向对比研究中心', href: '/compare/clients/', desc: '12 组主流客户端与核心深度对比' },
  { title: '非官方下载与修改版安全风险', href: '/risks/unofficial-downloads', desc: '如何避免网盘改包与恶意后门' }
]" />
`);
}

// 4. Cores & Protocols (/cores/* & /protocols/*)
for (const c of clients.filter((x) => x.entityType === 'core')) {
  writeMd(`cores/${c.slug}.md`, `---
title: ${yq(`${c.name} 网络内核技术百科 — 协议、架构与关联客户端`)}
shortTitle: ${yq(`${c.name} 内核`)}
description: ${yq(c.summary)}
pageLayout: docs
dataStatus: verified
author: 客户端百科研究组
pubDate: 2026-11-26
updatedDate: 2026-11-26
verifiedAt: ${c.verifiedAt}
sources:
${c.sources.map((s) => `  - label: ${yq(s.label)}\n    url: ${yq(s.url)}`).join('\n')}
---

# ${c.name}（${c.englishName}）网络内核实体档案

<AnswerSummary
  title="内核与图形客户端的严格区别"
  answer="${esc(c.summary)}"
  scope="实体类型：底层网络核心（非普通图形客户端） ｜ 当前核实版本：${c.latestVerifiedVersion}"
  status="Active Core"
  verifiedAt="${c.verifiedAt}"
/>

<SoftwareInfoTable client-id="${c.clientId}" />

## 为什么区分网络内核和图形客户端？

许多新手误以为 Mihomo 或 sing-box 是直接打开使用的桌面软件，实际上它们是负责解析配置、建立 TLS/QUIC 隧道与路由分流的**底层命令行引擎**；图形客户端（GUI）则负责提供开关按钮、订阅拉取与流量图表。因此，只要两款不同 GUI 使用同一个内核，它们在协议兼容性上就高度一致。

<DownloadCard client-id="${c.clientId}" />
`);
}

const protocolSpecs = [
  { slug: 'vless', name: 'VLESS', desc: 'XTLS 社区设计的轻量级无状态代理传输协议，放弃内置多余加密层而依赖外层 TLS/REALITY，当前被光速云、小明Cloud、一翻云、梯子云等广泛采用。' },
  { slug: 'vmess', name: 'VMess', desc: 'V2Ray 项目早期核心加密协议，强依赖客户端与服务器系统时间同步（误差需控制在 90 秒以内）。' },
  { slug: 'trojan', name: 'Trojan', desc: '通过模拟标准 HTTPS (TLS 443) 流量特征实现抗检测的代理协议，唯兔云、星岛梦、全球云等品牌资料中有标注采用。' },
  { slug: 'shadowsocks', name: 'Shadowsocks', desc: '经典的轻量级流加密/AEAD 代理协议，在全平台客户端及 2026-08-11 多个机场实测截图中仍高频出现，常配合专线隧道使用。' },
  { slug: 'hysteria2', name: 'Hysteria 2', desc: '基于 QUIC (UDP) 协议与暴力拥塞控制的高速传输协议，适合高丢包跨洋线路，已由 Mihomo、sing-box 及一翻云等服务支持。' },
  { slug: 'tuic', name: 'TUIC', desc: '基于 QUIC 的低握手开销多路复用代理协议，常见于 Mihomo、sing-box 及 Shadowrocket 等现代客户端。' },
  { slug: 'reality', name: 'REALITY', desc: 'XTLS 推出的无服务端自签证书伪装方案，直接借用真实第三方目标站 TLS 证书特征，需搭配 VLESS 与 Xray/Mihomo/sing-box 核心使用。' },
  { slug: 'anytls', name: 'AnyTLS', desc: '致力于缓解 TLS-in-TLS 指纹与嵌套特征的新型传输协议，在 Mihomo 核心、Clash Verge Rev 与光速云 2026-08-19 实测节点中已有出现。' }
];

for (const p of protocolSpecs) {
  writeMd(`protocols/${p.slug}.md`, `---
title: ${p.name} 网络协议解析与支持客户端列表
shortTitle: ${p.name} 协议
description: 详解 ${p.name} 协议原理、常见兼容网络内核（Mihomo / sing-box / Xray）及支持该协议的客户端与机场。
pageLayout: docs
dataStatus: verified
author: 客户端百科研究组
pubDate: 2026-11-26
updatedDate: 2026-11-26
verifiedAt: 2026-11-26
---

# ${p.name} 协议原理与客户端兼容性解析

<AnswerSummary
  title="${p.name} 核心特点"
  answer="${p.desc}"
  verifiedAt="2026-11-26"
/>

## 客户端协议支持矩阵

<ProtocolMatrix />
`);
}

// 5. 12 Dedicated Client Comparison Pages
const comparisons = [
  { slug: 'clash-verge-rev-vs-v2rayn', title: 'Clash Verge Rev 与 v2rayN 深度对比', a: 'clash-verge-rev', b: 'v2rayn', summary: '桌面端两大开源主力对决：Clash Verge Rev 基于 Tauri 与 Mihomo 主打 YAML 策略组与 Merge 覆写；v2rayN 基于 Xray/sing-box 多核心，擅长 VLESS-Reality 节点管理与多核切换。' },
  { slug: 'clash-verge-rev-vs-flclash', title: 'Clash Verge Rev 与 FlClash 深度对比', a: 'clash-verge-rev', b: 'flclash', summary: '同为 Mihomo 内核开源客户端：Clash Verge Rev 专精桌面端高级 Script/Merge 覆写与连接监控；FlClash 基于 Flutter 构建，额外覆盖 Android 并支持 WebDAV 同步，界面更极简。' },
  { slug: 'clash-verge-rev-vs-clash-nyanpasu', title: 'Clash Verge Rev 与 Clash Nyanpasu 对比', a: 'clash-verge-rev', b: 'clash-nyanpasu', summary: '同出 Tauri 桌面生态：Clash Verge Rev 社区规模与中文资料最广泛；Clash Nyanpasu 支持多内核切换（Mihomo / Clash RS）与链式覆写。' },
  { slug: 'clash-verge-rev-vs-clash-mi', title: 'Clash Verge Rev 与 Clash Mi 对比', a: 'clash-verge-rev', b: 'clash-mi', summary: '桌面全能型 vs 全平台轻量型：Clash Verge Rev 专注 Windows/macOS/Linux；Clash Mi 由 KaringX 打造，打通了包括 iOS App Store 在内的五大主流平台。' },
  { slug: 'v2rayng-vs-flclash', title: 'v2rayNG 与 FlClash 安卓端对比', a: 'v2rayng', b: 'flclash', summary: 'Android 两大高频开源端：v2rayNG 基于 Xray-core，极度省电轻量且跟进 VLESS 迅速；FlClash 基于 Mihomo，原生支持 Clash YAML 复杂策略组与桌面端一致体验。' },
  { slug: 'v2rayng-vs-hiddify', title: 'v2rayNG 与 Hiddify 对比', a: 'v2rayng', b: 'hiddify', summary: '单核心节点列表 vs 全平台自动分流：v2rayNG 偏极简手动选点；Hiddify 基于 sing-box 自动识别多种订阅格式并预设地区分流规则。' },
  { slug: 'shadowrocket-vs-stash', title: 'Shadowrocket 与 Stash 对比（iOS 必读）', a: 'shadowrocket', b: 'stash', summary: '苹果生态最常被比较的两款商业端：Shadowrocket 价格更低、协议兼容范围最广；Stash 原生直接兼容 Clash YAML 策略组并提供现代仪表盘与 Stoverride 覆写。' },
  { slug: 'shadowrocket-vs-quantumult-x', title: 'Shadowrocket 与 Quantumult X 对比', a: 'shadowrocket', b: 'quantumult-x', summary: '小火箭开箱即用适合 95% 机场用户；圈 X 强在 HTTP 重写（Rewrite）、MITM 抓包与 JS Task 定时脚本，但原生对部分新协议与 Clash 订阅需解析脚本。' },
  { slug: 'shadowrocket-vs-surge', title: 'Shadowrocket 与 Surge 对比', a: 'shadowrocket', b: 'surge', summary: '大众实用工具与开发者级网络工作台的定位分层：Shadowrocket 买断门槛低且全协议兼容；Surge 授权费用高昂，主打流量调试、Ponte 组网与旁路由网关。' },
  { slug: 'hiddify-vs-karing', title: 'Hiddify 与 Karing 对比', a: 'hiddify', b: 'karing', summary: '两款同基于 sing-box 的免费全平台客户端：Hiddify 主打自动选点与一键地区规则；Karing 在保留多订阅合并、iOS 免费下载与新手/进阶双视图方面表现突出。' },
  { slug: 'mihomo-vs-sing-box', title: 'Mihomo 与 sing-box 网络内核核心区别', a: 'mihomo', b: 'sing-box', summary: '决定现代客户端生态的两大开源引擎：Mihomo 延续并扩展 Clash YAML 与规则集标准；sing-box 采用统一 JSON 路由矩阵，以更低内存占用与多端官方客户端体系快速普及。' },
  { slug: 'custom-vs-third-party', title: '专属客户端与第三方通用客户端核心区别', a: 'clash-verge-rev', b: 'karing', summary: '机场专属客户端免去了导入订阅的门槛，但会锁定设备类型且无法上软路由；第三方通用客户端则赋予用户自由选端、审计开源代码与多机场切换的主动权。' }
];

for (const cmp of comparisons) {
  writeMd(`compare/clients/${cmp.slug}.md`, `---
title: ${cmp.title} — 客户端百科对比研究
shortTitle: ${cmp.title.replace(/深度对比|对比/, '')}
description: ${cmp.summary}
pageLayout: wiki
dataStatus: verified
author: 客户端百科研究组
pubDate: 2026-11-26
updatedDate: 2026-11-26
verifiedAt: 2026-11-26
---

# ${cmp.title}

<AnswerSummary
  title="对比核心结论"
  answer="${cmp.summary}"
  scope="对比基于双方公开项目资料与内核特性；未在统一可控测试机实测内存与吞吐前，不编造性能跑分排名。"
  verifiedAt="2026-11-26"
/>

## 一、核心参数并排对比

<ClientComparison default-a="${cmp.a}" default-b="${cmp.b}" locked />

## 二、适用人群与选择建议

- **优先选前者（${cmp.a}）的场景**：看重对应的核心生态、高级覆写能力或特定平台原生体验时。
- **优先选后者（${cmp.b}）的场景**：注重跨设备配置同步、全平台覆盖或不同订阅格式适配时。
- 如想自行对比其他软件组合，可前往 [客户端对比研究中心](/compare/clients/) 自由切换。
`);
}

console.log('Generated client pages, 6 OS hubs, 17 client category pages, cores, protocols, and 12 comparisons.');
