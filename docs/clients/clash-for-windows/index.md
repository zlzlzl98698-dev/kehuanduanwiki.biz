---
title: "Clash for Windows (已停更) 百科 — 停更风险与替代迁移"
shortTitle: "Clash for Windows"
description: "曾最受欢迎的桌面 Clash 图形客户端，已于 2023 年底停止维护。本站保留该实体档案用于承接历史搜索词、提示第三方投毒风险并指导迁移至 Clash Verge Rev 等活跃开源客户端。"
pageLayout: wiki
schemaType: SoftwareApplication
softwareName: "Clash for Windows"
softwareDeveloper: "Fndroid（原项目已于 2023 年底停止维护并删库）"
softwareVersion: "已停更（无官方后续更新，历史上最终版本为 0.20.x 系列）"
operatingSystems: ["Windows","macOS","Linux（历史支持）"]
officialDownloadUrl: "无官方下载源（已停止维护，请迁移至 Clash Verge Rev 或 FlClash）"
dataStatus: review-checked
author: 客户端百科研究组
pubDate: 2026-11-26
updatedDate: 2026-11-26
verifiedAt: 2026-11-26
sources:
  - label: "客户端百科安全归档说明"
    url: "/risks/unmaintained-software"
faq:
  - q: "Clash for Windows 支持哪些操作系统和底层网络内核？"
    a: "Clash for Windows 支持 Windows、macOS、Linux（历史支持），底层使用 旧版 Clash / Clash Premium 内核（已停更） 核心，支持 Shadowsocks、VMess、Trojan（缺乏原生 VLESS / Hysteria2 支持） 等协议。"
  - q: "Clash for Windows 是免费软件还是付费软件？在哪里安全下载？"
    a: "授权与收费模式为：已停止维护，强烈建议迁移（曾为闭源免费软件）。极高安全警示：Clash for Windows 已于 2023 年底停止维护并撤下官方仓库。当前互联网上声称“CFW 最新版/中文汉化破解版”的网站极易捆绑木马或后门程序，且旧版内核不支持 VLESS/Hysteria2 并存在已披露的远程漏洞，请立即迁移至 Clash Verge Rev、FlClash 或 v2rayN。"
---

# Clash for Windows（Clash for Windows (Archived)）软件百科全档案

<AnswerSummary
  title="软件核心定义与定位"
  answer="曾最受欢迎的桌面 Clash 图形客户端，已于 2023 年底停止维护。本站保留该实体档案用于承接历史搜索词、提示第三方投毒风险并指导迁移至 Clash Verge Rev 等活跃开源客户端。"
  scope="支持平台：Windows、macOS、Linux（历史支持） ｜ 底层核心：旧版 Clash / Clash Premium 内核（已停更） ｜ 维护状态：已停止维护"
  status="archived"
  verifiedAt="2026-11-26"
/>

## 一、软件基础实体档案

<SoftwareInfoTable client-id="clash-for-windows" />

## 二、开发者、维护状态与已核实版本

- **开发与维护主体**：Fndroid（原项目已于 2023 年底停止维护并删库）（闭源且已停止维护，授权协议：曾为闭源免费软件）。
- **当前核实版本**：`已停更（无官方后续更新，历史上最终版本为 0.20.x 系列）`（发布日期：2023-11（停止维护时间节点）；核实方式：archived）。
- **维护状态评估**：高危警示：该项目已停止维护且官方仓库已下线，请立即停止从第三方非授权站下载并迁移至活跃替代客户端。

## 三、核心功能、网络内核与协议兼容性

Clash for Windows 依托 **旧版 Clash / Clash Premium 内核（已停更）** 内核处理加密流量与本地分流，实际协议与配置特性如下：

- **支持网络协议**：Shadowsocks、VMess、Trojan（缺乏原生 VLESS / Hysteria2 支持）
- **配置文件与订阅**：旧版 Clash YAML — 无法原生兼容 VLESS-Reality、Hysteria2 等新协议机场订阅
- **TUN / 透明虚拟网卡**：旧版 Service Mode
- **DNS 处理特性**：旧版 Fake-IP / Redir-Host
- **路由与分流能力**：旧版规则模式（已存在已知漏洞且停止安全补丁）
- **常见安装包架构与格式**：支持 x86_64、ARM64，分发格式包括 已归档，不再提供官方下载

## 四、优点、局限性与已知注意事项

### 核心优势
- 曾建立 Clash YAML 交互与配置体系标准

### 局限性与已知问题
- 已彻底停止维护与安全修复
- 不支持 VLESS / Hysteria2 等现代协议
- 网上大量假冒安装包存在高危木马风险
- 已知注意：已停止安全更新
- 已知注意：原生不支持 VLESS、Reality、Hysteria2
- 已知注意：假冒下载站与投毒安装包泛滥

## 五、官方下载来源与安全校验

<DownloadCard client-id="clash-for-windows" />

## 六、本专题集群与相关知识导航

<RelatedDocs :links='[{"title":"Clash for Windows 官方下载来源","href":"/clients/clash-for-windows/download","desc":"核实发布仓库、商店页面与安全警告"},{"title":"全站软件版本档案","href":"/versions/","desc":"当前核实版本：已停更（无官方后续更新，历史上最终版本为 0.20.x 系列）"},{"title":"客户端兼容性数据库","href":"/compatibility/","desc":"查询支持协议与兼容机场服务商"}]' />



## 七、兼容服务品牌与替代软件

该实体当前无直接匹配的第三方兼容品牌推荐清单（或已归档停更）。



### 同类替代软件参考
<RelatedClients :ids='["clash-verge-rev","flclash","clash-nyanpasu","v2rayn"]' />

## 八、常见问题（FAQ）

### Clash for Windows 支持哪些操作系统和底层网络内核？
Clash for Windows 支持 Windows、macOS、Linux（历史支持），底层使用 旧版 Clash / Clash Premium 内核（已停更） 核心，支持 Shadowsocks、VMess、Trojan（缺乏原生 VLESS / Hysteria2 支持） 等协议。

### Clash for Windows 是免费软件还是付费软件？在哪里安全下载？
授权与收费模式为：已停止维护，强烈建议迁移（曾为闭源免费软件）。极高安全警示：Clash for Windows 已于 2023 年底停止维护并撤下官方仓库。当前互联网上声称“CFW 最新版/中文汉化破解版”的网站极易捆绑木马或后门程序，且旧版内核不支持 VLESS/Hysteria2 并存在已披露的远程漏洞，请立即迁移至 Clash Verge Rev、FlClash 或 v2rayN。
