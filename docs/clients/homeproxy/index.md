---
title: "HomeProxy（luci-app-homeproxy）软件百科 — 官方下载、内核、协议与使用评测"
shortTitle: "HomeProxy"
description: "ImmortalWrt 团队主导开发的现代 OpenWrt 路由代理管理插件，基于 sing-box 与 nftables 打造，界面干净且架构现代。"
pageLayout: wiki
schemaType: SoftwareApplication
softwareName: "HomeProxy"
softwareDeveloper: "immortalwrt"
softwareVersion: "待核实（随 ImmortalWrt / OpenWrt 源维护）"
operatingSystems: ["OpenWrt","ImmortalWrt"]
officialDownloadUrl: "https://github.com/immortalwrt/homeproxy/releases"
dataStatus: review-checked
author: 客户端百科研究组
pubDate: 2026-11-26
updatedDate: 2026-11-26
verifiedAt: 2026-11-26
sources:
  - label: "GitHub 官方仓库"
    url: "https://github.com/immortalwrt/homeproxy"
faq:
  - q: "HomeProxy 支持哪些操作系统和底层网络内核？"
    a: "HomeProxy 支持 OpenWrt、ImmortalWrt，底层使用 sing-box 核心，支持 VLESS、VMess、Shadowsocks、Trojan、Hysteria2、TUIC、Reality、WireGuard 等协议。"
  - q: "HomeProxy 是免费软件还是付费软件？在哪里安全下载？"
    a: "授权与收费模式为：免费开源（GPL-2.0 / GPL-3.0）。仅建议安装于支持 firewall4 (nftables) 与对应 sing-box 版本的现代 OpenWrt / ImmortalWrt 固件。"
---

# HomeProxy（luci-app-homeproxy）软件百科全档案

<AnswerSummary
  title="软件核心定义与定位"
  answer="ImmortalWrt 团队主导开发的现代 OpenWrt 路由代理管理插件，基于 sing-box 与 nftables 打造，界面干净且架构现代。"
  scope="支持平台：OpenWrt、ImmortalWrt ｜ 底层核心：sing-box ｜ 维护状态：活跃维护"
  status="active"
  verifiedAt="2026-11-26"
/>

## 一、软件基础实体档案

<SoftwareInfoTable client-id="homeproxy" />

## 二、开发者、维护状态与已核实版本

- **开发与维护主体**：immortalwrt（开源（GitHub 公开仓库），授权协议：GPL-2.0 / GPL-3.0）。
- **当前核实版本**：`待核实（随 ImmortalWrt / OpenWrt 源维护）`（发布日期：待核实；核实方式：github-releases-api）。
- **维护状态评估**：该项目保持常规版本迭代与问题修复，可作为当前对应平台的主力推荐选项。

## 三、核心功能、网络内核与协议兼容性

HomeProxy 依托 **sing-box** 内核处理加密流量与本地分流，实际协议与配置特性如下：

- **支持网络协议**：VLESS、VMess、Shadowsocks、Trojan、Hysteria2、TUIC、Reality、WireGuard
- **配置文件与订阅**：sing-box JSON、通用节点订阅 — 支持通过节点订阅导入，或配合直接导入 sing-box 配置
- **TUN / 透明虚拟网卡**：基于 sing-box TUN 与 nftables 透明代理
- **DNS 处理特性**：sing-box 原生 DNS 分流
- **路由与分流能力**：专为 nftables/fw4 设计、分节点出站与精细路由规则、支持 ImmortalWrt 原生集成
- **常见安装包架构与格式**：支持 x86_64、aarch64、armv7，分发格式包括 .ipk、.apk

## 四、优点、局限性与已知注意事项

### 核心优势
- 纯正 sing-box + fw4(nftables) 现代路由架构
- 无需复杂外部脚本依赖，适合 ImmortalWrt 原生集成

### 局限性与已知问题
- 不支持直接导入 Clash YAML
- 要求现代 OpenWrt 固件版本
- 已知注意：原生面向 sing-box 与节点链接，不直接解析 Clash YAML 策略组
- 已知注意：对旧版 firewall3 固件不兼容

## 五、官方下载来源与安全校验

<DownloadCard client-id="homeproxy" />

## 六、本专题集群与相关知识导航

<RelatedDocs :links='[{"title":"HomeProxy 官方下载来源","href":"/clients/homeproxy/download","desc":"核实发布仓库、商店页面与安全警告"},{"title":"全站软件版本档案","href":"/versions/","desc":"当前核实版本：待核实（随 ImmortalWrt / OpenWrt 源维护）"},{"title":"客户端兼容性数据库","href":"/compatibility/","desc":"查询支持协议与兼容机场服务商"}]' />



## 七、兼容服务品牌与替代软件

依据客户端百科兼容性数据库，支持第三方订阅导入的兼容服务商示例（购买前请核对订阅格式与协议匹配）：

<RelatedBrands :slugs='["guangsuyun","xiaoming","yifan","tiziyun"]' />

### 同类替代软件参考
<RelatedClients :ids='["nikki","passwall2","openclash"]' />

## 八、常见问题（FAQ）

### HomeProxy 支持哪些操作系统和底层网络内核？
HomeProxy 支持 OpenWrt、ImmortalWrt，底层使用 sing-box 核心，支持 VLESS、VMess、Shadowsocks、Trojan、Hysteria2、TUIC、Reality、WireGuard 等协议。

### HomeProxy 是免费软件还是付费软件？在哪里安全下载？
授权与收费模式为：免费开源（GPL-2.0 / GPL-3.0）。仅建议安装于支持 firewall4 (nftables) 与对应 sing-box 版本的现代 OpenWrt / ImmortalWrt 固件。
