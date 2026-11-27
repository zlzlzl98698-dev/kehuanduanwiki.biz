# CLIENT-DATABASE.md — 软件实体数据库说明

数据源文件：`data/clients/clients.json`（共收录 **27** 个独立软件与内核实体）

## 1. 实体分类统计

- **图形客户端 (`gui-client`)**：19 款（包括 7 个核心专题集群：Clash Verge Rev、v2rayN、Shadowrocket、v2rayNG、FlClash、Hiddify、Karing；11 款通用/移动/桌面端；以及已停止维护归档实体 Clash for Windows）
- **OpenWrt 路由器插件 (`router-plugin`)**：4 款（OpenClash、PassWall2、Nikki、HomeProxy）
- **底层网络核心 (`core`)**：3 个（Mihomo、sing-box、Xray-core）

## 2. 核心字段规范

每个实体均包含 `clientId`、`entityType`、`name`、`englishName`、`aliases`、`slug`、`logo`（独立几何 SVG）、`developer`、`officialWebsite`、`repositoryUrl`、`officialDownloadUrl`、`license`、`sourceAvailability`、`maintenanceStatus`、`latestVerifiedVersion`、`releaseDate`、`operatingSystems`、`architectures`、`packageFormats`、`networkCore`、`supportedProtocols`、`configurationFormats`、`subscriptionSupport`、`tunSupport`、`dnsFeatures`、`routingFeatures`、`pricingModel`、`securityNotes`、`knownIssues`、`alternatives`、`compatibleBrands`、`sources`、`verifiedAt`、`updatedAt`。

## 3. 特别安全标注

- **Clash for Windows**：标记为 `archived`，不提供下载，仅保留实体用于警示假冒改包与引导迁移。
- **NekoBox for Android**：标记为 `limited`，重点提示官方声明维护资源有限及 Google Play 同名非官方控制风险。
- **Mihomo Party**：标记为 `limited`，提示核实项目维护状态与仓库迁移风险。
- **iOS 收费客户端**：Shadowrocket、Stash、Quantumult X 与 Surge 均明确标注商业付费/内购属性，不误标为免费软件。
