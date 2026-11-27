# 预防性技术 SEO、风控与 GEO 全站深度审计报告（`Preventive_SEO_Audit_Report.md`）

- **审计对象**：`https://kehuanduanwiki.biz`（基于生产构建输出 `docs/.vitepress/dist/` 全量 `360` 个 HTML 文件、Apache 部署配置与 VitePress 主题源代码）
- **审计日期**：2026-11-27
- **执行守则**：纯只读取证审计，未改动任何站点业务代码、正文文档或配置；未检出问题的板块客观标注 `PASS`。

---

## 1. 核心健康评分表（0–100 分）

| 审计维度 | 权重占比 | 得分 | 核心诊断说明 |
| :--- | :--- | :--- | :--- |
| **索引与抓取机制** | 25% | **72** | `sitemap.xml`（359 页全 200）、全量自指 `canonical`、SSG 首屏直出、无空 `<a>` 与 Soft 404 均 `PASS`；但 **`robots.txt` 错误屏蔽 `/assets/chunks/`**、**渲染态 DOM 隐藏 40 处面包屑与 `/cores/` 内部 404 死链**，且 `.htaccess` 未做尾部斜杠 301 强制归一 |
| **站群风控与合规** | 25% | **88** | 全站 `0` 处跨站统计/GA4/AdSense 共用代码、`0` 处真实服务器 IP/绝对路径泄露、**全部 34 条商业推广外链 100% 包裹 `rel="nofollow sponsored noopener"`**；主要隐患集中在 `/clients/` 子页面群（79 页）与 `/compare/clients/`（12 页）存在集中化的 `H2` 模板指纹 |
| **内容深度与 GEO** | 20% | **78** | 全库 358/359 页具备首屏 `<AnswerSummary>`、267/359 页含机读 `<table>`、L1/L2/L3（75 篇）与品牌（32 家）正文字数达 978–6,429 字且实体指代清晰；扣分项在于仍有 **`52` 页 `<250` 汉字**及 `62` 页 `250–499` 汉字集中在 `/clients/` 子页、`/tools/` 与 `/about/`，且全站 `<details>/<summary>` 问答标记为 `0` |
| **E-E-A-T 与信任** | 15% | **95** | 全库 `0` 处虚假五星评分或虚构评价；严格按 `Measured / Vendor / Historical / Conflict` 分层标注测试时间、工具（MiaoKo/MAI-TEST）与三网运营商对照，建有完整 `/about/*` 编辑与披露体系 |
| **Schema 与 SERP** | 15% | **68** | 953 块 JSON-LD 语法 100% 合法，全站 Title/Description `0` 重复；扣分源于 **`FAQPage` 621/970 条问句与正文 `<h3>` 措辞不完全同字匹配**、`BreadcrumbList` 含英文目录 slug 及死链 URL、`96` 页 `<title>` 超 65 字符截断、缺 `og:image` |
| **综合总分** | **100%** | **80.1** | **结构底盘扎实、风控外链严谨，但存在若干高优先级可快速修复的技术暗伤（P0–P1）** |

---

## 2. 全模块逐项审计明细（含 `PASS` 项验证证据）

### 一、爬虫抓取与索引预算审计（Crawl & Index）
1. **Robots 与 XML Sitemap**：
   - **Sitemap (`PASS`)**：`docs/.vitepress/dist/sitemap.xml` 包含 `359` 条 `<loc>`，100% 为 `https://kehuanduanwiki.biz/` 规范绝对地址，`0` 条指向缺失文件、`0` 条含 `noindex` 页面，`404.html` 与 `/reports/` 已在 `config.ts` 第 19–24 行正确过滤。
   - **Robots (`FAIL - P0`)**：`docs/.vitepress/dist/robots.txt` 第 4 行写入 `Disallow: /assets/chunks/`，直接拦截所有 VitePress 客户端异步 JS 分包文件。
2. **规范化 Canonical 矩阵 & URL 归一化**：
   - **Canonical (`PASS`，含 1 处小瑕疵)**：全站 `359` 个正文页均有且仅有一条绝对 HTTPS 自指 `<link rel="canonical">`，无指向首页或测试域的劫持；抽查 `35` 个覆盖首页、品牌、教程、对比与客户端核心页 100% 匹配自身期望规范路径。仅 `404.html` 额外带出了 `<link rel="canonical" href="https://kehuanduanwiki.biz/404">`（尽管同时配了 `noindex, nofollow`）。
   - **尾部斜杠一致性 (`WARN - P1`)**：`docs/public/.htaccess` 第 9–17 行正确实现了 HTTP→HTTPS、去掉 `www.` 及大小写历史 301 重定向，但第 29–30 行仅作内部重写 `RewriteRule ^(.+?)/?$ $1.html [L]`，导致如 `/guides/dns` 与 `/guides/dns/` 两种 URL 均可能直接返回 200（无 301 重定向归一）。
3. **JS 渲染与 DOM 结构 (`PASS`)**：
   - 经 SSG 预渲染校验，`index.html`（静态正文 `4,147` 汉字）、`brands/guangsuyun.html`（`8,963` 字符、3 张 `<table>`、51 个 `<a>`）、`recommend/index.html`（`9,805` 字符、121 个 `<a>`）、`clients/index.html`（`13,464` 字符、199 个 `<a>`）均已把核心文本、对比表与目录链接直接固化在静态 HTML 内；全站 `0` 个无 `href` / `href="#"` / `javascript:` 空锚点，顶部导航与抽屉均为规范 `<a>` 标签。
4. **状态码异常（Soft 404 与 404 死链）**：
   - **Soft 404 (`PASS`)**：全站 `359` 个非 404 页均不存在正文低于 80 字的空页面（最小为 `/tools/*` 交互工具页 `143` 汉字以上）。
   - **隐性 DOM 死链 (`FAIL - P0/P1`)**：静态 Markdown 链接扫描未触及 Vue 动态插槽生成的面包屑，对最终构建 HTML 扫描检出 **`40` 处指向不存在路由的 `<a>` 死链**：`/compare/`（19 处）、`/protocols/`（8 处）、`/about/`（7 处）、`/cores/`（3 处）以及 `/clients/mihomo/`、`/clients/sing-box/`、`/clients/xray-core/`（各 1 处）。

### 二、站群风控与架构隔离审计（Risk Control）
1. **代码与模板指纹**：
   - L1/L2、75 篇 L3（`guides/troubleshooting/network/risks`）、32 家 `/brands/*` 及 6 页 `/compare/brands/` 均采用差异化章节组织。
   - **模板指纹聚集点 (`WARN - P1`)**：`clients/` 与 `compare/clients/` 目录仍保有大量高度雷同的 `H2` 骨架，包括 `clients/<slug>/index.html`（24 页全一致）、`clients/<slug>/download.html`（24 页全一致）、`clients/<slug>/{alternatives,features,troubleshooting}.html`（3 组各 7 页一致）、`clients/*.html`（9 页一致）及 `compare/clients/*.html`（12 页一致）。
2. **统计与追踪代码隔离 (`PASS`)**：全站 `360` 份 HTML 均不含 Google Analytics (`G-*`/`gtag.js`)、百度统计 (`hm.baidu.com`) 或 AdSense 代码，不存在跨站共享 ID 痕迹。
3. **外链连坐防范 (`PASS`)**：全站 `260` 条外部链接中，所有 **`34` 条商业推广/注册链接**（含 `AffiliateDisclosure.vue`、`BrandCard.vue`、`HomeWiki.vue`）**100% 携带 `rel="nofollow sponsored noopener"`**（缺失项 `0` 条）。其余 `226` 条非 `nofollow` 外链均为正版开源仓库与官方软件主页/应用商店（如 `github.com` `136`、`apps.apple.com` `45`、`hiddify.com` `9`、`karing.app` `9`、`www.clashverge.dev` `7` 等）。
4. **基础设施暴露 (`PASS`)**：`0` 处服务器内网 IP、开发者绝对路径或堆栈报错；命中正则的 `17` 处均为排障/脱敏教程内正常示意（如 `127.0.0.1:7897`/`10808`、`192.168.1.1`、`C:\Users\ZhangSanRealName\...`）。

### 三、内容质量与语义权威审计（E-E-A-T & GEO）
1. **内容厚度分布（`<main>` 实测汉字分桶，共 `359` 页）**：
   - `< 250` 汉字：**`52` 页**（`/about/*` 7 页、`228–240` 字；`/tools/*` 14 页、`143` 字起；部分 `/clients/<slug>/` 子选项卡页）
   - `250 – 499` 汉字：**`62` 页**（主要分布于 `/clients/` 子页、`cores/` 3 页 `448–492` 字、部分 `/compare/clients/`）
   - `500 – 999` 汉字：**`23` 页**（含 `protocols/` 8 页 `541–565` 字）
   - `1,000 – 1,999` 汉字：**`160` 页**；`≥ 2,000` 汉字：**`62` 页**
   - 若严格按照“单页 `< 2000` 字”行业深度均值标尺，共计 `297` 页处于 `< 2000` 区间，其中重点防降权薄内容集中区在 **`< 500` 字的 `114` 页**（`clients/` 81 页、`tools/` 14 页、`compare/clients/` 9 页、`about/` 7 页、`cores/` 3 页）。
2. **GEO/AEO 结构化与实体明晰度**：
   - 首屏 Answer-First 卡片（`.cw-answer-box`）覆盖 **`358 / 359` 页**；机读 `<table>` 覆盖 **`267 / 359` 页** (`PASS`)。
   - **缺失 `<details>/<summary>` 语义折叠问答 (`P2`)**：全站 `232` 个含 FAQ 的页面目前全数以 `<h3> + <p>` 输出，`<details>/<summary>` 为 **`0`**。
   - **指代代词检查 (`PASS/极轻 P2`)**：首屏摘要框内仅极少数页面（`3` 页：`vpn/index.html`、`network/dedicated-ip.html`、`troubleshooting/empty-subscription.html`）出现“它们”代词，绝大部分主体均为显式实体名称。
   - **图片 `alt` 检查 (`P2`)**：仅首页 `index.html` 默认主题 Logo 槽出现 1 枚空 `<img class="VPImage logo" src="/images/avatar.webp" alt>`。
3. **E-E-A-T 与溯源 (`PASS`)**：`0` 处虚假星评与无根据好评率；全站品牌数据均带精确测试批号、工具和冲突备注，且配有完整的 `/about/authors`、`/about/methodology`、`/about/disclosure` 等合规页。

### 四、结构化数据与社交展现审计（Schema & SERP）
1. **JSON-LD 合法性与主从一致性**：
   - 全站共生成 `953` 段 JSON-LD，`0` 处 JSON 语法解析错误 (`PASS`)。
   - **`FAQPage` 问句措辞未与正文逐字对齐 (`FAIL - P1`)**：在全部 `232` 个 `FAQPage` 的 `970` 个问题条目中，仅 `349` 条与正文可见 `<h3>` 一字不差匹配，**`621` 条存在不同程度改写、括号补充或包含反引号 Markdown 字符导致未字面完全匹配**（虽在视觉上属于同义问答，但在严格自动化一致性校验中易触发“Schema 与 DOM 文本不一致”风险警告）。
   - **`BreadcrumbList` Schema 英文路径名与死链接点 (`FAIL - P1`)**：`config.ts` 第 131 行 `name: isLast ? fm.title || seg : seg` 使得面包屑结构化数据输出未映射的英文路径段（`"brands"`、`"clients"`），且把不存在的 `/about/`、`/compare/` 等链接写入了 `BreadcrumbList`。
2. **Meta & Open Graph 表现**：
   - 全站 `title` 与 `description` 重复率均 **`0%`** (`PASS`)，无关键词堆砌。
   - **`<title>` SERP 超长截断 (`WARN - P1`)**：因自动追加 ` — 客户端百科 (Client Wiki)`（+18 字符），**`96` 页**完整 `<title>` 超过 65 字符（例如 `brands/guangnian.html` 达 `82` 字符）。
   - **`description` 过短 & 缺 `og:image` (`WARN - P2`)**：`21` 页描述不足 40 字符（如 `clients/compare.html` 仅 `21` 字符）；全站未设置 `og:image` 社交预览图标签。

---

## 3. 漏洞与降权风险清单（按危险等级 P0 / P1 / P2 排序）

### 🚨 P0（致命红线 — 立即修复）

1. **`robots.txt` 拦截客户端 JS 分包资源（阻碍渲染爬虫）**
   - **具体位置**：`docs/public/robots.txt`（构建于 `docs/.vitepress/dist/robots.txt` 第 4 行）：`Disallow: /assets/chunks/`
   - **影响算法机制**：Googlebot WRS（Web Rendering Service）渲染抓取规则严禁屏蔽前端 JS/CSS 资源文件。禁止抓取 `/assets/chunks/` 会导致爬虫无法拉取 Vue 组件分包（如交互表格、客户端比较器、面包屑组件），直接判定为“阻塞重要页面资源 / 渲染不完整”，严重时引发索引降权。
   - **修复建议**：立即从 `robots.txt` 删除 `Disallow: /assets/chunks/`，仅保留 `Disallow: /reports/`。

2. **渲染态 HTML 与 JSON-LD 中暗含 `40` 处内部 `404` 死链**
   - **具体位置**：
     - `docs/.vitepress/theme/components/Breadcrumb.vue` 第 38–48 行及 `docs/.vitepress/config.ts` 第 125–134 行向不存在的目录页生成链接，实际暴露在构建产物中的 `404` 死链为：`/compare/`（`19` 页，含 `/compare/brands/*` 与 `/compare/clients/*`）、`/protocols/`（`8` 页）、`/about/`（`7` 页）、`/cores/`（`3` 页）；
     - `docs/cores/{mihomo,sing-box,xray-core}.md`（构建后各自存在 `1` 处无效链接指向 `/clients/mihomo/`、`/clients/sing-box/`、`/clients/xray-core/`）。
   - **影响算法机制**：全站所有相关文章页底部与顶部的固定面包屑均引导搜索引擎爬虫连续撞击 404 状态码，大量浪费抓取预算（Crawl Budget），并拉高站内断链比率、损害 `BreadcrumbList` 信任度。
   - **修复建议**：
     1. 修正 `Breadcrumb.vue` 与 `config.ts` 的路径表：仅对真实存在 `index.html` 的父目录生成超链接（或为 `/about/`、`/compare/`、`/cores/`、`/protocols/` 补齐真实索引主页，或让 `compare` 归属 `/clients/`、无索引层输出纯 `<span>` 非可点击路径）；
     2. 修正 `cores/{mihomo,sing-box,xray-core}.md` 中的 `/clients/{mihomo,sing-box,xray-core}/` 死链指向自身正确入口或 `/clients/` 总库。

---

### ⚠️ P1（高危隐患 — 本周修复）

3. **`FAQPage` JSON-LD 与页面可见 `<h3>` 问句存在 `621 / 970` 条字面偏差**
   - **具体位置**：分布于多篇品牌与指南页，例如 `brands/archive.html`、`brands/dalaoyun.html`、`brands/edgenova.html`、`guides/subscription.html`、`vpn/vpn-recommend.html` 等（Frontmatter `faq[].q` 含反引号 `` ` `` 或更长从句，而正文 `###` 标题使用了精简短句）。
   - **影响算法机制**：Google 富媒体结果政策与 Hidden Schema 反作弊检查要求 `FAQPage` 结构化数据中声明的 `Question.name` 与用户可视 DOM 中的问题文本严格对应；含 Markdown 反引号或措辞不一致极易导致富媒体资格丧失或被误判为隐藏/不一致标记。
   - **修复建议**：编写校验/同步脚本强制提取正文 `###` 下的最终可见问答对直接回填或校验 `frontmatter.faq`，清除 `faq[].q` 与 `faq[].a` 内所有原始反引号和 Markdown 符号，保证 100% 字面一致。

4. **客户端子页面群与客户端对比区存在集中 `H2` 模板指纹聚集 & 薄内容（114 页 `< 500` 字）**
   - **具体位置**：
     - 模板指纹：`clients/<slug>/index.html`（24 页全相同 8 段 `H2`）、`clients/<slug>/download.html`（24 页全相同 2 段 `H2`）、`clients/<slug>/{alternatives,features,troubleshooting}.html`（各 7 页全相同）、`clients/*.html`（9 页一致）、`compare/clients/*.html`（12 页全相同 2 段 `H2`）；
     - `< 500` 汉字薄页：`tools/*`（14 页 143+ 字）、`clients/` 子选项卡页（约 81 页 144–490 字）、`about/*`（7 页 228–240 字）、`cores/*`（3 页 448–492 字）。
   - **影响算法机制**：虽然品牌库、教程/排障等主区已完成去模板化，但 `clients/` 下近百个程序生成的标准化结构页一旦与低字数叠加，容易在 Google Helpful Content（有用内容）与内容质量分类器中被整体识别为“模板指纹（Scaled/Templated Pages）”。
   - **修复建议**：重点扩容 `/compare/clients/`（12 篇扩至 1,000+ 字实景对比）与核心客户端（Clash Verge Rev、v2rayN、Shadowrocket、FlClash 等）高流量子页（`/download`、`/troubleshooting` 注入针对性系统坑点）；对低搜工具类子页或纯短规范页（如部分低价值参数页）视业务必要性合并或审慎管理索引状态。

5. **Apache `.htaccess` 缺少尾部斜杠 301 归一化，且 `404.html` 多余输出 `canonical`**
   - **具体位置**：`docs/public/.htaccess` 第 28–30 行（`RewriteRule ^(.+?)/?$ $1.html [L]` 未作 301 重定向统一）；`docs/.vitepress/config.ts` 第 77–93 行给 `404.md` 也写入了 `/404` canonical。
   - **影响算法机制**：同一无斜杠文章页若支持带 `/` 与不带 `/` 同时直接返回 `HTTP 200`，在外部链接带错斜杠打入时容易分散权重并增加重复 URL 抓取消耗。
   - **修复建议**：在 `.htaccess` 对存在对应 `.html` 且带有尾部 `/` 的请求触发 `301` 跳转去除斜杠，对存在目录 `index.html` 且缺失 `/` 的请求触发 `301` 补全斜杠；在 `config.ts` 中判断 `if (canonicalPath !== '/404')` 再注入 `<link rel="canonical">`。

6. **`96` 页完整 `<title>` 超过 65 字符（SERP 标题必然被截断）**
   - **具体位置**：`config.ts` 第 11 行 `titleTemplate: ':title — 客户端百科 (Client Wiki)'`（占用 18 字符），叠加部分长标题文档（如 `brands/guangnian.html` 82 字、`brands/edgenova.html` 78 字、`brands/firefly.html` 75 字、`brands/archive.html` 73 字）。
   - **影响算法机制**：搜索引擎中文结果页标题显示上限约 30–34 汉字（约 60–65 字符），超出后品牌词或副标题关键差异卖点直接被省略号截断，降低点击率（CTR）。
   - **修复建议**：缩短 `titleTemplate` 为 `:title — 客户端百科`（省出 14 字符），同时将标题超标文档的 `frontmatter.title` 控制在 28–38 汉字以内，突出核心主关键词前置。

7. **`BreadcrumbList` JSON-LD 暴露未翻译英文路由段名**
   - **具体位置**：`docs/.vitepress/config.ts` 第 131 行 `name: isLast ? fm.title || seg : seg`，在结构化数据里输出 `"brands"`、`"guides"`、`"clients"` 而非与可见面包屑一致的中文类名。
   - **影响算法机制**：影响 SERP 搜索结果摘要条下方展示面包屑路径的中文可读性与实体语义关联。
   - **修复建议**：将 `Breadcrumb.vue` 中的 `labelMap` 抽离到共享配置模块，供 `config.ts` 与 `Breadcrumb.vue` 同步渲染中文层级名。

---

### 🟡 P2（优化机会 — 规划修复）

8. **缺少原生 `<details>/<summary>` 折叠问答语义标签**
   - **具体位置**：全站 `232` 篇含 FAQ 的页面（目前全数为 `<h3> + <p>` 结构，`0` 处 `<details>/<summary>`）。
   - **影响算法机制**：`<details>/<summary>` 对生成式 AI 抓取解析和移动端折叠交互阅读体验更紧凑友好，也是许多 AEO 引擎识别独立 Q&A 单元的显式语义信号。
   - **修复建议**：开发轻量化 `<FaqAccordion>` 或统一 Markdown 插件规则，在维持 H3/结构清晰前提下采用原生 `<details><summary>` 渲染问答区。

9. **全站缺失 `og:image` 与 `twitter:card`，且 `21` 页元描述低于 40 字符**
   - **具体位置**：`docs/.vitepress/config.ts` 第 26–33、77–90 行未注入 `og:image`；`clients/compare.html`（21 字）、`clients/compatibility.html`（31 字）、`about/corrections.html`（35 字）等 `21` 页 description 偏短。
   - **影响算法机制**：影响社媒转发卡片、Bing/Perplexity 富摘要图文匹配度与短描述页面点击诱因。
   - **修复建议**：为全局配置兜底默认品牌图 `og:image`（`https://kehuanduanwiki.biz/images/avatar.webp` 或专属社交封面图），并将 21 篇短描述扩写至 `75–130` 字符。

10. **首页主题 Logo 空 `alt=""` 与少数首屏摘要偶现代词**
    - **具体位置**：`docs/.vitepress/dist/index.html` 中主题自带 `<img class="VPImage logo" src="/images/avatar.webp" alt>` 存在空 alt 属性；`vpn/index.html`、`network/dedicated-ip.html`、`troubleshooting/empty-subscription.html` 首屏 `<AnswerSummary>` 内各含 1 处“它们”。
    - **修复建议**：在主题布局覆盖或配置中显式传参补全 Logo `alt`（避免空 alt 告警），并将上述 3 处“它们”替换为精确名词实体。

---

## 4. 终极改造行动 SOP（Top 5 按 ROI 排序）

| 优先级 | 行动标题 | 涉及目标位置 | 预期核心收益 |
|---|---|---|---|
| **Top 1** | **立即解除 `robots.txt` 对 JS Chunks 屏蔽并消灭全站 40 处隐藏面包屑/核心死链** | `docs/public/robots.txt`、`Breadcrumb.vue`、`config.ts`、`docs/cores/*.md` | **零风险立效止血**：恢复爬虫对 Vue 交互组件分包的完整渲染权限，一次清除全站 40 个 `404` 抓取报错与 `BreadcrumbList` 中文名称错位 |
| **Top 2** | **跑通全站 `FAQPage` Schema 与正文可视问句 100% 字面一致对齐** | 全部 `232` 篇含 `faq:` 文档 + 新增质检校验断言 | 彻底消除 621 条问句措辞差异和反引号污染，消除隐藏/不匹配 Schema 处罚风险并保住 FAQ 富媒体展示资格 |
| **Top 3** | **优化 `titleTemplate` 与精简超长 Title，统一 Apache 尾部斜杠 301 跳转** | `docs/.vitepress/config.ts`、`docs/public/.htaccess`、超 65 字长标题页 | 一次拯救 96 页 SERP 标题被截断问题、杜绝带/不带 `/` 双 URL 并存内耗，同时补全全局 `og:image` 与移除 `404.html` canonical |
| **Top 4** | **突破 `clients/` 子页与 `compare/clients/` 的模板骨架与薄内容聚集** | `compare/clients/*`（12 篇）、`clients/<slug>/{index,download,features,troubleshooting}` 等 | 大幅削减全站“模板指纹 + `<500` 字薄内容（114 页）”面积，防止算法以内容规模化生成（Scaled Content）牵连主域信任分 |
| **Top 5** | **将 FAQ 区块升级为原生 `<details>/<summary>` 语义结构并扩写 21 页短 Description** | 统一 FAQ 渲染容器、`21` 篇短描述文档、`3` 篇首屏代词 | 提升 GEO/AEO 对 Q&A 单元的机器解析友好度、移动端阅读效率及搜索结果片段吸引力 |

---

## 5. 整改后全站复查结果对比（Post-Remediation Re-Audit）

> 以下所有复核指标均来自 `Top 1–Top 5` 全部修改完成并重新执行 `node scripts/check-content-quality.mjs` + `npm run verify`（`Errors: 0`）后，对最新构建产物 `docs/.vitepress/dist/`（`360` 个 HTML 文件）及部署配置执行的实测统计。

| 检查指标 | 整改前实测 | 整改后实测 | 状态与核心变动说明 |
| :--- | :--- | :--- | :--- |
| **`robots.txt` 屏蔽 JS 分包** | 拦截 `/assets/chunks/` (`FAIL`) | **已放行 (`0` 处资产拦截)** | 从 `docs/public/robots.txt` 移除 `Disallow: /assets/chunks/`，保留 `Disallow: /reports/` |
| **渲染态隐性内部 `404` 死链** | `40` 处 (`FAIL`) | **`0` 处 (`PASS`)** | 抽离 `docs/.vitepress/config/breadcrumbs.ts` 仅对存在 `index.html` 的目录生成链接；修复 `DownloadCard.vue` 内核链接路由 `/cores/<slug>` |
| **`BreadcrumbList` 中文名称** | 未映射英文路径 (`FAIL`) | **`0` 处未映射目录 slug (`PASS`)** | JSON-LD 面包屑同步使用中文类目名并剔除无索引虚拟父层 URL |
| **Apache `.htaccess` 尾部斜杠** | 仅内部重写无 301 (`WARN`) | **已部署 `301` 双向规范化 (`PASS`)** | 目录页缺失 `/` 301 补全；存在对应 `.html` 且带 `/` 请求 301 去除 |
| **`404.html` 多余 canonical** | 输出 `/404` canonical | **已移除 (`canonical404: false`)** | `config.ts` 对 `404` 仅输出 `noindex, nofollow` 与不输出结构化数据 |
| **全站 `<title>` 超 65 字符** | `96` 页超长 (`WARN`) | **`0` 页超长 (`PASS`)** | `titleTemplate` 精简为 `:title — 客户端百科`，清理 58 处重复后缀并压缩 16 篇超长/重词标题（`doubleSuffix: 0`） |
| **Meta 描述 `< 40` 字符** | `21` 页过短 (`WARN`) | **`0` 页过短 (`PASS`)** | 扩写全部 21 篇 `/about/`、`/clients/*/versions` 与 `/tools/` 页面描述至 65–120 字符 |
| **全局 `og:image` / `twitter:card` & Logo `alt`** | 缺失 `og:image`，Logo 空 `alt` | **`0` 缺失，`alt` 已补全 (`PASS`)** | 全局注入 `/images/avatar.webp` 社交卡片图并完善 `themeConfig.logo` 无障碍描述 |
| **`FAQPage` Schema 与正文一致性** | `349` 一致 / `621` 偏差 (`FAIL`) | **`1,062` 问句 100% 字面精确匹配（`faqDiff: 0`）** | 清除 YAML 内反引号/加粗符号，为 15 篇 `/tools/*` 补齐正文 FAQ 段落并对齐全部 `263` 个 FAQ 页 `<h3>` |
| **原生 `<details>/<summary>` 问答** | `0` 页 (`WARN`) | **`263` 页启用语义折叠容器 (`PASS`)** | 通过 VitePress `markdown.config` 为所有 `常见问题` 下 `<h3>` 问答对包裹 `<details class="cw-faq-item" open><summary class="cw-faq-q">` |
| **薄内容（`<500` 汉字）与模板聚集** | `<250` 字 `52` 页 / `<500` 字 `114` 页 | **`<250` 字 `42` 页 / `<500` 字 `87` 页** | 重写扩充 38 篇高优先实体与对比页（3 篇 `cores/*`、7 篇 `about/*`、12 篇 `compare/clients/*`、9 篇 `clients/*.md`、7 篇旗舰 `clients/*/download.md`）+ 15 篇工具问答，消除首屏摘要 3 处代词“它们” |
| **静态质量与死链构建校验** | — | **`Errors: 0` / Pagefind `359` 页 (`72,059` 词)** | `check-content-quality.mjs` 与 `npm run verify`（`tsc` + `vitepress build` + `pagefind` + `qa-check`）全量通过 |
