---
title: "边缘节点 EdgeNova 评测与 08-09 历史归档审计 — ¥15 限时档、极界 6 档与 .cc 域提示"
shortTitle: "EdgeNova 评测（历史档案）"
description: "边缘节点 EdgeNova 历史归档与独立评测：梳理来自 2026-08-09 历史包的 6 档价格体系（¥15/72G 限时月付、¥108/45G 限时年付至极界 ¥200/1TB 多周期）、微信/支付宝/USDT 历史支付信息，同时披露客户端模式/协议未核实、0 实测原图及 .cc 原归档域名提醒。"
pageLayout: brand
dataStatus: historical-only
author: 客户端百科研究组
pubDate: "2026-11-26"
updatedDate: "2026-11-26"
verifiedAt: "2026-11-26"
primaryKeyword: "边缘节点 EdgeNova 评测"
faq:
  - q: "边缘节点 EdgeNova 被归入“2026-08-09 历史档案”，目前它的主要核心缺失是什么？"
    a: "如同批归档的灵动云和浪网一样，EdgeNova 缺失两项对客户端用户极其要紧的核实参数：1）客户端模式未明写究竟支持导入 Clash/Shadowrocket 还是闭源专属端（clientMode 处于 pending-verification）；2）底层传输协议（VLESS/Trojan/SS）未核实，同时全库留存 0 份独立 08 测速与解锁原图、并发设备数亦缺失。"
  - q: "EdgeNova 历史材料里保留了哪些具体的套餐价位与支付细节？"
    a: "保留了相当清晰的 6 档报价骨架：限时年付 ¥108/年（45GB/月）、限时月付 ¥15/月（72GB）；主力“极界”系列四档均为多周期（支持月/季/半/年）：极界·标准 ¥25/120GB、进阶 ¥50/250GB、高级 ¥100/500GB 与极限 ¥200/1000GB。支付方面在历史档案里记为支持支付宝、微信与 USDT。"
  - q: "资料备注的“原清单注册链接域名为 work.edgenovaaff.cc”说明什么？访问时要注意什么？"
    a: "由于该域名属早期 .cc 历史推广归档域且超过数月未跟踪验证存续状态，直接访问老旧推广域常易遇域名变更过期或跳转失效。感兴趣者请务必核实官方当前有效防失联主域名并确认页面 SSL 与可用性，千万别往已弃用的第三方伪冒域里转账。"
  - q: "面对 EdgeNova 这类缺乏协议说明与近期测速截图的“高速直连/IPLC”历史记录，新用户如何选择最稳？"
    a: "不建议新手拿历史待复测条目当主力！如果你想选真正留有实测截图、协议清清楚楚（如 VLESS/Hy2/SS）、支持开放第三方端又只需 ¥19–¥25 月付起步的当前活跃方案，优先考虑[光速云](/brands/guangsuyun)、[一翻云](/brands/yifan)、[唯兔云](/brands/weitu)或[微风网络](/brands/weifeng)。"
---

# 边缘节点 EdgeNova 历史归档评测：`08-09` 极界六档记录与 `.cc` 域名待核现状

<AnswerSummary
  title="EdgeNova 核心结论：2026-08-09 历史包 6 档记录（¥15 限时/极界 ¥25–¥200），但客户端协议未明且 0 原图待复核"
  answer="边缘节点 EdgeNova 源自客户端百科 2026-08-09 历史资料库，宣传架构为“高速直连 / IPLC 多线路自动分配”，留存了限时 ¥15/72G、¥108/45G 年付及“极界”¥25/120G–¥200/1TB 多周期共 6 档价格，且历史记录注有支付宝/微信/USDT 支付。关键边界在于：该品牌在原件内未明确客户端是否开放 Clash/小火箭（待核实）、未写明网络协议、无设备并发上限，并留有 work.edgenovaaff.cc 历史域备注且 0 份近期测速原图，故归入历史观察池不作优先推荐。"
  scope="所属研究体系：机场品牌独立评测（Historical 历史归档） ｜ 资料核实：2026-11-26 ｜ 含 .cc 历史域名备注"
  status="Historical Archive / Pending"
  verifiedAt="2026-11-26"
/>

<AffiliateDisclosure brand-slug="edgenova" cta-position="top-brand-review" />

## 一、档案归属定位：`Historical` 观察池里的信息不完整样本

与[灵动云](/brands/lingdong)、[浪网](/brands/langwang)同属一期历史建档来源，**EdgeNova** 当前只具备一套 2026-08-09 的价格清单与支付描述骨架，而以下决定使用者到底方不方便的硬属性仍属于“黑盒空白”：

| 审查关键维度 | EdgeNova 在库已知实况 | 未经核实下的潜在尴尬 |
|---|---|---|
| **客户端供给权限** | `pending-verification`（原资料未写明是否限专属客户端） | 付完钱万一发现不给第三方通用订阅链接，软路由和苹果小火箭直接卡壳 |
| **底层传输协议** | 未核实 | 不清楚跑经典协议还是现代抗阻断 VLESS-Reality / Hysteria 2 |
| **历史域名变动风险** | 备注留存 `work.edgenovaaff.cc` 推广后缀 | `.cc` 入口极易随时间变更，务必确认当下实际运营域存活状态 |
| **实测速度与 AI 解锁** | **0 份独立 08 批次 PNG 截图** | “高速直连 / IPLC”暂只有文字介绍标签，缺少晚高峰实际吞吐支撑 |

## 二、6 档历史价格档案拆解（限时入门与“极界”多周期阶梯）

单看历史表结构，EdgeNova 的梯度划分相对规范，如果官方当前仍在持续正常运营且确有 **¥15 / 72GB 限时月付** 入口可供最低压力测试，其试错绝对资金门槛算适中（注：极界标准版从 **¥25 / 120GB** 起步）：

<PlanTable brand-slug="edgenova" />

## 三、能力观测面板状态（缺图待补）

<SpeedChart brand-slug="edgenova" />

<ServiceMatrix brand-slug="edgenova" />

## 四、建议优先比对的现行活跃主力

对于追求“打开就能确认支持第三方开源客户端 + 看见近月真实多网截图 + 少走域名失效弯路”的读者，强烈建议对比当下证据充分的活跃主力档案：
- 要多协议强兼容性配开源客户端：[一翻云（Hy2+Reality+SS · ¥20/150G）](/brands/yifan) 或 [唯兔云（¥19.9/150G）](/brands/weitu)；
- 要 6 份三网与 70 节点解锁图且双端全开放：[光速云（¥25/168G 月付起）](/brands/guangsuyun)。

<RelatedDocs :links="[
  { title: '历史资料品牌归档说明（含 EdgeNova/灵动/浪网）', href: '/brands/archive', desc: '看懂历史观察池的核实边界，绝不误拿过期静态信息直接买年付' },
  { title: '机场跑路信号与长期域名失联识别法', href: '/risks/exit-scam', desc: '遇到老推广域名打不开时如何区别常规换域还是已停止服务' },
  { title: '光速云旗舰评测与三网全量对照图', href: '/brands/guangsuyun', desc: '对照看目前在证据完备性与双端支持上处于全站最前端的标准档案' },
  { title: '品牌评测总中心（按 Measured 实图筛选）', href: '/brands/reviews', desc: '直接按“有独立原始测试图”过滤挑选当期确定性更高的品牌' }
]" />

## 五、常见问题（FAQ）

### 边缘节点 EdgeNova 被归入“2026-08-09 历史档案”，目前它的主要核心缺失是什么？
缺少明确的客户端支持方式（不知道给不给 Clash/小火箭第三方订阅）、缺失底层协议声明与设备上限，且尚未留存任何 08/07 批次独立测速 PNG 与 AI 解锁证据图。

### EdgeNova 历史材料里保留了哪些具体的套餐价位与支付细节？
表内涵盖 ¥108/年(45G) 与 ¥15/72G 限时包，以及极界系列 ¥25/120GB 至 ¥200/1TB 多周期套餐；历史记录注明支持支付宝、微信与 USDT。

### 资料备注的“原清单注册链接域名为 work.edgenovaaff.cc”说明什么？访问时要注意什么？
`.cc` 历史入口经数月流转常发生迁移或变更，点击任何入口前务必自行验证当前官网真实存活状态与证书安全性，不轻易在不熟悉的未验页下年付大单。

### 面对 EdgeNova 这类缺乏协议说明与近期测速截图的“高速直连/IPLC”历史记录，新用户如何选择最稳？
可直接参考同处主流 ¥19.9–¥25 月付带且资料详尽的[光速云](/brands/guangsuyun)、[一翻云](/brands/yifan)、[微风网络](/brands/weifeng)与[星岛梦](/brands/xingdaomeng)。

<AffiliateDisclosure brand-slug="edgenova" cta-position="bottom-brand-review" />
