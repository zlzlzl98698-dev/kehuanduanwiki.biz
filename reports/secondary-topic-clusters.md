# 二级专题内容组件、集群归属与页面设计映射（Secondary Topic Clusters）

- **结构目标**：`一级专题（行业总览） → 二级专题（细分决策枢纽） → 三级子文章 / 实体详情页 / 商业品牌页`
- **视觉组件防同质化原则**：避免将所有二级页面堆砌成千篇一律的品牌卡片墙；按页面实际意图调度适配组件与专属静态结构。

## 1. 一二级交互组件分工对照表

| 专题集群 | 主力交互 Vue 组件 | 核心静态可视化板块 | 典型对应下属三级文章 / 实体归属 |
|---|---|---|---|
| `机场推荐`（`/recommend/*`） | `<BrandSliceTable>` + `<AnswerSummary>` + `<AffiliateDisclosure>` | 五维评估口径表、多维候选阶梯表、7 步选型决策流 | 具体 32 家品牌页 `/brands/<slug>`；客户端入口 `/clients/<slug>/` |
| `价格与套餐`（`/pricing/*`） | `<BrandSliceTable>` + `<ToolsSuite>`（计费类工具导流） | 六层价位横切表、成本临界算式、双优惠码冲突并列矩阵 | `/tools/cost-per-gb`、`/tools/monthly-cost`、`/tools/multiplier-calculator` |
| `机场品牌枢纽`（`/brands/reviews\|plans\|official-sites\|archive`） | `<PlanTable>` + `<BrandSliceTable>` + `<RelatedBrands>` | 四级证据体系表、URL/域名冲突审计表、Firefly 去重记录 | `/brands/guangsuyun` 等全部 32 家品牌独立评测档案 |
| `VPN 与加速器`（`/vpn/*`） | `<AnswerSummary>` + `<RelatedDocs>` | OSI 3层 vs 4/7层差异表、VpnService vs NetworkExtension 表、FullCone 游戏判读 | `/troubleshooting/windows`、`/android`、`/ios`、`/macos`；`/guides/tun-mode` |
| `客户端六大系统 & 分类枢纽`（`/clients/*`） | `<ClientCard>` + `<ClientDirectory>` | GitHub 核实版本对照表、架构包(`arm64/x64`)选型表、fw3/fw4 防火墙依赖、停更替代对照表 | 各客户端集群页 `/clients/<slug>/download\|windows\|macos\|versions\|troubleshooting` |
| `AI 与流媒体`（`/services/*`） | `<ServiceMatrix>` + `<AnswerSummary>` | `2026-08-19` / `07-18` 原图分解表、5 大风控与报错处置流、YouTube 送中自检表、4K/8K 码率换算 | `/brands/guangsuyun`、`/brands/wuyou`、`/guides/dns`、`/guides/logs`、`/network/native-ip` |

## 2. 本次新构建二级专用交互组件说明

- **组件位置**：`docs/.vitepress/theme/components/BrandSliceTable.vue`
- **全局注册**：`docs/.vitepress/theme/index.ts`（组件名 `<BrandSliceTable />`）
- **数据源与零硬编码规范**：直接读取项目唯一权威数据文件 `data/brands/links.ts`（`brands.json`），支持按 `mode`、`client`、`planCycle`、`slugs` 切片动态渲染，支持前端按品牌/协议/优惠码搜索以及按折算起步价、运营年份实时排序，移动端自带 `overflow-x: auto` 滚动包装不破坏整页响应式布局。
