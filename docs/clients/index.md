---
title: "代理客户端软件百科全库 — 全平台官方下载与评测总览"
shortTitle: "客户端总库"
description: "全站核心软件知识中心：完整收录 Clash Verge Rev、v2rayN、Shadowrocket、v2rayNG、FlClash、Hiddify、Karing、Mihomo、sing-box 与 OpenClash 等 27 个实体档案、官方版本与兼容性矩阵。"
pageLayout: directory
schemaType: CollectionPage
dataStatus: verified
author: 客户端百科研究组
pubDate: "2026-11-26"
updatedDate: "2026-11-26"
verifiedAt: "2026-11-26"
primaryKeyword: "代理客户端推荐"
faq:
  - q: "网络代理客户端和机场订阅服务之间是什么关系？"
    a: "客户端只是安装在你电脑、手机或路由器上的本地流量转发软件（类似浏览器或播放器），本身不包含任何跨境线路与节点；你必须导入兼容的订阅配置文件（或登录服务商提供的专属客户端）后，客户端才能按照分流规则连接远程节点。"
  - q: "Clash for Windows 停更以后，Windows 和 macOS 应该优先换用哪款客户端？"
    a: "优先推荐迁移至活跃维护的开源客户端：桌面端首选 Clash Verge Rev（基于 Tauri 与 Mihomo 内核，支持配置覆写与 TUN），追求简洁跨平台体验可选 FlClash，习惯 Xray/sing-box 多核心管理则可选 v2rayN。"
  - q: "iOS 苹果端软件（Shadowrocket / Stash / 圈 X / Surge）全部都是免费的吗？"
    a: "不是。Shadowrocket（小火箭）、Stash 和 Quantumult X（圈 X）在美国等海外区 App Store 均属于商业付费买断应用，Surge 5 则包含高额应用内购授权；如果你需要合法免费下载的 iOS 客户端，可评估 Karing、Clash Mi、Hiddify 或 Streisand（仍需海外区 Apple ID）。"
  - q: "Mihomo、sing-box 和 Clash Verge Rev、FlClash 有什么本质区别？"
    a: "Mihomo（原 Clash.Meta）、sing-box 和 Xray-core 是没有传统窗口界面的底层“网络内核”；而 Clash Verge Rev、FlClash、v2rayN、Hiddify、Karing 则是套在内核外层的“图形界面客户端（GUI）”。同一内核下的不同 GUI 在协议支持能力上高度接近，差异主要在于界面交互、脚本覆写和跨端同步。"
  - q: "为什么有些机场下载了客户端却提示“订阅内容为空”或不支持 VLESS/Hysteria2？"
    a: "最常见原因是客户端版本过旧或使用了已停更内核（如老版 Clash for Windows 或早期 Clash for Android），其内核无法解析 VLESS、REALITY、Hysteria2 或 AnyTLS 节点字段，导致节点被直接过滤。升级到内置 Mihomo 或 sing-box 核心的现代客户端即可解决。"
  - q: "OpenWrt 软路由安装 Nikki、OpenClash、PassWall2、HomeProxy 时要注意什么？"
    a: "安装前必须核对路由器固件版本、CPU 架构（x86_64 / aarch64 等）、可用内存/闪存空间及防火墙架构。例如 Nikki 明确要求 OpenWrt 24.10 及以上版本（基于 firewall4 nftables），且低内存硬路由运行大型规则集易触发内存溢出。"
  - q: "为什么严禁使用网上搜索到的“汉化版/内置免费节点版”和 Google Play 版 NekoBox？"
    a: "第三方二次打包软件极易被植入恶意远控或订阅窃取代码；同时 NekoBox 官方项目在 GitHub 明确警告 Google Play 上的同名 NekoBox 应用已被第三方控制且维护资源有限，务必仅从官方 GitHub Releases 核实安装。"
  - q: "如何判断自己该用通用第三方客户端，还是机场自研专属客户端？"
    a: "如果你需要 OpenWrt 软路由全局接管、自定义分流规则（如把 ChatGPT 单独分流至美国节点）、或同时管理多家备用机场，必须选第三方通用客户端；如果仅在单台电脑/手机上偶尔使用且不想学配置，才考虑官方专属客户端。"
  - q: "Windows 下为什么推荐优先看 Clash Verge Rev 而不是 Mihomo Party？"
    a: "虽然两者均使用 Mihomo 内核，但按项目最新审计记录，Clash Verge Rev 与 v2rayN、FlClash、Hiddify、Karing、Clash Mi 均有明确稳定的跨平台项目资料；而 Mihomo Party 存在维护状态与仓库演进变动需单独核实，不宜未经确认直接作为新装首选。"
  - q: "Android 手机在 GitHub 下载 APK 时，arm64-v8a、armeabi-v7a 和 universal 有什么区别？"
    a: "2018 年后上市的主流安卓手机均采用 64 位 ARM 处理器，选择体积更小、性能完整的 arm64-v8a 即可；仅极少数早期老旧手机或百元机顶盒才需要 32 位 armeabi-v7a；universal 包同时塞入多种架构，体积翻倍但不会认错架构。"
---

# 代理客户端软件百科全库（27 个软件与核心实体档案）

<AnswerSummary
  title="什么是网络代理客户端？如何一步选对？"
  answer="网络代理客户端是运行在用户终端设备上的流量调度与协议加密软件，负责把本地网络请求按照分流规则通过 Shadowsocks、VMess、VLESS、Trojan、Hysteria2 等协议转发到远程节点。按平台快捷选型：Windows / macOS 桌面首选 Clash Verge Rev、FlClash 或 v2rayN；Android 安卓首选 FlClash、v2rayNG、Clash Meta for Android 或 Karing；iOS / iPadOS 付费首选 Shadowrocket / Stash，免费可选 Karing / Clash Mi；Linux 无头服务器可选 v2rayA；OpenWrt 软路由按固件版本可选 OpenClash、PassWall2、Nikki 或 HomeProxy。"
  scope="本站严格区分“图形客户端应用”、“网络内核（Mihomo / sing-box / Xray-core）”与“机场服务商”；所有开源版本均由 scripts/check-versions.mjs 对接 GitHub Releases 核实，绝不收录未知修改版或非官方网盘包。"
  status="Verified Software Encyclopedia"
  verifiedAt="2026-11-26"
/>

## 一、按操作系统进入平台百科（六大系统）

不同操作系统的权限机制、安装包架构和商店政策差异极大。点击下方系统页签即可查看对应平台已收录软件，并一键进入平台专篇指南：

<PlatformSelector />

## 二、客户端软件与核心交互检索目录（27 个实体）

支持按软件名称、中文别名（小火箭 / 圈 X / CFW）、操作系统、CPU 架构、内核、维护状态及收费模式实时筛选：

<ClientDirectory />

## 三、全站 27 个软件与核心实体静态档案总表

为确保在无脚本环境及搜索引擎中完整呈现全部 27 个实体的最新核实状态，下表汇总了截至 `2026-11-26` 的版本、底层内核与维护状态：

| 软件 / 核心名称 | 实体类型 | 支持操作系统 | 底层网络内核 | 收费与开源属性 | 已核实版本（发布日期） | 维护与安全状态 | 百科与下载入口 |
|---|---|---|---|---|---|---|---|
| **Clash Verge Rev** | 图形客户端 | Windows / macOS / Linux | Mihomo | 免费开源 (GPL-3.0) | `v2.5.10` (2026-11-03) | 活跃维护 | [百科](/clients/clash-verge-rev/) · [下载](/clients/clash-verge-rev/download) |
| **v2rayN** | 图形客户端 | Windows / macOS / Linux | Xray / sing-box / Mihomo | 免费开源 (GPL-3.0) | `7.25.6` (2026-10-11) | 活跃维护 | [百科](/clients/v2rayn/) · [下载](/clients/v2rayn/download) |
| **v2rayNG** | 图形客户端 | Android | Xray-core | 免费开源 (GPL-3.0) | `2.3.15` (2026-11-01) | 活跃维护 | [百科](/clients/v2rayng/) · [下载](/clients/v2rayng/download) |
| **Shadowrocket** | 图形客户端 | iOS / iPadOS / M芯片Mac | 自研引擎 | 商业付费买断 | 待商店人工核实 | 活跃维护（非国区商店） | [百科](/clients/shadowrocket/) · [入口](/clients/shadowrocket/download) |
| **FlClash** | 图形客户端 | Win / Android / macOS / Linux | Mihomo | 免费开源 (GPL-3.0) | `v0.9.5` (2026-11-26) | 活跃维护 | [百科](/clients/flclash/) · [下载](/clients/flclash/download) |
| **Hiddify** | 图形客户端 | Win / Android / iOS / macOS / Linux | sing-box | 免费开源 (GPL-3.0) | `v5.9.15` (2026-11-19) | 活跃维护 | [百科](/clients/hiddify/) · [下载](/clients/hiddify/download) |
| **Karing** | 图形客户端 | Win / Android / iOS / macOS / Linux / tvOS | sing-box | 免费开源 (GPL-3.0) | `v1.2.26.2934` (2026-11-19) | 活跃维护（含iOS免费） | [百科](/clients/karing/) · [下载](/clients/karing/download) |
| **Clash Mi** | 图形客户端 | Win / Android / iOS / macOS / Linux | Mihomo | 免费开源 (GPL-3.0) | `v1.0.33.1905` (2026-11-22) | 活跃维护（含iOS免费） | [百科](/clients/clash-mi/) · [下载](/clients/clash-mi/download) |
| **Clash Nyanpasu** | 图形客户端 | Windows / macOS / Linux | Mihomo / Clash RS | 免费开源 (GPL-3.0) | `v2.0.1` (2026-10-31) | 活跃维护 | [百科](/clients/clash-nyanpasu/) · [下载](/clients/clash-nyanpasu/download) |
| **Mihomo Party** | 图形客户端 | Windows / macOS / Linux | Mihomo | 开源 (仓库变动需核) | `v2.0.5` (2026-11-20) | **维护受限（需核实归属）** | [百科](/clients/mihomo-party/) · [下载](/clients/mihomo-party/download) |
| **Clash Meta for Android** | 图形客户端 | Android | Mihomo | 免费开源 (GPL-3.0) | `v2.11.37` (2026-11-11) | 活跃维护（区分停更CFA） | [百科](/clients/clash-meta-for-android/) · [下载](/clients/clash-meta-for-android/download) |
| **NekoBox for Android** | 图形客户端 | Android | sing-box | 免费开源 (GPL-3.0) | `1.4.2` (2026-02-09) | **维护有限 + Play店警告** | [百科](/clients/nekobox/) · [下载](/clients/nekobox/download) |
| **Stash** | 图形客户端 | iOS / iPadOS / macOS / tvOS | 兼容 Clash 引擎 | 商业付费买断 | 待商店人工核实 | 活跃维护 | [百科](/clients/stash/) · [入口](/clients/stash/download) |
| **Quantumult X** | 图形客户端 | iOS / iPadOS / M芯片Mac | 自研引擎 | 商业付费买断 | 待商店人工核实 | 活跃维护 | [百科](/clients/quantumult-x/) · [入口](/clients/quantumult-x/download) |
| **Surge (Surge 5 / Mac)** | 图形客户端 | iOS / iPadOS / macOS / tvOS | 自研调试引擎 | 商业订阅/买断 | 待商店官网核实 | 活跃维护（高阶付费） | [百科](/clients/surge/) · [入口](/clients/surge/download) |
| **Streisand** | 图形客户端 | iOS / iPadOS / M芯片Mac | Xray/sing-box 兼容 | App Store 免费基础版 | 待商店人工核实 | 活跃维护 | [百科](/clients/streisand/) · [入口](/clients/streisand/download) |
| **Potatso** | 图形客户端 | iOS / iPadOS | 传统轻量引擎 | 免费/内购 | 待商店人工核实 | **维护有限（缺VLESS）** | [百科](/clients/potatso/) · [入口](/clients/potatso/download) |
| **OneClick** | 图形客户端 | iOS / iPadOS / Android | 基础核心 | 免费下载 | 待商店人工核实 | 维护有限（缺新协议） | [百科](/clients/oneclick/) · [入口](/clients/oneclick/download) |
| **v2rayA** | Web 代理端 | Linux / OpenWrt / Docker | Xray / v2ray-core | 免费开源 (AGPL-3.0) | `v2.5.16` (2026-11-18) | 活跃维护（适合无头主机） | [百科](/clients/v2raya/) · [下载](/clients/v2raya/download) |
| **OpenClash** | 路由器插件 | OpenWrt | Mihomo | 免费开源 (GPL-3.0) | `v0.48.002` (2026-10-12) | 活跃维护 | [百科](/clients/openclash/) · [下载](/clients/openclash/download) |
| **PassWall2** | 路由器插件 | OpenWrt | Xray-core / sing-box | 免费开源 (GPL-3.0) | 待核实 (API 404) | 活跃维护 | [百科](/clients/passwall2/) · [下载](/clients/passwall2/download) |
| **Nikki** | 路由器插件 | OpenWrt (24.10+) | Mihomo | 免费开源 (GPL-3.0) | `v1.26.2` (2026-10-10) | **活跃（硬性要求 24.10+）** | [百科](/clients/nikki/) · [下载](/clients/nikki/download) |
| **HomeProxy** | 路由器插件 | OpenWrt / ImmortalWrt | sing-box | 免费开源 (GPL-2/3) | 待核实 (API 404) | 活跃维护（需 fw4） | [百科](/clients/homeproxy/) · [下载](/clients/homeproxy/download) |
| **Clash for Windows** | 图形客户端 | Windows / macOS (历史) | 旧版 Clash 内核 | 已停止维护 | 0.20.x 系列（2023停更） | **已停更高危（立即迁移）** | [安全归档](/clients/clash-for-windows/) |
| **Mihomo** | 网络内核 | 全桌面 / Android / 软路由 | 自身即内核 | 免费开源 (GPL-3.0) | `v1.19.34` (2026-11-11) | 活跃内核 | [内核文档](/cores/mihomo) |
| **sing-box** | 网络内核/官方端 | 全桌面 / SFA / SFI / SFM | 自身即内核 | 免费开源 (GPL-3.0) | `v1.14.4` (2026-10-24) | 活跃内核与官方客户端 | [内核文档](/cores/sing-box) |
| **Xray-core** | 网络内核 | 全桌面 / 路由内核组件 | 自身即内核 | 免费开源 (MPL-2.0) | `v26.11.9` (2026-11-09) | 活跃内核 | [内核文档](/cores/xray-core) |

## 四、客户端与订阅服务、网络内核的层级分工

很多初次接触代理工具的用户会把“买机场”、“下 Clash”和“配置 Mihomo”混为一谈。为了彻底理解后续所有教程与排障，必须明确以下四层架构分工：

1. **网络协议（Protocol）**：定义数据包如何封装与伪装的通信语言，常见包括 [VLESS](/protocols/vless)、[REALITY](/protocols/reality)、[Trojan](/protocols/trojan)、[Shadowsocks](/protocols/shadowsocks)、[Hysteria2](/protocols/hysteria2)、[TUIC](/protocols/tuic)、[VMess](/protocols/vmess) 与 [AnyTLS](/protocols/anytls)。
2. **网络内核（Core）**：实际在后台执行加密握手与分流路由的命令行引擎。目前生态三大支柱分别是 [Mihomo（原 Clash.Meta）](/cores/mihomo)、[sing-box](/cores/sing-box) 与 [Xray-core](/cores/xray-core)。两者详细差异见 [Mihomo vs sing-box 核心区别](/compare/clients/mihomo-vs-sing-box)。
3. **图形客户端（GUI Client）**：包装在网络内核之上的可视化窗口软件，提供按钮开关、节点测速面板、订阅自动更新、规则编辑器与系统代理/TUN 一键托管。
4. **机场服务商与订阅（Service & Subscription）**：提供远程服务器节点与账号配额的服务商（参见 [32 家机场品牌库](/brands/)）。客户端本身**不包含**节点，必须配合兼容订阅配置或登录专属端才能连接外网。

## 五、七大核心客户端专题集群与六大平台重点

本站为使用频率最高的七大主力软件建设了包含主档案、下载源、分系统指南、功能拆解、版本史、兼容矩阵、故障排查与替代方案在内的完整子专题集群：

- **[Clash Verge Rev 专题](/clients/clash-verge-rev/)**：Windows/macOS/Linux 桌面端承接原 CFW 用户的主力选择，强项在于可视化策略组测速与 `Merge / Script` 订阅覆写（[官方下载](/clients/clash-verge-rev/download) · [Windows 指南](/clients/clash-verge-rev/windows) · [macOS 指南](/clients/clash-verge-rev/macos)）。
- **[v2rayN 专题](/clients/v2rayn/)**：2dust 长期维护的多核心桌面端，原生调度 Xray-core、sing-box 与 Mihomo，擅长 VLESS-Reality 节点管理（[官方下载](/clients/v2rayn/download)）。
- **[Shadowrocket（小火箭）专题](/clients/shadowrocket/)**：iOS 生态普及率最高的买断制付费工具，几乎所有第三方订阅机场均提供专属或兼容导入（[官方商店入口](/clients/shadowrocket/download)）。
- **[v2rayNG 专题](/clients/v2rayng/)**：Android 平台最经典的轻量开源 Xray 客户端，省电且协议跟进迅速，但不原生解析复杂 Clash YAML 策略组（[官方下载](/clients/v2rayng/download)）。
- **[FlClash 专题](/clients/flclash/)**：基于 Flutter 与 Mihomo 打造，Windows/Android/macOS/Linux 界面统一并支持 WebDAV 同步（[官方下载](/clients/flclash/download)）。
- **[Hiddify 专题](/clients/hiddify/)**：基于 sing-box 的全平台开源端，支持桌面端及 iOS/Android，自动识别多种订阅格式并预设地区分流（[官方下载](/clients/hiddify/download)）。
- **[Karing 专题](/clients/karing/)**：基于 sing-box 核心，突出 iOS App Store 免费可用、支持多订阅合并以及新手/进阶双视图切换（[官方下载](/clients/karing/download)）。

## 六、协议兼容性、订阅格式与常见配置错误

1. **订阅格式不能混粘**：拿到 Clash YAML 链接却贴进原版 v2rayNG 会无法解析；拿到 Base64 节点列表链接却贴进原生只吃 Clash YAML 的旧端同样会报空。`Hiddify`、`Karing`、`Shadowrocket` 与 `v2rayN` 在跨格式容错上相对更宽松，但仍推荐用服务商对应格式接口。
2. **常见配置错误 TOP 4**：
   - 把“系统代理”和“全局模式”概念混淆，误开全局导致国内访问极慢；
   - macOS 下载了错误的芯片架构包（Apple M 系列却装了 Intel `x64`）或未核实安全性打开提示；
   - Windows 开启 TUN 模式前未在 Clash Verge Rev 中点击安装 `Service Mode`；
   - OpenWrt 固件在仅 64MB/128MB 内存的硬路由上强行开启带超大 GeoSite 的 OpenClash 引发死机重启。

## 七、官方安装包来源与防投毒安全守则

1. **绝不通过搜索引擎竞价广告下载代理软件**：大量仿冒拼音域名站通过买量分发携带木马或剪贴板劫持病毒的安装包。全部正版渠道请统一从 [官方软件下载中心](/downloads/) 核对跳转。
2. **App Store 与 Google Play 核实规则**：购买 iOS 付费应用时核实官方应用 ID（如 Shadowrocket `932747118`、Stash `1596063349`、Quantumult X `1443988620`、Surge 5 `1442620678`），切勿登录来源不明的共享 Apple ID；Android 避开 Google Play 上已被第三方控制的同名 NekoBox。
3. **远离停更客户端**：及时按照 [停更客户端安全迁移指南](/guides/migration) 将 Clash for Windows 与老旧 CFA 迁移至活跃开源维护端。

## 八、软件分类、对比与相关教程索引

<RelatedDocs :links="[
  { title: '官方软件下载中心', href: '/downloads/', desc: '按平台、架构、开源与状态筛选官方正版入口' },
  { title: '软件版本更新库', href: '/versions/', desc: '17 个开源项目 GitHub Releases API 实测核实记录' },
  { title: '客户端兼容性数据库', href: '/compatibility/', desc: '系统 × 协议 × 功能 × 32家机场兼容查询' },
  { title: '客户端对比研究中心', href: '/compare/clients/', desc: '12 组热门软件与核心深度对比及自由选配对比器' },
  { title: '六大操作系统专题总览', href: '/clients/windows/', desc: 'Windows / Android / iOS / macOS / Linux / OpenWrt' },
  { title: '第三方通用 vs 专属客户端', href: '/clients/third-party', desc: '对比两种客户端供给模式的自由度与门槛' },
  { title: '客户端安装与订阅教程', href: '/guides/subscription', desc: '订阅导入、系统代理、TUN 与 DNS 配置详解' },
  { title: '故障排查与安全警示', href: '/troubleshooting/', desc: '订阅失败、空节点、端口冲突与停更风险处理' }
]" />

## 九、常见问题（FAQ）

### 网络代理客户端和机场订阅服务之间是什么关系？
客户端只是安装在你电脑、手机或路由器上的本地流量转发软件（类似浏览器或播放器），本身不包含任何跨境线路与节点；你必须导入兼容的订阅配置文件（或登录服务商提供的专属客户端）后，客户端才能按照分流规则连接远程节点。

### Clash for Windows 停更以后，Windows 和 macOS 应该优先换用哪款客户端？
优先推荐迁移至活跃维护的开源客户端：桌面端首选 Clash Verge Rev（基于 Tauri 与 Mihomo 内核，支持配置覆写与 TUN），追求简洁跨平台体验可选 FlClash，习惯 Xray/sing-box 多核心管理则可选 v2rayN。

### iOS 苹果端软件（Shadowrocket / Stash / 圈 X / Surge）全部都是免费的吗？
不是。Shadowrocket（小火箭）、Stash 和 Quantumult X（圈 X）在美国等海外区 App Store 均属于商业付费买断应用，Surge 5 则包含高额应用内购授权；如果你需要合法免费下载的 iOS 客户端，可评估 Karing、Clash Mi、Hiddify 或 Streisand（仍需海外区 Apple ID）。

### Mihomo、sing-box 和 Clash Verge Rev、FlClash 有什么本质区别？
Mihomo（原 Clash.Meta）、sing-box 和 Xray-core 是没有传统窗口界面的底层“网络内核”；而 Clash Verge Rev、FlClash、v2rayN、Hiddify、Karing 则是套在内核外层的“图形界面客户端（GUI）”。同一内核下的不同 GUI 在协议支持能力上高度接近，差异主要在于界面交互、脚本覆写和跨端同步。

### 为什么有些机场下载了客户端却提示“订阅内容为空”或不支持 VLESS/Hysteria2？
最常见原因是客户端版本过旧或使用了已停更内核（如老版 Clash for Windows 或早期 Clash for Android），其内核无法解析 VLESS、REALITY、Hysteria2 或 AnyTLS 节点字段，导致节点被直接过滤。升级到内置 Mihomo 或 sing-box 核心的现代客户端即可解决。

### OpenWrt 软路由安装 Nikki、OpenClash、PassWall2、HomeProxy 时要注意什么？
安装前必须核对路由器固件版本、CPU 架构（x86_64 / aarch64 等）、可用内存/闪存空间及防火墙架构。例如 Nikki 明确要求 OpenWrt 24.10 及以上版本（基于 firewall4 nftables），且低内存硬路由运行大型规则集易触发内存溢出。

### 为什么严禁使用网上搜索到的“汉化版/内置免费节点版”和 Google Play 版 NekoBox？
第三方二次打包软件极易被植入恶意远控或订阅窃取代码；同时 NekoBox 官方项目在 GitHub 明确警告 Google Play 上的同名 NekoBox 应用已被第三方控制且维护资源有限，务必仅从官方 GitHub Releases 核实安装。

### 如何判断自己该用通用第三方客户端，还是机场自研专属客户端？
如果你需要 OpenWrt 软路由全局接管、自定义分流规则（如把 ChatGPT 单独分流至美国节点）、或同时管理多家备用机场，必须选第三方通用客户端；如果仅在单台电脑/手机上偶尔使用且不想学配置，才考虑官方专属客户端。

### Windows 下为什么推荐优先看 Clash Verge Rev 而不是 Mihomo Party？
虽然两者均使用 Mihomo 内核，但按项目最新审计记录，Clash Verge Rev 与 v2rayN、FlClash、Hiddify、Karing、Clash Mi 均有明确稳定的跨平台项目资料；而 Mihomo Party 存在维护状态与仓库演进变动需单独核实，不宜未经确认直接作为新装首选。

### Android 手机在 GitHub 下载 APK 时，arm64-v8a、armeabi-v7a 和 universal 有什么区别？
2018 年后上市的主流安卓手机均采用 64 位 ARM 处理器，选择体积更小、性能完整的 arm64-v8a 即可；仅极少数早期老旧手机或百元机顶盒才需要 32 位 armeabi-v7a；universal 包同时塞入多种架构，体积翻倍但不会认错架构。
