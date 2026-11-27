---
title: iOS / iPadOS 苹果代理客户端与付费模式指南
shortTitle: iOS 客户端
description: 详述 Shadowrocket、Stash、Quantumult X、Surge 5、Karing、Clash Mi、Hiddify、Streisand、Potatso 与 OneClick 的 App Store 获取渠道、收费差异与功能定位。
pageLayout: directory
schemaType: CollectionPage
dataStatus: verified
author: 客户端百科研究组
pubDate: "2026-11-26"
updatedDate: "2026-11-26"
verifiedAt: "2026-11-26"
primaryKeyword: "iOS 代理客户端"
faq:
  - q: "Shadowrocket（小火箭）、Stash 和圈 X 是免费的吗？怎么苹果商店搜“小火箭”全是几块钱广告？"
    a: "全都不是免费的！Shadowrocket、Stash 与 Quantumult X 仅在非中国大陆区 App Store（例如美区、港区）售卖，属商业付费买断应用，而 Surge 5 含更贵的应用内购年度功能订阅。大陆区应用商店早已彻底下架所有正规代理软件，搜中文关键词出现的免费或 6 元“小火箭”全是仿冒套壳软件！下载务必核实海外区真实 App ID（如 Shadowrocket ID 932747118）。"
  - q: "苹果端不花钱买小火箭，有没有合法、免费下载、且好用又能支持 VLESS/Hy2 的软件？"
    a: "有！只需一个自己注册的海外区 Apple ID（无需绑定外币信用卡），即可在 App Store 免费合法下载开源或活跃社区端：[Karing](/clients/karing/)（支持多订阅合并与 sing-box 全协议）、[Clash Mi](/clients/clash-mi/)（原生兼容 Mihomo/Clash 规则）、[Hiddify](/clients/hiddify/) 与 [Streisand](/clients/streisand/)。"
  - q: "Shadowrocket（小火箭）、Stash、Quantumult X 和 Surge 这四款商业收费端该怎么选？"
    a: "日常 90% 用户买个通用性最广、机场一键导入口最全、且全协议跟进极快的 [Shadowrocket](/clients/shadowrocket/) 就足够跑很多年；桌面重度用 Clash Verge Rev 并希望 iOS 完美共享完全一致 YAML 覆写/Script 的选 [Stash](/clients/stash/)；沉迷自己折腾脚本复写去广告的极客用 [Quantumult X](/clients/quantumult-x/)；极重度开发与网络抓包研究才会用到高价授权的 [Surge 5](/clients/surge/)（注意 Surge 目前对部分纯 VLESS 节点兼容性有限）。"
  - q: "为什么旧时代流行的 Potatso 和 OneClick 如今不推荐作为主力了？"
    a: "在数据库核实中，Potatso（仅覆盖传统 SS/SSR）与 OneClick 均标注为维护资源有限，原生缺乏对现代机场普遍采用的 VLESS、REALITY 与 Hysteria2 等核心加密传输协议的支持，导入现代订阅往往丢失全部高速节点。"
  - q: "为什么绝不能花几块钱去网上买“共享 Apple ID”用来下载这些软件？"
    a: "千万别把别人的共享账号输进 iPhone “系统设置 → 顶部的 Apple ID / iCloud”登录框里！坏心卖家只需远端开启查找丢失模式就能直接物理锁死你的 iPhone 进行敲诈勒索；最安全的办法是按公开正规流程免费自己注册一个美区 Apple ID，并配合正版官方礼品卡购买所需应用。"
---

# iOS / iPadOS 苹果客户端百科与付费/免费模式完全指引

<AnswerSummary
  title="iOS 核心认知：国区搜不到正版；付费选小火箭/Stash，免费选 Karing/Clash Mi"
  answer="苹果手机与 iPad 客户端全数依赖海外区 App Store 正规上架发行：付费买断主力首选最全能高普及的 Shadowrocket（小火箭，ID 932747118） 或完整对齐 Clash YAML 生态的 Stash（ID 1596063349）；合法免费合规选择推荐同样在海外商店上架、且原生通吃现代 VLESS / Reality / Hysteria2 协议的 Karing、Clash Mi、Hiddify 与 Streisand。记住 iPhone 扩展沙盒内存仅有约 50MB 上限切忌堆叠超大正则规则，同时严格避开缺少新协议支持且维护有限的 Potatso / OneClick。"
  scope="严格标明商业收费应用与海外区免费下载区别；所有推荐应用均可搭配支持第三方通用订阅的机场使用。"
  status="Platform Guide"
  verifiedAt="2026-11-26"
/>

## 一、iOS 平台 10 款客户端实体卡片一览

<div class="cw-grid-2">
<ClientCard client-id="shadowrocket" />
<ClientCard client-id="stash" />
<ClientCard client-id="quantumult-x" />
<ClientCard client-id="surge" />
<ClientCard client-id="karing" />
<ClientCard client-id="clash-mi" />
<ClientCard client-id="hiddify" />
<ClientCard client-id="streisand" />
<ClientCard client-id="potatso" />
<ClientCard client-id="oneclick" />
</div>

## 二、iOS 付费买断 vs 商店免费应用 10 强精准对照矩阵

| 软件名称 | 商店费用模式（非国区） | 官方 App ID 校验 | VLESS / Reality / Hy2 支持度 | 维护与适用人群评价 |
|---|---|---|---|---|
| **[Shadowrocket](/clients/shadowrocket/)** | 商业一次性买断 | `932747118` | **全部完整支持**（含 AnyTLS） | **全场景性价比/普及之王**，所有开放机场都带它的一键导入链接 |
| **[Stash](/clients/stash/)** | 商业买断（价格高于小火箭） | `1596063349` | 全支持主流协议（Clash 体系） | 适合桌面上重度用 Clash Verge 覆写规则想原样搬上 iPhone 的用户 |
| **[Quantumult X](/clients/quantumult-x/)** | 商业买断 | `1443988620` | 部分新传输跟进相对缓慢 | 擅长精细分流脚本重写与颜值调优，但配置学习门槛最高 |
| **[Surge 5](/clients/surge/)** | 商业高价内购 / 功能续订 | `1442620678` | 支持 SS/Trojan/Hy2；**缺原生全系 VLESS** | 网络工程师重度抓包与系统代理级调试极品，普通订阅用户不合算 |
| **[Karing](/clients/karing/)** | **App Store 免费** | Karing 官方通道 | **全协议支持**（sing-box 核心） | **零门槛免费首选**，支持多订阅聚合，同样覆盖 Apple TV (tvOS) |
| **[Clash Mi](/clients/clash-mi/)** | **App Store 免费** | KaringX 官方仓库 | **全协议支持**（Mihomo 核心） | 简洁免费版苹果 Clash 体验，直接同步桌面 Clash 规则生态 |
| **[Hiddify](/clients/hiddify/)** | **App Store 免费** | Hiddify 官方通道 | **全协议支持**（sing-box 核心） | 极简纯傻瓜式全平台自动识别订阅 |
| **[Streisand](/clients/streisand/)** | **App Store 免费基础** | `6450534064` | **支持 VLESS / Reality / Hy2** | 经典免费 Xray/sing-box 轻便端，简洁稳固 |
| **[Potatso](/clients/potatso/)** | 免费含内购 | 旧版传统库 | **❌ 缺 VLESS / Reality / Hy2** | **⚠️ 维护有限**：不兼容现代主流新协议机场 |
| **[OneClick](/clients/oneclick/)** | 免费下载 | 应用商店核对 | **❌ 缺 VLESS-Reality / Hy2** | **⚠️ 维护有限**：老协议可用，对新版机场极易空列表 |

## 三、买 iOS 软件和选机场前务必确认的 3 条边界

1. **避免踩中“只提供电脑/安卓自研客户端的封闭机场”**：由于苹果商店极其严格的规则政策，很多[纯专属无订阅机场](/recommend/custom-client/)根本没有或很难维护稳定上架的 iOS App，买了以后苹果手机干瞪眼。买前请只在 **[小火箭/iOS 兼容机场清单](/recommend/shadowrocket)** 里挑支持标准订阅链接的服务商！
2. **绝不乱加载超大型几十万行去广告正则**：iOS `NEPacketTunnelProvider` 网络扩展进程被系统硬性锁死在约 **`50MB` 左右内存**。塞进过多巨型规则瞬间爆内存被踢出断开（详查[iOS 断连排查](/troubleshooting/ios)）。
3. **检查好个人 Apple ID 隔离安全**：不要借淘宝低价购买别人的共享账号在系统设置直接登录，自备独立非大陆区个人账户最安全。

## 四、按条件实时筛选 iOS 软件

<ClientDirectory default-os="iOS" />

<RelatedDocs :links="[
  { title: 'Shadowrocket 小火箭使用教程', href: '/guides/shadowrocket', desc: '从复制机场订阅、选 Config 路由到 CONNECT 延迟测速全攻略' },
  { title: 'Shadowrocket 兼容机场精选', href: '/recommend/shadowrocket', desc: '过滤掉不支持订阅导出服务，确保苹果用户买回来直接一键导入' },
  { title: 'iOS 架构机制（NetworkExtension）', href: '/vpn/ios-vpn', desc: '深入解析苹果系统的 VPN 弹窗原理与后台省电机制' },
  { title: 'iOS 断流与自动关闭排障', href: '/troubleshooting/ios', desc: '解决 50MB 扩展崩坏、按需连接规则冲突及切网络无网问题' }
]" />

## 五、常见问题（FAQ）

### Shadowrocket（小火箭）、Stash 和圈 X 是免费的吗？怎么苹果商店搜“小火箭”全是几块钱广告？
代理客户端软件未在中国大陆区应用市场上架，大陆区带“小火箭”名字的软体几乎全为仿冒广告壳。必须通过海外区个人账号下载并认准官方 App ID。

### 苹果端不花钱买小火箭，有没有合法、免费下载、且好用又能支持 VLESS/Hy2 的软件？
海外区 App Store 免费推荐下载基于 sing-box 或 Mihomo 的 Karing、Clash Mi、Hiddify 或 Streisand，均完美吃透 VLESS / Reality / Hy2。

### Shadowrocket（小火箭）、Stash、Quantumult X 和 Surge 这四款商业收费端该怎么选？
大众日常 90% 买 1 次 Shadowrocket 即通吃一切；想在苹果完美跑桌面 Clash 脚本选 Stash；重度抓包工程调试才需要高价购 Surge。

### 为什么旧时代流行的 Potatso 和 OneClick 如今不推荐作为主力了？
两款老工具目前维护迭代资源有限，普遍缺失对 VLESS-Reality 与 Hysteria2 等新一代主流高速抗干扰协议的支持。

### 为什么绝不能花几块钱去网上买“共享 Apple ID”用来下载这些软件？
若对方恶意在后台锁定丢失模式并在你未注意登录了 iCloud 设置时激活锁，整部手机会瞬间变成无法激活的砖头，极高风险切勿尝试。
