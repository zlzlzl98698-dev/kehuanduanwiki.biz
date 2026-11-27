---
title: v2rayNG 核心功能深度解析 — 内核、TUN、DNS 与规则分流
shortTitle: 功能解析
description: 全面拆解 v2rayNG 的网络内核、TUN 模式、DNS 防污染及规则分流特性。
pageLayout: docs
dataStatus: verified
author: 客户端百科研究组
pubDate: 2026-11-26
updatedDate: 2026-11-26
verifiedAt: 2026-11-26
---

# v2rayNG 核心功能与网络机制解析

<AnswerSummary
  title="功能定位概览"
  answer="v2rayNG 基于 Xray-core 内核运行，支持 VLESS、VMess、Shadowsocks、Trojan、Reality、Hysteria2、WireGuard、Socks5 协议，在本地通过 通过 Android VpnService 实现全局或分应用代理 与 自定义远程/直连 DNS、FakeDNS、分流 DNS 实现精细化流量分流。"
  verifiedAt="2026-11-26"
/>

## 功能矩阵详表

<SoftwareInfoTable client-id="v2rayng" />

## 重点特性说明

- **路由与策略组能力**：绕过局域网及中国大陆地址、自定义规则集、分应用代理。
- **DNS 处理能力**：自定义远程/直连 DNS、FakeDNS、分流 DNS。
- **TUN 虚拟网卡模式**：通过 Android VpnService 实现全局或分应用代理。详细原理请参阅 [系统代理与 TUN 模式原理解析](/guides/tun-mode)。
