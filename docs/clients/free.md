---
title: "免费开源与免费下载客户端汇总"
shortTitle: "免费客户端清单"
description: "梳理全平台完全免费的代理软件清单：涵盖 GitHub 开源桌面/安卓/软路由免费客户端，及苹果非国区商店内合法免费获取的 Karing、Clash Mi、Hiddify 与 Streisand。"
pageLayout: wiki
schemaType: CollectionPage
dataStatus: verified
author: 客户端百科研究组
pubDate: "2026-11-26"
updatedDate: "2026-11-26"
verifiedAt: "2026-11-26"
primaryKeyword: "免费代理客户端"
faq:
  - q: "“免费客户端软件”是不是装上去不用买机场套餐自己就能直接连出国？"
    a: "千万区分开！客户端只是本地“网络流量播放器”，里面没有任何付费线路与节点服务器。免费客户端指的是软件安装程序零费用且开源无内购广告；想要跨海连通，依然需要自行导入合规机场的订阅配置或自建服务器节点。"
  - q: "Windows、macOS、Android 与 Linux 上完全免费的顶尖开源端各自选哪几个？"
    a: "这些系统下所有顶级主力工具全都是 100% 免费开源（GPL-3.0）：桌面端用 Clash Verge Rev (v2.5.10)、v2rayN (7.25.6)、FlClash (v0.9.5)；安卓手机用 FlClash、v2rayNG (2.3.15)、Clash Meta for Android (v2.11.37)、Karing；Linux 无桌面 / OpenWrt 软路由 用 v2rayA、OpenClash、PassWall2、Nikki。"
  - q: "iPhone / iPad 不买 ¥18–$2.99 的 Shadowrocket，难道一点免费好用的开源软件都没有吗？"
    a: "有的！ 只要准备一个不需要绑定信用卡也能免费注册的海外区 Apple ID，即可去 App Store 免费合法下载：[Karing](/clients/karing/)、[Clash Mi](/clients/clash-mi/)、[Hiddify](/clients/hiddify/) 与 [Streisand](/clients/streisand/)！它们支持全部 VLESS / Reality / Hysteria2 现代节点，不用花一分软件费。"
  - q: "网上搜出来的“免费汉化版 Shadowrocket 安卓破解端 / Potatso / OneClick”能不能下？"
    a: "一、Shadowrocket 从来没有官方 Android 版本，网上传的安卓版小火箭百分百是挂羊头卖狗肉的假端或广告流氓壳！二、Potatso 与 OneClick 虽然在苹果商店有免费基础档，但因为长期维护有限且缺失 VLESS/Hy2 新协议，实用度已经大幅落后于现代免费的 Karing 和 Clash Mi。"
---

# 免费开源与正规免费下载客户端全平台汇总

<AnswerSummary
  title="软件花 0 元也能全端齐备：桌面安卓全开源，苹果也有海外免费合规端"
  answer="“软件端本身零付费”在当前所有主流系统均完全可实现：Windows / macOS / Linux / Android / OpenWrt 五大平台的主力软件（Clash Verge Rev、FlClash、v2rayN、v2rayNG、Clash Meta for Android、v2rayA、OpenClash、Nikki）100% 免费开源；iOS / iPadOS 同样可在海外区商店免费合法获取支持全协议的 Karing、Clash Mi、Hiddify 与 Streisand（无需破解且无需共享黑号）。但请牢记：免费软件不含任何免费流量节点，并坚决拒绝“免费内置节点修改版”病毒。"
  scope="所属体系：客户端百科软件研究架构；严格区分“开源免费工具软件”与高风险“来路不明免费 VPN”。"
  status="Free & Open Software"
  verifiedAt="2026-11-26"
/>

## 一、六大系统“零软件花费”最强推荐组合清单

| 目标使用系统 | 推荐免费软件方案 | 是否公开源码 | 获取来源唯一可信方式 |
|---|---|---|---|
| **Windows 10/11** | [Clash Verge Rev](/clients/clash-verge-rev/) / [v2rayN](/clients/v2rayn/) / [FlClash](/clients/flclash/) | 是 (GPL-3.0) | 官方 GitHub Releases 核对架构下载 |
| **macOS (M芯片 / Intel)** | [Clash Verge Rev](/clients/clash-verge-rev/macos) / [FlClash](/clients/flclash/macos) / [Karing](/clients/karing/macos) | 是 (GPL-3.0) | 官方 GitHub Releases（注意区分 `arm64` vs `x64`） |
| **Android 手机 / 平板** | [FlClash](/clients/flclash/) / [v2rayNG](/clients/v2rayng/) / [CMA](/clients/clash-meta-for-android/) / [Karing](/clients/karing/) | 是 (GPL-3.0) | 官方 GitHub Releases / F-Droid（选 `arm64-v8a`） |
| **iOS / iPadOS** | [Karing](/clients/karing/) / [Clash Mi](/clients/clash-mi/) / [Hiddify](/clients/hiddify/) / [Streisand](/clients/streisand/) | 多为开源/商店免费版 | **海外区 App Store 免费直下**（勿下大陆区仿冒壳） |
| **Linux 桌面 / 无桌面服务器** | Clash Verge Rev / FlClash / [v2rayA](/clients/v2raya/) | 是 (GPL/AGPL) | GitHub `.deb/.rpm/AppImage` 或 Docker 官方镜像 |
| **OpenWrt 软路由** | [OpenClash](/clients/openclash/) / [PassWall2](/clients/passwall2/) / [Nikki](/clients/nikki/) / [HomeProxy](/clients/homeproxy/) | 是 (GPL) | 官方开源仓库或固件仓库（注意 Nikki 需 24.10+） |

## 二、客户端目录交互筛选（全部收录实体实时查找）

<ClientDirectory />

## 三、深度延伸阅读

<RelatedDocs :links="[
  { title: '开源网络客户端完整版本清单', href: '/clients/open-source', desc: '17 项 GitHub 实测核实版本号的开源软件逐一核对' },
  { title: '免费 VPN 的风险与成本剖析', href: '/vpn/free-vpn', desc: '警惕打着“软件+节点全免”旗号的广告木马与带宽滥用App' },
  { title: '商业付费端 vs 免费端比较', href: '/clients/commercial', desc: '算算 iPhone 到底有没有必要花钱买断 Shadowrocket / Stash' },
  { title: '非官方下载与修改版安全风险', href: '/risks/unofficial-downloads', desc: '如何避免网盘改包与恶意后门' }
]" />

## 四、常见问题（FAQ）

### “免费客户端软件”是不是装上去不用买机场套餐自己就能直接连出国？
不能。客户端只负责解析配置并加密代理流量，自身不带节点服务器。仍需导入第三方服务订阅或配合合规服务器才可用。

### Windows、macOS、Android 与 Linux 上完全免费的顶尖开源端各自选哪几个？
桌面主力用 Clash Verge Rev、FlClash 与 v2rayN；安卓用 FlClash、v2rayNG、Clash Meta for Android 与 Karing，全数免费且代码开源。

### iPhone / iPad 不买 ¥18–$2.99 的 Shadowrocket，难道一点免费好用的开源软件都没有吗？
使用自注册的海外区 Apple ID 可于 App Store 免费合法下载 Karing、Clash Mi、Hiddify 及 Streisand，协议全且不收一分钱。

### 网上搜出来的“免费汉化版 Shadowrocket 安卓破解端 / Potatso / OneClick”能不能下？
绝对是假的！小火箭从未开发过任何安卓端软件，搜出来的“安卓小火箭.apk”全部属于恶意套壳流氓包。
