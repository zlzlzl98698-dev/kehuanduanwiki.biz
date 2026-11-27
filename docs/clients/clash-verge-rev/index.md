---
title: "Clash Verge Rev（Clash Verge Rev）软件百科 — 官方下载、内核、协议与使用评测"
shortTitle: "Clash Verge Rev"
description: "基于 Tauri 与 Mihomo 内核的跨平台桌面代理客户端，接替已停更的 Clash for Windows 与早期 Clash Verge，支持 Windows、macOS 与 Linux。"
pageLayout: wiki
schemaType: SoftwareApplication
softwareName: "Clash Verge Rev"
softwareDeveloper: "Clash Verge Rev 开源社区团队"
softwareVersion: "v2.5.10"
operatingSystems: ["Windows","macOS","Linux"]
officialDownloadUrl: "https://github.com/clash-verge-rev/clash-verge-rev/releases"
dataStatus: verified
author: 客户端百科研究组
pubDate: 2026-11-26
updatedDate: 2026-11-26
verifiedAt: 2026-11-26
sources:
  - label: "GitHub 官方仓库"
    url: "https://github.com/clash-verge-rev/clash-verge-rev"
  - label: "官方网站"
    url: "https://www.clashverge.dev/"
faq:
  - q: "Clash Verge Rev 支持哪些操作系统和底层网络内核？"
    a: "Clash Verge Rev 支持 Windows、macOS、Linux，底层使用 Mihomo 核心，支持 Shadowsocks、VMess、VLESS、Trojan、Hysteria2、TUIC、Reality、AnyTLS、WireGuard 等协议。"
  - q: "Clash Verge Rev 是免费软件还是付费软件？在哪里安全下载？"
    a: "授权与收费模式为：免费开源（GPL-3.0）。仅从 clash-verge-rev 官方 GitHub Releases 或 clashverge.dev 获取安装包；切勿下载第三方二次打包或网盘修改版。"
---

# Clash Verge Rev（Clash Verge Rev）软件百科全档案

<AnswerSummary
  title="软件核心定义与定位"
  answer="基于 Tauri 与 Mihomo 内核的跨平台桌面代理客户端，接替已停更的 Clash for Windows 与早期 Clash Verge，支持 Windows、macOS 与 Linux。"
  scope="支持平台：Windows、macOS、Linux ｜ 底层核心：Mihomo ｜ 维护状态：活跃维护"
  status="active"
  verifiedAt="2026-11-26"
/>

## 一、软件基础实体档案

<SoftwareInfoTable client-id="clash-verge-rev" />

## 二、开发者、维护状态与已核实版本

- **开发与维护主体**：Clash Verge Rev 开源社区团队（开源（GitHub 公开仓库），授权协议：GPL-3.0）。
- **当前核实版本**：`v2.5.10`（发布日期：2026-11-03；核实方式：github-releases-api）。
- **维护状态评估**：该项目保持常规版本迭代与问题修复，可作为当前对应平台的主力推荐选项。

## 三、核心功能、网络内核与协议兼容性

Clash Verge Rev 依托 **Mihomo** 内核处理加密流量与本地分流，实际协议与配置特性如下：

- **支持网络协议**：Shadowsocks、VMess、VLESS、Trojan、Hysteria2、TUIC、Reality、AnyTLS、WireGuard
- **配置文件与订阅**：Clash YAML、Mihomo YAML、Merge / Script 覆写 — 支持标准 Clash / Mihomo 订阅链接与本地 YAML 导入
- **TUN / 透明虚拟网卡**：支持（需系统服务模式或管理员权限）
- **DNS 处理特性**：Fake-IP、Redir-Host、DoH / DoT / DoQ、DNS 分流与覆写
- **路由与分流能力**：Rule-Provider、GeoIP / GeoSite、策略组测速、Script / Merge 覆写
- **常见安装包架构与格式**：支持 x86_64 (amd64)、ARM64 (aarch64)，分发格式包括 .exe、.msi、.dmg、.deb、.rpm、.AppImage

## 四、优点、局限性与已知注意事项

### 核心优势
- 界面现代且支持配置覆写（Merge / Script）
- 内置 Mihomo 内核，协议与规则生态完整
- 跨 Windows / macOS / Linux 三大桌面平台

### 局限性与已知问题
- 仅支持桌面系统，不覆盖 Android/iOS
- Windows 启用 TUN 需额外配置系统服务权限
- 已知注意：Windows 下开启 TUN 模式需安装 Service Mode 服务
- 已知注意：macOS 需区分 Intel (x64) 与 Apple Silicon (arm64) 安装包

## 五、官方下载来源与安全校验

<DownloadCard client-id="clash-verge-rev" />

## 六、本专题集群与相关知识导航

<RelatedDocs :links='[{"title":"Clash Verge Rev 官方下载渠道与架构选择","href":"/clients/clash-verge-rev/download","desc":"区分 GitHub Releases / App Store 与第三方风险"},{"title":"Clash Verge Rev 核心功能与配置解析","href":"/clients/clash-verge-rev/features","desc":"网络内核、TUN、DNS 与分流规则能力"},{"title":"Clash Verge Rev 软件版本与更新记录","href":"/clients/clash-verge-rev/versions","desc":"当前核实版本：v2.5.10"},{"title":"Clash Verge Rev 协议与服务兼容性","href":"/clients/clash-verge-rev/compatibility","desc":"支持协议、配置格式与兼容机场清单"},{"title":"Clash Verge Rev 常见故障排查","href":"/clients/clash-verge-rev/troubleshooting","desc":"订阅失败、超时、TUN 与权限异常解决"},{"title":"Clash Verge Rev 同类替代方案","href":"/clients/clash-verge-rev/alternatives","desc":"按平台与使用场景挑选备用客户端"}]' />

### 平台专篇指南

- [Clash Verge Rev Windows 版安装与架构说明](/clients/clash-verge-rev/windows)
- [Clash Verge Rev macOS 版安装与架构说明](/clients/clash-verge-rev/macos)
- [Clash Verge Rev Linux 版安装与架构说明](/clients/clash-verge-rev/linux)


## 七、兼容服务品牌与替代软件

依据客户端百科兼容性数据库，支持第三方订阅导入的兼容服务商示例（购买前请核对订阅格式与协议匹配）：

<RelatedBrands :slugs='["guangsuyun","muguang","xiaoming","xingdaomeng","weifeng","tiziyun","sujie","kexin"]' />

### 同类替代软件参考
<RelatedClients :ids='["flclash","clash-nyanpasu","mihomo-party","v2rayn"]' />

## 八、常见问题（FAQ）

### Clash Verge Rev 支持哪些操作系统和底层网络内核？
Clash Verge Rev 支持 Windows、macOS、Linux，底层使用 Mihomo 核心，支持 Shadowsocks、VMess、VLESS、Trojan、Hysteria2、TUIC、Reality、AnyTLS、WireGuard 等协议。

### Clash Verge Rev 是免费软件还是付费软件？在哪里安全下载？
授权与收费模式为：免费开源（GPL-3.0）。仅从 clash-verge-rev 官方 GitHub Releases 或 clashverge.dev 获取安装包；切勿下载第三方二次打包或网盘修改版。
