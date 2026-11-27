---
title: Clash Verge Rev 核心功能深度解析 — 内核、TUN、DNS 与规则分流
shortTitle: 功能解析
description: 全面拆解 Clash Verge Rev 的网络内核、TUN 模式、DNS 防污染及规则分流特性。
pageLayout: docs
dataStatus: verified
author: 客户端百科研究组
pubDate: 2026-11-26
updatedDate: 2026-11-26
verifiedAt: 2026-11-26
---

# Clash Verge Rev 核心功能与网络机制解析

<AnswerSummary
  title="功能定位概览"
  answer="Clash Verge Rev 基于 Mihomo 内核运行，支持 Shadowsocks、VMess、VLESS、Trojan、Hysteria2、TUIC、Reality、AnyTLS、WireGuard 协议，在本地通过 支持（需系统服务模式或管理员权限） 与 Fake-IP、Redir-Host、DoH / DoT / DoQ、DNS 分流与覆写 实现精细化流量分流。"
  verifiedAt="2026-11-26"
/>

## 功能矩阵详表

<SoftwareInfoTable client-id="clash-verge-rev" />

## 重点特性说明

- **路由与策略组能力**：Rule-Provider、GeoIP / GeoSite、策略组测速、Script / Merge 覆写。
- **DNS 处理能力**：Fake-IP、Redir-Host、DoH / DoT / DoQ、DNS 分流与覆写。
- **TUN 虚拟网卡模式**：支持（需系统服务模式或管理员权限）。详细原理请参阅 [系统代理与 TUN 模式原理解析](/guides/tun-mode)。
