---
title: FlClash 核心功能深度解析 — 内核、TUN、DNS 与规则分流
shortTitle: 功能解析
description: 全面拆解 FlClash 的网络内核、TUN 模式、DNS 防污染及规则分流特性。
pageLayout: docs
dataStatus: verified
author: 客户端百科研究组
pubDate: 2026-11-26
updatedDate: 2026-11-26
verifiedAt: 2026-11-26
---

# FlClash 核心功能与网络机制解析

<AnswerSummary
  title="功能定位概览"
  answer="FlClash 基于 Mihomo 内核运行，支持 Shadowsocks、VMess、VLESS、Trojan、Hysteria2、TUIC、Reality、AnyTLS、WireGuard 协议，在本地通过 支持全平台 TUN 模式 / Android VpnService 与 内置 Mihomo DNS、Fake-IP / Redir-Host、DoH/DoT 实现精细化流量分流。"
  verifiedAt="2026-11-26"
/>

## 功能矩阵详表

<SoftwareInfoTable client-id="flclash" />

## 重点特性说明

- **路由与策略组能力**：规则模式 / 全局 / 直连、策略组测速、WebDAV 配置同步。
- **DNS 处理能力**：内置 Mihomo DNS、Fake-IP / Redir-Host、DoH/DoT。
- **TUN 虚拟网卡模式**：支持全平台 TUN 模式 / Android VpnService。详细原理请参阅 [系统代理与 TUN 模式原理解析](/guides/tun-mode)。
