# SOFTWARE-VERSION-STRATEGY.md — 软件版本知识库与更新机制

## 1. 更新机制与脚本

- 维护脚本：`scripts/check-versions.mjs`（可通过 `npm run versions:check` 手动或由 CI 在构建前运行）
- 数据文件：`data/versions/versions.json`
- 同步日志：`reports/version-sync.log`
- 展示页面：`/versions/` 及各核心客户端下的 `/clients/<slug>/versions`

## 2. 真实核实记录（2026-11-26 运行结果）

在 `2026-11-26` 构建前运行 `check-versions.mjs`：
- **17 个开源项目通过 GitHub Releases API 成功核实最新版本**：
  - Clash Verge Rev (`v2.5.10`, 2026-11-03)、v2rayN (`7.25.6`, 2026-10-11)、v2rayNG (`2.3.15`, 2026-11-01)、FlClash (`v0.9.5`, 2026-11-26)、Hiddify (`v5.9.15`, 2026-11-19)、Karing (`v1.2.26.2934`, 2026-11-19)、Clash Mi (`v1.0.33.1905`, 2026-11-22)、Clash Nyanpasu (`v2.0.1`, 2026-10-31)、Mihomo Party (`v2.0.5`, 2026-11-20)、Clash Meta for Android (`v2.11.37`, 2026-11-11)、NekoBox (`1.4.2`, 2026-02-09)、v2rayA (`v2.5.16`, 2026-11-18)、OpenClash (`v0.48.002`, 2026-10-12)、Nikki (`v1.26.2`, 2026-10-10)、Mihomo (`v1.19.34`, 2026-11-11)、sing-box (`v1.14.4`, 2026-10-24)、Xray-core (`v26.11.9`, 2026-11-09)。
- **API 返回 404 的项目（如 PassWall2、HomeProxy）**：诚实记录 `fetch-failed: HTTP 404 Not Found` 并保持待核实状态。
- **App Store 闭源应用与停更归档项目**：标注为人工审核或已归档，不伪造自动抓取。

## 3. 静态站点声明

所有版本更新随项目重新构建部署刷新，页面明确告知用户数据为构建批次静态快照，不虚构实时监控。
