# 内链拓扑与实体互通矩阵报告（`internal-link-matrix.md`）

- 统计基准：2026-11-26（全站 360 篇文档全量升级完成实测）
- 全站正文内部互链总计：**3,074 条**（不含顶部导航与侧边栏重复全局链接；较初期推进前 `2,747` 条净增 `+327` 条正文深链）。

## 一、四维立体互通拓扑

1. **教程与故障全覆盖回流（75 篇 L3 之间及与实体库互导）**：
   - `guides/`（20 篇）与 `troubleshooting/`（21 篇）形成成对闭环互链（如 `guides/system-proxy` ⇄ `troubleshooting/windows`、`guides/mihomo` ⇄ `troubleshooting/crash`、`guides/sing-box` ⇄ `troubleshooting/version-incompatible`），并将所有停更软件排障直指 `/clients/` 实体与 `/downloads/` 正版仓库。
2. **线路原理与地域限制互通（19 篇 `/network/`）**：
   - 接入、隧道、专线与五区地域节点互相交叉印证（`bgp` ⇄ `iepl` ⇄ `relay`、`hk` ⇄ `jp` ⇄ `sg` ⇄ `tw` ⇄ `us`、`latency` ⇄ `low-latency` ⇄ `jitter` ⇄ `packet-loss`），并全部就近挂接本站留存实测图的真实品牌页（光速云、微风、无忧、星岛梦、灵动云、二猫）。
3. **风险防身与脱敏工具串联（15 篇 `/risks/`）**：
   - 高频导流 `/tools/log-sanitizer`（本地脱敏）、`/tools/arch-checker`（架构核查）、`/downloads/`（唯一官方下载列表）与 `/pricing/never-expire`（按量备用单价比较）。
4. **品牌对比中心与全部 32 家品牌双向贯通**：
   - `/compare/brands/` 6 页共嵌入 63 条正文内部链，并与 32 家重构完成后的 `/brands/<slug>` 品牌评测（每篇 `6–27` 条相关互链）、顶导及侧边栏双向锚定，经 QA 检查全站死链归零。
