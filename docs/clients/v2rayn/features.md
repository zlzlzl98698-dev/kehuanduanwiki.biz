---
title: v2rayN 核心功能深度解析 — 内核、TUN、DNS 与规则分流
shortTitle: 功能解析
description: 全面拆解 v2rayN 的网络内核、TUN 模式、DNS 防污染及规则分流特性。
pageLayout: docs
dataStatus: verified
author: 客户端百科研究组
pubDate: 2026-11-26
updatedDate: 2026-11-26
verifiedAt: 2026-11-26
---

# v2rayN 核心功能与网络机制解析

<AnswerSummary
  title="功能定位概览"
  answer="v2rayN 基于 Xray-core/sing-box/Mihomo 内核运行，支持 VLESS、VMess、Shadowsocks、Trojan、Reality、Hysteria2、TUIC、Socks5、WireGuard 协议，在本地通过 支持（基于 sing-box TUN 模式，Windows 需管理员权限） 与 内置路由 DNS、FakeDNS、自定义远程/直连 DNS 实现精细化流量分流。"
  verifiedAt="2026-11-26"
/>

## 功能矩阵详表

<SoftwareInfoTable client-id="v2rayn" />

## 重点特性说明

- **路由与策略组能力**：基础/高级路由规则集、按进程/域名/IP 分流、多核心切换。
- **DNS 处理能力**：内置路由 DNS、FakeDNS、自定义远程/直连 DNS。
- **TUN 虚拟网卡模式**：支持（基于 sing-box TUN 模式，Windows 需管理员权限）。详细原理请参阅 [系统代理与 TUN 模式原理解析](/guides/tun-mode)。
