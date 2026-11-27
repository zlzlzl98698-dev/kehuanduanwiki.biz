---
title: Clash Verge Rev macOS 版使用指南 — 架构选择、安装权限与配置要点
shortTitle: macOS 平台指南
description: 针对 macOS 系统使用 Clash Verge Rev 的安装包选择、系统权限、TUN/VPN 接口与常见平台问题解析。
pageLayout: docs
dataStatus: verified
author: 客户端百科研究组
pubDate: 2026-11-26
updatedDate: 2026-11-26
verifiedAt: 2026-11-26
---

# Clash Verge Rev 在 macOS 平台的安装与配置要点

<AnswerSummary
  title="macOS 平台核心要点"
  answer="严格区分 Apple Silicon (aarch64/arm64) 与 Intel (x64) 两个 .dmg 安装包；首次打开如遇签名提示需按系统安全性指引核实授权。"
  scope="核实版本：v2.5.10 ｜ 底层内核：Mihomo"
  status="active"
  verifiedAt="2026-11-26"
/>

<DownloadCard client-id="clash-verge-rev" />

## 平台适配重点

- **平台环境说明**：严格区分 Apple Silicon (aarch64/arm64) 与 Intel (x64) 两个 .dmg 安装包；首次打开如遇签名提示需按系统安全性指引核实授权。
- **配置格式与订阅**：支持标准 Clash / Mihomo 订阅链接与本地 YAML 导入
- **排障延伸**：如遇启动失败、权限提示或连接超时，请对照 [Clash Verge Rev 故障排查](/clients/clash-verge-rev/troubleshooting) 与 [macOS 专题汇总](/clients/macos/)。
