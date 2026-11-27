---
title: "路由器与软路由网络工具专题"
shortTitle: 路由器与软路由网络工具
description: "围绕 OpenWrt 开源路由系统，深度对照 OpenClash、Nikki、HomeProxy 与 PassWall2 四大主流插件的底层核心依赖、firewall4 兼容要求及硬件内存建议。"
pageLayout: wiki
dataStatus: verified
author: 客户端百科研究组
pubDate: "2026-11-26"
updatedDate: "2026-11-26"
verifiedAt: "2026-11-26"
faq:
  - q: "把代理客户端装在 OpenWrt 路由器上，跟直接在电脑和手机装软件相比有什么优点和隐患？"
    a: "最大优点是同一 Wi-Fi 下的 Switch、PS5、Apple TV、电视盒子甚至来访设备无需再各自折腾客户端；主要隐患是若路由器 CPU 算力过低或内存低于 256MB，高并发解密与大型 GeoSite 规则集极易引起路由器死机断网。"
  - q: "OpenWrt 新版本已经换用了 nftables（firewall4），还能无脑装老版依赖 iptables 的旧插件吗？"
    a: "不推荐硬凑兼容层！若使用 OpenWrt 23.05+ 或更新主流分支，优先考虑原生面向 firewall4/nftables 编写的 HomeProxy（sing-box 核心）或适配新防火墙栈的新版 OpenClash / Nikki / PassWall2。"
---

# 路由器与软路由网络工具专题

<AnswerSummary
  title="OpenWrt 软路由插件核心差异"
  answer="家庭局域网透明代理通常部署在运行 OpenWrt 的硬件路由器或 x86/ARM 软路由工控机上。四大代表工具各有边界：OpenClash 生态成熟、兼容完整 Clash 策略组；Nikki 主打简洁轻量的 Mihomo nftables 透明接管；HomeProxy 由 OpenWrt 官方生态成员直接围绕 sing-box 与 firewall4 打造；PassWall2 则继承了节点分流与 Xray/sing-box 多核心混合强项。"
  scope="适用固件：OpenWrt 22.03 / 23.05+ / SNAPSHOT ｜ 硬件门槛：建议至少 256MB–512MB RAM 以上"
  verifiedAt="2026-11-26"
/>

## OpenWrt 四大主流路由插件选型表

| 插件名称 | 底层依赖核心 | 防火墙与固件适配要求 | 推荐场景与硬件考量 | 详情入口 |
|---|---|---|---|---|
| **OpenClash** | **Mihomo** (Clash.Meta) | 兼容 fw3 (iptables) 与 fw4 (nftables) | 直接复用机场 Clash 订阅和复杂面板规则，建议 ≥ 512MB 内存机型 | [OpenClash 档案](/clients/openclash/) |
| **Nikki** | **Mihomo** | 原生深度围绕 `firewall4` (nftables) 编写 | 界面简洁、无历史冗余脚本负担，适合新式 OpenWrt 23.05+ 纯净体验 | [Nikki 档案](/clients/nikki/) |
| **HomeProxy** | **sing-box** | **强依赖 OpenWrt 23.05+ (firewall4)** | 编译自上游源生态、代码干净规范，适配 sing-box 低内存与 `.srs` | [HomeProxy 档案](/clients/homeproxy/) |
| **PassWall2** | **Xray-core / sing-box** | 支持 fw3 / fw4 多分支 | 擅长对 VLESS/Base64 节点按组精准分流与多出站并存调度 | [PassWall2 档案](/clients/passwall2/) |

## 选路由器插件必查的两件事：闪存/内存与机场订阅限制

- **先核实机场是否禁用了“共享网关”或多设备并发上限**：部分按严格设备数限制的机场若发现网关同时并发上百台终端连接可能触发风控；且只有**开放标准第三方订阅**的服务商（如光速云等）才能导入 OpenWrt，纯专属闭源客户端机场完全无法上路由器。
- **注意设备内存安全冗余**：如开启大型 `GeoSite`/`RuleSet` 并启用 Fake-IP 缓存，弱性能百元硬路由（64MB/128MB RAM）非常容易 OOM 重启；轻负载路由器建议关闭非必要大规则集或升级到 x86/ARM64 软路由硬件。

<ClientDirectory />

## 常见问题（FAQ）

### 把代理客户端装在 OpenWrt 路由器上，跟直接在电脑和手机装软件相比有什么优点和隐患？

最大优点是同一 Wi-Fi 下的 Switch、PS5、Apple TV、电视盒子甚至来访设备无需再各自折腾客户端；主要隐患是若路由器 CPU 算力过低或内存低于 256MB，高并发解密与大型 GeoSite 规则集极易引起路由器死机断网。

### OpenWrt 新版本已经换用了 nftables（firewall4），还能无脑装老版依赖 iptables 的旧插件吗？

不推荐硬凑兼容层！若使用 OpenWrt 23.05+ 或更新主流分支，优先考虑原生面向 firewall4/nftables 编写的 HomeProxy（sing-box 核心）或适配新防火墙栈的新版 OpenClash / Nikki / PassWall2。

<RelatedDocs :links="[
  { title: 'OpenWrt 全套路由客户端列表', href: '/clients/openwrt/', desc: '一站浏览全部路由器透明代理实体档案' },
  { title: '专属客户端为什么不能上路由器', href: '/compare/clients/custom-vs-third-party', desc: '看清开放订阅 vs 封闭 App 在多终端下的区别' },
  { title: 'DNS 分流原理与防泄露配置', href: '/guides/dns', desc: '配置前必看的旁路由 DNS 分流与防冲突要点' }
]" />
