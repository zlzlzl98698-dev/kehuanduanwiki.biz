---
title: "NekoBox for Android 百科 — 下载、双核兼容与使用指南"
shortTitle: "NekoBox for Android"
description: "基于 sing-box 的开源 Android 客户端，功能偏极客向。当前官方维护资源有限，且存在 Google Play 同名应用脱离原开发者控制的严重风险，新用户应优先考虑替代客户端。"
pageLayout: wiki
schemaType: SoftwareApplication
softwareName: "NekoBox for Android"
softwareDeveloper: "MatsuriDayo"
softwareVersion: "1.4.2"
operatingSystems: ["Android"]
officialDownloadUrl: "https://github.com/MatsuriDayo/NekoBoxForAndroid/releases"
dataStatus: verified
author: 客户端百科研究组
pubDate: 2026-11-26
updatedDate: 2026-11-26
verifiedAt: 2026-11-26
sources:
  - label: "GitHub 官方仓库"
    url: "https://github.com/MatsuriDayo/NekoBoxForAndroid"
faq:
  - q: "NekoBox for Android 支持哪些操作系统和底层网络内核？"
    a: "NekoBox for Android 支持 Android，底层使用 sing-box 核心，支持 VLESS、VMess、Shadowsocks、Trojan、Hysteria2、TUIC、Reality、Naive、Mieru 等协议。"
  - q: "NekoBox for Android 是免费软件还是付费软件？在哪里安全下载？"
    a: "授权与收费模式为：免费开源（GPL-3.0）。极重要安全警告：官方项目明确提示维护资源有限，并特别警告切勿使用 Google Play 上同名已被第三方控制的 NekoBox 应用，务必仅核对 GitHub 官方 Releases。"
---

# NekoBox for Android（NekoBox for Android）软件百科全档案

<AnswerSummary
  title="软件核心定义与定位"
  answer="基于 sing-box 的开源 Android 客户端，功能偏极客向。当前官方维护资源有限，且存在 Google Play 同名应用脱离原开发者控制的严重风险，新用户应优先考虑替代客户端。"
  scope="支持平台：Android ｜ 底层核心：sing-box ｜ 维护状态：维护资源有限"
  status="limited"
  verifiedAt="2026-11-26"
/>

## 一、软件基础实体档案

<SoftwareInfoTable client-id="nekobox" />

## 二、开发者、维护状态与已核实版本

- **开发与维护主体**：MatsuriDayo（开源（GitHub 公开仓库），授权协议：GPL-3.0）。
- **当前核实版本**：`1.4.2`（发布日期：2026-02-09；核实方式：github-releases-api）。
- **维护状态评估**：请注意：该项目当前维护资源有限或存在版本归属变动风险，使用前请务必核实官方安全提示并了解替代方案。

## 三、核心功能、网络内核与协议兼容性

NekoBox for Android 依托 **sing-box** 内核处理加密流量与本地分流，实际协议与配置特性如下：

- **支持网络协议**：VLESS、VMess、Shadowsocks、Trojan、Hysteria2、TUIC、Reality、Naive、Mieru
- **配置文件与订阅**：通用节点链接、sing-box JSON、部分格式订阅 — 支持节点订阅与单节点导入，部分格式依赖转换
- **TUN / 透明虚拟网卡**：通过 Android VpnService 实现
- **DNS 处理特性**：自定义远程/直连 DNS、sing-box DNS 规则
- **路由与分流能力**：灵活的节点路由、分应用代理、支持自定义插件扩展
- **常见安装包架构与格式**：支持 arm64-v8a、armeabi-v7a、x86_64，分发格式包括 .apk

## 四、优点、局限性与已知注意事项

### 核心优势
- 支持丰富的冷门与前沿协议插件
- 保留细粒度底层配置入口

### 局限性与已知问题
- 官方明确维护资源有限
- Google Play 同名应用存在被第三方控制的安全警告
- 已知注意：官方维护资源有限，版本迭代慢
- 已知注意：Google Play 存在同名非官方控制版本风险

## 五、官方下载来源与安全校验

<DownloadCard client-id="nekobox" />

## 六、本专题集群与相关知识导航

<RelatedDocs :links='[{"title":"NekoBox for Android 官方下载来源","href":"/clients/nekobox/download","desc":"核实发布仓库、商店页面与安全警告"},{"title":"全站软件版本档案","href":"/versions/","desc":"当前核实版本：1.4.2"},{"title":"客户端兼容性数据库","href":"/compatibility/","desc":"查询支持协议与兼容机场服务商"}]' />



## 七、兼容服务品牌与替代软件

依据客户端百科兼容性数据库，支持第三方订阅导入的兼容服务商示例（购买前请核对订阅格式与协议匹配）：

<RelatedBrands :slugs='["guangsuyun","xiaoming","yifan"]' />

### 同类替代软件参考
<RelatedClients :ids='["v2rayng","hiddify","karing","flclash"]' />

## 八、常见问题（FAQ）

### NekoBox for Android 支持哪些操作系统和底层网络内核？
NekoBox for Android 支持 Android，底层使用 sing-box 核心，支持 VLESS、VMess、Shadowsocks、Trojan、Hysteria2、TUIC、Reality、Naive、Mieru 等协议。

### NekoBox for Android 是免费软件还是付费软件？在哪里安全下载？
授权与收费模式为：免费开源（GPL-3.0）。极重要安全警告：官方项目明确提示维护资源有限，并特别警告切勿使用 Google Play 上同名已被第三方控制的 NekoBox 应用，务必仅核对 GitHub 官方 Releases。
