---
title: "Clash Meta for Android 百科 — 下载、内核与兼容评测"
shortTitle: "Clash Meta for Android"
description: "MetaCubeX 社区维护的 Android 原生 Mihomo 客户端，承接原 Clash for Android 的使用习惯并持续跟进 VLESS、Hysteria2 等新协议。"
pageLayout: wiki
schemaType: SoftwareApplication
softwareName: "Clash Meta for Android"
softwareDeveloper: "MetaCubeX 社区"
softwareVersion: "v2.11.37"
operatingSystems: ["Android"]
officialDownloadUrl: "https://github.com/MetaCubeX/ClashMetaForAndroid/releases"
dataStatus: verified
author: 客户端百科研究组
pubDate: 2026-11-26
updatedDate: 2026-11-26
verifiedAt: 2026-11-26
sources:
  - label: "GitHub 官方仓库"
    url: "https://github.com/MetaCubeX/ClashMetaForAndroid"
faq:
  - q: "Clash Meta for Android 支持哪些操作系统和底层网络内核？"
    a: "Clash Meta for Android 支持 Android，底层使用 Mihomo 核心，支持 Shadowsocks、VMess、VLESS、Trojan、Hysteria2、TUIC、Reality、AnyTLS、WireGuard 等协议。"
  - q: "Clash Meta for Android 是免费软件还是付费软件？在哪里安全下载？"
    a: "授权与收费模式为：免费开源（GPL-3.0）。仅从 github.com/MetaCubeX/ClashMetaForAndroid/releases 下载，注意与已停更的原版 Clash for Android（CFA）区分。"
---

# Clash Meta for Android（ClashMetaForAndroid）软件百科全档案

<AnswerSummary
  title="软件核心定义与定位"
  answer="MetaCubeX 社区维护的 Android 原生 Mihomo 客户端，承接原 Clash for Android 的使用习惯并持续跟进 VLESS、Hysteria2 等新协议。"
  scope="支持平台：Android ｜ 底层核心：Mihomo ｜ 维护状态：活跃维护"
  status="active"
  verifiedAt="2026-11-26"
/>

## 一、软件基础实体档案

<SoftwareInfoTable client-id="clash-meta-for-android" />

## 二、开发者、维护状态与已核实版本

- **开发与维护主体**：MetaCubeX 社区（开源（GitHub 公开仓库），授权协议：GPL-3.0）。
- **当前核实版本**：`v2.11.37`（发布日期：2026-11-11；核实方式：github-releases-api）。
- **维护状态评估**：该项目保持常规版本迭代与问题修复，可作为当前对应平台的主力推荐选项。

## 三、核心功能、网络内核与协议兼容性

Clash Meta for Android 依托 **Mihomo** 内核处理加密流量与本地分流，实际协议与配置特性如下：

- **支持网络协议**：Shadowsocks、VMess、VLESS、Trojan、Hysteria2、TUIC、Reality、AnyTLS、WireGuard
- **配置文件与订阅**：Clash YAML、Mihomo YAML — 原生支持 Clash / Mihomo 订阅与配置覆写
- **TUN / 透明虚拟网卡**：通过 Android VpnService 实现系统级代理与分应用代理
- **DNS 处理特性**：Mihomo DNS、Fake-IP / Redir-Host、DoH
- **路由与分流能力**：完整 Clash 策略组、分应用白名单/黑名单、Geo 数据库更新
- **常见安装包架构与格式**：支持 arm64-v8a、armeabi-v7a、x86、x86_64、universal，分发格式包括 .apk

## 四、优点、局限性与已知注意事项

### 核心优势
- 原生支持 Mihomo 内核与 Clash 策略组
- 体积小巧、省电且适合长期后台运行
- 支持分应用访问控制

### 局限性与已知问题
- 界面较传统，订阅覆写不如 FlClash 直观
- 需警惕市场上仿冒 CFA 的虚假 APK
- 已知注意：无内置复杂 GUI 编辑器，覆写一般通过外部 YAML 或文本配置完成
- 已知注意：部分用户容易误下老旧的 Clash for Android 停更包

## 五、官方下载来源与安全校验

<DownloadCard client-id="clash-meta-for-android" />

## 六、本专题集群与相关知识导航

<RelatedDocs :links='[{"title":"Clash Meta for Android 官方下载来源","href":"/clients/clash-meta-for-android/download","desc":"核实发布仓库、商店页面与安全警告"},{"title":"全站软件版本档案","href":"/versions/","desc":"当前核实版本：v2.11.37"},{"title":"客户端兼容性数据库","href":"/compatibility/","desc":"查询支持协议与兼容机场服务商"}]' />



## 七、兼容服务品牌与替代软件

依据客户端百科兼容性数据库，支持第三方订阅导入的兼容服务商示例（购买前请核对订阅格式与协议匹配）：

<RelatedBrands :slugs='["guangsuyun","muguang","xingdaomeng","weifeng","tiziyun","sujie"]' />

### 同类替代软件参考
<RelatedClients :ids='["flclash","v2rayng","karing","clash-mi"]' />

## 八、常见问题（FAQ）

### Clash Meta for Android 支持哪些操作系统和底层网络内核？
Clash Meta for Android 支持 Android，底层使用 Mihomo 核心，支持 Shadowsocks、VMess、VLESS、Trojan、Hysteria2、TUIC、Reality、AnyTLS、WireGuard 等协议。

### Clash Meta for Android 是免费软件还是付费软件？在哪里安全下载？
授权与收费模式为：免费开源（GPL-3.0）。仅从 github.com/MetaCubeX/ClashMetaForAndroid/releases 下载，注意与已停更的原版 Clash for Android（CFA）区分。
