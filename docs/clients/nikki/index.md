---
title: "Nikki（OpenWrt-nikki）软件百科 — 官方下载、内核、协议与使用评测"
shortTitle: "Nikki"
description: "面向现代 OpenWrt 24.10+ 与 nftables (fw4) 架构设计的轻量化 Mihomo 透明代理插件，代码结构简洁、Mixin 覆写灵活。"
pageLayout: wiki
schemaType: SoftwareApplication
softwareName: "Nikki"
softwareDeveloper: "nikkinikki-org"
softwareVersion: "v1.26.2"
operatingSystems: ["OpenWrt (24.10+)"]
officialDownloadUrl: "https://github.com/nikkinikki-org/OpenWrt-nikki/releases"
dataStatus: verified
author: 客户端百科研究组
pubDate: 2026-11-26
updatedDate: 2026-11-26
verifiedAt: 2026-11-26
sources:
  - label: "GitHub 官方仓库"
    url: "https://github.com/nikkinikki-org/OpenWrt-nikki"
faq:
  - q: "Nikki 支持哪些操作系统和底层网络内核？"
    a: "Nikki 支持 OpenWrt (24.10+)，底层使用 Mihomo 核心，支持 Shadowsocks、VMess、VLESS、Trojan、Hysteria2、TUIC、Reality、AnyTLS 等协议。"
  - q: "Nikki 是免费软件还是付费软件？在哪里安全下载？"
    a: "授权与收费模式为：免费开源（GPL-3.0）。务必核实官方 README 要求：Nikki 明确要求 OpenWrt 24.10 及以上版本，基于 firewall4 (nftables)，老旧 iptables 固件无法直接兼容。"
---

# Nikki（OpenWrt-nikki）软件百科全档案

<AnswerSummary
  title="软件核心定义与定位"
  answer="面向现代 OpenWrt 24.10+ 与 nftables (fw4) 架构设计的轻量化 Mihomo 透明代理插件，代码结构简洁、Mixin 覆写灵活。"
  scope="支持平台：OpenWrt (24.10+) ｜ 底层核心：Mihomo ｜ 维护状态：活跃维护"
  status="active"
  verifiedAt="2026-11-26"
/>

## 一、软件基础实体档案

<SoftwareInfoTable client-id="nikki" />

## 二、开发者、维护状态与已核实版本

- **开发与维护主体**：nikkinikki-org（开源（GitHub 公开仓库），授权协议：GPL-3.0）。
- **当前核实版本**：`v1.26.2`（发布日期：2026-10-10；核实方式：github-releases-api）。
- **维护状态评估**：该项目保持常规版本迭代与问题修复，可作为当前对应平台的主力推荐选项。

## 三、核心功能、网络内核与协议兼容性

Nikki 依托 **Mihomo** 内核处理加密流量与本地分流，实际协议与配置特性如下：

- **支持网络协议**：Shadowsocks、VMess、VLESS、Trojan、Hysteria2、TUIC、Reality、AnyTLS
- **配置文件与订阅**：Clash YAML、Mihomo YAML — 支持 Mihomo 订阅与配置混入（Mixin）
- **TUN / 透明虚拟网卡**：支持基于 nftables 的透明代理与 TUN
- **DNS 处理特性**：Mihomo 原生 DNS 接管
- **路由与分流能力**：基于 fw4/nftables 的透明代理、轻量化 LuCI 界面、Mixin 覆写
- **常见安装包架构与格式**：支持 x86_64、aarch64、armv7，分发格式包括 .apk、.ipk

## 四、优点、局限性与已知注意事项

### 核心优势
- 原生契合 OpenWrt 24.10+ 与 nftables
- 组件精简，内存与配置冗余低于传统大而全插件

### 局限性与已知问题
- 不兼容 OpenWrt 23.05 及更早旧版固件
- 新项目资料相对 OpenClash 较少
- 已知注意：明确要求 OpenWrt 24.10 及以上版本
- 已知注意：不支持旧版 fw3/iptables 固件

## 五、官方下载来源与安全校验

<DownloadCard client-id="nikki" />

## 六、本专题集群与相关知识导航

<RelatedDocs :links='[{"title":"Nikki 官方下载来源","href":"/clients/nikki/download","desc":"核实发布仓库、商店页面与安全警告"},{"title":"全站软件版本档案","href":"/versions/","desc":"当前核实版本：v1.26.2"},{"title":"客户端兼容性数据库","href":"/compatibility/","desc":"查询支持协议与兼容机场服务商"}]' />



## 七、兼容服务品牌与替代软件

依据客户端百科兼容性数据库，支持第三方订阅导入的兼容服务商示例（购买前请核对订阅格式与协议匹配）：

<RelatedBrands :slugs='["guangsuyun","muguang","xingdaomeng","tiziyun"]' />

### 同类替代软件参考
<RelatedClients :ids='["openclash","homeproxy","passwall2"]' />

## 八、常见问题（FAQ）

### Nikki 支持哪些操作系统和底层网络内核？
Nikki 支持 OpenWrt (24.10+)，底层使用 Mihomo 核心，支持 Shadowsocks、VMess、VLESS、Trojan、Hysteria2、TUIC、Reality、AnyTLS 等协议。

### Nikki 是免费软件还是付费软件？在哪里安全下载？
授权与收费模式为：免费开源（GPL-3.0）。务必核实官方 README 要求：Nikki 明确要求 OpenWrt 24.10 及以上版本，基于 firewall4 (nftables)，老旧 iptables 固件无法直接兼容。
