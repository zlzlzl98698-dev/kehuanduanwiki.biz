---
title: "Clash 分流规则与 Rule-Provider 原理 — GeoIP / GeoSite / Match 全解"
shortTitle: "分流规则与 Rule-Provider"
description: "彻查现代代理分流的核心逻辑：解释规则为何按从上到下优先命中匹配、DOMAIN-SUFFIX vs GEOIP-CN vs GEOSITE vs MATCH 区别，及如何自定义把 AI/指定软件定死走代理或直连。"
pageLayout: docs
dataStatus: verified
author: 客户端百科研究组
pubDate: "2026-11-26"
updatedDate: "2026-11-26"
verifiedAt: "2026-11-26"
primaryKeyword: "Clash 分流规则"
faq:
  - q: "打开一个网页时，客户端内置几万条分流规则是同时生效还是有先后顺序？我加的规则不生效怎么回事？"
    a: "绝对严格遵循“从第一行到最后一行，谁先命中谁说了算（Top-to-Bottom）”顺序执行！ 假设你自己在配置文件末尾加了一行 DOMAIN-SUFFIX,openai.com,US-Node，但文件上面第 5 行早就写着 GEOSITE,cn,DIRECT 或者服务商自带规则组先命中了 openai 指向香港组，程序命中上面那行就会立刻结束跳转，你加在底下的规则永远不会生效！因此用户自定义优先级最高的覆盖规则必须放在规则最顶部。"
  - q: "规则里常见的 DOMAIN-SUFFIX、DOMAIN-KEYWORD、IP-CIDR、GEOSITE、GEOIP、MATCH 分别什么意思？"
    a: "按常见匹配机制区分：DOMAIN-SUFFIX 按根域名后缀匹配（如写 google.com 自动包括全部子域）；DOMAIN-KEYWORD 按关键词包含匹配；GEOSITE / GEOIP 是调用社区维护的大型集合库（比如 GEOSITE,cn 囊括几万个公认中国网站，GEOIP,CN 囊括中国大陆公网 IP 段）；MATCH 永远是整个配置最后一行兜底规则（前面几十条一条都没命中的漏网之鱼全按这最后一句指派走代理或直连）。"
  - q: "什么叫 Rule-Provider（远程规则集合）？为什么比旧时代在 YAML 里塞两万行手写文本先进？"
    a: "在早年的 Clash 配置里，服务商得把几千上万行域名全直接写死在一个配置文件中，文件极度臃肿修改极难。而 Mihomo 引入标准 Rule-Provider 后，配置文件只需要短短一两句指向远端 GitHub/CDN 定期自动同步的独立轻量规则碎片包（比如专门一条更新 OpenAI 新增域名列表、一条更新流媒体列表），既不拖慢客户端启动加载速度又能时刻保持规则库鲜活准确！"
  - q: "怎么避免在匹配 GEOIP,CN（查目标是不是国内 IP）的时候被强制额外查 DNS 导致卡慢甚至误泄漏？"
    a: "这是资深玩家必知的小技巧：如果在规则表里把 GEOIP,CN,DIRECT 排在最靠上或者没加 no-resolve 参数，程序即使还没查域名规则就为了算那个目标网站的物理 IP，被迫在本地悄悄发起一次 DNS 查询！给纯域名规则（DOMAIN-* / GEOSITE）排最前，在任何 IP-CIDR 或 GEOIP 规则末端顺带加上 ,no-resolve 关键字，既极速又严格防泄露！"
  - q: "日常使用只想微调个别网站（例如把某个偶尔打不开的国内学术站强制丢进代理，或者让 Steam 下载强制走直连），要整篇重写机场配置吗？"
    a: "完全不用重改原配置！ 直接利用 Clash Verge Rev 等现代桌面客户端的 配置覆写（Merge / 全局扩展脚本 / 全局扩展覆写配置） 功能，把你想要的 1–3 行特殊强制规则写进前置 prepend-rules 数组里——这样即使下个月服务商更新订阅覆盖了原配置，你的个性化偏好依然自动叠加上去永不丢失。"
---

# Clash 分流规则（GeoIP / GeoSite / Rule-Provider）工作原理解析

<AnswerSummary
  title="分流规则铁律：自上而下第一命中即止，本地自定义优先级必放最前（Prepend）"
  answer="“分流规则（Routing Rules）”决定了每一笔网络请求到底是本地直连（DIRECT）、直接丢弃拦截广告（REJECT）还是转发至某个特定国家策略组（PROXY / US / HK）。所有规则严格执行“从上到下、先匹配中即止”逻辑：前面是高精准 DOMAIN / DOMAIN-SUFFIX / GEOSITE 域名库与 Rule-Provider（云端自动热更新模块化规则集合），紧跟着带 no-resolve 参数的 IP-CIDR 与 GEOIP,CN，末尾永远是一行 MATCH 漏网兜底。日常修改少数网站去向，只需使用 Clash Verge Rev 的前置扩展覆写（prepend-rules）功能，无需直接改写会随时被更新覆盖的原 YAML 文件。"
  scope="所属一级栏目：使用教程 ｜ 适配软件：Clash Verge Rev、FlClash、CMA、Clash Mi、Stash、OpenClash、Nikki。"
  status="Routing Logic Guide"
  verifiedAt="2026-11-26"
/>

## 一、常用 7 种规则语法与实际命中优先级分层表

| 规则语法示例 | 匹配工作原理 | 对速度与泄漏的影响 | 建议放置层级（从上到下） |
|---|---|---|---|
| **`PROCESS-NAME,curl.exe,PROXY`** | 按系统内具体跑出流量的可执行程序进程名称匹配 | 不涉及任何域名或 DNS 解析，针对桌面单软件极其精准（需 TUN 或支持进程读取开启） | 最前第 1 层（局部特例需求） |
| **`DOMAIN,chatgpt.com,AI-Group`** | 完全精确匹配单个域名字符串（不涵盖子域） | 毫秒级内存匹配，零额外 DNS 请求 | 前列高精准层 |
| **`DOMAIN-SUFFIX,openai.com,AI-Group`** | 域名后缀匹配（`api.openai.com` 与主站一网打尽） | 极精准高效，日常人工加减规则最推荐语法 | 前列高精准层 |
| **`RULE-SET,ai-rules,AI-Group`** | 引用由 **`Rule-Provider`** 托管自动从远端下载同步的专业分类规则包 | **模块化极简洁**：机场与客户端可自动独立拉新域名包无需手工改主文件 | 中前段核心自动分流层 |
| **`GEOSITE,cn,DIRECT`** | 检索开源社区大库内置的中国内地常见几万个域名 | 快速把主流中国站点零延迟截留直连 | 中段域名分流层 |
| **`GEOIP,CN,DIRECT,no-resolve`** | 在前几步域名未命中时查询目标 IP 属地是不是在中国 | **切记顺加 `,no-resolve`** 避免为了先查 IP 地址无故提前触发一次本地域名查询导致卡慢泄露 | 中后段 IP 兜底层 |
| **`MATCH,Proxy`** | 万能结尾兜底规则：上面几十条一条都没命中者全部走此处去向 | **必居整份配置规则最末最后一行** | 最底末行（缺它漏网会崩） |

## 二、常见“规则配了却像没用”的三大原因

1. **直接在机场原有大文件点本地编辑修改**：一旦客户端在几小时后定时自动更新了一遍机场远端配置，**整个文件被新下载下来的官方配置原地覆写洗掉**！所有手工微调一夜消失。正确操作是使用客户端的 **`全局扩展配置`（Merge / Script 覆写插件）**，将自定义规则前置 `prepend-rules`。
2. **自定义规则加在了 `MATCH` 底下或者 `GEOIP` 下面**：由于规则引擎自顶向下遍历，一旦前面行先匹配成功（哪怕错了），后面哪怕写了十遍正确规则也绝不会执行到。
3. **只放了网址首页主域，忘了漏网的登录校验和 API 后台子域**：例如用 Gemini 只手动写了 `gemini.google.com` 到美国，没用包含完整集合的 `RULE-SET` 或没补入 `googleapis.com`，就会导致界面进去了、按钮点下去永远卡死（详见 [AI 域名要求](/services/ai-network-requirements)）。

## 三、利用规则覆写解决“两类最高频实际痛点”

- **痛点 A（把被机场划入错误或丢失的 AI 域名强锁到“美国/新加坡”手选组）**：使用 Verge 的扩展规则功能，只在 `prepend-rules` 顶部追加上指定 AI `Rule-Provider` 或核心后缀域指向独立 `AI-Lock` 组。
- **痛点 B（把某个死活不走直连、偷走昂贵流量的海外内购游戏大下载域或特定国内小众网盘域强制放回 `DIRECT`）**：用 `Connections` 页抓取它真实请求时的后缀域名（比如 `cdn.xxx-game.com`），往 `prepend-rules` 写上一行 `DOMAIN-SUFFIX,cdn.xxx-game.com,DIRECT`，立刻走全速本地光纤且彻底停扣套餐配额！

<RelatedDocs :links="[
  { title: 'Clash YAML 配置文件完整结构', href: '/guides/clash-config', desc: '全局俯瞰 proxies、proxy-groups、dns 与 rules 四块配置是怎样拼装运行的' },
  { title: '客户端连接日志定位实操', href: '/guides/logs', desc: '通过 Connections 窗口亲眼验证你的某行分流规则是不是按期望真命中了' },
  { title: 'DNS 配置与 Fake-IP 机制', href: '/guides/dns', desc: '了解规则层和 DNS 层（Fake-IP vs Redir-Host）如何相互配合不漏数据' },
  { title: 'AI 工具通用规则需求清单', href: '/services/ai-network-requirements', desc: '防止因遗漏登录和后台 API 接口域导致 ChatGPT/Claude/Gemini 报错' }
]" />

## 四、常见问题（FAQ）

### 打开一个网页时，客户端内置几万条分流规则是同时生效还是有先后顺序？我加的规则不生效怎么回事？
严格按照自上而下的先后顺序扫描匹配，只要有一条先命中就立刻按照那条执行并结束往下看，因此用户自定义优先级最高的覆盖规则必须放在最顶层。

### 规则里常见的 DOMAIN-SUFFIX、DOMAIN-KEYWORD、IP-CIDR、GEOSITE、GEOIP、MATCH 分别什么意思？
`DOMAIN-SUFFIX` 按根域名匹配（写主域通管所有子域）；`GEOSITE/GEOIP` 引用庞大行业公认中外网站/IP 库；`MATCH` 放在最末最后一行兜底接管其余所有漏网访问。

### 什么叫 Rule-Provider（远程规则集合）？为什么比旧时代在 YAML 里塞两万行手写文本先进？
一种把庞大规则分类打包托管到云端独立文件定期按需更新的机制。配置文件本身只写简短引用指令，轻量高速又不用人工隔三差五手动更新上万行文本。

### 怎么避免在匹配 GEOIP,CN（查目标是不是国内 IP）的时候被强制额外查 DNS 导致卡慢甚至误泄漏？
防止在还没有解析域名阶段因为强求计算 IP 地址先触发多余 DNS 解析引起延迟和污染风险，规范高阶规则书写都会在 IP 类判断末尾顺带 `,no-resolve`。

### 日常使用只想微调个别网站（例如把某个偶尔打不开的国内学术站强制丢进代理，或者让 Steam 下载强制走直连），要整篇重写机场配置吗？
切勿去直接改写原本的订阅下载配置文件内容，而是使用 Clash Verge Rev 等客户端自带的“配置覆写 / 全局扩展前置规则 (`prepend-rules`)”叠加上去。
