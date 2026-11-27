---
title: "Stash（Stash）软件百科 — 官方下载、内核、协议与使用评测"
shortTitle: "Stash"
description: "苹果生态中与 Clash 配置体系契合度极高的商业代理客户端，直接兼容 Clash YAML 策略组并提供现代化的仪表盘、覆写（Stoverride）与抓包能力。"
pageLayout: wiki
schemaType: SoftwareApplication
softwareName: "Stash"
softwareDeveloper: "Stash App Studio"
softwareVersion: "待核实（以 App Store / 官网为准）"
operatingSystems: ["iOS","iPadOS","macOS","tvOS"]
officialDownloadUrl: "https://apps.apple.com/us/app/stash-rule-based-proxy/id1596063349"
dataStatus: review-checked
author: 客户端百科研究组
pubDate: 2026-11-26
updatedDate: 2026-11-26
verifiedAt: 2026-11-26
sources:
  - label: "Stash 官方文档"
    url: "https://stash.wiki/"
  - label: "App Store 页面"
    url: "https://apps.apple.com/us/app/stash-rule-based-proxy/id1596063349"
faq:
  - q: "Stash 支持哪些操作系统和底层网络内核？"
    a: "Stash 支持 iOS、iPadOS、macOS、tvOS，底层使用 兼容 Clash 规则引擎（自研实现） 核心，支持 Shadowsocks、VMess、VLESS、Trojan、Hysteria2、TUIC、WireGuard、Snell 等协议。"
  - q: "Stash 是免费软件还是付费软件？在哪里安全下载？"
    a: "授权与收费模式为：商业付费应用（美区 App Store 买断，macOS 独立或跨端授权以官方为准）（商业闭源授权）。仅通过官方 App Store 或 stash.wiki 获取。"
---

# Stash（Stash）软件百科全档案

<AnswerSummary
  title="软件核心定义与定位"
  answer="苹果生态中与 Clash 配置体系契合度极高的商业代理客户端，直接兼容 Clash YAML 策略组并提供现代化的仪表盘、覆写（Stoverride）与抓包能力。"
  scope="支持平台：iOS、iPadOS、macOS、tvOS ｜ 底层核心：兼容 Clash 规则引擎（自研实现） ｜ 维护状态：活跃维护"
  status="active"
  verifiedAt="2026-11-26"
/>

## 一、软件基础实体档案

<SoftwareInfoTable client-id="stash" />

## 二、开发者、维护状态与已核实版本

- **开发与维护主体**：Stash App Studio（闭源商业软件，授权协议：商业闭源授权）。
- **当前核实版本**：`待核实（以 App Store / 官网为准）`（发布日期：待核实；核实方式：archived）。
- **维护状态评估**：该项目保持常规版本迭代与问题修复，可作为当前对应平台的主力推荐选项。

## 三、核心功能、网络内核与协议兼容性

Stash 依托 **兼容 Clash 规则引擎（自研实现）** 内核处理加密流量与本地分流，实际协议与配置特性如下：

- **支持网络协议**：Shadowsocks、VMess、VLESS、Trojan、Hysteria2、TUIC、WireGuard、Snell
- **配置文件与订阅**：Clash YAML、Stash Stoverride 覆写 — 直接兼容标准 Clash / Mihomo YAML 订阅链接，支持覆写模块
- **TUN / 透明虚拟网卡**：支持 iOS NEPacketTunnelProvider 与 macOS TUN 增强模式
- **DNS 处理特性**：Fake-IP、DoH / DoT / DoQ、Nameserver 分流
- **路由与分流能力**：完整 Clash 策略组、HTTP 抓包与请求改写、JavaScript 脚本、Stoverride 覆写
- **常见安装包架构与格式**：支持 ARM64、x86_64 (macOS)，分发格式包括 App Store、.dmg (macOS 官网版)

## 四、优点、局限性与已知注意事项

### 核心优势
- 原生兼容 Clash YAML，桌面与 iPhone 配置无缝复用
- 界面美观、支持覆写与脚本
- 覆盖 iOS / macOS / tvOS

### 局限性与已知问题
- 商业付费软件，购置成本高于免费开源或 Shadowrocket
- 闭源实现
- 已知注意：价格相对 Shadowrocket 更高
- 已知注意：对最新极冷门协议的同步可能略晚于开源 Mihomo 内核

## 五、官方下载来源与安全校验

<DownloadCard client-id="stash" />

## 六、本专题集群与相关知识导航

<RelatedDocs :links='[{"title":"Stash 官方下载来源","href":"/clients/stash/download","desc":"核实发布仓库、商店页面与安全警告"},{"title":"全站软件版本档案","href":"/versions/","desc":"当前核实版本：待核实（以 App Store / 官网为准）"},{"title":"客户端兼容性数据库","href":"/compatibility/","desc":"查询支持协议与兼容机场服务商"}]' />



## 七、兼容服务品牌与替代软件

依据客户端百科兼容性数据库，支持第三方订阅导入的兼容服务商示例（购买前请核对订阅格式与协议匹配）：

<RelatedBrands :slugs='["guangsuyun","muguang","xingdaomeng","weifeng","sujie","tiziyun"]' />

### 同类替代软件参考
<RelatedClients :ids='["shadowrocket","quantumult-x","surge","clash-mi"]' />

## 八、常见问题（FAQ）

### Stash 支持哪些操作系统和底层网络内核？
Stash 支持 iOS、iPadOS、macOS、tvOS，底层使用 兼容 Clash 规则引擎（自研实现） 核心，支持 Shadowsocks、VMess、VLESS、Trojan、Hysteria2、TUIC、WireGuard、Snell 等协议。

### Stash 是免费软件还是付费软件？在哪里安全下载？
授权与收费模式为：商业付费应用（美区 App Store 买断，macOS 独立或跨端授权以官方为准）（商业闭源授权）。仅通过官方 App Store 或 stash.wiki 获取。
