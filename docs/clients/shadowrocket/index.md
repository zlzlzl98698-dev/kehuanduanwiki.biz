---
title: "Shadowrocket（Shadowrocket）软件百科 — 官方下载、内核、协议与使用评测"
shortTitle: "Shadowrocket"
description: "iOS 与 iPadOS 生态普及率最高的付费规则代理客户端（俗称小火箭），支持绝大多数机场订阅格式与现代传输协议，兼顾新手开箱即用与进阶抓包规则。"
pageLayout: wiki
schemaType: SoftwareApplication
softwareName: "Shadowrocket"
softwareDeveloper: "Shadow Launch Technology Limited"
softwareVersion: "待核实（以 App Store 商店页面显示为准）"
operatingSystems: ["iOS","iPadOS","macOS (Apple Silicon)"]
officialDownloadUrl: "https://apps.apple.com/us/app/shadowrocket/id932747118"
dataStatus: review-checked
author: 客户端百科研究组
pubDate: 2026-11-26
updatedDate: 2026-11-26
verifiedAt: 2026-11-26
sources:
  - label: "App Store 官方页面"
    url: "https://apps.apple.com/us/app/shadowrocket/id932747118"
faq:
  - q: "Shadowrocket 支持哪些操作系统和底层网络内核？"
    a: "Shadowrocket 支持 iOS、iPadOS、macOS (Apple Silicon)，底层使用 自研网络引擎 核心，支持 Shadowsocks、VMess、VLESS、Trojan、Reality、Hysteria2、TUIC、WireGuard、AnyTLS、Socks5 等协议。"
  - q: "Shadowrocket 是免费软件还是付费软件？在哪里安全下载？"
    a: "授权与收费模式为：商业买断付费（需非中国大陆区 App Store 购买，价格以对应区服为准）（商业闭源授权）。仅通过官方 App Store（ID: 932747118）下载；切勿使用来源不明的共享 Apple ID 下载，以免设备被锁定或遭遇隐私风险。"
---

# Shadowrocket（Shadowrocket）软件百科全档案

<AnswerSummary
  title="软件核心定义与定位"
  answer="iOS 与 iPadOS 生态普及率最高的付费规则代理客户端（俗称小火箭），支持绝大多数机场订阅格式与现代传输协议，兼顾新手开箱即用与进阶抓包规则。"
  scope="支持平台：iOS、iPadOS、macOS (Apple Silicon) ｜ 底层核心：自研网络引擎 ｜ 维护状态：活跃维护"
  status="active"
  verifiedAt="2026-11-26"
/>

## 一、软件基础实体档案

<SoftwareInfoTable client-id="shadowrocket" />

## 二、开发者、维护状态与已核实版本

- **开发与维护主体**：Shadow Launch Technology Limited（闭源商业软件，授权协议：商业闭源授权）。
- **当前核实版本**：`待核实（以 App Store 商店页面显示为准）`（发布日期：待核实；核实方式：archived）。
- **维护状态评估**：该项目保持常规版本迭代与问题修复，可作为当前对应平台的主力推荐选项。

## 三、核心功能、网络内核与协议兼容性

Shadowrocket 依托 **自研网络引擎** 内核处理加密流量与本地分流，实际协议与配置特性如下：

- **支持网络协议**：Shadowsocks、VMess、VLESS、Trojan、Reality、Hysteria2、TUIC、WireGuard、AnyTLS、Socks5
- **配置文件与订阅**：Shadowrocket Conf、通用节点订阅、部分 Clash YAML 转换导入 — 广泛支持机场订阅链接、二维码扫描及远程规则配置
- **TUN / 透明虚拟网卡**：基于 iOS NEPacketTunnelProvider（系统级 VPN 扩展）
- **DNS 处理特性**：自定义 DoH/DoT、DNS 映射与覆写、Fallback 分流
- **路由与分流能力**：基于规则的分流、脚本与 URL 重写、按需连接、流量与请求抓包统计
- **常见安装包架构与格式**：支持 ARM64，分发格式包括 App Store

## 四、优点、局限性与已知注意事项

### 核心优势
- 协议兼容性极广，几乎所有第三方订阅机场均提供专属适配
- 一次买断无持续订阅费
- 支持请求日志查看与脚本重写

### 局限性与已知问题
- 非免费软件，且需非国区 App Store 购买
- 完全闭源，无法自行审计代码
- 已知注意：中国大陆区 App Store 未上架，需海外区账号购买
- 已知注意：Apple Silicon Mac 可运行 iOS 版但部分系统桌面特性不如原生 macOS 客户端

## 五、官方下载来源与安全校验

<DownloadCard client-id="shadowrocket" />

## 六、本专题集群与相关知识导航

<RelatedDocs :links='[{"title":"Shadowrocket 官方下载渠道与架构选择","href":"/clients/shadowrocket/download","desc":"区分 GitHub Releases / App Store 与第三方风险"},{"title":"Shadowrocket 核心功能与配置解析","href":"/clients/shadowrocket/features","desc":"网络内核、TUN、DNS 与分流规则能力"},{"title":"Shadowrocket 软件版本与更新记录","href":"/clients/shadowrocket/versions","desc":"当前核实版本：待核实（以 App Store 商店页面显示为准）"},{"title":"Shadowrocket 协议与服务兼容性","href":"/clients/shadowrocket/compatibility","desc":"支持协议、配置格式与兼容机场清单"},{"title":"Shadowrocket 常见故障排查","href":"/clients/shadowrocket/troubleshooting","desc":"订阅失败、超时、TUN 与权限异常解决"},{"title":"Shadowrocket 同类替代方案","href":"/clients/shadowrocket/alternatives","desc":"按平台与使用场景挑选备用客户端"}]' />

### 平台专篇指南

- [Shadowrocket iOS / iPadOS 版安装与架构说明](/clients/shadowrocket/ios)
- [Shadowrocket macOS (Apple Silicon) 版安装与架构说明](/clients/shadowrocket/macos)


## 七、兼容服务品牌与替代软件

依据客户端百科兼容性数据库，支持第三方订阅导入的兼容服务商示例（购买前请核对订阅格式与协议匹配）：

<RelatedBrands :slugs='["guangsuyun","xiaoming","muguang","weifeng","xingdaomeng","tiziyun","sujie","kexin"]' />

### 同类替代软件参考
<RelatedClients :ids='["stash","quantumult-x","surge","karing","clash-mi"]' />

## 八、常见问题（FAQ）

### Shadowrocket 支持哪些操作系统和底层网络内核？
Shadowrocket 支持 iOS、iPadOS、macOS (Apple Silicon)，底层使用 自研网络引擎 核心，支持 Shadowsocks、VMess、VLESS、Trojan、Reality、Hysteria2、TUIC、WireGuard、AnyTLS、Socks5 等协议。

### Shadowrocket 是免费软件还是付费软件？在哪里安全下载？
授权与收费模式为：商业买断付费（需非中国大陆区 App Store 购买，价格以对应区服为准）（商业闭源授权）。仅通过官方 App Store（ID: 932747118）下载；切勿使用来源不明的共享 Apple ID 下载，以免设备被锁定或遭遇隐私风险。
