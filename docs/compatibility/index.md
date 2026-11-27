---
title: 客户端兼容性数据库 — 系统、协议、功能与机场品牌四维矩阵
shortTitle: 兼容性数据库
description: 基于明确证据状态的客户端兼容性数据库，支持查询客户端与操作系统、网络协议（VLESS/Reality/Hysteria2/Trojan）、软件功能及 32 家机场品牌的兼容关系。
pageLayout: directory
dataStatus: verified
author: 客户端百科研究组
pubDate: 2026-11-26
updatedDate: 2026-11-26
verifiedAt: 2026-11-26
---

# 客户端兼容性数据库

<AnswerSummary
  title="兼容性判断核心原则（拒绝无依据推断）"
  answer="判断一个机场能否使用某个客户端，不能仅凭协议名称推断。即使服务商底层使用 VLESS 或 Shadowsocks，如果其选择不提供第三方订阅链接（例如仅限专属客户端登录的隐形人、飞猫云、SOGO 云），依然无法导入 Clash Verge Rev 或 Shadowrocket；同理，即使客户端支持某种协议，也要求服务商下发匹配的配置格式（Clash YAML / Base64 / sing-box JSON）。"
  scope="下表严格区分“自研+第三方订阅”、“支持第三方订阅”、“仅限专属客户端”与“资料待核实”四种状态。"
  status="Evidence-Based Matrix"
  verifiedAt="2026-11-26"
/>

## 一、四维交互兼容性矩阵

<CompatibilityMatrix />

## 二、常见兼容性误区说明

1. **误区：只要买了机场就能用 Clash for Windows** — Clash for Windows 已于 2023 年底停更，其旧内核不支持 VLESS、Reality、Hysteria2 等协议，导入现代机场订阅极易报错或缺失节点，应迁移至 [Clash Verge Rev](/clients/clash-verge-rev/) 或 [FlClash](/clients/flclash/)。
2. **误区：所有 iOS 客户端兼容格式完全一样** — [Shadowrocket](/clients/shadowrocket/) 对通用节点链接与 Clash 转换容错极高，[Stash](/clients/stash/) 原生直接运行 Clash YAML，而 [Quantumult X](/clients/quantumult-x/) 需要 parser 解析脚本，[Surge](/clients/surge/) 对部分 VLESS 场景需视官方版本说明而定。
3. **误区：专属客户端机场一定不支持多设备** — 事实并非如此。如隐形人、飞猫云、SOGO 云、Firefly 虽然限制仅使用官方专属客户端，但套餐中仍标注支持多设备或不限设备数量，只是失去了使用 OpenWrt 软路由或开源客户端自定义规则的灵活性。
