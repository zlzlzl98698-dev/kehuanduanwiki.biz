# 二级专题内部链接与跨页回流报告（Secondary Internal Links）

## 1. 跨栏目核心转化与内容闭环路径

本次升级在 70 个二级专题中建立了清晰且有实际阅读意图的上下游互链网络（禁止底部机械堆砌全站相同链接）：

1. **推荐 → 价格 / 客户端 / 品牌**：
   - `/recommend/ranking` & `/recommend/value` → 直链 `/pricing/comparison`、`/pricing/value`（算纯数学单价）与 32 家 `/brands/<slug>`；
   - `/recommend/clash` / `shadowrocket` / `v2rayn` → 双向连接 `/clients/clash-verge-rev/`、`/clients/shadowrocket/`、`/clients/v2rayn/` 及对应指南；
   - `/recommend/backup` → 互相连接 `/pricing/never-expire`、`/risks/exit-scam` 与 `/clients/karing/`。
2. **价格 → 工具计算器 / 风险边界**：
   - `/pricing/value` & `/pricing/traffic-multiplier` & `/pricing/entry` → 精准导流至交互工具 `/tools/cost-per-gb`、`/tools/monthly-cost`、`/tools/traffic-calculator`、`/tools/multiplier-calculator`；
   - `/pricing/1-yuan` & `/pricing/1-fen` → 导向 `/risks/modified-clients`、`/risks/unofficial-downloads` 及真实月付入门页 `/pricing/monthly`。
3. **VPN → 客户端与排障**：
   - `/vpn/android-vpn`、`/vpn/ios-vpn`、`/vpn/windows-vpn`、`/vpn/macos-vpn` → 精准衔接 `/clients/android/` 等平台目录及 `/troubleshooting/android|ios|windows|macos` 专修排障；
   - `/vpn/game-accelerator` → 衔接 `/network/jitter`、`/network/packet-loss`、`/troubleshooting/proxy-conflict`。
4. **AI 与流媒体 → 规则配置 & IP 研究**：
   - `/services/chatgpt` / `claude` / `gemini` → 导流至 `/recommend/third-party-compatible/`、`/guides/tun-mode`、`/services/ai-troubleshooting`；
   - `/services/youtube` / `netflix` / `disney-plus` / `tiktok` → 导流至 `/network/native-ip`、`/network/dedicated-ip`、`/network/shared-ip`、`/tools/bandwidth-converter`。

## 2. 给既有未修改页面（一级首页 / Batch 3 等）的回链建议列表

> 遵守“不得越界批量重写其他页面”约束，本次仅在此记录推荐增补的回链建议，留待 Batch 3 统一落地：

- 建议在 Batch 3 升级 `/risks/alternatives` 时新增指向 `/recommend/backup`（不限时备胎方案）与 `/clients/alternatives`（客户端停更替代）的双向链接；
- 建议在 Batch 3 升级 `/network/speedtest` 时重点回链至新增二级枢纽 `/brands/reviews`（四级评测证据标准）；
- 建议在 Batch 3 升级 `/guides/clash-verge` 与 `/guides/tun-mode` 时回链至 `/vpn/windows-vpn`、`/vpn/macos-vpn` 与 `/services/ai-network-requirements`；
- 建议在 `docs/recommend/index.md` 后续日常维护时加入 `/recommend/value` 与 `/recommend/how-to-choose` 的导流入口（注：这两页已通过 `/recommend/beginner`、`/recommend/ranking` 等二级内链接入整站拓扑，非孤岛）。
