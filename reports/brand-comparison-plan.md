# 品牌对比中心建设与执行报告（`brand-comparison-plan.md`）

- 上线路径：`https://kehuanduanwiki.biz/compare/brands/`
- 上线数量：6 篇全新内容（1 个对比中心 + 5 篇核心同口径横向对比文章）。

## 一、已完成落地的 `/compare/brands/` 页面清单

| 路径 | 汉字数 | FAQ | 主关键词 | 核心对比逻辑与转化决策桥 |
|---|---:|---:|---|---|
| [compare/brands/index.md](file:///c:/Users/Pro%20User/Desktop/kehuanduanwiki.biz/docs/compare/brands/index.md) | 1,290 | 3 | `机场品牌对比` | 品牌对比中心索引：确立“先看年付 vs 单月付区分 + 标注实测时间戳 + 冲突并列 + 客户端过滤”四项同口径规范 |
| [guangsuyun-vs-feimao.md](file:///c:/Users/Pro%20User/Desktop/kehuanduanwiki.biz/docs/compare/brands/guangsuyun-vs-feimao.md) | 1,388 | 3 | `光速云和飞猫云哪个好` | 2020双模式三网6图 vs 2023纯专属学生轻量端（同踩 ¥25/月，差异在于开放自由度与 OpenWrt） |
| [guangsuyun-vs-ermao.md](file:///c:/Users/Pro%20User/Desktop/kehuanduanwiki.biz/docs/compare/brands/guangsuyun-vs-ermao.md) | 1,388 | 3 | `光速云和二猫云对比` | 主力与百元永久备胎对决（¥147/247G ≈ ¥0.595/GB vs ¥99/100G ≈ ¥0.99/GB）及二猫地区冲突提示 |
| [feimao-vs-xingdaomeng.md](file:///c:/Users/Pro%20User/Desktop/kehuanduanwiki.biz/docs/compare/brands/feimao-vs-xingdaomeng.md) | 1,347 | 3 | `飞猫云和星岛梦哪个好` | 同为 ¥25/150GB 月付的两极路线：纯专属零配置 vs 全开放 1 倍率不限设备 + 韩/东南亚扩展 |
| [yifan-vs-weifeng.md](file:///c:/Users/Pro%20User/Desktop/kehuanduanwiki.biz/docs/compare/brands/yifan-vs-weifeng.md) | 1,405 | 3 | `一翻云和微风网络对比` | 开放端内部对决：Hy2+Reality+SS 三协议无试用新站 vs 50 节点 VLESS 傍晚 18:38 全图老牌 |
| [custom-vs-third-party-brands.md](file:///c:/Users/Pro%20User/Desktop/kehuanduanwiki.biz/docs/compare/brands/custom-vs-third-party-brands.md) | 1,729 | 4 | `专属客户端和第三方客户端区别` | 贯穿飞猫/无忧/Firefly/隐形人与光速云/星岛梦/微风/一翻云的三类模式安全透明度与迁移风险深拆 |

## 二、站内导航与无孤岛接入

- 已在顶部主导航 [nav.ts](file:///c:/Users/Pro%20User/Desktop/kehuanduanwiki.biz/docs/.vitepress/config/nav.ts)「机场品牌」下拉栏加入 `机场品牌横向对比中心` 直达入口。
- 已在 [sidebar.ts](file:///c:/Users/Pro%20User/Desktop/kehuanduanwiki.biz/docs/.vitepress/config/sidebar.ts) 新增独立 `'/compare/brands/'` 侧边栏群组，并在 `'/brands/'` 侧栏同步挂载。
- 已在 [compare/clients/index.md](file:///c:/Users/Pro%20User/Desktop/kehuanduanwiki.biz/docs/compare/clients/index.md)、[brands/reviews.md](file:///c:/Users/Pro%20User/Desktop/kehuanduanwiki.biz/docs/brands/reviews.md) 及光速云等核心品牌页正文加设双向互相导流链接，经全站 QA 验证无孤岛页面。
