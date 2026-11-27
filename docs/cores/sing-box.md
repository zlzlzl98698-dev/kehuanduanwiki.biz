---
title: "sing-box 网络内核技术百科 — 协议、架构与关联客户端"
shortTitle: "sing-box 内核"
description: "新一代通用开源代理平台与网络内核，为 Hiddify、Karing、v2rayN（可选核心）、PassWall2 与 HomeProxy 提供底层能力，并提供官方 SFA/SFI/SFM 客户端。"
pageLayout: docs
dataStatus: verified
author: 客户端百科研究组
pubDate: "2026-11-26"
updatedDate: "2026-11-26"
verifiedAt: "2026-11-26"
sources:
  - label: "sing-box 官方文档"
    url: "https://sing-box.sagernet.org/"
  - label: "GitHub 官方仓库"
    url: "https://github.com/SagerNet/sing-box"
faq:
  - q: "sing-box 和传统 Clash 内核相比，最大的架构优势是什么？"
    a: "sing-box 从设计第一天起就采用统一的入站/路由/出站全模块抽象，原生采用低内存占用的二进制 SRS 规则集与完整 JSON 配置模型，不依赖遗留历史代码包袱；同时官方直接维护了 Android (SFA)、iOS (SFI) 与 macOS (SFM) 原生客户端。"
  - q: "为什么近年来越来越多全平台新软件（如 Hiddify、Karing）转向使用 sing-box？"
    a: "因为 sing-box 对内存与移动设备续航更友好，规则集解析极快，且同时具备完善的 TUN 虚拟网卡、DNS 分流规则（rule_set）和 QUIC 族新协议（Hysteria2/TUIC）原生支持，降低了跨 Android、iOS 与桌面多端适配成本。"
  - q: "拿到机场给的 Clash 订阅链接，能直接在官方 sing-box 客户端里用吗？"
    a: "官方原生 SFA/SFI/SFM 只识别标准 sing-box JSON 格式，不直接读取 Clash YAML 订阅；但如果想用 sing-box 内核跑 Clash 或 Base64 链接，可以改用具备内置格式解析转换能力的 Hiddify、Karing 或 v2rayN。"
  - q: "OpenWrt 路由器里的 HomeProxy 为什么强制要求 OpenWrt 23.05+？"
    a: "因为 HomeProxy 底层直接面向 sing-box 内核与新式 nftables（firewall4）透明代理框架编写，不再维护旧版 iptables 转发逻辑，因此在老版本固件上无法直接工作。"
---

# sing-box 通用代理内核与原生平台档案

<AnswerSummary
  title="内核架构与生态定位"
  answer="sing-box 是由 SagerNet 团队打造的通用开源代理平台与网络内核，以现代 Go 语言统一抽象入站（Inbounds）、路由规则（Route）与多协议出站（Outbounds）。它不仅为 Hiddify、Karing、NekoBox、PassWall2 与 OpenWrt HomeProxy 提供核心引擎，还由上游团队亲自提供 iOS/macOS/Android 原生官方图形端。"
  scope="实体类型：通用网络核心与平台 ｜ 当前核实版本：v1.14.4 ｜ 规则格式：JSON + .srs 二进制规则集"
  status="Active Core"
  verifiedAt="2026-11-26"
/>

<SoftwareInfoTable client-id="sing-box" />

## 一、统一抽象模型与 .srs 二进制规则集演进

不同于早期针对单一协议（如 Shadowsocks 或 VMess）逐步叠加补丁的架构，sing-box 以标准管道化网络工程思维构建：

1. **强校验 JSON 配置模型**：配置严格划分为 `log`、`dns`、`inbounds`、`outbounds`、`route` 与 `experimental` 六大顶层区块，每一条分流规则都由明确的 `rule` 对象数组按序匹配。
2. **二进制 `.srs`（sing-box rule-set）机制**：彻底替代了体积庞大的纯文本 `geosite.db` / `geoip.db`，支持按需远端拉取与极低内存加载，大幅降低了 iOS `NEPacketTunnelProvider`（系统强限制 50MB 内存上限）下的闪退概率。
3. **官方全系原生前端（SFM / SFI / SFA / SFT）**：在所有底层核心项目中，sing-box 罕见地直接提供官方原厂维护的 macOS、iOS、Android 及 Apple TV 应用，成为极客用户追求零冗余封装的首选。

## 二、依赖 sing-box 内核的主流软件矩阵

| 软件名称 | 与 sing-box 的关系 | 目标设备 | 对常见机场订阅的兼容做法 | 相关入口 |
|---|---|---|---|---|
| **Hiddify** | 内置 sing-box 核心 + Flutter UI | 全桌面 + Android + iOS | 支持直接导入 Base64、YAML 与 sing-box 订阅并本地转换 | [查看详情](/clients/hiddify/) |
| **Karing** | 内置 sing-box 核心 + 自研管理层 | Windows / macOS / Android / iOS | 支持多订阅合并解析，同时内置 Mihomo 路由规则兼容层 | [查看详情](/clients/karing/) |
| **v2rayN** | 可选核心引擎（与 Xray 并存） | Windows / macOS / Linux | 针对 Hysteria2 / TUIC 等节点自动调度 sing-box 核心运行 | [查看详情](/clients/v2rayn/) |
| **HomeProxy** | OpenWrt 官方团队维护 LuCI 前端 | OpenWrt 23.05+ 路由器 | 基于 nftables/firewall4 直接下发 sing-box 原生透明路由 | [查看详情](/clients/homeproxy/) |
| **PassWall2** | 路由器核心插件可选引擎之一 | OpenWrt 软路由 | 支持分流规则与 Xray/sing-box 混合出站调度 | [查看详情](/clients/passwall2/) |

## 三、从 Clash YAML 体系迁移至 sing-box 的常见注意事项

- **不要拿旧 Clash 链直接喂给官方原厂 SFI/SFA**：原厂应用要求标准 sing-box JSON；普通机场用户应选择已集成转换能力的 [Karing](/clients/karing/)、[Hiddify](/clients/hiddify/) 或查阅服务商是否提供专用 sing-box 订阅接口。
- **Fake-IP 网段差异留意**：若此前在本地配置过特殊内网排除列表，迁移到 sing-box 后需留意其默认 `fakeip` 地址池与 DNS `strategy`（`prefer_ipv4` / `ipv4_only`）配置语义。

<DownloadCard client-id="sing-box" />

## 常见问题（FAQ）

### sing-box 和传统 Clash 内核相比，最大的架构优势是什么？

sing-box 从设计第一天起就采用统一的入站/路由/出站全模块抽象，原生采用低内存占用的二进制 SRS 规则集与完整 JSON 配置模型，不依赖遗留历史代码包袱；同时官方直接维护了 Android (SFA)、iOS (SFI) 与 macOS (SFM) 原生客户端。

### 为什么近年来越来越多全平台新软件（如 Hiddify、Karing）转向使用 sing-box？

因为 sing-box 对内存与移动设备续航更友好，规则集解析极快，且同时具备完善的 TUN 虚拟网卡、DNS 分流规则（rule_set）和 QUIC 族新协议（Hysteria2/TUIC）原生支持，降低了跨 Android、iOS 与桌面多端适配成本。

### 拿到机场给的 Clash 订阅链接，能直接在官方 sing-box 客户端里用吗？

官方原生 SFA/SFI/SFM 只识别标准 sing-box JSON 格式，不直接读取 Clash YAML 订阅；但如果想用 sing-box 内核跑 Clash 或 Base64 链接，可以改用具备内置格式解析转换能力的 Hiddify、Karing 或 v2rayN。

### OpenWrt 路由器里的 HomeProxy 为什么强制要求 OpenWrt 23.05+？

因为 HomeProxy 底层直接面向 sing-box 内核与新式 nftables（firewall4）透明代理框架编写，不再维护旧版 iptables 转发逻辑，因此在老版本固件上无法直接工作。

<RelatedDocs :links="[
  { title: 'sing-box 配置文件与路由文档', href: '/guides/sing-box', desc: '查看 JSON 架构、inbounds/outbounds 与 route 字段说明' },
  { title: 'Mihomo vs sing-box 核心区别', href: '/compare/clients/mihomo-vs-sing-box', desc: '选 Mihomo 还是 sing-box 生态客户端？看对比结论' },
  { title: 'Karing 客户端软件百科', href: '/clients/karing/', desc: '基于 sing-box 且同时支持多种机场订阅的全能客户端' }
]" />
