---
title: "Clash Nyanpasu（Clash Nyanpasu）软件百科 — 官方下载、内核、协议与使用评测"
shortTitle: "Clash Nyanpasu"
description: "基于 Tauri 的桌面端 Clash 分支客户端，支持在 Mihomo 与 Clash-RS 等内核间切换，并提供链式配置覆写功能。"
pageLayout: wiki
schemaType: SoftwareApplication
softwareName: "Clash Nyanpasu"
softwareDeveloper: "LibNyanpasu 团队"
softwareVersion: "v2.0.1"
operatingSystems: ["Windows","macOS","Linux"]
officialDownloadUrl: "https://github.com/libnyanpasu/clash-nyanpasu/releases"
dataStatus: verified
author: 客户端百科研究组
pubDate: 2026-11-26
updatedDate: 2026-11-26
verifiedAt: 2026-11-26
sources:
  - label: "GitHub 官方仓库"
    url: "https://github.com/libnyanpasu/clash-nyanpasu"
faq:
  - q: "Clash Nyanpasu 支持哪些操作系统和底层网络内核？"
    a: "Clash Nyanpasu 支持 Windows、macOS、Linux，底层使用 Mihomo、Clash RS 核心，支持 Shadowsocks、VMess、VLESS、Trojan、Hysteria2、TUIC、Reality 等协议。"
  - q: "Clash Nyanpasu 是免费软件还是付费软件？在哪里安全下载？"
    a: "授权与收费模式为：免费开源（GPL-3.0）。仅通过 github.com/libnyanpasu/clash-nyanpasu 下载，核对 Release 哈希。"
---

# Clash Nyanpasu（Clash Nyanpasu）软件百科全档案

<AnswerSummary
  title="软件核心定义与定位"
  answer="基于 Tauri 的桌面端 Clash 分支客户端，支持在 Mihomo 与 Clash-RS 等内核间切换，并提供链式配置覆写功能。"
  scope="支持平台：Windows、macOS、Linux ｜ 底层核心：Mihomo、Clash RS ｜ 维护状态：活跃维护"
  status="active"
  verifiedAt="2026-11-26"
/>

## 一、软件基础实体档案

<SoftwareInfoTable client-id="clash-nyanpasu" />

## 二、开发者、维护状态与已核实版本

- **开发与维护主体**：LibNyanpasu 团队（开源（GitHub 公开仓库），授权协议：GPL-3.0）。
- **当前核实版本**：`v2.0.1`（发布日期：2026-10-31；核实方式：github-releases-api）。
- **维护状态评估**：该项目保持常规版本迭代与问题修复，可作为当前对应平台的主力推荐选项。

## 三、核心功能、网络内核与协议兼容性

Clash Nyanpasu 依托 **Mihomo / Clash RS** 内核处理加密流量与本地分流，实际协议与配置特性如下：

- **支持网络协议**：Shadowsocks、VMess、VLESS、Trojan、Hysteria2、TUIC、Reality
- **配置文件与订阅**：Clash YAML、Mihomo YAML、Lua/JS 链式覆写 — 支持标准 Clash 订阅及增强链式配置合并
- **TUN / 透明虚拟网卡**：支持（服务模式或内核授权）
- **DNS 处理特性**：基于内置内核的 DNS 配置与覆写
- **路由与分流能力**：支持多种内核切换、增强订阅链（Profile Chain）、实时连接监控
- **常见安装包架构与格式**：支持 x86_64、ARM64，分发格式包括 .exe、.msi、.dmg、.deb、.rpm、.AppImage

## 四、优点、局限性与已知注意事项

### 核心优势
- 支持多内核切换
- 配置链覆写能力强
- 界面精致，资源监测直观

### 局限性与已知问题
- 仅限桌面平台
- 社区规模与第三方教程数量略小于 Clash Verge Rev
- 已知注意：部分高级配置链语法与 Clash Verge Rev 不完全通用

## 五、官方下载来源与安全校验

<DownloadCard client-id="clash-nyanpasu" />

## 六、本专题集群与相关知识导航

<RelatedDocs :links='[{"title":"Clash Nyanpasu 官方下载来源","href":"/clients/clash-nyanpasu/download","desc":"核实发布仓库、商店页面与安全警告"},{"title":"全站软件版本档案","href":"/versions/","desc":"当前核实版本：v2.0.1"},{"title":"客户端兼容性数据库","href":"/compatibility/","desc":"查询支持协议与兼容机场服务商"}]' />



## 七、兼容服务品牌与替代软件

依据客户端百科兼容性数据库，支持第三方订阅导入的兼容服务商示例（购买前请核对订阅格式与协议匹配）：

<RelatedBrands :slugs='["guangsuyun","muguang","xingdaomeng","weifeng","sujie"]' />

### 同类替代软件参考
<RelatedClients :ids='["clash-verge-rev","flclash","mihomo-party"]' />

## 八、常见问题（FAQ）

### Clash Nyanpasu 支持哪些操作系统和底层网络内核？
Clash Nyanpasu 支持 Windows、macOS、Linux，底层使用 Mihomo、Clash RS 核心，支持 Shadowsocks、VMess、VLESS、Trojan、Hysteria2、TUIC、Reality 等协议。

### Clash Nyanpasu 是免费软件还是付费软件？在哪里安全下载？
授权与收费模式为：免费开源（GPL-3.0）。仅通过 github.com/libnyanpasu/clash-nyanpasu 下载，核对 Release 哈希。
