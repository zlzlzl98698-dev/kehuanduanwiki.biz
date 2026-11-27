---
title: "光年梯评测与协议差异审计 — 双模式套餐与实测核查"
shortTitle: "光年梯评测"
description: "光年梯（Lightyear Ladder）深度独立评测：对比分析 IEPL 定位、“自研 + 第三方订阅”双支持、¥18/110GB 低起步门槛，同时透明指出品牌资料写 VLESS 而 2026-08-11 实测截图显示 Shadowsocks 的协议分歧与细表留白。"
pageLayout: brand
dataStatus: measured-and-vendor
author: 客户端百科研究组
pubDate: "2026-11-26"
updatedDate: "2026-11-26"
verifiedAt: "2026-11-26"
primaryKeyword: "光年梯评测"
faq:
  - q: "为什么光年梯资料里一会儿写使用 VLESS 协议，在 2026-08-11 的测速截图里却显示 Shadowsocks？"
    a: "这种“文案主宣新协议 + 实测包显影 SS”的情况在本站多个 08-11 批次服务商（如星岛梦、唯兔云、速界、光年梯、二猫）身上均有记录！可能原因包括部分老集群仍保留 SS、测试节点挑取了 SS 分组或后台已做多协议升级过渡。只要确认使用的是 Clash Verge Rev、v2rayN、Shadowrocket、FlClash 或 Hiddify 等现代多协议端，这两种协议都能兼容无障碍解析。"
  - q: "光年梯的起步预算和同为 ¥18 的极连云比，有什么小差别？"
    a: "两者极其接近，同属双模式（自研端 + 第三方订阅）、IEPL 专线声明、均有 1 份 2026-08-11 原图；极连云基础月付摘要是 ¥18/100GB，光年梯基础月付摘要则是 ¥18/110GB（多出 10GB），两者同样目前欠缺详尽的高档月付/年付 SKU 与设备并发上限资料，买前须核对官网商店详情。"
  - q: "我电脑上是已停更老版本 Clash for Windows，能用光年梯吗？"
    a: "万万不可冒险赌老软件！即便 08-11 测速图里显过 Shadowsocks，只要光年梯在后续如官网宣传所说全面下发 VLESS 节点，停更的 CFW 瞬间就会因为解析不了 VLESS 返回 0 节点！直接选用活跃更新的 Clash Verge Rev、v2rayN 或 FlClash 最保稳。"
  - q: "光年梯能确定完美直连 ChatGPT / Claude / Gemini 吗？"
    a: "由于站内尚未补采到 2026 年专项多平台 AI 解锁原图，此项状态维持在“待核实”。如果核心工作高度依赖稳定 AI 访问，花 ¥18 单月亲测一轮，或者直接考虑留有 70 节点逐项解锁图的[光速云](/brands/guangsuyun)是更省事的决定。"
---

# 光年梯（Lightyear Ladder）独立评测：`¥18/110G` 双端门径与协议跨源分歧实查

<AnswerSummary
  title="光年梯核心结论：自研+第三方双模式配 ¥18/110G 轻入门，存在 VLESS 文案与 08-11 SS 原图差异"
  answer="光年梯定位于 IEPL 专线、提供“自研客户端 + 第三方通用订阅导入”双模式，并留存 1 份 2026-08-11 实测原始截图，月付入门摘要为 ¥18/110GB（折约 ¥0.164/GB）。主要须透明知晓两点特征：1）品牌文案标注 VLESS 协议，而 08-11 实测截图显示节点跑在 Shadowsocks 上（已标 Conflict 并列提示，使用现代多核开源软件可通吃两者）；2）其余大包细则、并发限数与 AI 专题解锁尚未补全。推荐将其视为 ¥18 门槛级别的轻度待验证备选。"
  scope="所属研究体系：机场品牌独立评测 ｜ 资料核实：2026-11-26 ｜ 原图证据：1 份（含 VLESS/SS 协议冲突备注）"
  status="Measured + Vendor"
  verifiedAt="2026-11-26"
/>

<AffiliateDisclosure brand-slug="guangnian" cta-position="top-brand-review" />

## 一、双客户端弹性与“VLESS / Shadowsocks 并存”适配提示

光年梯允许用户在官网“一键安装自研 App”和“取标准订阅入第三方开源端”两条路径间自选，避免了被封闭端死锁的风险。针对其档案里存在的**文案注明 `VLESS` vs `08-11` 原图测出 `Shadowsocks`** 的协议混用分歧，最省心的预防措施是拒绝已停更的老版本软体，统一下方支持双协议通吃的活跃正版开源软件：

<RelatedClients :ids='["clash-verge-rev","v2rayn","v2rayng","shadowrocket","flclash","hiddify"]' />

## 二、入门单价摘要（`¥18 / 110GB`）及资料覆盖缺口

目前库内掌握光年梯最明确的定价基准为 **¥18/月（110GB）**，单 GB 约 ¥0.164；至于更高流量的月包（如 500G/1TB）、年付折扣规则及是否提供按量不限时包等未见公开详表：

<PlanTable brand-slug="guangnian" />

## 三、观测图谱与客观实证界限

库内持有一张 **2026-08-11** 单点测速快照证明了当时线路可用度，但欠缺跨运营商（电信/联通/移动）晚间高压复测及 AI/流媒体专项绿标图。购买请严格由最小单月试错起步：

<SpeedChart brand-slug="guangnian" />

<ServiceMatrix brand-slug="guangnian" />

## 四、横向参照对比位置

| 对照角度 | 光年梯已知定位 | 相关同级品牌或高透明度参照 |
|---|---|---|
| **¥18 双模式入门门槛** | ¥18 / 110GB（有 `08-11` 图） | [极连云（¥18/100GB）](/brands/jilian) 与 [一翻云（¥20/150GB 三协议）](/brands/yifan) |
| **高完备实测证据参照** | 缺详尽 SKU 表与 AI 解锁明细图 | 看 6 份三网及 70 节点解锁的 **[光速云](/brands/guangsuyun)** 或 50 节点全表 **[微风网络](/brands/weifeng)** |

<RelatedDocs :links="[
  { title: '极连云评测（同在 ¥18 起价的双模式对比）', href: '/brands/jilian', desc: '看同样带 08-11 截图、仅少 10G 流量的同档竞争对手参数异同' },
  { title: '品牌资料冲突与信息缺口全库审计', href: '/brands/archive', desc: '了解多个品牌同时出现“文字宣称 VLESS 与 08-11 图呈 Shadowsocks”共性的原因' },
  { title: '如何用 1 分钟识别订阅协议是否被老软件屏蔽', href: '/troubleshooting/empty-subscription', desc: '万一导入光年梯发现列表为空，一键排查原因' },
  { title: '月付机场精选与试错准则', href: '/pricing/monthly', desc: '筛选更多支持按月灵活退出的 ¥15–¥27 试错好服务' }
]" />

## 五、常见问题（FAQ）

### 为什么光年梯资料里一会儿写使用 VLESS 协议，在 2026-08-11 的测速截图里却显示 Shadowsocks？
在同批资料库服务商里这属常见混合演进现象（部分测试采样走老组或过渡集群）。采用 `Clash Verge Rev`、`FlClash`、`v2rayN`、`Shadowrocket` 等现代端可无视此差异通吃导入。

### 光年梯的起步预算和同为 ¥18 的极连云比，有什么小差别？
光年梯记录给到 `110GB` 月流量（比极连云多 10G）并提及 VLESS 协议，极连云为 `100GB` 且正文未写协议；两者同样在全套大包价目与设备并发数字段处于待补充状态，建议各自官网面板比较后首月实测。

### 我电脑上是已停更老版本 Clash for Windows，能用光年梯吗？
极不安全且易出错。一旦订阅下发含 VLESS 节点，老 CFW 就会直接解析丢弃甚至返空；请先升级更换活跃维护新客户端。

### 光年梯能确定完美直连 ChatGPT / Claude / Gemini 吗？
现缺 2026 年独立专项解锁原图作证，请勿盲听宣传，实际买 ¥18 单月亲手测一下自己的常用工作站与视频需求即可验证。

<AffiliateDisclosure brand-slug="guangnian" cta-position="bottom-brand-review" />
