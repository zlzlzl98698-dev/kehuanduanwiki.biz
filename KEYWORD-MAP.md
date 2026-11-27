# KEYWORD-MAP.md — 关键词主权与长尾映射系统

结构化映射文件位于 `data/seo/`：
- `data/seo/keywords.json`（95 条核心词与长尾词记录）
- `data/seo/keyword-url-map.json`（一一对应唯一主 URL）
- `data/seo/entities.json`（59 个软件、内核与品牌实体）
- `data/seo/topic-clusters.json`（10 大主题集群）
- `data/seo/geo-questions.json`（高价值 GEO 问题库）
- `data/seo/content-backlog.json`（后续补充排期）
- `data/seo/search-performance.json`（GSC/Bing 导入基线模板）

## 重点主权映射示例

| 核心搜索词 | 搜索意图 | 唯一目标 URL | 上游入口 | 下游转化 |
|---|---|---|---|---|
| 客户端百科 | 品牌导航 | `/` | `/` | `/clients/` |
| 代理客户端推荐 | 信息调研 | `/clients/` | `/` | `/downloads/` |
| 客户端官方下载 | 导航下载 | `/downloads/` | `/clients/` | `/guides/install` |
| Windows 客户端 | 平台选型 | `/clients/windows/` | `/clients/` | `/clients/clash-verge-rev/` |
| 安卓客户端 | 平台选型 | `/clients/android/` | `/clients/` | `/clients/v2rayng/` |
| iOS 客户端 | 平台选型 | `/clients/ios/` | `/clients/` | `/clients/shadowrocket/` |
| 客户端兼容性 | 决策判断 | `/compatibility/` | `/clients/` | `/recommend/third-party-compatible/` |
| 光速云评测 | 商业调研 | `/brands/guangsuyun` | `/recommend/` | `/brands/guangsuyun-clients` |
