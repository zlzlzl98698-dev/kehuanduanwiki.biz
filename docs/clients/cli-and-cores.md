---
title: "网络核心与命令行工具百科"
shortTitle: 网络核心与命令行工具百科
description: "深入解析 Mihomo、sing-box 与 Xray-core 三大底层开源网络内核的定位差异，以及它们与上层图形界面客户端（GUI）之间的上下游依赖关系。"
pageLayout: wiki
dataStatus: verified
author: 客户端百科研究组
pubDate: "2026-11-26"
updatedDate: "2026-11-26"
verifiedAt: "2026-11-26"
faq:
  - q: "在电脑上装 Clash Verge Rev 时，软件里提到的“切换内核 Mihomo / Alpha”是什么意思？"
    a: "Clash Verge Rev 负责提供可视化开关窗口与订阅管理，真正处理加密发包与分流路由的是随包附带的底层命令行引擎（Mihomo）。切换内核等同于在不改操作界面的前提下，升级或更换底层的引擎核心文件。"
  - q: "为什么现在无桌面 Linux 服务器和高级软路由玩家有时会直接下载单文件内核跑？"
    a: "纯命令行二进制（如 Mihomo、sing-box 或 Xray-core 单文件）几乎没有图形界面内存开销，极适合配合 systemd 守护进程在无显示器的 NAS、Linux 网关或树莓派上常驻提供透明代理或 SOCKS 服务。"
---

# 网络核心与命令行工具百科

<AnswerSummary
  title="内核与图形壳的分工本质"
  answer="网络客户端生态由“底层网络内核（Core）”与“图形界面外壳（GUI）”两层构成。Mihomo、sing-box 与 Xray-core 负责建立 TLS/QUIC 加密连接与执行路由规则；上层软件如 Clash Verge Rev、v2rayN、FlClash、Hiddify 与 Karing 则封装了内核文件，为用户提供可视化的节点延迟测试、订阅定时更新与系统代理一键接管。"
  scope="所属体系：客户端百科内核架构文档 ｜ 覆盖三大主流开源引擎"
  verifiedAt="2026-11-26"
/>

## 三大开源底层引擎定位与下游生态映射表

| 内核实体 | 定位特征 | 原生主导配置语法 | 典型下游图形端 / 路由插件 | 实体详情页 |
|---|---|---|---|---|
| **Mihomo (Clash.Meta)** | 中文桌面与软路由最主流的 Clash YAML 规则内核 | YAML (`proxies` / `rules`) | Clash Verge Rev、FlClash、Mihomo Party、Clash Mi、CMFA、OpenClash | [Mihomo 档案](/cores/mihomo) |
| **sing-box** | 模块化统一架构，低 RAM 消耗，原厂附带移动官方端 | JSON + `.srs` 二进制规则集 | Hiddify、Karing、SFA/SFI/SFM、PassWall2、HomeProxy | [sing-box 档案](/cores/sing-box) |
| **Xray-core** | VLESS、XTLS Vision 与 REALITY 的上游参考标准实现 | Xray JSON + `geosite`/`geoip` | v2rayN、v2rayNG、v2rayA、PassWall2 | [Xray-core 档案](/cores/xray-core) |

## 无图形环境何时使用纯命令行或 WebUI？

1. **Linux 桌面缺失与 headless VPS / NAS**：推荐直接通过包管理或 systemd 托管原生内核配合 Metacubexd / Yacd 面板，或选用 [v2rayA](/clients/v2raya/) 浏览器 Web 控制台。
2. **多核心调度需求**：桌面端 [v2rayN](/clients/v2rayn/) 会自动同时内置 Xray-core 与 sing-box，按导入节点协议无缝指派最擅长该协议的引擎执行。

<ClientDirectory />

## 常见问题（FAQ）

### 在电脑上装 Clash Verge Rev 时，软件里提到的“切换内核 Mihomo / Alpha”是什么意思？

Clash Verge Rev 负责提供可视化开关窗口与订阅管理，真正处理加密发包与分流路由的是随包附带的底层命令行引擎（Mihomo）。切换内核等同于在不改操作界面的前提下，升级或更换底层的引擎核心文件。

### 为什么现在无桌面 Linux 服务器和高级软路由玩家有时会直接下载单文件内核跑？

纯命令行二进制（如 Mihomo、sing-box 或 Xray-core 单文件）几乎没有图形界面内存开销，极适合配合 systemd 守护进程在无显示器的 NAS、Linux 网关或树莓派上常驻提供透明代理或 SOCKS 服务。

<RelatedDocs :links="[
  { title: 'Mihomo vs sing-box 内核深度对比', href: '/compare/clients/mihomo-vs-sing-box', desc: '两种主流引擎在配置与内存占用上的实质取舍' },
  { title: 'Linux 客户端与命令行指南', href: '/clients/linux/', desc: '查看 DEB / RPM / AppImage 与无桌面服务器方案' },
  { title: 'Clash YAML 配置文件结构详解', href: '/guides/clash-config', desc: '学习底层核心是如何逐条匹配你的流量' }
]" />
