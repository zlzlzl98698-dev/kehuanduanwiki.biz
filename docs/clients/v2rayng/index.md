---
title: "v2rayNG（v2rayNG）软件百科 — 官方下载、内核、协议与使用评测"
shortTitle: "v2rayNG"
description: "Android 平台最经典的开源 Xray 客户端，以轻量、省电、协议跟进迅速著称，适合导入通用节点订阅与 VLESS-Reality 节点。"
pageLayout: wiki
schemaType: SoftwareApplication
softwareName: "v2rayNG"
softwareDeveloper: "2dust 开源项目"
softwareVersion: "2.3.15"
operatingSystems: ["Android"]
officialDownloadUrl: "https://github.com/2dust/v2rayNG/releases"
dataStatus: verified
author: 客户端百科研究组
pubDate: 2026-11-26
updatedDate: 2026-11-26
verifiedAt: 2026-11-26
sources:
  - label: "GitHub 官方仓库"
    url: "https://github.com/2dust/v2rayNG"
faq:
  - q: "v2rayNG 支持哪些操作系统和底层网络内核？"
    a: "v2rayNG 支持 Android，底层使用 Xray-core 核心，支持 VLESS、VMess、Shadowsocks、Trojan、Reality、Hysteria2、WireGuard、Socks5 等协议。"
  - q: "v2rayNG 是免费软件还是付费软件？在哪里安全下载？"
    a: "授权与收费模式为：免费开源（GPL-3.0）。建议优先从 GitHub Releases 或 F-Droid 官方渠道核对 APK 签名，避免安装第三方改包。"
---

# v2rayNG（v2rayNG）软件百科全档案

<AnswerSummary
  title="软件核心定义与定位"
  answer="Android 平台最经典的开源 Xray 客户端，以轻量、省电、协议跟进迅速著称，适合导入通用节点订阅与 VLESS-Reality 节点。"
  scope="支持平台：Android ｜ 底层核心：Xray-core ｜ 维护状态：活跃维护"
  status="active"
  verifiedAt="2026-11-26"
/>

## 一、软件基础实体档案

<SoftwareInfoTable client-id="v2rayng" />

## 二、开发者、维护状态与已核实版本

- **开发与维护主体**：2dust 开源项目（开源（GitHub 公开仓库），授权协议：GPL-3.0）。
- **当前核实版本**：`2.3.15`（发布日期：2026-11-01；核实方式：github-releases-api）。
- **维护状态评估**：该项目保持常规版本迭代与问题修复，可作为当前对应平台的主力推荐选项。

## 三、核心功能、网络内核与协议兼容性

v2rayNG 依托 **Xray-core** 内核处理加密流量与本地分流，实际协议与配置特性如下：

- **支持网络协议**：VLESS、VMess、Shadowsocks、Trojan、Reality、Hysteria2、WireGuard、Socks5
- **配置文件与订阅**：通用节点链接、Base64 订阅、Xray JSON — 支持通用 Base64 订阅、二维码扫描与剪贴板导入；原生不直接解析复杂 Clash YAML 策略组
- **TUN / 透明虚拟网卡**：通过 Android VpnService 实现全局或分应用代理
- **DNS 处理特性**：自定义远程/直连 DNS、FakeDNS、分流 DNS
- **路由与分流能力**：绕过局域网及中国大陆地址、自定义规则集、分应用代理
- **常见安装包架构与格式**：支持 arm64-v8a、armeabi-v7a、x86_64、universal，分发格式包括 .apk

## 四、优点、局限性与已知注意事项

### 核心优势
- 资源占用低、运行稳定
- Xray 协议生态支持完整
- 支持分应用代理与多种 ABI 架构 APK

### 局限性与已知问题
- 不原生解析 Clash YAML 策略组配置
- 缺少内置测速面板与可视化流量图
- 已知注意：国产 Android 定制系统需关闭电池优化以防止后台被杀
- 已知注意：仅支持单节点切换，不支持 Clash 风格 YAML 策略组

## 五、官方下载来源与安全校验

<DownloadCard client-id="v2rayng" />

## 六、本专题集群与相关知识导航

<RelatedDocs :links='[{"title":"v2rayNG 官方下载渠道与架构选择","href":"/clients/v2rayng/download","desc":"区分 GitHub Releases / App Store 与第三方风险"},{"title":"v2rayNG 核心功能与配置解析","href":"/clients/v2rayng/features","desc":"网络内核、TUN、DNS 与分流规则能力"},{"title":"v2rayNG 软件版本与更新记录","href":"/clients/v2rayng/versions","desc":"当前核实版本：2.3.15"},{"title":"v2rayNG 协议与服务兼容性","href":"/clients/v2rayng/compatibility","desc":"支持协议、配置格式与兼容机场清单"},{"title":"v2rayNG 常见故障排查","href":"/clients/v2rayng/troubleshooting","desc":"订阅失败、超时、TUN 与权限异常解决"},{"title":"v2rayNG 同类替代方案","href":"/clients/v2rayng/alternatives","desc":"按平台与使用场景挑选备用客户端"}]' />

### 平台专篇指南

- [v2rayNG Android 版安装与架构说明](/clients/v2rayng/android)


## 七、兼容服务品牌与替代软件

依据客户端百科兼容性数据库，支持第三方订阅导入的兼容服务商示例（购买前请核对订阅格式与协议匹配）：

<RelatedBrands :slugs='["guangsuyun","xiaoming","yifan","tiziyun","weifeng"]' />

### 同类替代软件参考
<RelatedClients :ids='["flclash","clash-meta-for-android","hiddify","karing"]' />

## 八、常见问题（FAQ）

### v2rayNG 支持哪些操作系统和底层网络内核？
v2rayNG 支持 Android，底层使用 Xray-core 核心，支持 VLESS、VMess、Shadowsocks、Trojan、Reality、Hysteria2、WireGuard、Socks5 等协议。

### v2rayNG 是免费软件还是付费软件？在哪里安全下载？
授权与收费模式为：免费开源（GPL-3.0）。建议优先从 GitHub Releases 或 F-Droid 官方渠道核对 APK 签名，避免安装第三方改包。
