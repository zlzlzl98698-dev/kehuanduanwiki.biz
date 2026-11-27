# SEO-STRATEGY.md — 全站技术 SEO 与关键词主权架构

## 1. 关键词主权与防互抢原则

每个独立搜索意图只分配一个主要权威页面（详表见 `KEYWORD-MAP.md` 与 `data/seo/keyword-url-map.json`），避免通过排列组合生成重复页面。

## 2. 技术 SEO 实施（`docs/.vitepress/config.ts`）

- **唯一元数据**：全站页面均配置唯一 `title`、`description`、主 `H1` 与 `canonical`（由 `transformPageData` 统一生成 `https://kehuanduanwiki.biz/...`）。
- **结构化数据（JSON-LD）**：
  - 首页：`Organization` + `WebSite`（含 `SearchAction`）
  - 内页：`BreadcrumbList` + `Article` / `TechArticle` / `SoftwareApplication`（软件开发者与本站发布者明确区分）
  - 含 `faq` 数组的页面自动注入 `FAQPage`
- **索引卫生**：`404.md` 与草稿类页面设置 `noindex: true` 并从 `sitemap.xml` 与 `feed.xml` 中自动剔除。
- **URL 策略**：`cleanUrls: true`，配合 Apache `.htaccess` 精确映射，不存在的路由返回真实 404 状态。
