---
title: "Hiddify（Hiddify (Hiddify Next)）软件百科 — 官方下载、内核、协议与使用评测"
shortTitle: "Hiddify"
description: "基于 sing-box 核心的全平台开源客户端，主打多协议兼容、订阅格式自适应与开箱即用，覆盖桌面与移动端五大操作系统。"
pageLayout: wiki
schemaType: SoftwareApplication
softwareName: "Hiddify"
softwareDeveloper: "Hiddify 开源团队"
softwareVersion: "v5.9.15"
operatingSystems: ["Windows","Android","iOS","macOS","Linux"]
officialDownloadUrl: "https://github.com/hiddify/hiddify-app/releases"
dataStatus: verified
author: 客户端百科研究组
pubDate: 2026-11-26
updatedDate: 2026-11-26
verifiedAt: 2026-11-26
sources:
  - label: "GitHub 官方仓库"
    url: "https://github.com/hiddify/hiddify-app"
  - label: "官方网站"
    url: "https://hiddify.com/"
faq:
  - q: "Hiddify 支持哪些操作系统和底层网络内核？"
    a: "Hiddify 支持 Windows、Android、iOS、macOS、Linux，底层使用 sing-box 核心，支持 VLESS、VMess、Trojan、Shadowsocks、Hysteria2、TUIC、Reality、SSH、WireGuard 等协议。"
  - q: "Hiddify 是免费软件还是付费软件？在哪里安全下载？"
    a: "授权与收费模式为：免费开源（GPL-3.0）。从 github.com/hiddify/hiddify-app/releases 或官方商店链接安装，注意核对发布者身份。"
---

# Hiddify（Hiddify (Hiddify Next)）软件百科全档案

<AnswerSummary
  title="软件核心定义与定位"
  answer="基于 sing-box 核心的全平台开源客户端，主打多协议兼容、订阅格式自适应与开箱即用，覆盖桌面与移动端五大操作系统。"
  scope="支持平台：Windows、Android、iOS、macOS、Linux ｜ 底层核心：sing-box ｜ 维护状态：活跃维护"
  status="active"
  verifiedAt="2026-11-26"
/>

## 一、软件基础实体档案

<SoftwareInfoTable client-id="hiddify" />

## 二、开发者、维护状态与已核实版本

- **开发与维护主体**：Hiddify 开源团队（开源（GitHub 公开仓库），授权协议：GPL-3.0）。
- **当前核实版本**：`v5.9.15`（发布日期：2026-11-19；核实方式：github-releases-api）。
- **维护状态评估**：该项目保持常规版本迭代与问题修复，可作为当前对应平台的主力推荐选项。

## 三、核心功能、网络内核与协议兼容性

Hiddify 依托 **sing-box** 内核处理加密流量与本地分流，实际协议与配置特性如下：

- **支持网络协议**：VLESS、VMess、Trojan、Shadowsocks、Hysteria2、TUIC、Reality、SSH、WireGuard
- **配置文件与订阅**：sing-box JSON、Clash YAML、通用订阅链接、Hiddify Profile — 支持多种主流订阅格式自动识别与自动选点
- **TUN / 透明虚拟网卡**：支持全平台 TUN / VPN 模式
- **DNS 处理特性**：sing-box DNS 分流、DoH / DoT、自动地区分流 DNS
- **路由与分流能力**：按国家地区一键预设分流、自动延迟优选、远程配置选项
- **常见安装包架构与格式**：支持 x86_64、ARM64、arm64-v8a，分发格式包括 .exe、.msix、.apk、.ipa、.dmg、.AppImage、.deb、App Store

## 四、优点、局限性与已知注意事项

### 核心优势
- 支持 Windows/Android/iOS/macOS/Linux 全平台
- 同时兼容 sing-box、Clash 与通用订阅格式
- 内置地区分流预设，降低新手配置门槛

### 局限性与已知问题
- 自动策略选择对需要精细手调规则的高级用户偏黑盒
- 部分地区 App Store 上架状态随合规政策波动
- 已知注意：部分高级用户习惯的 Clash 细粒度策略组界面在自动模式下被简化

## 五、官方下载来源与安全校验

<DownloadCard client-id="hiddify" />

## 六、本专题集群与相关知识导航

<RelatedDocs :links='[{"title":"Hiddify 官方下载渠道与架构选择","href":"/clients/hiddify/download","desc":"区分 GitHub Releases / App Store 与第三方风险"},{"title":"Hiddify 核心功能与配置解析","href":"/clients/hiddify/features","desc":"网络内核、TUN、DNS 与分流规则能力"},{"title":"Hiddify 软件版本与更新记录","href":"/clients/hiddify/versions","desc":"当前核实版本：v5.9.15"},{"title":"Hiddify 协议与服务兼容性","href":"/clients/hiddify/compatibility","desc":"支持协议、配置格式与兼容机场清单"},{"title":"Hiddify 常见故障排查","href":"/clients/hiddify/troubleshooting","desc":"订阅失败、超时、TUN 与权限异常解决"},{"title":"Hiddify 同类替代方案","href":"/clients/hiddify/alternatives","desc":"按平台与使用场景挑选备用客户端"}]' />

### 平台专篇指南

- [Hiddify Windows 版安装与架构说明](/clients/hiddify/windows)
- [Hiddify Android 版安装与架构说明](/clients/hiddify/android)
- [Hiddify iOS / iPadOS 版安装与架构说明](/clients/hiddify/ios)
- [Hiddify macOS 版安装与架构说明](/clients/hiddify/macos)
- [Hiddify Linux 版安装与架构说明](/clients/hiddify/linux)


## 七、兼容服务品牌与替代软件

依据客户端百科兼容性数据库，支持第三方订阅导入的兼容服务商示例（购买前请核对订阅格式与协议匹配）：

<RelatedBrands :slugs='["guangsuyun","xiaoming","yifan","tiziyun","sujie"]' />

### 同类替代软件参考
<RelatedClients :ids='["karing","flclash","v2rayn","clash-mi"]' />

## 八、常见问题（FAQ）

### Hiddify 支持哪些操作系统和底层网络内核？
Hiddify 支持 Windows、Android、iOS、macOS、Linux，底层使用 sing-box 核心，支持 VLESS、VMess、Trojan、Shadowsocks、Hysteria2、TUIC、Reality、SSH、WireGuard 等协议。

### Hiddify 是免费软件还是付费软件？在哪里安全下载？
授权与收费模式为：免费开源（GPL-3.0）。从 github.com/hiddify/hiddify-app/releases 或官方商店链接安装，注意核对发布者身份。
