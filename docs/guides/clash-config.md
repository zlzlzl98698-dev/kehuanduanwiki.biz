---
title: "Clash / Mihomo YAML 配置详解 — 核心字段与分流规则"
shortTitle: "Clash / Mihomo YAML 详解"
description: "一文看懂 Clash Verge Rev、FlClash、Stash 与 OpenClash 通用的 YAML 配置文件结构，深入拆解 mixed-port、dns、proxies、proxy-groups、rules 与 rule-providers 五大区块及安全修改方式。"
pageLayout: docs
dataStatus: verified
author: 客户端百科研究组
pubDate: "2026-11-26"
updatedDate: "2026-11-26"
verifiedAt: "2026-11-26"
primaryKeyword: "Clash YAML 配置文件教程"
faq:
  - q: "打开一个机场下发的 Clash YAML 文件密密麻麻几百行，核心最该看懂哪五个段落？"
    a: "只需抓住五大核心主键名：1）mixed-port / mode 基础运行口与模式；2）dns 模块（控制国内直连解析与 Fake-IP）；3）proxies（列着具体几十台节点服务器 IP、端口、协议与密码）；4）proxy-groups（把节点按地区/测速自动或手动编成策略分组）；5）rules 与 rule-providers（从上到下判定流量走 DIRECT、REJECT 还是某个 proxy-group）。"
  - q: "为什么说“YAML 缩进差一个空格都会报错”？怎么避免手工编辑整份文件改崩溃？"
    a: "YAML 是高度依赖缩进层级（通常严格用 2 个英文半角空格，绝不能混入 Tab 制表符）与半角冒号后加空格的数据格式。更致命的是，每次你在客户端点“更新订阅”，机场发下来的新 YAML 会把你手改过的一切全部覆写冲掉！因此强烈建议：不要去手改原始订阅文件正文，全部改用客户端自带的“全局扩展覆写（Merge / Script）”。"
  - q: "在 YAML 的 proxy-groups 里，select、url-test 和 fallback 三种类型有什么区别？"
    a: "select（手动选择）让你在 UI 里指哪打哪，最适合把 AI/银行固定死锁在某个特定国家节点；url-test（自动测速优选）按规定间隔自动探测最低延迟节点并在后台无缝切换，最适合看视频追求爽快；fallback（故障转移）平时死守列表第一条直到它彻底超时才自动按序切向下一台备选。"
  - q: "什么是 Clash.Meta / Mihomo 新扩展字段？为什么老版软件读到它会报错或忽略？"
    a: "随着协议演进，Mihomo 在标准 YAML 基础上扩展了 type: vless、reality-opts、type: hysteria2、up/down、client-fingerprint、geodata-mode、sniffer 以及二进制 rule-providers format: mrs 等新字段。早已停更的传统 Clash 1.x 内核不认识这些关键词，就会报 Config Parse Error 或直接丢弃节点。"
---

# Clash / Mihomo YAML 配置文件结构详解：看懂配置背后的 5 大引擎区块

<AnswerSummary
  title="配置文件极简图谱：全局端口与 DNS 打底 → proxies 装服务器 → proxy-groups 编组 → rules 决定去向"
  answer="所有 Mihomo / Clash 系客户端（Clash Verge Rev、FlClash、CMA、Stash、OpenClash）读取的 YAML 配置文件都由五大功能块拼装而成：基础运行设置（mixed-port、allow-lan、mode）、DNS 分流模块（dns 与 fake-ip-filter）、节点清单（proxies）、策略调度组（proxy-groups：含 select 手动 / url-test 测速优选 / fallback 容灾），以及自上而下执行的分流规则与远程规则集合（rules 与 rule-providers）。因为每次刷新订阅都会覆盖原配置，个性化调优应一律写在客户端的全局扩展覆写（Merge/Script）内，不要直接手改原文件。"
  scope="所属一级栏目：使用教程 ｜ 适配内核：Mihomo (Clash.Meta) ｜ 核实日期：2026-11-26"
  status="Technical Specification"
  verifiedAt="2026-11-26"
/>

## 一、YAML 核心五大区块功能定位速查

| YAML 顶层区块 | 在配置中的真实作用 | 用户日常要不要去改它？ | 常见排错关联 |
|---|---|---|---|
| **基础开关段**（`mixed-port`, `mode`, `log-level`, `ipv6`, `tun`） | 设定混合监听端口（如 `7897`）、工作模式（`rule`/`global`/`direct`）及虚拟网卡启停参数 | **通常由客户端 UI 自动托管**，无需频繁手敲，仅查冲突时关注端口号 | [端口被占用排查](/troubleshooting/port-in-use) |
| **`dns:` 与 `sniffer:`** | 管辖域名如何防污染解析、国内阿里/腾讯 DoH 直连、Fake-IP (`198.18.0.1/16`) 滤网与 TLS SNI 嗅探 | 新手保持机场标准下发或默认完整模板即可，**千万别直接整段删掉** | [DNS 解析与断网修复](/troubleshooting/dns-error) |
| **`proxies:`** | 一行行列出具体节点的协议类型（`ss` / `trojan` / `vless` / `hysteria2`）、服务器地址、端口、UUID/密钥 | **绝不手工硬写修改**，全交由机场订阅远程刷新管理 | [节点返空/老核报错](/troubleshooting/empty-subscription) |
| **`proxy-groups:`** | 把几十个节点聚合成业务组（如 `节点选择`、`香港自动`、`AI专用`、`流媒体`），供用户在面板点选切换 | 高阶用户可通过扩展脚本补充自定义的固定分组（如把某批固定日/美节点专供 Claude） | — |
| **`rules:` 与 `rule-providers:`** | 决定谁直连、谁屏蔽、谁走哪个策略组；`rule-providers` 实现按分类从远端定期自动增量同步大规则库 | 想微调 1–2 个网站的直连/代理去向时，通过客户端 **`prepend-rules` 覆写注入**即可 | [分流规则优先级教程](/guides/routing-rules) |

## 二、常见语法规范与三类极易导致报错的写法雷区

YAML（YAML Ain't Markup Language）看似像缩进纯文本，其实格式校验非常严格：

```yaml
# 正确示例（2 空格缩进、半角冒号加空格、数组用短横线加空格）
rules:
  - DOMAIN-SUFFIX,openai.com,AI-Group
  - GEOSITE,cn,DIRECT
  - GEOIP,CN,DIRECT,no-resolve
  - MATCH,PROXY
```

1. **Tab 制表符混用死罪**：按 `Tab` 键缩进在绝大多数 YAML 解析器里会直接抛出 `found character that cannot start any token` 报错，一律用**英文半角空格（每次 2 格对齐）**。
2. **冒号后缺少空格或用了中文全角逗号**：写成 `DOMAIN-SUFFIX，openai.com`（全角逗号）或 `mode:rule`（冒号后没空格）均会导致整个配置解析崩掉（详见[配置文件解析报错排查](/troubleshooting/config-parse-error)）。
3. **策略组名称引用对不上号**：如果在 `rules:` 里最后写了 `MATCH,手动选择`，但在 `proxy-groups:` 里根本没有叫“手动选择”的组（或者机场刚改名叫 `Proxy`），内核启动就会报 `Proxy group not found`。

## 三、进阶必学：用全局扩展覆写替代直接改源码

在 `Clash Verge Rev` 或 `Stash` 中，修改配置最优雅的方法是使用 **全局扩展覆写配置（Merge YAML）** 与 **全局扩展脚本（JavaScript）**：
- 通过 `prepend-rules:` 把你自定义的 3 条规则永远钉在 `rules` 列表最顶部；
- 通过脚本函数对机场下发的所有名字含“倍率 2x / 倍率 3x”的节点自动过滤踢出默认自动测速组，避免不知不觉狂跑高倍率流媒体耗光配额；
- 这样哪怕机场明天在后台重置增删了 20 台服务器，你的个人覆写脚本依然完整叠加在最新订阅之上。

<RelatedDocs :links="[
  { title: 'Mihomo (Clash.Meta) 内核进阶指南', href: '/guides/mihomo', desc: '深入了解 MRS 二进制规则集、Sniffer 与 VLESS-Reality 语法特性' },
  { title: '分流规则（GeoIP / Rule-Provider）解析', href: '/guides/routing-rules', desc: '写对规则上下顺序与 no-resolve，再也不怕国内变慢' },
  { title: 'YAML / JSON 配置解析报错专项排查', href: '/troubleshooting/config-parse-error', desc: '出现 Config Parse Error 时如何 1 分钟抓出具体行号' },
  { title: 'YAML 覆写脚本安全审查规范', href: '/risks/config-security', desc: '引用网上别人分享的 JS 扩展脚本前必查什么隐私隐患' }
]" />

## 四、常见问题（FAQ）

### 打开一个机场下发的 Clash YAML 文件密密麻麻几百行，核心最该看懂哪五个段落？
抓住 `mixed-port` 基础配置、`dns` 解析模块、`proxies` 节点表、`proxy-groups` 策略分组、以及 `rules` / `rule-providers` 分流逻辑这五大骨架即可，无需逐行背参数。

### 为什么说“YAML 缩进差一个空格都会报错”？怎么避免手工编辑整份文件改崩溃？
YAML 严格依靠半角空格层级判断父子关系，且直接修改原配置文件在下次刷新订阅时会被覆盖清零；改用客户端“全局扩展覆写（Merge/Script）”才能持久稳定调优。

### 在 YAML 的 proxy-groups 里，select、url-test 和 fallback 三种类型有什么区别？
`select` 为手工定选；`url-test` 定时自动测速择优切换最低延迟节点；`fallback` 为主选节点完全超时掉线才顺延切换备胎。

### 什么是 Clash.Meta / Mihomo 新扩展字段？为什么老版软件读到它会报错或忽略？
诸如 `vless`、`reality-opts`、`hysteria2`、`format: mrs` 与 `sniffer` 均属于新一代 Mihomo 内核语法；已停更老版本内核无法识别会丢弃节点或报错失败。
