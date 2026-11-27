---
title: Hiddify 核心功能深度解析 — 内核、TUN、DNS 与规则分流
shortTitle: 功能解析
description: 全面拆解 Hiddify 的网络内核、TUN 模式、DNS 防污染及规则分流特性。
pageLayout: docs
dataStatus: verified
author: 客户端百科研究组
pubDate: 2026-11-26
updatedDate: 2026-11-26
verifiedAt: 2026-11-26
---

# Hiddify 核心功能与网络机制解析

<AnswerSummary
  title="功能定位概览"
  answer="Hiddify 基于 sing-box 内核运行，支持 VLESS、VMess、Trojan、Shadowsocks、Hysteria2、TUIC、Reality、SSH、WireGuard 协议，在本地通过 支持全平台 TUN / VPN 模式 与 sing-box DNS 分流、DoH / DoT、自动地区分流 DNS 实现精细化流量分流。"
  verifiedAt="2026-11-26"
/>

## 功能矩阵详表

<SoftwareInfoTable client-id="hiddify" />

## 重点特性说明

- **路由与策略组能力**：按国家地区一键预设分流、自动延迟优选、远程配置选项。
- **DNS 处理能力**：sing-box DNS 分流、DoH / DoT、自动地区分流 DNS。
- **TUN 虚拟网卡模式**：支持全平台 TUN / VPN 模式。详细原理请参阅 [系统代理与 TUN 模式原理解析](/guides/tun-mode)。
