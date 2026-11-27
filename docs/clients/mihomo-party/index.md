---
title: "Mihomo Party（Mihomo Party）软件百科 — 官方下载、内核、协议与使用评测"
shortTitle: "Mihomo Party"
description: "基于 Electron 与 Mihomo 的桌面客户端，适合用于历史教程参考和配置迁移场景；按项目最新维护风险提示，不宜未经核实作为新装首选。"
pageLayout: wiki
schemaType: SoftwareApplication
softwareName: "Mihomo Party"
softwareDeveloper: "mihomo-party-org（项目演进需单独核实）"
softwareVersion: "v2.0.5"
operatingSystems: ["Windows","macOS","Linux"]
officialDownloadUrl: "https://github.com/mihomo-party-org/mihomo-party/releases"
dataStatus: verified
author: 客户端百科研究组
pubDate: 2026-11-26
updatedDate: 2026-11-26
verifiedAt: 2026-11-26
sources:
  - label: "第三方代理客户端资料记录"
    url: "local://source/clients"
faq:
  - q: "Mihomo Party 支持哪些操作系统和底层网络内核？"
    a: "Mihomo Party 支持 Windows、macOS、Linux，底层使用 Mihomo 核心，支持 Shadowsocks、VMess、VLESS、Trojan、Hysteria2、TUIC、Reality 等协议。"
  - q: "Mihomo Party 是免费软件还是付费软件？在哪里安全下载？"
    a: "授权与收费模式为：免费开源（GPL-3.0）。由于项目名称与维护仓库经历过变动，使用前必须核实当前官方仓库归属与近期更新记录，不建议未核实直接当作新装首选。"
---

# Mihomo Party（Mihomo Party）软件百科全档案

<AnswerSummary
  title="软件核心定义与定位"
  answer="基于 Electron 与 Mihomo 的桌面客户端，适合用于历史教程参考和配置迁移场景；按项目最新维护风险提示，不宜未经核实作为新装首选。"
  scope="支持平台：Windows、macOS、Linux ｜ 底层核心：Mihomo ｜ 维护状态：维护资源有限"
  status="limited"
  verifiedAt="2026-11-26"
/>

## 一、软件基础实体档案

<SoftwareInfoTable client-id="mihomo-party" />

## 二、开发者、维护状态与已核实版本

- **开发与维护主体**：mihomo-party-org（项目演进需单独核实）（开源（历史仓库与迁移分支需核实），授权协议：GPL-3.0）。
- **当前核实版本**：`v2.0.5`（发布日期：2026-11-20；核实方式：github-releases-api）。
- **维护状态评估**：请注意：该项目当前维护资源有限或存在版本归属变动风险，使用前请务必核实官方安全提示并了解替代方案。

## 三、核心功能、网络内核与协议兼容性

Mihomo Party 依托 **Mihomo** 内核处理加密流量与本地分流，实际协议与配置特性如下：

- **支持网络协议**：Shadowsocks、VMess、VLESS、Trojan、Hysteria2、TUIC、Reality
- **配置文件与订阅**：Clash YAML、Mihomo YAML、覆写脚本 — 支持标准 Mihomo/Clash YAML 订阅
- **TUN / 透明虚拟网卡**：支持（内置内核与虚拟网卡模式）
- **DNS 处理特性**：内置 Mihomo DNS、Fake-IP / Redir-Host
- **路由与分流能力**：可视化覆写配置、子配置管理、WebDAV 同步
- **常见安装包架构与格式**：支持 x86_64、ARM64，分发格式包括 .exe、.7z、.dmg、.deb、.AppImage

## 四、优点、局限性与已知注意事项

### 核心优势
- 可视化配置项丰富，历史中文教程多
- 支持子配置与覆写规则

### 局限性与已知问题
- Electron 架构内存占用相对较高
- 项目维护状态需单独核实，存在版本归属确认风险
- 已知注意：维护状态与仓库变更需单独核实
- 已知注意：历史教程较多但安装前需确认新版本来源可靠性

## 五、官方下载来源与安全校验

<DownloadCard client-id="mihomo-party" />

## 六、本专题集群与相关知识导航

<RelatedDocs :links='[{"title":"Mihomo Party 官方下载来源","href":"/clients/mihomo-party/download","desc":"核实发布仓库、商店页面与安全警告"},{"title":"全站软件版本档案","href":"/versions/","desc":"当前核实版本：v2.0.5"},{"title":"客户端兼容性数据库","href":"/compatibility/","desc":"查询支持协议与兼容机场服务商"}]' />



## 七、兼容服务品牌与替代软件

依据客户端百科兼容性数据库，支持第三方订阅导入的兼容服务商示例（购买前请核对订阅格式与协议匹配）：

<RelatedBrands :slugs='["guangsuyun","muguang","xingdaomeng"]' />

### 同类替代软件参考
<RelatedClients :ids='["clash-verge-rev","flclash","clash-nyanpasu"]' />

## 八、常见问题（FAQ）

### Mihomo Party 支持哪些操作系统和底层网络内核？
Mihomo Party 支持 Windows、macOS、Linux，底层使用 Mihomo 核心，支持 Shadowsocks、VMess、VLESS、Trojan、Hysteria2、TUIC、Reality 等协议。

### Mihomo Party 是免费软件还是付费软件？在哪里安全下载？
授权与收费模式为：免费开源（GPL-3.0）。由于项目名称与维护仓库经历过变动，使用前必须核实当前官方仓库归属与近期更新记录，不建议未核实直接当作新装首选。
