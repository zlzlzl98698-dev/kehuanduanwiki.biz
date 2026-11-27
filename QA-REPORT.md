# QA-REPORT.md — 全站质量检查与构建验收报告

检查时间：`2026-11-26`  
自动化报告源文件：[reports/qa-report.json](file:///C:/Users/Pro%20User/Desktop/kehuanduanwiki.biz/reports/qa-report.json)

## 1. 构建与静态检查结果

| 检查项 | 执行命令 | 实测结果 | 状态 |
|---|---|---|---|
| TypeScript 类型校验 | `npm run typecheck` (`tsc --noEmit`) | 0 错误 | 通过 |
| VitePress 静态构建 | `vitepress build docs` | 349 页编译成功，耗时 26.75s | 通过 |
| Pagefind 索引构建 | `pagefind --site docs/.vitepress/dist --output-subdir pagefind` | 索引 `zh-cn` 348 页面、13,724 词，耗时 2.988s | 通过 |
| RSS 与产物补充 | `node scripts/postbuild.mjs` | 生成 `feed.xml`（60 项），共 348 个非 404 HTML 文件 | 通过 |
| 全站自动化 QA 脚本 | `node scripts/qa-check.mjs` | 349 页、27 个客户端/核心实体、32 家品牌，**0 错误**，26 条数据冲突告警已存档 | 通过 |

## 2. 质量核验清单

- **实体去重与唯一性**：27 个软件与核心实体无重复 `clientId`/`slug`；32 家机场品牌完成 `Firefly` + `Firefly 萤火虫` 合并且无重复 `brandId`/`slug`。
- **元数据与语义结构**：349 个页面均通过唯一 `title`、唯一 `description`、主 `H1` 校验；`404.md` 已设置 `noindex: true` 并从 `sitemap.xml` 与 `feed.xml` 中排除。
- **内部链接与静态资产**：全部 Markdown 正文、`nav.ts`、`sidebar.ts` 链接均对应真实页面，0 死链；全部 27 个客户端图标 SVG、官网 Logo 与 2026-07 / 2026-08 原始测试图片（`docs/public/images/`）均完整存在。
- **版本核实状态**：通过 `scripts/check-versions.mjs` 从 GitHub Releases API 实测同步 17 个开源项目版本号与发布日期；`passwall2`、`homeproxy` 返回 HTTP 404 已诚实保留待核实状态，闭源商店应用与归档项目未编造自动更新记录。
- **已知数据冲突透明披露（26 条告警）**：所有冲突均显式标注于结构化数据、`DATA-CONFLICTS.md` 与品牌评测页面（包括光速云 59GB/69GB 及与小明Cloud 2026-10-19 测速重合、Firefly 双邀请码、云界线/环球梯链接格式异常、可信云截图日期不完整等），未做静默覆盖。
- **Apache 部署产物验证**：`docs/.vitepress/dist/` 下已就绪 `.htaccess`、`robots.txt`、`sitemap.xml`、`feed.xml`、`404.html` 及 `pagefind/`。
