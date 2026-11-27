---
title: "v2rayN（v2rayN）软件百科 — 官方下载、内核、协议与使用评测"
shortTitle: "v2rayN"
description: "长期维护的多核心桌面客户端，原生围绕 Xray-core 与 sing-box 构建，近年来已拓展至 macOS 与 Linux 平台，适合多协议与精细路由管理。"
pageLayout: wiki
schemaType: SoftwareApplication
softwareName: "v2rayN"
softwareDeveloper: "2dust 开源项目"
softwareVersion: "7.25.6"
operatingSystems: ["Windows","macOS","Linux"]
officialDownloadUrl: "https://github.com/2dust/v2rayN/releases"
dataStatus: verified
author: 客户端百科研究组
pubDate: 2026-11-26
updatedDate: 2026-11-26
verifiedAt: 2026-11-26
sources:
  - label: "GitHub 官方仓库"
    url: "https://github.com/2dust/v2rayN"
faq:
  - q: "v2rayN 支持哪些操作系统和底层网络内核？"
    a: "v2rayN 支持 Windows、macOS、Linux，底层使用 Xray-core、sing-box、Mihomo 核心，支持 VLESS、VMess、Shadowsocks、Trojan、Reality、Hysteria2、TUIC、Socks5、WireGuard 等协议。"
  - q: "v2rayN 是免费软件还是付费软件？在哪里安全下载？"
    a: "授权与收费模式为：免费开源（GPL-3.0）。官方仅通过 github.com/2dust/v2rayN 发布，警惕仿冒域名网站捆绑木马。"
---

# v2rayN（v2rayN）软件百科全档案

<AnswerSummary
  title="软件核心定义与定位"
  answer="长期维护的多核心桌面客户端，原生围绕 Xray-core 与 sing-box 构建，近年来已拓展至 macOS 与 Linux 平台，适合多协议与精细路由管理。"
  scope="支持平台：Windows、macOS、Linux ｜ 底层核心：Xray-core、sing-box、Mihomo ｜ 维护状态：活跃维护"
  status="active"
  verifiedAt="2026-11-26"
/>

## 一、软件基础实体档案

<SoftwareInfoTable client-id="v2rayn" />

## 二、开发者、维护状态与已核实版本

- **开发与维护主体**：2dust 开源项目（开源（GitHub 公开仓库），授权协议：GPL-3.0）。
- **当前核实版本**：`7.25.6`（发布日期：2026-10-11；核实方式：github-releases-api）。
- **维护状态评估**：该项目保持常规版本迭代与问题修复，可作为当前对应平台的主力推荐选项。

## 三、核心功能、网络内核与协议兼容性

v2rayN 依托 **Xray-core / sing-box / Mihomo** 内核处理加密流量与本地分流，实际协议与配置特性如下：

- **支持网络协议**：VLESS、VMess、Shadowsocks、Trojan、Reality、Hysteria2、TUIC、Socks5、WireGuard
- **配置文件与订阅**：通用节点链接、Base64 订阅、sing-box JSON、Xray JSON、Clash 兼容配置 — 支持多种节点链接、Base64 订阅及部分 Clash/sing-box 订阅解析
- **TUN / 透明虚拟网卡**：支持（基于 sing-box TUN 模式，Windows 需管理员权限）
- **DNS 处理特性**：内置路由 DNS、FakeDNS、自定义远程/直连 DNS
- **路由与分流能力**：基础/高级路由规则集、按进程/域名/IP 分流、多核心切换
- **常见安装包架构与格式**：支持 x86_64 (amd64)、ARM64 (aarch64)，分发格式包括 .zip、.dmg、.deb、.AppImage

## 四、优点、局限性与已知注意事项

### 核心优势
- 多核心调度能力强，VLESS/Reality 支持迅速
- 开源透明，长期由 2dust 持续维护
- Windows 生态下教程与排障资料最丰富

### 局限性与已知问题
- 界面偏向工程参数风格，新手上手成本略高于一键式客户端
- Clash 复杂策略组交互不如 Mihomo 专用客户端直观
- 已知注意：部分包体区分含核版（With-Core）与无核版
- 已知注意：Linux / macOS 版本对系统依赖要求需按 Release 说明核对

## 五、官方下载来源与安全校验

<DownloadCard client-id="v2rayn" />

## 六、本专题集群与相关知识导航

<RelatedDocs :links='[{"title":"v2rayN 官方下载渠道与架构选择","href":"/clients/v2rayn/download","desc":"区分 GitHub Releases / App Store 与第三方风险"},{"title":"v2rayN 核心功能与配置解析","href":"/clients/v2rayn/features","desc":"网络内核、TUN、DNS 与分流规则能力"},{"title":"v2rayN 软件版本与更新记录","href":"/clients/v2rayn/versions","desc":"当前核实版本：7.25.6"},{"title":"v2rayN 协议与服务兼容性","href":"/clients/v2rayn/compatibility","desc":"支持协议、配置格式与兼容机场清单"},{"title":"v2rayN 常见故障排查","href":"/clients/v2rayn/troubleshooting","desc":"订阅失败、超时、TUN 与权限异常解决"},{"title":"v2rayN 同类替代方案","href":"/clients/v2rayn/alternatives","desc":"按平台与使用场景挑选备用客户端"}]' />

### 平台专篇指南

- [v2rayN Windows 版安装与架构说明](/clients/v2rayn/windows)
- [v2rayN macOS 版安装与架构说明](/clients/v2rayn/macos)
- [v2rayN Linux 版安装与架构说明](/clients/v2rayn/linux)


## 七、兼容服务品牌与替代软件

依据客户端百科兼容性数据库，支持第三方订阅导入的兼容服务商示例（购买前请核对订阅格式与协议匹配）：

<RelatedBrands :slugs='["guangsuyun","xiaoming","weifeng","tiziyun","yifan","kexin","sujie"]' />

### 同类替代软件参考
<RelatedClients :ids='["clash-verge-rev","flclash","hiddify","karing"]' />

## 八、常见问题（FAQ）

### v2rayN 支持哪些操作系统和底层网络内核？
v2rayN 支持 Windows、macOS、Linux，底层使用 Xray-core、sing-box、Mihomo 核心，支持 VLESS、VMess、Shadowsocks、Trojan、Reality、Hysteria2、TUIC、Socks5、WireGuard 等协议。

### v2rayN 是免费软件还是付费软件？在哪里安全下载？
授权与收费模式为：免费开源（GPL-3.0）。官方仅通过 github.com/2dust/v2rayN 发布，警惕仿冒域名网站捆绑木马。
