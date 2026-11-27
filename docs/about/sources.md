---
title: "参考资料来源与已知数据冲突披露"
shortTitle: 参考资料来源与已知数据冲突披露
description: 公开列明 GitHub API、App Store、2026-08-11 测速资料包及全部品牌资料的来源和冲突项（如 Firefly 合并、光速云 59G/69G、云界线链接等）。
pageLayout: docs
dataStatus: verified
author: 客户端百科研究组
pubDate: "2026-11-26"
updatedDate: "2026-11-26"
verifiedAt: "2026-11-26"
---

# 参考资料来源与已知数据冲突披露

<AnswerSummary
  title="公开溯源与已知冲突一览"
  answer="本页集中列明客户端百科所使用的软件官方项目来源、多批次机场品牌资料包来源，以及编审团队在交叉整理时发现并公开保留的数据冲突记录。保持已知冲突透明可读，是防止单方美化误导技术选型的关键保障。"
  verifiedAt="2026-11-26"
/>

## 一、软件版本与内核技术参考来源

| 来源类别 | 覆盖实体范围 | 核实参考方式 |
|---|---|---|
| **GitHub 官方 Releases 与文档** | Mihomo、sing-box、Xray-core、Clash Verge Rev、v2rayN、v2rayNG、FlClash、Hiddify、Karing、Clash Mi、Mihomo Party、Clash Nyanpasu、CMFA、NekoBox、v2rayA、OpenClash、Nikki、HomeProxy、PassWall2 | 对照上游开源仓库 Owner、Tag 版本号与发布时间核验，保留仓库 Archive 归档记录 |
| **Apple App Store 官方商店页面** | Shadowrocket（ID 932747118）、Stash、Surge、Quantumult X、Streisand、Potatso、OneClick | 核实 App 名称、开发者主体、付费购买机制与近期商店版本记录 |
| **已停更历史档案留存** | Clash for Windows（CFW）及早期停更分支 | 依据 2023 年底公开删库停更历史节点建档并标注高安全风险警告 |

## 二、机场品牌数据库已知冲突披露清单

在核对 32 家机场品牌的多批次历史资料与 2026-08-11 / 2026-08-19 / 2026-10-19 实测记录时，下列已核查的冲突点均在对应品牌独立评测页内完整披露、不作静默覆盖：

| 涉及品牌 | 冲突性质分类 | 具体发现差异描述 | 查看对应档案 |
|---|---|---|---|
| **光速云** | 套餐字段局部差异 | 同一主档中同时存在 59GB 与 69GB 月度档位口径记录，需以下单面板实际显示配额为准 | [光速云评测](/brands/guangsuyun) |
| **光年梯** | 协议宣称 vs 测速截图不符 | 文字介绍写支持 VLESS，但 2026-08-11 原始测速图中节点协议显示为 Shadowsocks | [光年梯评测](/brands/guangnian) |
| **微风网络 vs 清风** | 跨品牌套餐规格高度重合 | 同档 50 节点与多档周期价高度重叠，同时清风与部分 2026-10 记录存在 ¥137 等定价差异 | [微风网络评测](/brands/weifeng) |
| **Firefly 萤火虫** | 多时期档合并记录 | 历史可导出第三方订阅记录与 2026-10 更新的“转为专属客户端”记录并行保留标注 | [Firefly 评测](/brands/firefly) |
| **大佬云 / 大白云 / 极客云 / 云界线等** | 同规格模板与路由标识异常 | 存在 ¥5.6/60GB 等高度重合规格描述，或注册 URL 缺少 `/#/` 路由锚点与优惠码冲突 | [历史与冲突总览](/brands/archive) |
