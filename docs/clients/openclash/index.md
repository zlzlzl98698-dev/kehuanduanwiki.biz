---
title: "OpenClash（luci-app-openclash）软件百科 — 官方下载、内核、协议与使用评测"
shortTitle: "OpenClash"
description: "OpenWrt 生态使用最广泛的 Mihomo/Clash LuCI 图形管理插件，提供完整的订阅管理、透明代理与局域网分流控制台。"
pageLayout: wiki
schemaType: SoftwareApplication
softwareName: "OpenClash"
softwareDeveloper: "vernesong"
softwareVersion: "v0.48.002"
operatingSystems: ["OpenWrt"]
officialDownloadUrl: "https://github.com/vernesong/OpenClash/releases"
dataStatus: verified
author: 客户端百科研究组
pubDate: 2026-11-26
updatedDate: 2026-11-26
verifiedAt: 2026-11-26
sources:
  - label: "GitHub 官方仓库"
    url: "https://github.com/vernesong/OpenClash"
faq:
  - q: "OpenClash 支持哪些操作系统和底层网络内核？"
    a: "OpenClash 支持 OpenWrt，底层使用 Mihomo 核心，支持 Shadowsocks、VMess、VLESS、Trojan、Hysteria2、TUIC、Reality、AnyTLS 等协议。"
  - q: "OpenClash 是免费软件还是付费软件？在哪里安全下载？"
    a: "授权与收费模式为：免费开源（GPL-3.0）。安装前需核对 OpenWrt 固件内核、iptables/nftables 依赖与设备架构，避免因缺少内核模块导致路由器断网。"
---

# OpenClash（luci-app-openclash）软件百科全档案

<AnswerSummary
  title="软件核心定义与定位"
  answer="OpenWrt 生态使用最广泛的 Mihomo/Clash LuCI 图形管理插件，提供完整的订阅管理、透明代理与局域网分流控制台。"
  scope="支持平台：OpenWrt ｜ 底层核心：Mihomo ｜ 维护状态：活跃维护"
  status="active"
  verifiedAt="2026-11-26"
/>

## 一、软件基础实体档案

<SoftwareInfoTable client-id="openclash" />

## 二、开发者、维护状态与已核实版本

- **开发与维护主体**：vernesong（开源（GitHub 公开仓库），授权协议：GPL-3.0）。
- **当前核实版本**：`v0.48.002`（发布日期：2026-10-12；核实方式：github-releases-api）。
- **维护状态评估**：该项目保持常规版本迭代与问题修复，可作为当前对应平台的主力推荐选项。

## 三、核心功能、网络内核与协议兼容性

OpenClash 依托 **Mihomo** 内核处理加密流量与本地分流，实际协议与配置特性如下：

- **支持网络协议**：Shadowsocks、VMess、VLESS、Trojan、Hysteria2、TUIC、Reality、AnyTLS
- **配置文件与订阅**：Clash YAML、Mihomo YAML — 原生支持定时拉取 Clash 订阅与多配置切换
- **TUN / 透明虚拟网卡**：支持 Fake-IP / Redir-Host 结合 TUN 或 TProxy 透明代理
- **DNS 处理特性**：接管 dnsmasq / SmartDNS、Fake-IP 路由器级分流
- **路由与分流能力**：局域网设备访问控制、旁路由兼容、游戏与流媒体策略组
- **常见安装包架构与格式**：支持 x86_64、aarch64、armv7、mipsel、mips，分发格式包括 .ipk、.apk (OpenWrt 24.10+)

## 四、优点、局限性与已知注意事项

### 核心优势
- 功能极其完整，兼容标准 Clash 订阅
- 社区排障经验与第三方集成固件极多

### 局限性与已知问题
- 依赖项较多，对低内存硬路由不友好
- 配置选项复杂，新手易在 DNS 与防火墙模式上出错
- 已知注意：低配硬路由内存与闪存（<128MB RAM）运行 Mihomo 易内存溢出
- 已知注意：需同时配备正确架构的 Mihomo 内核文件

## 五、官方下载来源与安全校验

<DownloadCard client-id="openclash" />

## 六、本专题集群与相关知识导航

<RelatedDocs :links='[{"title":"OpenClash 官方下载来源","href":"/clients/openclash/download","desc":"核实发布仓库、商店页面与安全警告"},{"title":"全站软件版本档案","href":"/versions/","desc":"当前核实版本：v0.48.002"},{"title":"客户端兼容性数据库","href":"/compatibility/","desc":"查询支持协议与兼容机场服务商"}]' />



## 七、兼容服务品牌与替代软件

依据客户端百科兼容性数据库，支持第三方订阅导入的兼容服务商示例（购买前请核对订阅格式与协议匹配）：

<RelatedBrands :slugs='["guangsuyun","muguang","xingdaomeng","weifeng","tiziyun","sogo"]' />

### 同类替代软件参考
<RelatedClients :ids='["nikki","passwall2","homeproxy"]' />

## 八、常见问题（FAQ）

### OpenClash 支持哪些操作系统和底层网络内核？
OpenClash 支持 OpenWrt，底层使用 Mihomo 核心，支持 Shadowsocks、VMess、VLESS、Trojan、Hysteria2、TUIC、Reality、AnyTLS 等协议。

### OpenClash 是免费软件还是付费软件？在哪里安全下载？
授权与收费模式为：免费开源（GPL-3.0）。安装前需核对 OpenWrt 固件内核、iptables/nftables 依赖与设备架构，避免因缺少内核模块导致路由器断网。
