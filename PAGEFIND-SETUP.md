# PAGEFIND-SETUP.md — Pagefind 全文搜索集成说明

## 1. 工作流与构建命令

执行顺序：`VitePress 静态生成 HTML → Pagefind 扫描 dist 目录生成静态索引 → postbuild 生成 RSS → 部署至 Apache`

```bash
npm run build
# 等价于：
# vitepress build docs && pagefind --site docs/.vitepress/dist --output-subdir pagefind && node scripts/postbuild.mjs
```

## 2. 搜索界面与特性（`PagefindSearch.vue`）

- 快捷键：`Ctrl+K` / `Cmd+K` 打开，`Esc` 关闭。
- 全中文界面支持：涵盖按栏目过滤（全部结果、客户端百科、官方下载、机场品牌、使用教程、故障排查、兼容性）。
- 索引边界：`BrandHeaderNav.vue`、`Breadcrumb.vue`、`SourceNote.vue` 与 `AffiliateDisclosure.vue` 均标注 `data-pagefind-ignore="all"`，避免重复导航与商业披露干扰全文检索摘要。
- 无外部依赖：不依赖 Algolia API，全站仅保留单一搜索入口。
