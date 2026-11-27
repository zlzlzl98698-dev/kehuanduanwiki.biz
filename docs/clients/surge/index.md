---
title: "Surge（Surge (Surge 5 / Surge Mac)）软件百科 — 官方下载、内核、协议与使用评测"
shortTitle: "Surge"
description: "苹果生态定位最高端的专业网络调试与代理工具（Surge 5 / Surge Mac），主打精密流量诊断、Ponte 组网与旁路由网关能力，适合开发者与重度网络工程用户。"
pageLayout: wiki
schemaType: SoftwareApplication
softwareName: "Surge"
softwareDeveloper: "Blankwonder / Yachen Liu"
softwareVersion: "待核实（以官网 nssurge.com 及 App Store 为准）"
operatingSystems: ["iOS","iPadOS","macOS","tvOS"]
officialDownloadUrl: "https://apps.apple.com/us/app/surge-5/id1442620678"
dataStatus: review-checked
author: 客户端百科研究组
pubDate: 2026-11-26
updatedDate: 2026-11-26
verifiedAt: 2026-11-26
sources:
  - label: "Surge 官方网站"
    url: "https://nssurge.com/"
  - label: "Surge 5 App Store"
    url: "https://apps.apple.com/us/app/surge-5/id1442620678"
faq:
  - q: "Surge 支持哪些操作系统和底层网络内核？"
    a: "Surge 支持 iOS、iPadOS、macOS、tvOS，底层使用 Surge 自研网络调试引擎 核心，支持 Shadowsocks、VMess、Trojan、Hysteria2、TUIC、Snell、WireGuard、HTTP/HTTPS/Socks5 等协议。"
  - q: "Surge 是免费软件还是付费软件？在哪里安全下载？"
    a: "授权与收费模式为：商业付费软件（Surge 5 含应用内购订阅/解锁，Surge Mac 按设备数一次性授权及更新订阅，价格较高）（商业订阅 / 买断授权）。仅从 nssurge.com 或 App Store 官方页面获取，切勿使用破解版（涉及系统根证书与完整流量解密风险）。"
---

# Surge（Surge (Surge 5 / Surge Mac)）软件百科全档案

<AnswerSummary
  title="软件核心定义与定位"
  answer="苹果生态定位最高端的专业网络调试与代理工具（Surge 5 / Surge Mac），主打精密流量诊断、Ponte 组网与旁路由网关能力，适合开发者与重度网络工程用户。"
  scope="支持平台：iOS、iPadOS、macOS、tvOS ｜ 底层核心：Surge 自研网络调试引擎 ｜ 维护状态：活跃维护"
  status="active"
  verifiedAt="2026-11-26"
/>

## 一、软件基础实体档案

<SoftwareInfoTable client-id="surge" />

## 二、开发者、维护状态与已核实版本

- **开发与维护主体**：Blankwonder / Yachen Liu（闭源商业软件，授权协议：商业订阅 / 买断授权）。
- **当前核实版本**：`待核实（以官网 nssurge.com 及 App Store 为准）`（发布日期：待核实；核实方式：archived）。
- **维护状态评估**：该项目保持常规版本迭代与问题修复，可作为当前对应平台的主力推荐选项。

## 三、核心功能、网络内核与协议兼容性

Surge 依托 **Surge 自研网络调试引擎** 内核处理加密流量与本地分流，实际协议与配置特性如下：

- **支持网络协议**：Shadowsocks、VMess、Trojan、Hysteria2、TUIC、Snell、WireGuard、HTTP/HTTPS/Socks5
- **配置文件与订阅**：Surge INI Conf、Surge Module — 支持托管配置、节点列表订阅；部分新协议（如 VLESS）支持情况需以官方版本说明为准
- **TUN / 透明虚拟网卡**：支持 iOS NEPacketTunnelProvider 与 macOS Enhanced Mode / Ponte
- **DNS 处理特性**：Local DNS Mapping、DoH / DoT / DoQ、DNS 并发测速
- **路由与分流能力**：企业级网络调试仪表盘、MITM 抓包、Ponte 内网穿透、Wi-Fi 辅助与网关模式
- **常见安装包架构与格式**：支持 ARM64、x86_64 (macOS)，分发格式包括 App Store (iOS/tvOS)、.dmg (macOS 官网)

## 四、优点、局限性与已知注意事项

### 核心优势
- 顶级网络调试与抓包分析能力
- 稳定性与 macOS 系统集成度极高
- 原生支持 Snell 与 Ponte 异地组网

### 局限性与已知问题
- 商业授权价格高昂
- 并非所有 VLESS 机场都能免转换直接接入
- 已知注意：授权费用明显高于同类客户端
- 已知注意：VLESS 原生支持不如开源 Mihomo/Xray 体系全面，部分 VLESS 机场需依赖订阅转换或官方说明

## 五、官方下载来源与安全校验

<DownloadCard client-id="surge" />

## 六、本专题集群与相关知识导航

<RelatedDocs :links='[{"title":"Surge 官方下载来源","href":"/clients/surge/download","desc":"核实发布仓库、商店页面与安全警告"},{"title":"全站软件版本档案","href":"/versions/","desc":"当前核实版本：待核实（以官网 nssurge.com 及 App Store 为准）"},{"title":"客户端兼容性数据库","href":"/compatibility/","desc":"查询支持协议与兼容机场服务商"}]' />



## 七、兼容服务品牌与替代软件

依据客户端百科兼容性数据库，支持第三方订阅导入的兼容服务商示例（购买前请核对订阅格式与协议匹配）：

<RelatedBrands :slugs='["muguang","xingdaomeng","weitu","quanqiu"]' />

### 同类替代软件参考
<RelatedClients :ids='["stash","shadowrocket","quantumult-x","clash-verge-rev"]' />

## 八、常见问题（FAQ）

### Surge 支持哪些操作系统和底层网络内核？
Surge 支持 iOS、iPadOS、macOS、tvOS，底层使用 Surge 自研网络调试引擎 核心，支持 Shadowsocks、VMess、Trojan、Hysteria2、TUIC、Snell、WireGuard、HTTP/HTTPS/Socks5 等协议。

### Surge 是免费软件还是付费软件？在哪里安全下载？
授权与收费模式为：商业付费软件（Surge 5 含应用内购订阅/解锁，Surge Mac 按设备数一次性授权及更新订阅，价格较高）（商业订阅 / 买断授权）。仅从 nssurge.com 或 App Store 官方页面获取，切勿使用破解版（涉及系统根证书与完整流量解密风险）。
