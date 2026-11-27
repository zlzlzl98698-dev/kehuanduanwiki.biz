---
title: Shadowrocket 核心功能深度解析 — 内核、TUN、DNS 与规则分流
shortTitle: 功能解析
description: 全面拆解 Shadowrocket 的网络内核、TUN 模式、DNS 防污染及规则分流特性。
pageLayout: docs
dataStatus: verified
author: 客户端百科研究组
pubDate: 2026-11-26
updatedDate: 2026-11-26
verifiedAt: 2026-11-26
---

# Shadowrocket 核心功能与网络机制解析

<AnswerSummary
  title="功能定位概览"
  answer="Shadowrocket 基于 自研网络引擎 内核运行，支持 Shadowsocks、VMess、VLESS、Trojan、Reality、Hysteria2、TUIC、WireGuard、AnyTLS、Socks5 协议，在本地通过 基于 iOS NEPacketTunnelProvider（系统级 VPN 扩展） 与 自定义 DoH/DoT、DNS 映射与覆写、Fallback 分流 实现精细化流量分流。"
  verifiedAt="2026-11-26"
/>

## 功能矩阵详表

<SoftwareInfoTable client-id="shadowrocket" />

## 重点特性说明

- **路由与策略组能力**：基于规则的分流、脚本与 URL 重写、按需连接、流量与请求抓包统计。
- **DNS 处理能力**：自定义 DoH/DoT、DNS 映射与覆写、Fallback 分流。
- **TUN 虚拟网卡模式**：基于 iOS NEPacketTunnelProvider（系统级 VPN 扩展）。详细原理请参阅 [系统代理与 TUN 模式原理解析](/guides/tun-mode)。
