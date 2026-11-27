---
title: "PassWall2（luci-app-passwall2）软件百科 — 官方下载、内核、协议与使用评测"
shortTitle: "PassWall2"
description: "基于 Xray-core 与 sing-box 的 OpenWrt 路由透明代理插件，将分流逻辑下沉至核心内部执行，适合通用节点订阅用户。"
pageLayout: wiki
schemaType: SoftwareApplication
softwareName: "PassWall2"
softwareDeveloper: "xiaorouji 开源社区"
softwareVersion: "待构建脚本或人工核实（以官方 GitHub Releases 为准）"
operatingSystems: ["OpenWrt"]
officialDownloadUrl: "https://github.com/xiaorouji/openwrt-passwall2/releases"
dataStatus: review-checked
author: 客户端百科研究组
pubDate: 2026-11-26
updatedDate: 2026-11-26
verifiedAt: 2026-11-26
sources:
  - label: "GitHub 官方仓库"
    url: "https://github.com/xiaorouji/openwrt-passwall2"
faq:
  - q: "PassWall2 支持哪些操作系统和底层网络内核？"
    a: "PassWall2 支持 OpenWrt，底层使用 Xray-core、sing-box 核心，支持 VLESS、VMess、Shadowsocks、Trojan、Hysteria2、TUIC、Reality 等协议。"
  - q: "PassWall2 是免费软件还是付费软件？在哪里安全下载？"
    a: "授权与收费模式为：免费开源（GPL-3.0）。安装前确认 OpenWrt 版本对应的 ipk/apk 依赖及所选核心包（xray-core 或 sing-box）。"
---

# PassWall2（luci-app-passwall2）软件百科全档案

<AnswerSummary
  title="软件核心定义与定位"
  answer="基于 Xray-core 与 sing-box 的 OpenWrt 路由透明代理插件，将分流逻辑下沉至核心内部执行，适合通用节点订阅用户。"
  scope="支持平台：OpenWrt ｜ 底层核心：Xray-core、sing-box ｜ 维护状态：活跃维护"
  status="active"
  verifiedAt="2026-11-26"
/>

## 一、软件基础实体档案

<SoftwareInfoTable client-id="passwall2" />

## 二、开发者、维护状态与已核实版本

- **开发与维护主体**：xiaorouji 开源社区（开源（GitHub 公开仓库），授权协议：GPL-3.0）。
- **当前核实版本**：`待构建脚本或人工核实（以官方 GitHub Releases 为准）`（发布日期：待核实；核实方式：github-releases-api）。
- **维护状态评估**：该项目保持常规版本迭代与问题修复，可作为当前对应平台的主力推荐选项。

## 三、核心功能、网络内核与协议兼容性

PassWall2 依托 **Xray-core / sing-box** 内核处理加密流量与本地分流，实际协议与配置特性如下：

- **支持网络协议**：VLESS、VMess、Shadowsocks、Trojan、Hysteria2、TUIC、Reality
- **配置文件与订阅**：通用节点订阅、Xray / sing-box 分流规则 — 支持节点订阅更新与节点分流（不支持直接解析 Clash 策略组 YAML）
- **TUN / 透明虚拟网卡**：支持透明代理（TProxy / Redirect / TUN）
- **DNS 处理特性**：集成 Xray/sing-box 内置 DNS 分流、支持 dnsmasq 协同
- **路由与分流能力**：基于内置核心的统一分流、局域网设备黑白名单、负载均衡与故障切换
- **常见安装包架构与格式**：支持 x86_64、aarch64、armv7、mipsel，分发格式包括 .ipk、.apk

## 四、优点、局限性与已知注意事项

### 核心优势
- 节点管理清晰，Xray/VLESS 协议支持敏捷
- 架构更统一，相比初代减少组件耦合

### 局限性与已知问题
- 不能直接解析 Clash YAML 策略组
- 固件包需按平台架构精确匹配
- 已知注意：仅接受通用节点订阅，无法直接导入 Clash YAML 策略组

## 五、官方下载来源与安全校验

<DownloadCard client-id="passwall2" />

## 六、本专题集群与相关知识导航

<RelatedDocs :links='[{"title":"PassWall2 官方下载来源","href":"/clients/passwall2/download","desc":"核实发布仓库、商店页面与安全警告"},{"title":"全站软件版本档案","href":"/versions/","desc":"当前核实版本：待构建脚本或人工核实（以官方 GitHub Releases 为准）"},{"title":"客户端兼容性数据库","href":"/compatibility/","desc":"查询支持协议与兼容机场服务商"}]' />



## 七、兼容服务品牌与替代软件

依据客户端百科兼容性数据库，支持第三方订阅导入的兼容服务商示例（购买前请核对订阅格式与协议匹配）：

<RelatedBrands :slugs='["guangsuyun","xiaoming","yifan","tiziyun"]' />

### 同类替代软件参考
<RelatedClients :ids='["openclash","homeproxy","nikki"]' />

## 八、常见问题（FAQ）

### PassWall2 支持哪些操作系统和底层网络内核？
PassWall2 支持 OpenWrt，底层使用 Xray-core、sing-box 核心，支持 VLESS、VMess、Shadowsocks、Trojan、Hysteria2、TUIC、Reality 等协议。

### PassWall2 是免费软件还是付费软件？在哪里安全下载？
授权与收费模式为：免费开源（GPL-3.0）。安装前确认 OpenWrt 版本对应的 ipk/apk 依赖及所选核心包（xray-core 或 sing-box）。
