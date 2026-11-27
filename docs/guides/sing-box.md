---
title: "sing-box 配置文件与路由文档 — JSON 结构与分流解析"
shortTitle: "sing-box 配置文件文档"
description: "全面解析新一代通用网络平台 sing-box（Karing、Hiddify、NekoBox、PassWall2 与 HomeProxy 底层核心）的 JSON 四大模块（log/dns/inbounds/outbounds/route）、rule_set 与跨端省电优势。"
pageLayout: docs
dataStatus: verified
author: 客户端百科研究组
pubDate: "2026-11-26"
updatedDate: "2026-11-26"
verifiedAt: "2026-11-26"
primaryKeyword: "sing-box 配置文件教程"
faq:
  - q: "sing-box 和 Mihomo（Clash.Meta）各自配置文件最大区别在哪里？"
    a: "Mihomo 使用适合人类阅读编辑、缩进敏感的 YAML 格式，靠 rules 列表从上到下判定；sing-box（当前核实版本 v1.14.4）则采用标准严格的 JSON 语法格式，将进站口（inbounds）、出站代理（outbounds）、域名解析（dns）与路由调度（route + rule_set）彻底解耦模块化，虽然手写略繁琐但程序解析效率极高且内存控制更省。"
  - q: "在 sing-box JSON 配置文件中，核心工作流是怎么串联起来的？"
    a: "数据包进入客户端时按照：inbounds（如 tun 或 mixed 监听入口拦截流量）→ route（先可触发 action: sniff 嗅探域名与 hijack-dns 劫持 DNS，再按 rules 从上到下匹配 rule_set / domain_suffix / ip_cidr）→ 指向对应的 outbound（可能是 urltest 自动组、selector 手动组，或者 direct / block）完成转发。"
  - q: "听说 sing-box 大版本升级（例如 1.11 / 1.12+ 以后）常常出现旧配置报错无法启动，怎么处理？"
    a: "sing-box 是一个迭代迅速的现代框架，近期版本（如当前已核实的 v1.14.4）逐步废弃了旧版 sniff_override_destination 等入站老字段以及 legacy geoip/geosite.db 格式，统一转向 route rule action（sniff / hijack-dns）与编译态二进制 .srs（Rule Set）规则集！如果拿老年代写死的旧 JSON 喂给新版内核就会报字段废止错误，必须通过新版客户端（Karing / Hiddify / v2rayN）自动转换或按官方新规范重构。"
  - q: "普通用户想享受 sing-box 核心带来的省电与多协议全兼容优势，自己必须要懂手写 JSON 吗？"
    a: "完全不需要！只要在手机或电脑端安装 Karing（1.2.26.2934）、Hiddify（v5.9.15）、NekoBox（1.4.2）、v2rayN（7.25.6）或路由器 HomeProxy / PassWall2，直接导入机场标准链接，客户端就会在后台全自动把你订阅翻译并装配成合法合规的 sing-box JSON 配置！"
---

# sing-box 核心配置文件与路由规则文档：全能通用平台的技术逻辑

<AnswerSummary
  title="架构精髓：强类型 JSON 四大块解耦（inbounds → route/dns → outbounds），配二进制 SRS 规则集实现高省电兼容"
  answer="sing-box（最新已核实版本 v1.14.4）已成为与 Mihomo 并驾齐驱的新一代通用开源代理核心，为 Karing、Hiddify、NekoBox、v2rayN（可选核心）、PassWall2 及 OpenWrt 原生插件 HomeProxy 提供底层动力。它的配置文件采用严格的 JSON 结构，彻底把入站口（inbounds）、DNS 解析模块（dns）、路由动作与规则集（route 与二进制 .srs rule_set）以及出站服务器组（outbounds）拆分重组。由于新版已淘汰部分早期 GeoIP 老字段而转向规则动作流，普通用户最省心的办法是直接让 Karing、Hiddify 或 v2rayN 自动生成维护配置。"
  scope="所属一级栏目：使用教程 ｜ 实体参考：/cores/sing-box ｜ 已核实内核版本：v1.14.4 ｜ 核实日期：2026-11-26"
  status="Core Technical Docs"
  verifiedAt="2026-11-26"
/>

## 一、sing-box JSON 配置文件四大核心骨架

不同于 Clash YAML 把大量嗅探和 DNS 参数混在一起，sing-box 把流水线划分得像编程模块一样工整：

| JSON 顶层字段 | 职责定位 | 常见关键参数与典型写法概念 |
|---|---|---|
| **`inbounds`** | 负责把系统/应用流量收进内核 | `type: "tun"`（虚拟网卡全面接管）、`type: "mixed"`（同时提供 HTTP 与 SOCKS5 本地监听口） |
| **`dns`** | 负责国内外分流 DNS 解析防泄漏 | 按规则匹配指定阿里/腾讯直连 server 与海外 `fakeip` / `https` DNS server |
| **`outbounds`** | 列举远端节点以及如何挑节点的逻辑组 | 单节点协议（`vless` / `hysteria2` / `shadowsocks` / `tuic`）以及组合组（`selector` / `urltest` / `direct`） |
| **`route`** | **整个核心大脑**：决定数据包谁走哪条路 | 包含 `rules` 动作链（先 `action: "sniff"` 嗅探与 `hijack-dns`，再比对 `.srs` 格式 **`rule_set`**）与 `final` 兜底出站 |

## 二、为什么 sing-box `1.12+ / 1.14.4` 频繁遇到“旧 JSON 不兼容”？

如果您是手动编写配置文件或在网上抄老文章的 JSON 模板，最常碰钉子的就是版本代际规则重构（详见[版本/核心不兼容报错排查](/troubleshooting/version-incompatible)）：
1. **抛弃臃肿 Geo 数据库，全面转向 `.srs`**：早期内置的大体积 `geoip.db` 和 `geosite.db` 已被全面淘汰，取而代之的是由独立编译生成、按需小体积拉取的二进制 **`.srs`（sing-box rule-set）**，内存控制大幅提升（手机后台挂一天掉电极微）。
2. **入站老字段迁往 `route.rules` 的 `action` 模型**：比如以前写在 `inbound` 里面的 `sniff: true` 以及针对 DNS 的 `outbound: "dns-out"`，在现代版本中规范为统一在 `route.rules` 前排通过 `action: "sniff"`、`protocol: "dns", action: "hijack-dns"` 以及 `ip_is_private: true, outbound: "direct"` 来清晰声明。

## 三、哪些现代图形客户端能帮你免写 JSON 全自动驾驭它？

绝大多数玩家只需要选一款内置 `sing-box` 的优秀包装端即可自动享用 Hysteria2、VLESS-Reality、Clash 格式直译转码与极低内存表现：
- **跨全端（iOS 免费+桌面通用）**：**[Karing](/clients/karing/)** (`1.2.26.2934`)、**[Hiddify](/clients/hiddify/)** (`v5.9.15`)
- **Windows / Android 老牌多核派**：**[v2rayN](/clients/v2rayn/)** (`7.25.6`)、**[NekoBox](/clients/nekobox/)** (`1.4.2`)
- **OpenWrt 官方亲儿子路由生态**：**[HomeProxy](/clients/homeproxy/)**、**[PassWall2](/clients/passwall2/)**

<RelatedDocs :links="[
  { title: 'sing-box 核心实体百科档案', href: '/cores/sing-box', desc: '查阅官方开源项目仓库、支持的全部传输协议矩阵与更新历史' },
  { title: 'Mihomo vs sing-box 核心全面对比', href: '/compare/clients/mihomo-vs-sing-box', desc: '两代顶级开源核心在 YAML 生态与 JSON 性能间的选型参考' },
  { title: 'Karing vs Hiddify 跨平台客户端对比', href: '/compare/clients/hiddify-vs-karing', desc: '两款最受欢迎的 sing-box 图形客户端实操差异对比' },
  { title: 'YAML / JSON 配置语法与核心报错排查', href: '/troubleshooting/config-parse-error', desc: '遇到 JSON 多余逗号或已废弃旧字段报错时的快速修正表' }
]" />

## 四、常见问题（FAQ）

### sing-box 和 Mihomo（Clash.Meta）各自配置文件最大区别在哪里？
Mihomo 基于可读性高的 YAML 格式；sing-box 采用严谨的 JSON 格式并将入站、路由动作、二进制 `.srs` 规则集与出站服务器彻底解耦，换来了极高的跨平台省电与低内存效率。

### 在 sing-box JSON 配置文件中，核心工作流是怎么串联起来的？
流量进 `inbounds`（tun 或 mixed）→ 进 `route` 经嗅探（`sniff`）和 DNS 拦截后从上往下命中规则与 `.srs` 规则集 → 转交目标 `outbound`（直连、手工选择或自动优选组）发出。

### 听说 sing-box 大版本升级（例如 1.11 / 1.12+ 以后）常常出现旧配置报错无法启动，怎么处理？
因为新版彻底废除了早期 `geoip.db`/`geosite.db` 以及写在 `inbounds` 中的旧版 DNS/嗅探写法，全部统一改版成 `.srs` rule_set 与 `route` action 体系。

### 普通用户想享受 sing-box 核心带来的省电与多协议全兼容优势，自己必须要懂手写 JSON 吗？
完全不必。安装 Karing、Hiddify 或在 v2rayN 里直接粘贴标准订阅链接，软件会自动替你转换组装好合法最新 JSON 配置。
