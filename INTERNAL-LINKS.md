# INTERNAL-LINKS.md — 全站内链架构与商业转化路径

映射数据文件：`data/seo/internal-links.json`

## 核心内链链路

1. **软件流量入口链**：首页 `/` → 客户端百科 `/clients/` → 软件实体 `/clients/<slug>/` → 官方下载 `/clients/<slug>/download` → 安装教程 `/guides/install`
2. **兼容性决策桥梁**：安装教程 → 客户端兼容性 `/compatibility/` → 第三方兼容机场 `/recommend/third-party-compatible/` 或专属端专题 `/recommend/custom-client/`
3. **品牌研究转化链**：推荐专题 `/recommend/` → 品牌主评测 `/brands/<slug>` → 光速云客户端适配 `/brands/guangsuyun-clients` → 透明商业注册入口（`rel="nofollow sponsored noopener"`）
4. **安全与替代闭环**：停更风险 `/risks/unmaintained-software` → 迁移指南 `/guides/migration` → 活跃开源替代 `/clients/clash-verge-rev/`

全站所有静态内部链接均经 `scripts/qa-check.mjs` 自动扫描验证，0 死链。
