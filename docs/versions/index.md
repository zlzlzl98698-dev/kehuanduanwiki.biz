---
title: 软件版本知识库 — 已核实版本号与发行记录档案
shortTitle: 版本更新库
description: 汇总客户端百科收录软件与网络内核的最近核实版本号、发布日期、通道类型与来源，区分 GitHub API 自动核实与商店人工审核记录。
pageLayout: directory
dataStatus: verified
author: 客户端百科研究组
pubDate: 2026-11-26
updatedDate: 2026-11-26
verifiedAt: 2026-11-26
---

# 软件版本知识库与更新机制

<AnswerSummary
  title="版本数据如何生成与核实？"
  answer="本站采用可重复运行的脚本在构建前查询开源软件的官方公开 GitHub Releases API，并将版本号、发布日期、接口状态与日志写入静态版本档案；对于 App Store 闭源应用或仅以标签/源码分发的项目（如 PassWall2、HomeProxy），标注为人工审核或待核实。静态站点仅随构建与部署刷新数据，不宣称具备虚假的浏览器端实时监控能力。"
  scope="归档软件（如 Clash for Windows）已停止维护，不再跟踪上游新版本。"
  status="Verified Build Snapshot"
  verifiedAt="2026-11-26"
/>

## 一、全站软件与内核版本核实总表

<VersionHistory />

## 二、版本更新安全建议

1. **不要追求盲目追新 Alpha / Nightly 版本**：日常主力设备优先选用标有 `正式版 (stable)` 的发行包，避免测试分支引发 TUN 驱动异常或配置格式破坏性变更。
2. **升级前先备份配置**：尤其是跨大版本升级（如 Mihomo、sing-box 核心升级或 Clash Verge Rev 迁移），建议先导出 YAML/JSON 本地备份，详情见 [配置文件备份与迁移教程](/guides/migration)。
3. **验证发布者身份**：即使收到客户端弹窗更新提示，也应核对其拉取地址是否指向官方仓库。
