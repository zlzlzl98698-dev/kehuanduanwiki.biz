---
title: "FlClash（FlClash）软件百科 — 官方下载、内核、协议与使用评测"
shortTitle: "FlClash"
description: "基于 Flutter 与 Mihomo 内核开发的跨平台开源代理客户端，凭借统一简洁界面与跨 Windows/Android/macOS/Linux 的一致体验成为热门选择。"
pageLayout: wiki
schemaType: SoftwareApplication
softwareName: "FlClash"
softwareDeveloper: "chen08209"
softwareVersion: "v0.9.5"
operatingSystems: ["Windows","Android","macOS","Linux"]
officialDownloadUrl: "https://github.com/chen08209/FlClash/releases"
dataStatus: verified
author: 客户端百科研究组
pubDate: 2026-11-26
updatedDate: 2026-11-26
verifiedAt: 2026-11-26
sources:
  - label: "GitHub 官方仓库"
    url: "https://github.com/chen08209/FlClash"
faq:
  - q: "FlClash 支持哪些操作系统和底层网络内核？"
    a: "FlClash 支持 Windows、Android、macOS、Linux，底层使用 Mihomo 核心，支持 Shadowsocks、VMess、VLESS、Trojan、Hysteria2、TUIC、Reality、AnyTLS、WireGuard 等协议。"
  - q: "FlClash 是免费软件还是付费软件？在哪里安全下载？"
    a: "授权与收费模式为：免费开源（GPL-3.0）。仅从 github.com/chen08209/FlClash/releases 下载各平台对应安装包。"
---

# FlClash（FlClash）软件百科全档案

<AnswerSummary
  title="软件核心定义与定位"
  answer="基于 Flutter 与 Mihomo 内核开发的跨平台开源代理客户端，凭借统一简洁界面与跨 Windows/Android/macOS/Linux 的一致体验成为热门选择。"
  scope="支持平台：Windows、Android、macOS、Linux ｜ 底层核心：Mihomo ｜ 维护状态：活跃维护"
  status="active"
  verifiedAt="2026-11-26"
/>

## 一、软件基础实体档案

<SoftwareInfoTable client-id="flclash" />

## 二、开发者、维护状态与已核实版本

- **开发与维护主体**：chen08209（开源（GitHub 公开仓库），授权协议：GPL-3.0）。
- **当前核实版本**：`v0.9.5`（发布日期：2026-11-26；核实方式：github-releases-api）。
- **维护状态评估**：该项目保持常规版本迭代与问题修复，可作为当前对应平台的主力推荐选项。

## 三、核心功能、网络内核与协议兼容性

FlClash 依托 **Mihomo** 内核处理加密流量与本地分流，实际协议与配置特性如下：

- **支持网络协议**：Shadowsocks、VMess、VLESS、Trojan、Hysteria2、TUIC、Reality、AnyTLS、WireGuard
- **配置文件与订阅**：Clash YAML、Mihomo YAML — 原生支持 Clash / Mihomo 订阅配置与多配置切换
- **TUN / 透明虚拟网卡**：支持全平台 TUN 模式 / Android VpnService
- **DNS 处理特性**：内置 Mihomo DNS、Fake-IP / Redir-Host、DoH/DoT
- **路由与分流能力**：规则模式 / 全局 / 直连、策略组测速、WebDAV 配置同步
- **常见安装包架构与格式**：支持 x86_64 (amd64)、ARM64 (aarch64)、arm64-v8a、armeabi-v7a，分发格式包括 .exe、.apk、.dmg、.deb、.AppImage

## 四、优点、局限性与已知注意事项

### 核心优势
- 界面直观简洁，手机与电脑操作逻辑统一
- 基于 Mihomo 内核，兼容主流 Clash 订阅
- 支持 WebDAV 同步配置

### 局限性与已知问题
- 暂未覆盖 iOS 端
- 高级脚本覆写自由度低于 Clash Verge Rev
- 已知注意：不原生支持 iOS/iPadOS
- 已知注意：对纯 Base64 非 Clash 订阅需依赖服务端或转换

## 五、官方下载来源与安全校验

<DownloadCard client-id="flclash" />

## 六、本专题集群与相关知识导航

<RelatedDocs :links='[{"title":"FlClash 官方下载渠道与架构选择","href":"/clients/flclash/download","desc":"区分 GitHub Releases / App Store 与第三方风险"},{"title":"FlClash 核心功能与配置解析","href":"/clients/flclash/features","desc":"网络内核、TUN、DNS 与分流规则能力"},{"title":"FlClash 软件版本与更新记录","href":"/clients/flclash/versions","desc":"当前核实版本：v0.9.5"},{"title":"FlClash 协议与服务兼容性","href":"/clients/flclash/compatibility","desc":"支持协议、配置格式与兼容机场清单"},{"title":"FlClash 常见故障排查","href":"/clients/flclash/troubleshooting","desc":"订阅失败、超时、TUN 与权限异常解决"},{"title":"FlClash 同类替代方案","href":"/clients/flclash/alternatives","desc":"按平台与使用场景挑选备用客户端"}]' />

### 平台专篇指南

- [FlClash Windows 版安装与架构说明](/clients/flclash/windows)
- [FlClash Android 版安装与架构说明](/clients/flclash/android)
- [FlClash macOS 版安装与架构说明](/clients/flclash/macos)
- [FlClash Linux 版安装与架构说明](/clients/flclash/linux)


## 七、兼容服务品牌与替代软件

依据客户端百科兼容性数据库，支持第三方订阅导入的兼容服务商示例（购买前请核对订阅格式与协议匹配）：

<RelatedBrands :slugs='["guangsuyun","muguang","xingdaomeng","weifeng","tiziyun","sujie"]' />

### 同类替代软件参考
<RelatedClients :ids='["clash-verge-rev","clash-mi","karing","hiddify"]' />

## 八、常见问题（FAQ）

### FlClash 支持哪些操作系统和底层网络内核？
FlClash 支持 Windows、Android、macOS、Linux，底层使用 Mihomo 核心，支持 Shadowsocks、VMess、VLESS、Trojan、Hysteria2、TUIC、Reality、AnyTLS、WireGuard 等协议。

### FlClash 是免费软件还是付费软件？在哪里安全下载？
授权与收费模式为：免费开源（GPL-3.0）。仅从 github.com/chen08209/FlClash/releases 下载各平台对应安装包。
