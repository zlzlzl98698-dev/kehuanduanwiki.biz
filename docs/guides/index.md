---
title: "客户端使用教程与技术文档总中心 — 从选端安装、导入订阅到 TUN 与 DNS 分流"
shortTitle: "使用教程"
description: "按分步骤任务导向梳理网络客户端完整上手路线：使用前准备、六大系统配置路线、订阅导入、代理模式、系统代理 vs TUN、Fake-IP DNS、Rule-Provider 分流、多设备协同与迁移。"
pageLayout: docs
schemaType: CollectionPage
dataStatus: verified
author: 客户端百科研究组
pubDate: "2026-11-26"
updatedDate: "2026-11-26"
verifiedAt: "2026-11-26"
primaryKeyword: "机场订阅教程"
faq:
  - q: "第一次使用代理客户端，完整操作顺序应该从哪一步开始？"
    a: "标准五步顺序为：① 核对所选机场是否支持第三方订阅（若仅限专属客户端则直接安装官方 App）；② 在官方下载中心匹配设备与 CPU 架构安装客户端；③ 复制服务商提供的对应格式订阅链接并导入；④ 保持“规则模式”开启系统代理或 TUN；⑤ 测试本地国内直连与海外目标访问是否均正常。"
  - q: "系统代理（System Proxy）和 TUN 模式（虚拟网卡）有什么区别？必须同时开吗？"
    a: "系统代理仅通过本地 HTTP/SOCKS 端口接管支持代理设置的浏览器和部分桌面程序；TUN 模式则创建虚拟网卡在系统底层接管所有应用（含终端、UWP 与游戏）以及 UDP 流量。日常浏览器办公开启系统代理即可，需要接管命令行、桌面端应用或全系统流量时再开启 TUN，两者通常无需同时冲突开启。"
  - q: "为什么导入机场订阅后在 Clash Verge Rev 里显示“解析失败”或只有几个无效节点？"
    a: "常见原因包括：复制订阅链接时带入了多余空格或只复制了一半；把只适用于 v2rayNG 的 Base64 链接直接粘进了需要 Clash YAML 的客户端；或者服务商链接中包含了过老客户端（如 CFW）不识别的 VLESS/AnyTLS 字段。"
  - q: "订阅更新频率设置成多少合适？为什么不建议每分钟自动更新？"
    a: "一般设置为每 12 小时或 24 小时自动更新一次即可。过于频繁请求机场订阅服务器极易触发 HTTP 429 限流或防火墙封禁，且每次更新会重置未固化的临时节点选择状态。"
  - q: "如何把特定软件（比如银行客户端、本地网盘或 ChatGPT）单独分流？"
    a: "移动端（Android v2rayNG / FlClash / CMFA）可直接使用“分应用代理”白名单或黑名单；桌面端需在规则模式中使用 GeoIP/GeoSite、Rule-Provider 远程规则集，或在 Clash Verge Rev 中通过 Merge/Script 覆写规则将 OpenAI 域名指定给日本/美国策略组。"
  - q: "DNS 配置里的 Fake-IP 和 Redir-Host 该怎么选？"
    a: "Fake-IP 通过向客户端返回 198.18.0.0/16 保留段虚构 IP 显著降低本地 DNS 等待延迟并防范污染，是 Clash/Mihomo TUN 模式下的常用默认项；但如果你在同时运行某些内网穿透或局域网特殊服务时遇到域名解析冲突，可切换为 Redir-Host 并配合加密远程 DoH。"
  - q: "多个设备（电脑 + 手机）共用同一个订阅，如何避免配置覆盖和泄露？"
    a: "先核实购买套餐是否允许对应设备数量同时在线；同步配置优先使用客户端内置的 WebDAV（FlClash 等）或 iCloud（Karing 等）加密同步，切勿把带有真实订阅 Token 的链接转发到公共群聊或不受信任的第三方订阅转换站。"
  - q: "如果以前一直用 Clash for Windows，怎么把规则和订阅安全迁移到 Clash Verge Rev？"
    a: "请勿直接整包复制 CFW 老旧程序目录。正确做法是安装最新的 Clash Verge Rev，在其中重新粘贴机场提供的 Clash/Mihomo 订阅链接获取原生支持的 VLESS/Hysteria2 节点，再将自己手写的自定义分流规则通过 Merge 或 Script 覆写模块迁入。"
  - q: "Linux 无头服务器、NAS 和 OpenWrt 软路由的客户端配置与桌面电脑有何不同？"
    a: "桌面端通过图形窗口控制代理；无头 Linux（无图形界面）通常采用 v2rayA 提供的 Web 控制台或 sing-box 命令行配置透明代理；OpenWrt 软路由则必须核对固件版本与 fw3/fw4 防火墙依赖（如 Nikki 明确要求 OpenWrt 24.10+）才能安全启用局域网接管。"
  - q: "为什么不建议新手一上来就手动拼装复杂的 YAML 或 JSON 配置？"
    a: "YAML 对空格缩进极度敏感、JSON 严格要求括号与引号闭合，任何语法错误都会导致内核退出无法启动。新手应优先直接导入机场服务商下发的标准配置，确认稳定后再借助 Clash Verge Rev 的 Merge 覆写或可视化开关微调。"
---

# 客户端安装、配置与使用教程总中心

<AnswerSummary
  title="使用教程核心操作路线"
  answer="无论使用 Windows、macOS、Android 还是 iOS，配置网络代理客户端都遵循统一的六步标准工作流：① 确认机场是否支持第三方订阅 → ② 从官方可信渠道核对架构安装客户端 → ③ 按匹配格式导入订阅链接并核对剩余流量 → ④ 选择规则分流模式并开启系统代理或 TUN → ⑤ 检查国内直连与海外目标连通性及 DNS → ⑥ 定期备份配置并安全升级。本页提供全局路线导览，具体单步深层配置可点击跳转对应三级专题，避免重复搬运全文。"
  scope="本教程架构重点面向主流开源客户端（Clash Verge Rev、v2rayN、v2rayNG、FlClash、Hiddify、Karing、v2rayA、OpenClash）与 iOS 官方商业客户端（Shadowrocket、Stash）；若使用机场自研专属客户端，只需执行登录与节点切换即可。"
  status="Step-by-Step Guide Hub"
  verifiedAt="2026-11-26"
/>

## 一、快速上手全流程总览与使用前准备

开始安装与配置任何代理软件前，花一分钟核对下面四项准备前提，可以规避 90% 的无谓故障：

1. **核实服务商客户端支持模式**：进入 [兼容性数据库](/compatibility/) 或 [品牌详情库](/brands/) 确认你的机场是提供第三方订阅（如光速云、微风网络、一翻云、星岛梦），还是仅限官方专属客户端（如飞猫云、隐形人、SOGO 云）。如果仅限专属端，无需再研究第三方订阅导入。
2. **核实官方安装包来源与架构**：从 [官方软件下载中心](/downloads/) 跳转至 GitHub Releases 或 App Store，并先使用 [安装包架构查询工具](/tools/arch-checker) 确认芯片是 `x64`、`arm64` 还是 `arm64-v8a`，也可核对 [安全安装检查清单](/tools/install-checklist)。
3. **校准系统时间与清理旧冲突**：VMess、Trojan 及 TLS 握手严格依赖精确时间戳，确保电脑或手机已开启“自动设置时间”（误差须控制在 `90 秒` 以内），并完全退出或卸载正在占用的其他 VPN、加速器和停更老客户端。
4. **准备海外区 App Store 条件（仅 iOS/iPadOS）**：Shadowrocket、Stash、Quantumult X、Karing、Clash Mi 均未在中国大陆区 App Store 上架，iPhone/iPad 用户需提前准备好对应地区的个人账号。

## 二、客户端选型决策矩阵（按终端与订阅格式锁定）

如果你尚未决定安装哪一款软件，请直接对照下表或调用交互式 [客户端选择助手](/tools/client-selector)：

| 你的设备环境 | 机场提供的订阅格式 / 使用倾向 | 首选客户端 | 对应平台 / 详尽教程 |
|---|---|---|---|
| **Windows / macOS** | 标准 Clash / Mihomo YAML 订阅，需规则覆写与 TUN | [Clash Verge Rev](/clients/clash-verge-rev/) | [Clash Verge 使用指南](/guides/clash-verge) |
| **Windows / macOS** | 跨桌面与手机统一界面、喜欢极简交互与 WebDAV 同步 | [FlClash](/clients/flclash/) | [客户端选择指南](/guides/choose-client) |
| **Windows / macOS** | 习惯 Xray/sing-box 多核心、VLESS-Reality 节点管理 | [v2rayN](/clients/v2rayn/) | [v2rayN 使用指南](/guides/v2rayn) |
| **Android 安卓** | 轻量省电、通用节点/Base64 订阅为主、Xray 协议 | [v2rayNG](/clients/v2rayng/) | [v2rayNG 使用指南](/guides/v2rayng) |
| **Android 安卓** | Clash 策略组测速、多端体验统一 | [FlClash](/clients/flclash/) / [CMFA](/clients/clash-meta-for-android/) | [Android 客户端专题](/clients/android/) |
| **iOS / iPadOS** | 有海外区付费购买条件、追求全协议通用兼容 | [Shadowrocket](/clients/shadowrocket/) / [Stash](/clients/stash/) | [Shadowrocket 使用指南](/guides/shadowrocket) |
| **iOS / iPadOS** | 需要海外区免费合法替代客户端 | [Karing](/clients/karing/) / [Clash Mi](/clients/clash-mi/) | [iOS 客户端专题](/clients/ios/) |
| **Linux 桌面 / 服务器** | 有桌面 GUI 用 Verge Rev；无桌面主机/NAS 用浏览器控制台 | [Clash Verge Rev](/clients/clash-verge-rev/) / [v2rayA](/clients/v2raya/) | [Linux 客户端专题](/clients/linux/) |
| **OpenWrt 软路由** | 全屋局域网透明代理（严格对照 OpenWrt 版本与 fw4） | [OpenClash](/clients/openclash/) / [PassWall2](/clients/passwall2/) / [Nikki](/clients/nikki/) | [OpenWrt 专题](/clients/openwrt/) |

## 三、六大操作系统核心配置路线图（关键操作步骤）

### 1. Windows 电脑配置路线
1. 从官方 Releases 获取匹配架构的安装包（常规电脑选 `x64`），安装至常规目录；若杀毒软件误报核心进程（如 `mihomo.exe`），确认哈希后添加信任排除。
2. 登录机场面板，复制 **Clash / Mihomo 专用订阅链接**（若使用 v2rayN 则复制通用节点订阅）。
3. 在 Clash Verge Rev 的「配置 / Profiles」栏粘贴 URL 点击导入，确认列表生成配置文件并高亮选中激活。
4. 在「代理 / Proxies」中保持模式为 **`规则 (Rule)`**，点击测速图标确认有效延迟并选定目标节点。
5. 打开首页总开关「系统代理」；若遇到终端 Git、Python、WSL 或部分桌面软件未走代理，再前往设置安装 `Service Mode` 并开启 **TUN 模式**。

### 2. Android 安卓配置路线
1. 通过 GitHub Releases 核对 `arm64-v8a` APK 下载安装（避开未核实第三方应用商店及 Play 店同名 NekoBox 风险包）。
2. 进入订阅分组设置，粘贴订阅 URL 或扫码导入，手动触发一次「更新订阅」拉取节点。
3. 开启「绕过局域网及中国大陆地址」规则（v2rayNG）或确保策略组在 `Rule` 模式（FlClash / CMFA），按需勾选分应用代理白名单（如放行网银/本地应用）。
4. 点击连接并授权系统 `VPN 连接请求`；**务必进入手机系统「设置 → 电池与性能 → 电池优化」设为无限制并锁定后台任务**，防止锁屏数分钟后被杀断流。

### 3. iPhone / iPad（iOS）配置路线
1. 登录对应海外区 Apple ID，在 App Store 按准确名称与开发者核实下载 Shadowrocket（ID: `932747118`）、Stash、Karing 或 Clash Mi。
2. 在机场面板使用一键导入或手动复制订阅 URL 填入软件添加，触发更新确认节点和到期日正常显示。
3. 首次点击连接开关时，允许系统弹出「想要添加 VPN 配置」，通过面容 ID 或锁屏密码授权系统创建 `NEPacketTunnelProvider` 隧道。
4. 日常选 **`配置 / 规则`** 路由模式，避免加载过多冗余十万行规则集造成 iOS 扩展内存溢出重连。

### 4. macOS 苹果电脑配置路线
1. 先点左上角「关于本机」确认芯片是 **Apple Silicon (`arm64`)** 还是 **Intel (`x64`)**，下载对应 `.dmg` 拖入应用程序目录。
2. 如遇系统安全性提示，按官方项目指引在「系统设置 → 隐私与安全性」核实授权后打开。
3. 导入订阅并在「规则模式」下开启系统代理；如果需要命令行终端 `brew` / `curl` / Docker 走代理，可开启增强模式 / TUN 模式（首次开启需输入管理员密码授权网络扩展）。

### 5. Linux 与 OpenWrt 软路由配置概览
- **Linux 桌面/服务器**：桌面发行版选择 `.deb` / `.rpm` / `.AppImage`；无头服务器与 NAS 推荐通过 Docker 或原生包安装 [v2rayA](/clients/v2raya/)，随后用浏览器访问其 Web 面板导入通用订阅与透明代理。
- **OpenWrt 软路由**：安装前必须先执行系统检查确认内核、可用 RAM、包管理器（`opkg` 或 24.10+ 的 `apk`）及防火墙（`fw3/iptables` 或 `fw4/nftables`）。例如 [Nikki](/clients/nikki/) 明确要求 OpenWrt 24.10 及以上版本，老旧硬路由严禁硬塞大型规则库。

## 四、订阅导入、代理模式、系统代理与 TUN 核心概念

### 1. 订阅链接导入与匹配格式规范（[订阅导入全流程](/guides/subscription)）
- **Clash YAML 订阅**：包含完整的 `proxies`、`proxy-groups`、`rules` 与 `dns` 段落，适用于 Clash Verge Rev、FlClash、Clash Mi、Stash、OpenClash、Nikki。
- **Base64 / 通用节点订阅**：解码后为一系列 `vless://`、`vmess://`、`trojan://`、`ss://`、`hy2://` 单节点 URI，原生适用于 v2rayN、v2rayNG、Shadowrocket、PassWall2、v2rayA。
- **sing-box JSON**：结构化 JSON 配置文件，适用于官方 SFI/SFA/SFM、Hiddify、Karing 与 HomeProxy。

### 2. 三大代理模式区别（[分流规则原理](/guides/routing-rules)）
- **`Rule（规则模式，日常 99% 场景必选）`**：客户端逐条比对 `GeoSite / GeoIP / DOMAIN-SUFFIX / IP-CIDR / FINAL` 规则，国内服务直连本地宽带，海外与 AI 流量走对应节点策略组。
- **`Global（全局模式，仅排障临时验证）`**：除本地局域网外几乎所有流量都送往远程节点，访问国内站点变慢且白白耗费套餐流量。
- **`Direct（直连模式）`**：所有连接直接走本地物理网卡，等同关闭代理。

### 3. 系统代理 vs TUN 模式对比（[系统代理与 TUN 原理解析](/guides/tun-mode)）
- **系统代理**：仅在系统层面注册本地代理地址（如 `127.0.0.1:7897` 或 `10808`），浏览器和遵守系统设置的应用会自动接入；不读系统代理的终端工具或游戏无法被接管。
- **TUN 模式**：在系统内核/网络层虚拟出一张网卡并接管默认路由，任何应用程序发出的 TCP 与 UDP 流量都会落入内核规则引擎，适合开发者、终端命令与全系统分流；代价是略微增加 CPU/功耗并需要系统管理员权限。

### 4. DNS 防泄漏与 Fake-IP vs Redir-Host（[DNS 配置指南](/guides/dns)）
DNS 解析不仅决定能不能打开网页，还决定分流规则的准确性。`Fake-IP` 通过在 `198.18.0.0/16` 段快速返回虚拟地址极大减少海外域名等待时间，防止本地 ISP 污染；`Redir-Host` 则返回真实解析 IP，对某些依赖真实目标 IP 的内网穿透或特殊开发工具更友好。

## 五、订阅更新策略、多设备协同、配置备份与配置验证

1. **订阅更新设置**：建议设为 **12–24 小时自动更新一次**，不要手动高频连点以免触发机场 `429` 限流；每次更新前了解本地自定义修改是否直接写在了订阅原文件内（直接改原文件会在更新后被覆盖，**必须使用 Merge / Script 覆写功能**保留自定义规则，见 [Clash Verge 指南](/guides/clash-verge)）。
2. **多设备使用协同（[多设备专题](/guides/multi-device)）**：先核实套餐是否支持多端并发，再选用客户端内建加密同步（WebDAV / iCloud），严禁通过公开不加密图床或免费在线转换网站传订阅。
3. **配置备份与客户端迁移（[备份教程](/guides/backup) · [迁移指南](/guides/migration)）**：重装系统或从停更的 Clash for Windows 迁移时，不要旧目录覆盖新软件，应当在新安装的核心客户端重新拉取官方订阅，并仅迁入你手写的规则覆写脚本。
4. **配置结果验证三步法**：
   - 打开国内站点验证毫秒级直连不绕远；
   - 打开海外合规页面验证代理出站连通；
   - 在客户端「连接 / 日志」面板核实目标域名命中的策略组与节点符合预期（详见 [网络日志阅读指南](/guides/logs)）。

## 六、三级深度教程专题导航

<RelatedDocs :links="[
  { title: '客户端安全安装教程', href: '/guides/install', desc: '全平台架构校验与杀毒软件误报排查' },
  { title: '客户端选择指南', href: '/guides/choose-client', desc: '按设备、技术水平与订阅类型选择软件' },
  { title: '机场订阅导入全流程', href: '/guides/subscription', desc: 'YAML、Base64 与二维码导入常见异常处理' },
  { title: 'Clash Verge Rev 使用指南', href: '/guides/clash-verge', desc: 'Service Mode、TUN 与 Merge 覆写进阶' },
  { title: 'Shadowrocket 使用指南', href: '/guides/shadowrocket', desc: 'iOS 规则分流、按需连接与连通性设置' },
  { title: 'v2rayN 与 v2rayNG 使用指南', href: '/guides/v2rayn', desc: '2dust 多核心切换与安卓后台保活设置' },
  { title: 'Clash YAML 与 Mihomo/sing-box 文档', href: '/guides/clash-config', desc: '深入核心配置结构与字段含义' },
  { title: '遇到问题？进入故障排查中心', href: '/troubleshooting/', desc: '节点超时、订阅失败与 TUN 异常一步定位' }
]" />

## 七、常见问题（FAQ）

### 第一次使用代理客户端，完整操作顺序应该从哪一步开始？
标准五步顺序为：① 核对所选机场是否支持第三方订阅（若仅限专属客户端则直接安装官方 App）；② 在官方下载中心匹配设备与 CPU 架构安装客户端；③ 复制服务商提供的对应格式订阅链接并导入；④ 保持“规则模式”开启系统代理或 TUN；⑤ 测试本地国内直连与海外目标访问是否均正常。

### 系统代理（System Proxy）和 TUN 模式（虚拟网卡）有什么区别？必须同时开吗？
系统代理仅通过本地 HTTP/SOCKS 端口接管支持代理设置的浏览器和部分桌面程序；TUN 模式则创建虚拟网卡在系统底层接管所有应用（含终端、UWP 与游戏）以及 UDP 流量。日常浏览器办公开启系统代理即可，需要接管命令行、桌面端应用或全系统流量时再开启 TUN，两者通常无需同时冲突开启。

### 为什么导入机场订阅后在 Clash Verge Rev 里显示“解析失败”或只有几个无效节点？
常见原因包括：复制订阅链接时带入了多余空格或只复制了一半；把只适用于 v2rayNG 的 Base64 链接直接粘进了需要 Clash YAML 的客户端；或者服务商链接中包含了过老客户端（如 CFW）不识别的 VLESS/AnyTLS 字段。

### 订阅更新频率设置成多少合适？为什么不建议每分钟自动更新？
一般设置为每 12 小时或 24 小时自动更新一次即可。过于频繁请求机场订阅服务器极易触发 HTTP 429 限流或防火墙封禁，且每次更新会重置未固化的临时节点选择状态。

### 如何把特定软件（比如银行客户端、本地网盘或 ChatGPT）单独分流？
移动端（Android v2rayNG / FlClash / CMFA）可直接使用“分应用代理”白名单或黑名单；桌面端需在规则模式中使用 GeoIP/GeoSite、Rule-Provider 远程规则集，或在 Clash Verge Rev 中通过 Merge/Script 覆写规则将 OpenAI 域名指定给日本/美国策略组。

### DNS 配置里的 Fake-IP 和 Redir-Host 该怎么选？
Fake-IP 通过向客户端返回 198.18.0.0/16 保留段虚构 IP 显著降低本地 DNS 等待延迟并防范污染，是 Clash/Mihomo TUN 模式下的常用默认项；但如果你在同时运行某些内网穿透或局域网特殊服务时遇到域名解析冲突，可切换为 Redir-Host 并配合加密远程 DoH。

### 多个设备（电脑 + 手机）共用同一个订阅，如何避免配置覆盖和泄露？
先核实购买套餐是否允许对应设备数量同时在线；同步配置优先使用客户端内置的 WebDAV 或 iCloud 加密同步，切勿把带有真实订阅 Token 的链接转发到公共群聊或不受信任的第三方订阅转换站。

### 如果以前一直用 Clash for Windows，怎么把规则和订阅安全迁移到 Clash Verge Rev？
请勿直接整包复制 CFW 老旧程序目录。正确做法是安装最新的 Clash Verge Rev，在其中重新粘贴机场提供的 Clash/Mihomo 订阅链接获取原生支持的 VLESS/Hysteria2 节点，再将自己手写的自定义分流规则通过 Merge 或 Script 覆写模块迁入。

### Linux 无头服务器、NAS 和 OpenWrt 软路由的客户端配置与桌面电脑有何不同？
桌面端通过图形窗口控制代理；无头 Linux 通常采用 v2rayA 提供的 Web 控制台或 sing-box 命令行配置透明代理；OpenWrt 软路由则必须核对固件版本与 fw3/fw4 防火墙依赖（如 Nikki 明确要求 OpenWrt 24.10+）才能安全启用局域网接管。

### 为什么不建议新手一上来就手动拼装复杂的 YAML 或 JSON 配置？
YAML 对空格缩进极度敏感、JSON 严格要求括号与引号闭合，任何语法错误都会导致内核退出无法启动。新手应优先直接导入机场服务商下发的标准配置，确认稳定后再借助 Clash Verge Rev 的 Merge 覆写或可视化开关微调。
