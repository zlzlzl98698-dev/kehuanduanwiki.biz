---
title: "Potatso（Potatso (Potatso Lite)）软件百科 — 官方下载、内核、协议与使用评测"
shortTitle: "Potatso"
description: "历史悠久的 iOS 轻量代理工具，主要面向 Shadowsocks、SSR、SOCKS 与 HTTP(S) 协议，因缺乏 VLESS/Hysteria2 支持，现阶段多作历史兼容用途。"
pageLayout: wiki
schemaType: SoftwareApplication
softwareName: "Potatso"
softwareDeveloper: "Potatso Lab"
softwareVersion: "待核实（以 App Store 显示为准）"
operatingSystems: ["iOS","iPadOS"]
officialDownloadUrl: "https://apps.apple.com/us/app/potatso-lite/id1239860606"
dataStatus: review-checked
author: 客户端百科研究组
pubDate: 2026-11-26
updatedDate: 2026-11-26
verifiedAt: 2026-11-26
sources:
  - label: "App Store 页面"
    url: "https://apps.apple.com/us/app/potatso-lite/id1239860606"
faq:
  - q: "Potatso 支持哪些操作系统和底层网络内核？"
    a: "Potatso 支持 iOS、iPadOS，底层使用 传统轻量网络引擎 核心，支持 Shadowsocks、SSR、SOCKS5、HTTP(S) 等协议。"
  - q: "Potatso 是免费软件还是付费软件？在哪里安全下载？"
    a: "授权与收费模式为：免费下载（含内购）（商业应用（免费基础版/内购））。仅适用于仍在使用 Shadowsocks 等传统协议的兼容场景，不建议作为 VLESS 机场主力端。"
---

# Potatso（Potatso (Potatso Lite)）软件百科全档案

<AnswerSummary
  title="软件核心定义与定位"
  answer="历史悠久的 iOS 轻量代理工具，主要面向 Shadowsocks、SSR、SOCKS 与 HTTP(S) 协议，因缺乏 VLESS/Hysteria2 支持，现阶段多作历史兼容用途。"
  scope="支持平台：iOS、iPadOS ｜ 底层核心：传统轻量网络引擎 ｜ 维护状态：维护资源有限"
  status="limited"
  verifiedAt="2026-11-26"
/>

## 一、软件基础实体档案

<SoftwareInfoTable client-id="potatso" />

## 二、开发者、维护状态与已核实版本

- **开发与维护主体**：Potatso Lab（闭源应用，授权协议：商业应用（免费基础版/内购））。
- **当前核实版本**：`待核实（以 App Store 显示为准）`（发布日期：待核实；核实方式：archived）。
- **维护状态评估**：请注意：该项目当前维护资源有限或存在版本归属变动风险，使用前请务必核实官方安全提示并了解替代方案。

## 三、核心功能、网络内核与协议兼容性

Potatso 依托 **传统轻量网络引擎** 内核处理加密流量与本地分流，实际协议与配置特性如下：

- **支持网络协议**：Shadowsocks、SSR、SOCKS5、HTTP(S)
- **配置文件与订阅**：单节点导入、基础规则集 — 支持早期 SS/SSR 订阅，缺乏现代 VLESS/Hysteria2 支持
- **TUN / 透明虚拟网卡**：基于 iOS NEPacketTunnelProvider
- **DNS 处理特性**：基础自定义 DNS
- **路由与分流能力**：基础智能分流与代理组
- **常见安装包架构与格式**：支持 ARM64，分发格式包括 App Store

## 四、优点、局限性与已知注意事项

### 核心优势
- 操作极简，老旧 iOS 兼容度高

### 局限性与已知问题
- 不支持 VLESS、Reality、Hysteria2 等主流新协议
- 功能迭代有限
- 已知注意：不支持 VLESS、Reality、Hysteria2 等现代协议

## 五、官方下载来源与安全校验

<DownloadCard client-id="potatso" />

## 六、本专题集群与相关知识导航

<RelatedDocs :links='[{"title":"Potatso 官方下载来源","href":"/clients/potatso/download","desc":"核实发布仓库、商店页面与安全警告"},{"title":"全站软件版本档案","href":"/versions/","desc":"当前核实版本：待核实（以 App Store 显示为准）"},{"title":"客户端兼容性数据库","href":"/compatibility/","desc":"查询支持协议与兼容机场服务商"}]' />



## 七、兼容服务品牌与替代软件

依据客户端百科兼容性数据库，支持第三方订阅导入的兼容服务商示例（购买前请核对订阅格式与协议匹配）：

<RelatedBrands :slugs='["quanqiu","weitu"]' />

### 同类替代软件参考
<RelatedClients :ids='["shadowrocket","karing","clash-mi","streisand"]' />

## 八、常见问题（FAQ）

### Potatso 支持哪些操作系统和底层网络内核？
Potatso 支持 iOS、iPadOS，底层使用 传统轻量网络引擎 核心，支持 Shadowsocks、SSR、SOCKS5、HTTP(S) 等协议。

### Potatso 是免费软件还是付费软件？在哪里安全下载？
授权与收费模式为：免费下载（含内购）（商业应用（免费基础版/内购））。仅适用于仍在使用 Shadowsocks 等传统协议的兼容场景，不建议作为 VLESS 机场主力端。
