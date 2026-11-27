# CONTENT-MATRIX.md — 全站内容矩阵与建设规模清单

## 1. 全站页面结构汇总

本次实际构建生成 **349** 个静态 Markdown 页面（构建与 QA 脚本实测计数）：

- **首页**：1 个（13 模块原创软件百科首页 `/`）
- **十大一级专题首页**：10 个（`/recommend/`、`/pricing/`、`/brands/`、`/vpn/`、`/clients/`、`/services/`、`/network/`、`/guides/`、`/troubleshooting/`、`/risks/`）
- **核心功能中心**：`/downloads/`、`/versions/`、`/compatibility/`、`/compare/clients/`、`/tools/`（含 15 个实用交互工具）
- **客户端百科集群**：27 个软件与内核实体（7 个核心软件含完整多页专题集群：Clash Verge Rev、v2rayN、Shadowrocket、v2rayNG、FlClash、Hiddify、Karing；6 个操作系统专题；17 个软件分类与研究页；3 个内核页；8 个协议页；12 篇深度对比研究）
- **机场品牌评测矩阵**：32 家去重品牌独立主评测 + 光速云客户端适配专题 + 历史档案说明
- **信息架构与信任页面**：7 个 `/about/` 编辑规范、方法论、来源、纠错、隐私与披露页 + `404.md`（noindex）

## 2. Astro 指令向 VitePress 的架构转换

已将原参考文档中的 Astro Content Collections 与 `.astro` 组件规范完整等价转换为 VitePress Markdown Frontmatter + 全局 Vue 3 组件 + 结构化 JSON 数据源 + VitePress `transformPageData` SEO/Schema 钩子。
