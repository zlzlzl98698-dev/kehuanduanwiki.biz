<div align="center">

# 客户端百科 · Client Wiki

**中文网络客户端软件百科 · 官方下载核实导航 · 兼容性数据库 · 机场品牌独立评测平台**

[![Website](https://img.shields.io/badge/Website-kehuanduanwiki.biz-3B5BDB?style=flat-square)](https://kehuanduanwiki.biz/)
[![Framework](https://img.shields.io/badge/VitePress-1.6-646CFF?style=flat-square&logo=vitepress&logoColor=white)](https://vitepress.dev/)
[![Vue](https://img.shields.io/badge/Vue-3.5-4FC08D?style=flat-square&logo=vuedotjs&logoColor=white)](https://vuejs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Search](https://img.shields.io/badge/Pagefind-Full--Text_Search-0F766E?style=flat-square)](https://pagefind.app/)
[![Pages](https://img.shields.io/badge/Indexed_Pages-359-0EA5E9?style=flat-square)](#-核心数据与规模一览)

</div>

---

## 📖 项目简介（Site DNA）

**客户端百科（Client Wiki）** 是面向简体中文用户构建的独立技术知识库与软件选型研究平台。平台围绕 **“客户端软件实体 → 官方正版下载 → 内核与协议解析 → 五层兼容性矩阵 → 品牌独立评测”** 的清晰链路构建，不堆砌空洞广告，也不虚构跑分评级。

> [!IMPORTANT]
> **核心信息准则**：所有开源客户端版本号均回溯至官方 GitHub Releases 或 Apple App Store 商店状态；停更软件（如 Clash for Windows）明确标注归档与安全迁移警告；品牌测速与解锁数据严格按照 `Measured Data`（可追溯实测）、`Historical Data`（非晚高峰样本）、`Vendor Data`（厂商宣传）与 `Conflict`（已知数据冲突）分层披露，拒绝盲填编造。

---

## 📊 核心数据与规模一览

| 维度 | 覆盖规模 | 说明 |
| :--- | :--- | :--- |
| **静态构建产物** | **360 页 HTML**（`359` 页可索引 + `404`） | 全站静态预渲染（SSG），Pagefind 共索引 `72,059` 词 |
| **软件与内核实体** | **27 个实体**（24 款客户端/插件 + 3 大核心） | 覆盖 Mihomo、sing-box、Xray-core 及 Windows / Android / iOS / macOS / Linux / OpenWrt |
| **机场品牌档案库** | **32 家独立品牌档案** | 包含第三方订阅兼容政策、套餐对照、历史测速截图溯源及冲突披露 |
| **实用工具中心** | **15 项纯本地交互工具** | 架构查询、单价/倍率/月均成本计算、HTTP 报错查询、日志本地脱敏（不上传任何输入） |
| **结构化 FAQ 问答** | **263 页 / 1,062 条问答对** | `FAQPage` JSON-LD 与页面原生 `<details class="cw-faq-item">` 字面 100% 一致 |

---

## ✨ 技术与 SEO / GEO 架构特性

- **品牌化双模视觉系统**：主体采用高可读 **Modern Software Directory + Editorial Wiki** 简白体系，品牌测速与数据矩阵区域融入 **Dark Network Observatory** 深色观测面板。
- **全站结构化语义与 GEO 友好输出**：
  - 自动按页面类型注入 `Organization`、`WebSite`、`BreadcrumbList`、`CollectionPage`、`ItemList`、`SoftwareApplication`、`Article` / `TechArticle` 与 `FAQPage` JSON-LD。
  - 基于 VitePress `markdown.config` 插件，自动将 `常见问题` 章节转为 `<details class="cw-faq-item" open><summary class="cw-faq-q">` 原生语义容器。
  - 首屏标配 `<AnswerSummary>` “问题先答（Answer-First）”摘要组件与结构化 Markdown 对比表。
- **全搜索引擎与站长验证支持**：
  - 统一规范域名 `https://kehuanduanwiki.biz/`，自动生成 `sitemap.xml`、`feed.xml` 与 `robots.txt`。
  - 支持在构建期通过环境变量无侵入注入 **Google / Bing / 神马 / 百度** 站长验证 Meta 标签，面向 `Googlebot`、`bingbot`、`Baiduspider` 与 `yisouspider` 全量放行。
  - 配套 [docs/public/.htaccess](docs/public/.htaccess)，支持 HTTP → HTTPS、`www.` → 裸域、重复斜杠合并与目录/CleanURL 尾部斜杠双向 `301` 规范跳转。
- **合规透明的外链隔离**：所有商业推广/注册链接统一通过专用组件封装，100% 强制附加 `rel="nofollow sponsored noopener"` 及明确披露说明；开源软件下载页仅指向官方发布源，不托管任何第三方打包文件。

---

## 📂 目录结构

```text
kehuanduanwiki.biz/
├── data/                         # 结构化单一数据源（SSOT）
│   ├── clients/clients.json      # 27 个软件与核心实体档案
│   ├── brands/                   # 32 家机场品牌数据、测速清单与跳转链接配置
│   ├── versions/versions.json    # 官方版本核实同步记录
│   ├── compatibility/matrix.json # 系统 × 核心 × 协议 × 品牌四维兼容矩阵
│   └── keywords/ & seo/          # 关键词映射、内链图谱与专题聚类数据
├── docs/                         # VitePress 站点源码与全站内容
│   ├── .vitepress/
│   │   ├── config.ts             # 全站 SEO Head、Schema、FAQ details 渲染与构建配置
│   │   ├── config/               # 导航栏 (nav.ts)、侧边栏 (sidebar.ts)、面包屑索引映射 (breadcrumbs.ts)
│   │   └── theme/                # 自定义主题布局与 25+ Vue 交互组件
│   ├── clients/                  # 客户端百科库与各平台分栏（含 24 款客户端子目录）
│   ├── cores/                    # Mihomo / sing-box / Xray-core 底层核心档案
│   ├── compare/                  # 12 篇客户端横向对比 + 6 篇品牌对比研究
│   ├── brands/                   # 32 家机场品牌独立评测、客户端策略与冲突归档
│   ├── recommend/ & pricing/     # 机场推荐、套餐成本与第三方兼容筛选专题
│   ├── guides/ & troubleshooting/# L3 长尾教程与连接/TUN/订阅故障排查指南
│   ├── tools/                    # 15 项纯前端静态计算与查询工具
│   ├── about/                    # 编辑规范、数据分类方法论、隐私及商业披露声明
│   └── public/                   # 静态资源、图标、测速原图、robots.txt 与 .htaccess
├── scripts/                      # 工程自动化与质量门禁脚本
│   ├── check-versions.mjs        # GitHub Releases API 版本核实同步
│   ├── check-content-quality.mjs # 标题重复、关键词碰撞与正文字数质检
│   ├── pre-pagefind.mjs          # 索引前页面标记清理
│   ├── postbuild.mjs             # 生成 RSS feed.xml
│   └── qa-check.mjs              # 全站实体、死链、图片、Frontmatter 与构建产物校验
├── reports/                      # 预防性 SEO 审计报告、内容排查与数据冲突文档
└── package.json                  # 项目依赖与 NPM 脚本入口
```

---

## 🚀 本地开发与构建指南

### 环境要求
- **Node.js** `>= 20`
- **npm**（项目基于 `package-lock.json` 管理依赖）

### 常用命令

```bash
# 1. 安装依赖
npm install

# 2. 启动本地开发服务器
npm run dev

# 3. 执行完整验收构建（TypeScript 类型检查 + VitePress SSG + Pagefind 索引 + RSS + QA 校验）
npm run verify

# 4. 本地预览最终构建产物
npm run preview
```

### 其他辅助命令

```bash
npm run build           # 仅执行 VitePress 构建 + Pagefind 搜索索引 + feed.xml 生成
npm run qa              # 运行全站死链、实体唯一性与结构校验
npm run typecheck       # 执行 TypeScript 无产物类型检查 (tsc --noEmit)
npm run versions:check  # 从 GitHub Releases API 检查并更新开源软件版本档案
```

### 可选：构建期注入站长平台验证 Meta

部署前可通过环境变量传入各平台验证码，构建时将自动写入所有页面的静态 HTML `<head>`（未设置则不输出）：

```bash
GOOGLE_SITE_VERIFICATION="your-code" \
BING_SITE_VERIFICATION="your-code" \
SHENMA_SITE_VERIFICATION="your-code" \
BAIDU_SITE_VERIFICATION="your-code" \
npm run build
```

---

## 📜 内容与安全规范

- **商业链接披露**：站内涉及合作推广的外链均遵守透明披露原则，严格使用 `rel="nofollow sponsored noopener"`，与客观技术档案隔离，详情见 [docs/about/disclosure.md](docs/about/disclosure.md)。
- **隐私承诺**：全站无登录账号系统，在线工具全部在用户浏览器本地执行，不采集或上传订阅地址与调试日志，详情见 [docs/about/privacy.md](docs/about/privacy.md)。
- **质量审计记录**：完整上线前 SEO/GEO 审计与整改前后对照数据归档于 [reports/Preventive_SEO_Audit_Report.md](reports/Preventive_SEO_Audit_Report.md)。

---

<div align="center">
  <sub>© 2026 <a href="https://kehuanduanwiki.biz/">客户端百科 (Client Wiki)</a> · 内容遵循公开溯源与编辑核实规范</sub>
</div>
