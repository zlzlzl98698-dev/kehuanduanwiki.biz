# 一级专题页面审计报告（Pillar Page Audit）

- **项目域名**：`https://kehuanduanwiki.biz`
- **审计基准时间**：`2026-11-26`
- **审计范围**：全站 10 个一级主导航专题首页（`docs/<pillar>/index.md`），不改动一级导航 URL、全站首页与现有二/三级专题链接结构。

## 1. 升级前后结构与篇幅对比总表

> 说明：有效汉字数统计口径为剔除 YAML frontmatter、Vue 自闭合组件标签（`<AnswerSummary />`、`<BrandCard />` 等）、Markdown 语法标记与 HTML 标签后的正文纯中文字符（含可见 FAQ 正文与表格文本）。

| 一级栏目 | 页面路径 | 升级前有效汉字 | 升级后有效汉字 | H2 / H3 数量 | FAQ 条数 | Schema 类型 | 子页面文件数 | 独立站内出链数 | 保留原有核心组件 |
|---|---|---:|---:|---:|---:|---|---:|---:|---|
| 机场推荐 | `/recommend/` | 25 | 4,910 | 9 / 20 | 10 | `CollectionPage` + `ItemList` | 12 | 59 | `<AnswerSummary />` `<RelatedDocs />` `<AffiliateDisclosure />` |
| 价格与套餐 | `/pricing/` | 22 | 3,461 | 8 / 13 | 10 | `CollectionPage` | 13 | 39 | `<AnswerSummary />` `<RelatedDocs />` `<AffiliateDisclosure />` |
| 机场品牌 | `/brands/` | 196 | 3,604 | 9 / 12 | 10 | `CollectionPage` | 34 | 39 | `<BrandCard brand-slug="guangsuyun" />` `<BrandFilter />` `<AffiliateDisclosure />` |
| VPN 与加速器 | `/vpn/` | 20 | 3,547 | 8 / 16 | 10 | `CollectionPage` | 12 | 32 | `<AnswerSummary />` `<RelatedDocs />` |
| 客户端软件 | `/clients/` | 49 | 2,764 | 9 / 10 | 10 | `CollectionPage` | 129 | 71 | `<PlatformSelector />` `<ClientDirectory />` `<RelatedDocs />` |
| AI 与流媒体 | `/services/` | 25 | 3,361 | 7 / 14 | 10 | `CollectionPage` | 12 | 16 | `<AnswerSummary />` `<RelatedDocs />` |
| 线路与节点 | `/network/` | 24 | 2,618 | 7 / 10 | 10 | `CollectionPage` | 19 | 32 | `<AnswerSummary />` `<RelatedDocs />` |
| 使用教程 | `/guides/` | 24 | 3,143 | 7 / 19 | 10 | `CollectionPage` | 20 | 39 | `<AnswerSummary />` `<RelatedDocs />` |
| 故障排查 | `/troubleshooting/` | 24 | 3,665 | 5 / 17 | 10 | `CollectionPage` | 21 | 23 | `<AnswerSummary />` `<RelatedDocs />` |
| 风险与替代 | `/risks/` | 26 | 3,470 | 7 / 18 | 10 | `CollectionPage` | 15 | 19 | `<AnswerSummary />` `<RelatedDocs />` |
| **合计 / 均值** | **10 个一级专题** | **415** | **34,543** | **76 / 149** | **100** | **10 × CollectionPage + FAQPage** | **287** | **369（未跨页去重）** | **全部原有交互组件完整保留** |

## 2. 审计核心结论与问题修复

1. **解决“一级页空壳化”**：升级前 9 个一级专题正文仅有 20–49 个汉字（仅含一段简介 + `<RelatedDocs />` 卡片组），`/brands/` 也只有 196 个汉字。升级后全部重构为完整知识中心，总有效汉字从 415 字提升至 **34,543 字**（约 83 倍），且不依靠同义反复或注水文本。
2. **明确区分“十页十逻辑”**：
   - `/recommend/` 聚焦“选型结论 → 32 家品牌按兼容/客户端形态/定位分阵营筛选 → 用户场景路由 → 避坑与主推”。
   - `/pricing/` 聚焦“6 档月费阶梯 → 计费形态定义 → 1元/1分核查 → 不限时与年付折算 → 优惠码冲突/缺失审计”。
   - `/brands/` 聚焦“完整 32 品牌静态全库表 + A–E 资料完整度分级 + 成立年限与客户端模式分布”。
   - `/vpn/` 聚焦“传统 VPN vs 代理客户端 vs 游戏加速器三者机制边界 + 免费 VPN 风险 + 分端落地方案”。
   - `/clients/` 聚焦“27 个软件与核心静态总表（附 17 个 GitHub Releases 核实版本）+ 四层架构（协议/内核/GUI/订阅）+ 防投毒安全”。
   - `/services/` 聚焦“5 大解锁决定变量 + AI/流媒体平台表 + 光速云(2026-08-19 70节点)/无忧/灵动云/微风等实测与送中证据”。
   - `/network/` 聚焦“IEPL/IPLC/BGP/直连对比 + 五地区物理规律 + RTT/HTTPS Ping/丢包/倍率指标 + 2026-08-11 16 品牌原始测速批次清单”。
   - `/guides/` 聚焦“准备清单 → 分系统上端路线 → 格式/模式/TUN/DNS 原理解析 → 更新/备份/迁移总导航”（与三级具体软件实操互补，不整篇照抄）。
   - `/troubleshooting/` 聚焦“症状路由表 + 9 条标准化闭环排障剧本（现象→可能原因→检查步骤→处理方法→验证结果→下一步）+ 日志脱敏提交”。
   - `/risks/` 聚焦“5 级事实证据分层 + 运营存续核查 + 跑路与故障区分 + 长期套餐与非官方改版端风险 + 三步止损与替代矩阵”。
3. **结构化数据基础设施修补**：在 `docs/.vitepress/config.ts` 中扩展 `transformPageData`，新增 `CollectionPage` 与 `ItemList` JSON-LD 输出，并与 frontmatter `faq`（`FAQPage`）保持“页面可见文本 = JSON-LD 内容”严格一致。
4. **防脚本覆盖保护**：修改 `scripts/generate-pillars-and-tools.mjs` 第 233 行（`writeMd(..., false)`），防止后续重新生成二级或工具页时覆盖已升级的 10 个一级专题首页。
