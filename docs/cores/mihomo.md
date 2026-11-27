---
title: "Mihomo 网络内核技术百科 — 协议、架构与关联客户端"
shortTitle: "Mihomo 内核"
description: "开源规则网络核心（原 Clash.Meta），是 Clash Verge Rev、FlClash、Clash Mi、CMFA 与 OpenClash 等主流客户端共同依赖的底层引擎。"
pageLayout: docs
dataStatus: verified
author: 客户端百科研究组
pubDate: "2026-11-26"
updatedDate: "2026-11-26"
verifiedAt: "2026-11-26"
sources:
  - label: "MetaCubeX 官方文档"
    url: "https://wiki.metacubex.one/"
  - label: "GitHub 官方仓库"
    url: "https://github.com/MetaCubeX/mihomo"
faq:
  - q: "Mihomo 内核和 Clash.Meta 是同一套代码吗？为什么要改名？"
    a: "是的。2023 年底原 Clash 核心与部分衍生 GUI 仓库停止维护后，原 Clash.Meta 开发者团队以 MetaCubeX/mihomo 为名延续开源引擎研发。除名称更换及新增特性（如 Smart 策略组、TUN/eBPF 优化、AnyTLS 与 Hysteria2 增强）外，Mihomo 完全继承并向上兼容 Clash YAML 配置体系。"
  - q: "只要两款客户端都使用 Mihomo 内核，它们的协议支持和规则行为就一样吗？"
    a: "底层协议握手、YAML 规则匹配、Fake-IP DNS 行为基本一致，但差异主要出现在内核随包版本号（比如是否包含最新的 AnyTLS 或 Sniffer 修复）、GUI 是否自动向配置追加 Merge/Script 覆写规则，以及系统级 TUN 服务提权方式。"
  - q: "普通用户需要自己单独下载 Mihomo 命令行文件来运行吗？"
    a: "不需要。绝大多数桌面和安卓用户直接安装内置了 Mihomo 内核的图形客户端即可，例如 Clash Verge Rev、FlClash、Mihomo Party、Clash Nyanpasu、Clash Mi 或安卓端 CMFA；只有 Linux 无桌面服务器部署或高级路由自定义才需要单独拉取 Mihomo 二进制文件。"
  - q: "哪些机场订阅和客户端最适合搭配 Mihomo 内核使用？"
    a: "任何标注支持 Clash 或 Clash Meta 订阅格式的机场服务商均可直接匹配 Mihomo；若机场下发 Hysteria2、TUIC v5、VLESS Reality 或 AnyTLS 节点，必须确保客户端内置的 Mihomo 内核版本达到当前主线分支，而非早期老版 Clash 内核。"
---

# Mihomo（Clash.Meta）网络内核实体档案

<AnswerSummary
  title="内核定位与选型结论"
  answer="Mihomo（原 Clash.Meta）是当前中文桌面端与路由器代理软件采用率最高的开源规则网络内核。它本身是无图形界面的 Go 语言命令行引擎，专门负责读取 YAML 规则配置、建立加密代理隧道并接管系统流量；Clash Verge Rev、FlClash、Mihomo Party、Clash Mi、CMFA 与 OpenClash 等图形端均依赖它完成实际网络转发。"
  scope="实体类型：底层网络核心（非普通图形客户端） ｜ 当前核实版本：v1.19.34 ｜ 授权协议：GPL-3.0"
  status="Active Core"
  verifiedAt="2026-11-26"
/>

<SoftwareInfoTable client-id="mihomo" />

## 一、内核架构特性与核心能力边界

将内核（Core）与图形客户端（GUI）分开理解，能避免 80% 以上的排障误区。Mihomo 核心专注于网络数据面与控制面解析，主要承担四项底层工作：

1. **Clash YAML 声明式配置体系**：统一解析 `proxies`、`proxy-groups`、`rules`、`dns` 与 `sniffer` 段落，支持基于域名、IP 段、GeoSite 数据库、进程名及入站端口的分流决策。
2. **现代传输协议全栈支撑**：相比 2023 年停更的原版 Clash 内核（仅停留在 Shadowsocks / VMess / Trojan 早期实现），Mihomo 主线持续跟进 `VLESS (XTLS Vision / REALITY)`、`Hysteria2`、`TUIC v5`、`AnyTLS` 与 WireGuard 出站。
3. **Fake-IP 与 Redir-Host 双模 DNS**：内置高并发 DNS 服务器与域名嗅探器（Sniffer），配合 `198.18.0.0/16` 保留地址池实现零延迟域名匹配与防 DNS 泄露。
4. **多平台 TUN 虚拟网卡接管**：结合 `gvisor` 或系统原生网络栈（Windows WinTUN / macOS utun / Linux tun）接管终端、Docker 及不识别系统代理的 UDP 应用。

## 二、常见内置 Mihomo 内核的客户端阵营

| 客户端名称 | 适用系统 | 交互技术栈 | 核心配置侧重点 | 相关入口 |
|---|---|---|---|---|
| **Clash Verge Rev** | Windows / macOS / Linux | Rust + Tauri | 全局 Merge 与 JavaScript 覆写扩展脚本最完善 | [查看详情](/clients/clash-verge-rev/) |
| **FlClash** | Windows / macOS / Linux / Android | Flutter + Mihomo | 跨桌面与移动端一致体验、轻量化极简开关 | [查看详情](/clients/flclash/) |
| **Mihomo Party** | Windows / macOS / Linux | Electron + Mihomo | 与 Mihomo 特性同步极快，提供细粒度覆写管理 | [查看详情](/clients/mihomo-party/) |
| **Clash Nyanpasu** | Windows / macOS / Linux | Tauri + React | 多内核切换、前端状态监控面板详尽 | [查看详情](/clients/clash-nyanpasu/) |
| **Clash Mi** | Windows / macOS / Android / iOS | Flutter + Mihomo | 多端轻量部署，同时提供苹果 App Store 入口 | [查看详情](/clients/clash-mi/) |
| **OpenClash / Nikki** | OpenWrt 软路由 | LuCI + Mihomo | 路由器网段透明网关接管，搭配 firewall4 运行 | [OpenWrt 专题](/clients/openwrt/) |

## 三、Mihomo vs sing-box vs Xray-core 选型边界

| 对比维度 | Mihomo (Clash.Meta) | sing-box | Xray-core |
|---|---|---|---|
| **原生配置格式** | Clash YAML（极友好的机场订阅生态） | 结构化 JSON（强类型分流路由） | JSON / V2Ray 配置语法 |
| **策略组自动化** | 内置 `url-test` / `fallback` / `load-balance` 生态成熟 | 原生 `selector` / `urltest` 逻辑清晰 | 通常依赖上层 GUI（如 v2rayN）做切换 |
| **典型依赖软件** | Clash Verge Rev / FlClash / Stash | Hiddify / Karing / SFA / SFI | v2rayN / v2rayNG / PassWall2 |
| **规则写法习惯** | `DOMAIN-SUFFIX,GEOSITE,GEOIP` 经典表 | 新版 `.srs` 二进制规则集 | `geosite:` / `geoip:` / 路由对象数组 |

<DownloadCard client-id="mihomo" />

## 常见问题（FAQ）

### Mihomo 内核和 Clash.Meta 是同一套代码吗？为什么要改名？

是的。2023 年底原 Clash 核心与部分衍生 GUI 仓库停止维护后，原 Clash.Meta 开发者团队以 MetaCubeX/mihomo 为名延续开源引擎研发。除名称更换及新增特性（如 Smart 策略组、TUN/eBPF 优化、AnyTLS 与 Hysteria2 增强）外，Mihomo 完全继承并向上兼容 Clash YAML 配置体系。

### 只要两款客户端都使用 Mihomo 内核，它们的协议支持和规则行为就一样吗？

底层协议握手、YAML 规则匹配、Fake-IP DNS 行为基本一致，但差异主要出现在内核随包版本号（比如是否包含最新的 AnyTLS 或 Sniffer 修复）、GUI 是否自动向配置追加 Merge/Script 覆写规则，以及系统级 TUN 服务提权方式。

### 普通用户需要自己单独下载 Mihomo 命令行文件来运行吗？

不需要。绝大多数桌面和安卓用户直接安装内置了 Mihomo 内核的图形客户端即可，例如 Clash Verge Rev、FlClash、Mihomo Party、Clash Nyanpasu、Clash Mi 或安卓端 CMFA；只有 Linux 无桌面服务器部署或高级路由自定义才需要单独拉取 Mihomo 二进制文件。

### 哪些机场订阅和客户端最适合搭配 Mihomo 内核使用？

任何标注支持 Clash 或 Clash Meta 订阅格式的机场服务商均可直接匹配 Mihomo；若机场下发 Hysteria2、TUIC v5、VLESS Reality 或 AnyTLS 节点，必须确保客户端内置的 Mihomo 内核版本达到当前主线分支，而非早期老版 Clash 内核。

<RelatedDocs :links="[
  { title: 'Mihomo vs sing-box 深度对比', href: '/compare/clients/mihomo-vs-sing-box', desc: '对比两种主流内核的配置体系、规则集与生态差异' },
  { title: 'Clash / Mihomo YAML 配置结构详解', href: '/guides/clash-config', desc: '拆解 proxies、proxy-groups、rules 与 dns 核心字段' },
  { title: 'Clash Verge Rev 软件百科', href: '/clients/clash-verge-rev/', desc: '桌面端最主流的 Mihomo 开源图形客户端' }
]" />
