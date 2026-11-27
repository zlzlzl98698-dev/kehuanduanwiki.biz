---
title: "开源网络客户端完整清单"
shortTitle: "开源网络客户端完整清单"
description: "汇总 GPL-3.0 / MPL-2.0 / AGPL-3.0 协议下的全部活跃开源网络客户端与底层网络核心，含 GitHub Releases API 实测核实版本、代码仓库与防投毒提示。"
pageLayout: wiki
schemaType: CollectionPage
dataStatus: verified
author: 客户端百科研究组
pubDate: "2026-11-26"
updatedDate: "2026-11-26"
verifiedAt: "2026-11-26"
primaryKeyword: "开源代理客户端"
faq:
  - q: "为什么客户端百科把“开源（Open Source）”列为选择代理客户端的第一优先级标准？"
    a: "因为代理客户端运行在系统网络最关键节点上甚至具备虚拟网卡/系统扩展全流量权限。采用 GPL-3.0、MPL-2.0 或 AGPL-3.0 开源许可的项目，其所有网络请求逻辑、DNS 处理与本地服务行为都在 GitHub 公开接受全球开发者审计，彻底消除暗箱统计用户日志或恶意后门担忧。"
  - q: "目前通过 GitHub Releases API 实时核验过的活跃开源客户端与核心一共有多少款？"
    a: "截至 2026-11-26 最新构建验证，站内共计实测同步了 17 个活跃开源软件与底层核心精确版本号（见下表，包括 Clash Verge Rev v2.5.10、v2rayN 7.25.6、v2rayNG 2.3.15、FlClash v0.9.5、Hiddify v5.9.15、Karing v1.2.26.2934、Clash Mi v1.0.33.1905、CMA v2.11.37、OpenClash v0.48.002、Nikki v1.26.2 及三大内核 Mihomo/sing-box/Xray-core）。"
  - q: "既然开源软件在 GitHub 公开源码，为什么还会爆出 NekoBox / Mihomo Party 的警示提示？"
    a: "请注意区分“源码开源”和“应用商店/仓库发行归属”：1）NekoBox 虽然代码仓库开源，但原作者资源有限且已发出正式安全告警提示“Google Play 商店同名 NekoBox 已非官方控制”；2）Mihomo Party 则因为项目经历过名称及仓库维护变动，下载前务必重新核查官方仓库当前可信归属。"
  - q: "用开源客户端配合第三方机场订阅，需要额外向客户端作者付费吗？"
    a: "绝对不需要！下方列表中的活跃开源客户端与网络核心全部向个人免费开放下载使用（部分在海外区 App Store 同步发行的 iOS 版本如 Karing、Clash Mi、Hiddify 同样也是免费下载）。一切号称要卖“Clash Verge Rev 付费激活码”的网站全是骗子！"
---

# 开源网络客户端与底层内核完整核实清单

<AnswerSummary
  title="开源软件安全铁律：源码可审、官方免费、直达 GitHub Releases 验证版本"
  answer="汇总基于 GPL-3.0、MPL-2.0 与 AGPL-3.0 等开源协议构建的代理客户端与三大网络核心（Mihomo / sing-box / Xray-core）。客户端程序本身全数免费且代码接受公共审计，绝不会借客户端售卖节点或暗藏商业遥测。截至 2026-11-26，共有 17 个开源项目经由 GitHub Releases API 实时核对验证，下载安装请严格认准作者真实仓库，同时避开已停更归档的 Clash for Windows 与 Google Play 第三方管控版 NekoBox。"
  scope="所属体系：客户端百科软件研究架构；版本日志详见 /versions/ 与 reports/version-sync.log。"
  status="Open-Source Registry"
  verifiedAt="2026-11-26"
/>

## 一、经 GitHub Releases API 核实版本的开源软件与内核全表

| 软件 / 核心名称 | 实体类型 | 开源许可证 | 核实最新版本（发布日期） | 核心架构 / 平台 | 维护状态 |
|---|---|---|---|---|---|
| **[Clash Verge Rev](/clients/clash-verge-rev/)** | GUI 桌面端 | GPL-3.0 | `v2.5.10` (`2026-11-03`) | Mihomo · Win / Mac / Linux | **活跃维护** |
| **[v2rayN](/clients/v2rayn/)** | GUI 桌面端 | GPL-3.0 | `7.25.6` (`2026-10-11`) | 多核 · Win / Mac / Linux | **活跃维护** |
| **[v2rayNG](/clients/v2rayng/)** | GUI 移动端 | GPL-3.0 | `2.3.15` (`2026-11-01`) | Xray-core · Android | **活跃维护** |
| **[FlClash](/clients/flclash/)** | 全平台端 | GPL-3.0 | `v0.9.5` (`2026-11-26`) | Mihomo · Win/Mac/Linux/Android | **活跃维护** |
| **[Hiddify](/clients/hiddify/)** | 全平台端 | GPL-3.0 | `v5.9.15` (`2026-11-19`) | sing-box · 全五端含 iOS | **活跃维护** |
| **[Karing](/clients/karing/)** | 全平台端 | GPL-3.0 | `v1.2.26.2934` (`2026-11-19`) | sing-box · 全六端含 tvOS | **活跃维护** |
| **[Clash Mi](/clients/clash-mi/)** | 全平台端 | GPL-3.0 | `v1.0.33.1905` (`2026-11-22`) | Mihomo · 全五端含 iOS | **活跃维护** |
| **[Clash Meta for Android](/clients/clash-meta-for-android/)** | GUI 移动端 | GPL-3.0 | `v2.11.37` (`2026-11-11`) | Mihomo · Android | **活跃维护** |
| **[Clash Nyanpasu](/clients/clash-nyanpasu/)** | GUI 桌面端 | GPL-3.0 | `v2.0.1` (`2026-10-31`) | Mihomo / Clash RS · 桌面三端 | **活跃维护** |
| **[v2rayA](/clients/v2raya/)** | Web 控制台 | AGPL-3.0 | `v2.5.16` (`2026-11-18`) | Xray / v2ray · Linux / Docker | **活跃维护** |
| **[OpenClash](/clients/openclash/)** | 路由插件 | GPL-3.0 | `v0.48.002` (`2026-10-12`) | Mihomo · OpenWrt | **活跃维护** |
| **[Nikki](/clients/nikki/)** | 路由插件 | GPL-3.0 | `v1.26.2` (`2026-10-10`) | Mihomo · OpenWrt 24.10+ | **活跃（硬求 24.10+）** |
| **[Mihomo Party](/clients/mihomo-party/)** | GUI 桌面端 | 开源变动 | `v2.0.5` (`2026-11-20`) | Mihomo · Win / Mac / Linux | **⚠️ 维护受限（查归属）** |
| **[NekoBox for Android](/clients/nekobox/)** | GUI 移动端 | GPL-3.0 | `1.4.2` (`2026-02-09`) | sing-box · Android | **⚠️ 维护有限 + Play 警告** |
| **[Mihomo](/cores/mihomo)** | 底层内核 | GPL-3.0 | `v1.19.34` (`2026-11-11`) | 全平台核心引擎 | **活跃核心** |
| **[sing-box](/cores/sing-box)** | 内核 / 官方端 | GPL-3.0 | `v1.14.4` (`2026-10-24`) | 全平台核心 + SFI/SFA/SFM | **活跃核心** |
| **[Xray-core](/cores/xray-core)** | 底层内核 | MPL-2.0 | `v26.11.9` (`2026-11-09`) | 全平台核心引擎 | **活跃核心** |

## 二、客户端目录交互筛选（全部收录实体实时过滤）

<ClientDirectory />

## 三、深度延伸阅读

<RelatedDocs :links="[
  { title: '官方软件下载中心', href: '/downloads/', desc: '核实 GitHub Releases 与官方商店分发渠道' },
  { title: '软件版本实时更新库', href: '/versions/', desc: '查对 17 项最新 API 拉取版本号与变更日志记录' },
  { title: '客户端横向对比研究中心', href: '/compare/clients/', desc: '12 组主流客户端与核心深度对比' },
  { title: '非官方下载与修改版安全风险', href: '/risks/unofficial-downloads', desc: '如何避免网盘改包与恶意后门' }
]" />

## 四、常见问题（FAQ）

### 为什么客户端百科把“开源（Open Source）”列为选择代理客户端的第一优先级标准？
软件拥有全系统网络控制权，开源项目代码全盘透明接受审计，不会悄悄夹带木马、广告或盗取本地配置文件。

### 目前通过 GitHub Releases API 实时核验过的活跃开源客户端与核心一共有多少款？
共 17 个活跃项目于 2026-11-26 由构建检测接口直接确认最新版本与发布日期（另 PassWall2 / HomeProxy 等以官方源/ImmortalWrt 维护为准）。

### 既然开源软件在 GitHub 公开源码，为什么还会爆出 NekoBox / Mihomo Party 的警示提示？
开源只保证作者仓库源程序安全；不法分子或第三方经常抢占非官方应用商店或搜索引擎做二次篡改重打包（如 Google Play 同名 NekoBox 警告与假 CFW 汉化站）。

### 用开源客户端配合第三方机场订阅，需要额外向客户端作者付费吗？
完全免费！任何在第三方网站以收费激活码形式出售 Clash Verge Rev 或 v2rayN 的行为均为欺诈陷阱。
