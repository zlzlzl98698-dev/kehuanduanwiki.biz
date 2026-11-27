# 一级专题内链拓扑与流量回流表（Pillar Internal Links）

- **核心链路设计**：`客户端关键词（/clients/ /vpn/）` → `教程与排障（/guides/ /troubleshooting/）` → `兼容与服务判断（/services/ /network/）` → `选型与价格品牌转化（/recommend/ /pricing/ /brands/ /risks/）`。

## 1. 各一级专题出链结构明细

| 一级专题 | 独立站内出链总数 | 下级二/三级专题覆盖重点 | 横向关联品牌 / 客户端 / 工具页示例 | 商业转化与风险收口目标 |
|---|---:|---|---|---|
| `/recommend/` | 59 | 覆盖 `/recommend/third-party-compatible/`、`/clash`、`/shadowrocket`、`/v2rayn`、`/custom-client/`、`/multi-device`、`/backup`、`/beginner`、`/reliable`、`/stable`、`/easy` 等全部核心选型子专题 | 直链全站 32 家品牌独立评测页（`/brands/<slug>`）、4 款核心客户端（Clash Verge Rev / FlClash / v2rayN / Shadowrocket / OpenClash / Nikki / PassWall2）及流量计算器 | 将不同设备预算用户引导至 `/brands/guangsuyun`（主推）、`/pricing/never-expire` 与对应兼容品牌详情页 |
| `/pricing/` | 39 | 覆盖 `/pricing/cheap`、`/1-fen`、`/1-yuan`、`/monthly`、`/yearly`、`/never-expire`、`/high-traffic`、`/traffic-multiplier`、`/coupons` 等核心计费子专题 | 联动 `小明Cloud`、`大佬云`、`闪电鼠`、`云界线`、`榴莲云`、`环球梯`、`无忧链接`、`飞猫云`、`光速云` 等多档位品牌及 `/tools/monthly-cost`、`/tools/cost-per-gb`、`/tools/traffic-calculator` | 引导按月付/不限时/高流量核算后回流 `/recommend/` 或具体品牌页（禁止虚构 1 元/1 分节点） |
| `/brands/` | 39 | 关联 `/brands/guangsuyun-clients`、`/brands/archive` 及静态完整收录 32 家 `/brands/<slug>` 品牌档案页 | 顶部保留 `<BrandCard brand-slug="guangsuyun" />` 与 `<BrandFilter />`，同步串联 `/compatibility/`、`/about/sources` 与 `/pricing/` | 实现“品牌完整索引 → 单品牌独立评测与客户端兼容性确认 → 官方披露外链注册” |
| `/vpn/` | 32 | 覆盖 `/vpn/vpn-recommend`、`/free-vpn`、`/mobile-vpn`、`/android-vpn`、`/ios-vpn`、`/windows-vpn`、`/macos-vpn`、`/vpn-vs-proxy`、`/game-accelerator`、`/vpn-security` | 分系统横向跳转 Clash Verge Rev、v2rayN、Shadowrocket、Karing、Clash Mi、Hiddify、Streisand、OpenClash 及 `/protocols/vless`、`/compatibility/` | 把搜索“VPN/免费VPN”的用户转化为使用规范开源代理客户端与兼容机场订阅 |
| `/clients/` | 71 | 联动全站 27 个软件与核心（18 个以上核心客户端主页 + 下载页 `/clients/<slug>/download` + 平台专篇 `/clients/<os>/` + `/clients/third-party`） | 串联 `/cores/mihomo`、`/cores/sing-box`、`/cores/xray-core`、8 个协议页、`/versions/`、`/downloads/`、`/compatibility/`、`/compare/clients/` | 形成全站最大信息流量入口，向下导出至 `/guides/subscription`、`/brands/` 与 `/troubleshooting/` |
| `/services/` | 16 | 覆盖 `/services/chatgpt`、`/claude`、`/gemini`、`/netflix`、`/youtube`、`/disney-plus`、`/spotify`、`/tiktok`、`/ai-network-requirements`、`/ai-troubleshooting` | 引用有实测/清单解锁依据的 `/brands/guangsuyun`、`/brands/lingdong`、`/brands/wuyou`、`/brands/sujie`、`/brands/kexin` 及 `/guides/dns` | 通过实测与送中排查说明筛选满足 AI/流媒体需求的服务，同时保持“不承诺全部节点可用”严谨性 |
| `/network/` | 32 | 覆盖 `/network/iepl`、`/iplc`、`/relay`、`/bgp`、`/direct`、`/hk`、`/jp`、`/sg`、`/tw`、`/us`、`/latency`、`/packet-loss`、`/jitter`、`/multiplier`、`/speedtest`、`/native-ip` | 将 `2026-08-11` 测速批次表内 15 个已入库品牌行直接内链至 `/brands/<slug>`，并串联 `/tools/bandwidth-converter` | 帮助用户用专业指标（RTT vs HTTPS Ping / 倍率 / 物理距离）客观判读各品牌线路 |
| `/guides/` | 39 | 覆盖 `/guides/install`、`/choose-client`、`/subscription`、`/clash-config`、`/clash-verge`、`/shadowrocket`、`/v2rayn`、`/v2rayng`、`/routing-rules`、`/tun-mode`、`/dns`、`/backup`、`/migration`、`/multi-device`、`/logs` | 直接衔接 6 大系统 `/clients/<os>/`、`/downloads/`、`/compatibility/` 与 3 款工具页（`/tools/arch-checker`、`/tools/install-checklist`、`/tools/client-selector`） | 把新手教程步骤的终点自然落到兼容订阅配置与 `/troubleshooting/` |
| `/troubleshooting/` | 23 | 覆盖 `/troubleshooting/timeout`、`/all-timeout`、`/subscription-failed`、`/empty-subscription`、`/cannot-start`、`/cannot-connect`、`/dns-error`、`/tun-error`、`/port-in-use`、`/config-parse-error`、`/post-upgrade`、`/proxy-conflict`、`/tls-handshake`、`/windows`、`/android` | 联动 `/tools/http-status`、`/tools/arch-checker`、`/tools/bandwidth-converter`、`/tools/log-sanitizer` 及 `/services/ai-troubleshooting` | 当排障确认是节点全灭或单品牌高发波动时，导向 `/network/`、`/risks/` 与备用选型 |
| `/risks/` | 19 | 覆盖 `/risks/exit-scam`、`/pitfalls`、`/alternatives`、`/refund`、`/long-term-plans`、`/unofficial-downloads`、`/modified-clients`、`/unmaintained-software`、`/subscription-leak`、`/client-alternatives` | 联动 `/pricing/1-fen`、`/pricing/never-expire`、`/guides/migration`、`/tools/log-sanitizer`、`/recommend/third-party-compatible/`、`/about/sources` | 在高风险判断后提供稳健低风险替代规则与月付/第三方客户端备用出口（含光速云等候选参照） |

## 2. 内链完整性校验

- 全站出链全部采用 cleanUrls 规范格式（如 `/clients/clash-verge-rev/`、`/brands/guangsuyun`、`/network/iepl`），将在最终 `npm run verify`（`scripts/qa-check.mjs`）中进行全量存在性与死链扫描验证。
