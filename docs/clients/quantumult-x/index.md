---
title: "Quantumult X（Quantumult X）软件百科 — 官方下载、内核、协议与使用评测"
shortTitle: "Quantumult X"
description: "iOS 资深用户常用网络调试与规则分流客户端（俗称圈 X），以 MITM 重写、定时脚本与精美 UI 见长，但在新兴协议与开箱即用方面门槛高于 Shadowrocket。"
pageLayout: wiki
schemaType: SoftwareApplication
softwareName: "Quantumult X"
softwareDeveloper: "Cross Utility Limited"
softwareVersion: "待核实（以 App Store 显示为准）"
operatingSystems: ["iOS","iPadOS","macOS (Apple Silicon)"]
officialDownloadUrl: "https://apps.apple.com/us/app/quantumult-x/id1443988620"
dataStatus: review-checked
author: 客户端百科研究组
pubDate: 2026-11-26
updatedDate: 2026-11-26
verifiedAt: 2026-11-26
sources:
  - label: "App Store 页面"
    url: "https://apps.apple.com/us/app/quantumult-x/id1443988620"
faq:
  - q: "Quantumult X 支持哪些操作系统和底层网络内核？"
    a: "Quantumult X 支持 iOS、iPadOS、macOS (Apple Silicon)，底层使用 自研网络引擎 核心，支持 Shadowsocks、VMess、VLESS、Trojan、HTTP/Socks5 等协议。"
  - q: "Quantumult X 是免费软件还是付费软件？在哪里安全下载？"
    a: "授权与收费模式为：商业付费应用（App Store 付费购买）（商业闭源授权）。务必通过官方 App Store（ID: 1443988620）购买，警惕破解版或第三方注入脚本带来的隐私泄露。"
---

# Quantumult X（Quantumult X）软件百科全档案

<AnswerSummary
  title="软件核心定义与定位"
  answer="iOS 资深用户常用网络调试与规则分流客户端（俗称圈 X），以 MITM 重写、定时脚本与精美 UI 见长，但在新兴协议与开箱即用方面门槛高于 Shadowrocket。"
  scope="支持平台：iOS、iPadOS、macOS (Apple Silicon) ｜ 底层核心：自研网络引擎 ｜ 维护状态：活跃维护"
  status="active"
  verifiedAt="2026-11-26"
/>

## 一、软件基础实体档案

<SoftwareInfoTable client-id="quantumult-x" />

## 二、开发者、维护状态与已核实版本

- **开发与维护主体**：Cross Utility Limited（闭源商业软件，授权协议：商业闭源授权）。
- **当前核实版本**：`待核实（以 App Store 显示为准）`（发布日期：待核实；核实方式：archived）。
- **维护状态评估**：该项目保持常规版本迭代与问题修复，可作为当前对应平台的主力推荐选项。

## 三、核心功能、网络内核与协议兼容性

Quantumult X 依托 **自研网络引擎** 内核处理加密流量与本地分流，实际协议与配置特性如下：

- **支持网络协议**：Shadowsocks、VMess、VLESS、Trojan、HTTP/Socks5
- **配置文件与订阅**：Quantumult X Conf、resource-parser 解析脚本 — 支持节点订阅与解析脚本转换，原生不直接运行 Clash YAML（需 parser）
- **TUN / 透明虚拟网卡**：基于 iOS NEPacketTunnelProvider
- **DNS 处理特性**：自定义 DNS 服务器与过滤、DoH
- **路由与分流能力**：强大分流规则、HTTP 请求/响应重写、MITM 抓包、Task 定时任务与 JS 脚本
- **常见安装包架构与格式**：支持 ARM64，分发格式包括 App Store

## 四、优点、局限性与已知注意事项

### 核心优势
- 重写（Rewrite）、MITM 与脚本自动化生态极成熟
- 界面交互细腻

### 局限性与已知问题
- 商业付费且无免费版
- 配置文件学习成本高，对部分新协议支持相对保守
- 已知注意：对部分新型传输协议（如部分 VLESS-Reality/Hysteria2 场景）兼容进度不如 Shadowrocket 激进
- 已知注意：配置语法门槛较高

## 五、官方下载来源与安全校验

<DownloadCard client-id="quantumult-x" />

## 六、本专题集群与相关知识导航

<RelatedDocs :links='[{"title":"Quantumult X 官方下载来源","href":"/clients/quantumult-x/download","desc":"核实发布仓库、商店页面与安全警告"},{"title":"全站软件版本档案","href":"/versions/","desc":"当前核实版本：待核实（以 App Store 显示为准）"},{"title":"客户端兼容性数据库","href":"/compatibility/","desc":"查询支持协议与兼容机场服务商"}]' />



## 七、兼容服务品牌与替代软件

依据客户端百科兼容性数据库，支持第三方订阅导入的兼容服务商示例（购买前请核对订阅格式与协议匹配）：

<RelatedBrands :slugs='["guangsuyun","muguang","xingdaomeng","weifeng"]' />

### 同类替代软件参考
<RelatedClients :ids='["shadowrocket","stash","surge"]' />

## 八、常见问题（FAQ）

### Quantumult X 支持哪些操作系统和底层网络内核？
Quantumult X 支持 iOS、iPadOS、macOS (Apple Silicon)，底层使用 自研网络引擎 核心，支持 Shadowsocks、VMess、VLESS、Trojan、HTTP/Socks5 等协议。

### Quantumult X 是免费软件还是付费软件？在哪里安全下载？
授权与收费模式为：商业付费应用（App Store 付费购买）（商业闭源授权）。务必通过官方 App Store（ID: 1443988620）购买，警惕破解版或第三方注入脚本带来的隐私泄露。
