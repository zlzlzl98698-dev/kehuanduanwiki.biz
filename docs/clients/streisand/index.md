---
title: "Streisand（Streisand）软件百科 — 官方下载、内核、协议与使用评测"
shortTitle: "Streisand"
description: "iOS 端免费可用的多协议代理客户端，重点支持 VLESS、VMess、Trojan、Hysteria2 等协议，适合在无付费购买条件时配合通用订阅使用。"
pageLayout: wiki
schemaType: SoftwareApplication
softwareName: "Streisand"
softwareDeveloper: "Streisand App"
softwareVersion: "待核实（以 App Store 显示为准）"
operatingSystems: ["iOS","iPadOS","macOS (Apple Silicon)"]
officialDownloadUrl: "https://apps.apple.com/us/app/streisand/id6450534064"
dataStatus: review-checked
author: 客户端百科研究组
pubDate: 2026-11-26
updatedDate: 2026-11-26
verifiedAt: 2026-11-26
sources:
  - label: "App Store 页面"
    url: "https://apps.apple.com/us/app/streisand/id6450534064"
faq:
  - q: "Streisand 支持哪些操作系统和底层网络内核？"
    a: "Streisand 支持 iOS、iPadOS、macOS (Apple Silicon)，底层使用 Xray / sing-box 兼容引擎 核心，支持 VLESS、VMess、Trojan、Shadowsocks、Hysteria2、Reality、WireGuard 等协议。"
  - q: "Streisand 是免费软件还是付费软件？在哪里安全下载？"
    a: "授权与收费模式为：App Store 免费下载（具体内购项目以地区商店为准）（商业免费/内购（以商店显示为准））。通过 App Store 官方 ID 6450534064 下载安装，注意区分仿冒应用。"
---

# Streisand（Streisand）软件百科全档案

<AnswerSummary
  title="软件核心定义与定位"
  answer="iOS 端免费可用的多协议代理客户端，重点支持 VLESS、VMess、Trojan、Hysteria2 等协议，适合在无付费购买条件时配合通用订阅使用。"
  scope="支持平台：iOS、iPadOS、macOS (Apple Silicon) ｜ 底层核心：Xray / sing-box 兼容引擎 ｜ 维护状态：活跃维护"
  status="active"
  verifiedAt="2026-11-26"
/>

## 一、软件基础实体档案

<SoftwareInfoTable client-id="streisand" />

## 二、开发者、维护状态与已核实版本

- **开发与维护主体**：Streisand App（闭源应用，授权协议：商业免费/内购（以商店显示为准））。
- **当前核实版本**：`待核实（以 App Store 显示为准）`（发布日期：待核实；核实方式：archived）。
- **维护状态评估**：该项目保持常规版本迭代与问题修复，可作为当前对应平台的主力推荐选项。

## 三、核心功能、网络内核与协议兼容性

Streisand 依托 **Xray / sing-box 兼容引擎** 内核处理加密流量与本地分流，实际协议与配置特性如下：

- **支持网络协议**：VLESS、VMess、Trojan、Shadowsocks、Hysteria2、Reality、WireGuard
- **配置文件与订阅**：通用节点链接、Base64 订阅 — 支持标准 V2Ray/Xray 节点链接与订阅导入
- **TUN / 透明虚拟网卡**：基于 iOS NEPacketTunnelProvider
- **DNS 处理特性**：基础 DNS 设置与分流
- **路由与分流能力**：基础白名单/黑名单分流规则、按需连接
- **常见安装包架构与格式**：支持 ARM64，分发格式包括 App Store

## 四、优点、局限性与已知注意事项

### 核心优势
- 基础版本免费下载
- 对 VLESS/Reality 等协议支持较好

### 局限性与已知问题
- 闭源且高级规则生态弱于 Shadowrocket 与 Stash
- 已知注意：不适合依赖复杂 Clash YAML 策略组的用户
- 已知注意：高级调试能力弱于 Shadowrocket/Surge

## 五、官方下载来源与安全校验

<DownloadCard client-id="streisand" />

## 六、本专题集群与相关知识导航

<RelatedDocs :links='[{"title":"Streisand 官方下载来源","href":"/clients/streisand/download","desc":"核实发布仓库、商店页面与安全警告"},{"title":"全站软件版本档案","href":"/versions/","desc":"当前核实版本：待核实（以 App Store 显示为准）"},{"title":"客户端兼容性数据库","href":"/compatibility/","desc":"查询支持协议与兼容机场服务商"}]' />



## 七、兼容服务品牌与替代软件

依据客户端百科兼容性数据库，支持第三方订阅导入的兼容服务商示例（购买前请核对订阅格式与协议匹配）：

<RelatedBrands :slugs='["guangsuyun","xiaoming","yifan","tiziyun"]' />

### 同类替代软件参考
<RelatedClients :ids='["shadowrocket","karing","hiddify","oneclick"]' />

## 八、常见问题（FAQ）

### Streisand 支持哪些操作系统和底层网络内核？
Streisand 支持 iOS、iPadOS、macOS (Apple Silicon)，底层使用 Xray / sing-box 兼容引擎 核心，支持 VLESS、VMess、Trojan、Shadowsocks、Hysteria2、Reality、WireGuard 等协议。

### Streisand 是免费软件还是付费软件？在哪里安全下载？
授权与收费模式为：App Store 免费下载（具体内购项目以地区商店为准）（商业免费/内购（以商店显示为准））。通过 App Store 官方 ID 6450534064 下载安装，注意区分仿冒应用。
