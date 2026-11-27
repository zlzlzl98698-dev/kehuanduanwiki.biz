# 二级与三级内容未完成任务清单及下一阶段待办（Secondary Article Backlog）

> 严格执行“不伪报完成、如实交代剩余任务”准则：本次已完成第一批（32 页）与第二批核心部分（38 页），共计 **70 个核心二级专题页**上线。下表完整列出第三批（75 个已有二级基线页）及客户端剩余细分页与推荐三级待补全选题。

## 1. 尚待深化的已有二级页面清单（Batch 3 & Clients 剩余，共 108 个基线页）

| 所属栏目 | 待升级范围与页面列表 | 当前状态 | 建议下一阶段重点升级内容 |
|---|---|---|---|
| **客户端软件 `/clients/` 剩余分类与实体（33 页）** | 分类枢纽：`cross-platform`、`gui`、`cli-and-cores`、`router-tools`、`ranking`、`compatibility`、`compare`、`updates`、`history`（9 页）；另 25 个单客户端首页目前均有 `500–676` 字+完整 `<SoftwareInfoTable>`/`<DownloadCard>`（已有较好结构），`cores/` 3 页待增 FAQ 深化 | 结构组件齐全或 30 字分类壳 | 优先把剩余 9 个分类研究页扩写为完整的横评/图解枢纽并补充 4–5 条针对性 FAQ |
| **线路与节点 `/network/`（19 页，Batch 3）** | `iepl`、`iplc`、`bgp`、`relay`、`direct`、`hk`、`jp`、`sg`、`tw`、`us`、`latency`、`low-latency`、`packet-loss`、`jitter`、`multiplier`、`speedtest`、`native-ip`、`dedicated-ip`、`shared-ip` | 基线 ~185–221 字/页 | 为每页植入真实传输机制表、结合 `speedtest-manifest.json`（08-11 16图 & 08-19 光速云三网图）原图分析及 5 条 FAQ |
| **使用教程 `/guides/`（20 页，Batch 3）** | `subscription`、`clash-config`、`install`、`choose-client`、`clash-verge`、`shadowrocket`、`v2rayn`、`v2rayng`、`mihomo`、`sing-box`、`tun-mode`、`routing-rules`、`dns`、`system-proxy`、`multi-device`、`backup`、`migration`、`upgrade`、`logs`、`privacy-security` | 基线 ~165–215 字/页 | 为每页写入清晰的配置结构片断、逐步操作清单、对应客户端差异表及常见卡点提示 |
| **故障排查 `/troubleshooting/`（21 页，Batch 3）** | `timeout`、`all-timeout`、`subscription-failed`、`empty-subscription`、`cannot-start`、`cannot-connect`、`dns-error`、`tun-error`、`port-in-use`、`config-parse-error`、`crash`、`install-failed`、`permission-issue`、`post-upgrade`、`proxy-conflict`、`tls-handshake`、`version-incompatible`、`windows`、`android`、`ios`、`macos` | 基线 ~183–231 字/页 | 按标准化“现象 → 可能原因 → 检查步骤 → 处理方法 → 验证结果 → 下一步”闭环格式扩写 |
| **风险与替代 `/risks/`（15 页，Batch 3）** | `exit-scam`、`pitfalls`、`alternatives`、`refund`、`airport-security`、`backup-services`、`client-alternatives`、`client-security`、`config-security`、`log-privacy`、`long-term-plans`、`modified-clients`、`subscription-leak`、`unmaintained-software`、`unofficial-downloads` | 基线 ~195–239 字/页 | 补充真实核实依据、可核查风险信号清单、退款边界及温和低损失替换路径 |

## 2. 三级长尾文章规划待办示例（按高搜索价值聚类规划，留待下一阶段写作）

> 根据架构边界要求，本次不对三级文章盲目批量建空页面以免把空白页塞进 Sitemap，以下列出高优先级三维选题池供第三阶段建设：

1. **客户端实操与报错集群（对应 `/clients/` 与 `/troubleshooting/`）**：
   - *Clash Verge Rev 安装 Service Mode 失败 / TUN 启动无网怎么彻底重装修复*
   - *v2rayN 导入订阅提示协议无效或缺失 Xray/sing-box 核心的完整解决步骤*
   - *macOS M3 / Sequoia 运行 Clash Verge Rev 提示已损坏移除隔离属性的终端指令解释*
   - *Android 小米澎湃 OS / 华为鸿蒙 4 防止 v2rayNG / FlClash 熄屏断网保活设置图解*
2. **价格核算与周期防坑集群（对应 `/pricing/` 与 `/recommend/`）**：
   - *光速云极速版 25/月 vs 轻量版 99/年 vs 147 永久包：按月消耗量实算哪款省最多*
   - *30 天滚动计费与每月 1 日重算区别实测：为什么月中买月付不会吃亏*
3. **AI 与流媒体深度排障集群（对应 `/services/`）**：
   - *Cursor IDE 与终端 npm / git clone 在 Windows 下绕过系统代理报错超时的 TUN 解决方案*
   - *YouTube Premium 在部分新加坡/台湾节点突然无法离线下载的“送中”定位排查实操*
4. **品牌与跨平台深度集群（对应 `/brands/` 与 `/network/`）**：
   - *OpenWrt 24.10 升级 firewall4 后从 OpenClash 平滑迁移至 Nikki 的注意事项*
   - *从 2026-08-19 三网 2Gbps 对照截图读懂国内电信、移动、联通连接跨境专线的差异*
