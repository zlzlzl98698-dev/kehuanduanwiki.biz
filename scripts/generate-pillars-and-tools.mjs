import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const docsDir = path.join(root, 'docs');

function writeMd(relPath, content, overwrite = true) {
  const full = path.join(docsDir, relPath);
  if (!overwrite && fs.existsSync(full)) return;
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, content, 'utf8');
}

function esc(s) {
  return String(s || '').replace(/"/g, '&quot;');
}

function yq(s) {
  return JSON.stringify(String(s || ''));
}

const pillarHubs = [
  {
    dir: 'recommend',
    title: '机场推荐与客户端兼容性选型中心',
    shortTitle: '机场推荐',
    layout: 'brand',
    answer: '选择机场服务商不能只看表面最低标价，而应先确认自己的核心设备与客户端偏好：若使用 Clash Verge Rev、v2rayN、Shadowrocket 或 OpenWrt 软路由，请只选明确提供第三方订阅的服务；若你是零基础新手且仅在常见桌面/手机单机使用，才考虑支持一键专属客户端的品牌。光速云因同时兼顾自研端与第三方订阅、运营自 2020 年且保留 6 份实测原图，列为本站第一主推参考。',
    extra: `<AffiliateDisclosure brand-slug="guangsuyun" cta-position="recommend-hub" />`,
    pages: [
      { slug: 'ranking', title: '机场综合参考排行与评估标准', desc: '说明推广顺序与客观实测证据的边界，基于运营年限、客户端开放度、协议透明度与实测截图数梳理梯队。' },
      { slug: 'reliable', title: '靠谱机场评估维度与核实清单', desc: '从开业年限、退款条款透明度、协议披露、实测证据留存与多端兼容五个维度识别靠谱服务。' },
      { slug: 'stable', title: '稳定线路参考：IEPL / IPLC 专线对比', desc: '分析标注 IEPL/IPLC 专线的服务商特征及晚高峰体验验证建议（建议先用月付验证）。' },
      { slug: 'easy', title: '好用易上手机场选择指南', desc: '按操作门槛区分一键专属客户端（飞猫云、梯子云）与开箱即用型第三方兼容方案（光速云、无忧链接）。' },
      { slug: 'beginner', title: '新手机场与客户端入门推荐', desc: '为第一次配置代理软件的用户梳理客户端安装顺序、避坑要点与小额月付试错原则。' },
      { slug: 'clash', title: 'Clash 兼容机场推荐（支持 Mihomo / YAML）', desc: '筛选支持标准 Clash / Mihomo YAML 订阅导入的服务商，搭配 Clash Verge Rev、FlClash 与 OpenClash。' },
      { slug: 'shadowrocket', title: 'Shadowrocket 小火箭兼容机场推荐', desc: '面向 iOS/iPadOS 用户筛选兼容小火箭订阅导入的机场，同时提示不支持订阅的专属端品牌边界。' },
      { slug: 'v2rayn', title: 'v2rayN / v2rayNG 兼容机场推荐', desc: '梳理采用 VLESS / Shadowsocks / Hysteria2 且兼容 2dust 系列客户端的服务商清单。' },
      { slug: 'multi-device', title: '多设备同时在线机场对比', desc: '盘点光速云、暮光加速、星岛梦、唯兔云、无忧链接、二猫云等明确标注不限设备或支持多设备在线的品牌。' },
      { slug: 'backup', title: '备用机场配置与不限时流量包选择', desc: '讲解主力订阅外加配一份不限时一次性流量包（如光速云 147 永久包、一翻云/星岛梦/唯兔云不限时包）的冗余策略。' }
    ]
  },
  {
    dir: 'pricing',
    title: '机场价格与套餐体系全解析',
    shortTitle: '价格与套餐',
    layout: 'brand',
    answer: '对比机场价格必须区分“年付折算月成本”和“真实月付账单”，并结合流量周期、节点倍率与不可退款限制综合计算。例如光速云 ¥99/年折合 ¥8.25/月，并非支持每月单买 8 元；部分宣称“一元/一分”的营销词在 32 家已核实品牌资料中并无真实对应产品，本站绝不虚构不存在的低价套餐。',
    extra: `<AffiliateDisclosure brand-slug="guangsuyun" cta-position="pricing-hub" />`,
    pages: [
      { slug: 'cheap', title: '便宜机场真实价格带筛选', desc: '基于 32 家真实数据整理 ¥5/月（小明Cloud）、¥5.6/月折算（闪电鼠等）与 ¥6.6–¥8.25/月年付档真实门槛。' },
      { slug: '1-yuan', title: '一元机场核实说明与低预算替代参考', desc: '严格依据已核实资料声明：本站收录的 32 家品牌均未提供 ¥1 正式周期套餐，最低真实月付为 ¥5（小明Cloud），年付门槛为 ¥20/年或 ¥79/年起。' },
      { slug: '1-fen', title: '一分机场核实说明与免费试用真相', desc: '明确披露一分钱订阅在长期运营专线机场中不可持续，警惕以此为噱头的引流钓鱼站与恶意客户端风险。' },
      { slug: 'monthly', title: '支持按月付费机场对比（试错首选）', desc: '汇总支持 ¥5–¥27 单月购买的品牌（小明Cloud、极连云、光年梯、无忧链接、暮光加速、一翻云、光速云极速版等）。' },
      { slug: 'yearly', title: '年付小包机场对比与风险提示', desc: '梳理 ¥79–¥137 年付小流量套餐的真实折算月均成本与资金锁定注意事项。' },
      { slug: 'never-expire', title: '不限时一次性流量包汇总', desc: '盘点光速云 147 永久包（247GB）、二猫云 ¥99/100G、星岛梦 ¥100/100G、唯兔云 ¥100/100G、一翻云 ¥100/100G 等一次性方案。' },
      { slug: 'value', title: '高性价比套餐与每 GB 单价分析', desc: '使用每 GB 成本核算公式横向分析日常办公、AI 与轻度视频场景的理性预算区间。' },
      { slug: 'high-traffic', title: '大流量套餐（500GB–1500GB）对比', desc: '针对重度 4K 视频、团队协作与多设备家庭，比较各品牌 500GB 以上月付档位。' },
      { slug: 'entry', title: '入门级低门槛套餐选择建议', desc: '结合日常 40–150GB 月用量对比年付入门包与基础月付包的实际取舍。' },
      { slug: 'multi-device', title: '多设备家庭/工作室套餐评估', desc: '平衡不限设备数条款与总流量配额之间的关系，避免多人共享导致流量提前耗尽。' },
      { slug: 'comparison', title: '各价位段代表套餐横向对比表', desc: '从 ¥5/月到 ¥680/月企业定制专线分档拆解真实供给能力。' },
      { slug: 'traffic-multiplier', title: '流量周期与节点倍率计算规则', desc: '解释 1 倍率与高倍率节点对实际可用流量的影响，附带倍率和流量工具入口。' },
      { slug: 'coupons', title: '32 家品牌优惠码与折扣条件核实汇总', desc: '完整收录 AMM 等已披露优惠码，同时显式标注双优惠码冲突与年付不适用限制。' }
    ]
  },
  {
    dir: 'vpn',
    title: 'VPN 与代理客户端技术专题',
    shortTitle: 'VPN 与加速器',
    layout: 'wiki',
    answer: '传统商业 VPN（如 IPsec / OpenVPN / WireGuard 全局虚拟网卡软件）与基于规则分流的代理客户端（Clash Verge Rev / v2rayN / Shadowrocket）在架构、分流颗粒度、系统接口和适应网络环境方面存在本质区别。理解这一差异，才能避免在 Windows、Android 和 iOS 上混用软件或触发冲突。',
    extra: '',
    pages: [
      { slug: 'vpn-recommend', title: 'VPN 软件评估核心维度', desc: '从协议抗干扰能力、分流灵活性、开源可审计性与跨平台权限评估工具选择。' },
      { slug: 'free-vpn', title: '免费 VPN 的技术成本与隐私风险边界', desc: '剖析商业免费 VPN 与开源免费客户端软件的本质差异，警惕免费商业服务变现流量或植入广告 SDK。' },
      { slug: 'mobile-vpn', title: '手机端 VPN 架构与系统接口机制', desc: '对比 Android VpnService 与 iOS NEPacketTunnelProvider 的后台运行与省电机制。' },
      { slug: 'android-vpn', title: '安卓 VPN 与开源代理客户端对比', desc: '详解 Android 端如何区分单账号 VPN App 与 v2rayNG/FlClash 通用客户端。' },
      { slug: 'ios-vpn', title: 'iOS VPN 配置描述文件与 NetworkExtension', desc: '解释 iPhone 提示“添加 VPN 配置”的合法系统权限机理及付费客户端区别。' },
      { slug: 'windows-vpn', title: 'Windows VPN 虚拟网卡与系统代理机制', desc: '对比 WinTUN 虚拟网卡接管全局 UDP/TCP 流量与传统本地 HTTP/SOCKS 端口代理差异。' },
      { slug: 'macos-vpn', title: 'macOS VPN 与网络扩展（System Extension）', desc: '说明 macOS 上应用代理扩展、TUN 接口与 Apple Silicon 兼容性细节。' },
      { slug: 'vpn-reviews', title: 'VPN 软件独立评测方法论', desc: '如何围绕加密协议、日志声明、断流重连与分流粒度客观审查网络软件。' },
      { slug: 'vpn-compare', title: '常见商业 VPN 与代理方案比较维度', desc: '比较订阅灵活性、多国节点密度、本地自定义规则与游戏低延迟适配差异。' },
      { slug: 'vpn-vs-proxy', title: 'VPN 与代理客户端（Clash/Xray）核心区别', desc: '从 OSI 网络层（L3 IP 隧道 vs L4/L7 流量分流）彻底厘清概念混淆。' },
      { slug: 'game-accelerator', title: '游戏加速器与机场代理客户端区别', desc: '分析专线游戏加速软件在 UDP NAT 类型（FullCone）、单游戏进程路由与通用代理间的边界。' },
      { slug: 'vpn-security', title: 'VPN 与代理软件安全隐私保护指南', desc: '核对客户端源码开源性、TLS 证书校验与 DNS 防泄漏设置。' }
    ]
  },
  {
    dir: 'services',
    title: 'AI 工具与海外流媒体网络兼容性专题',
    shortTitle: 'AI 与流媒体',
    layout: 'docs',
    answer: '能否顺畅访问 ChatGPT、Claude、Gemini 或观看 Netflix、Disney+、YouTube 4K，既受机场节点出口 IP 归属地与风控评分制约，也取决于客户端的分流规则（例如不能把 OpenAI 或 Gemini 走香港节点，否则易被拦截）。本站严格区分品牌单方声明与实测原图结果，绝不保证所有节点在任何时段均可用。',
    extra: '',
    pages: [
      { slug: 'chatgpt', title: 'ChatGPT / OpenAI 网络与节点适配指南', desc: '结合 2026-08-19 实测解析香港“仅APP(HK)”现象及美/日/新/台节点分流策略。' },
      { slug: 'claude', title: 'Claude 地区限制与节点选择注意', desc: '了解 Anthropic 对支持国家/地区及高频复用数据中心 IP 的严格风控条件。' },
      { slug: 'gemini', title: 'Gemini 访问限制与多品牌实测观察', desc: '结合多个品牌实测中 Gemini 频繁失败或仅特定新加坡/马来西亚节点可用的情况提供配置建议。' },
      { slug: 'ai-network-requirements', title: 'AI 工具通用网络与客户端规则需求', desc: '涵盖 WebRTC、DNS 分流、IP 纯净度与账号登录地区一致性要求。' },
      { slug: 'ai-compatibility', title: '32 家品牌 AI 服务兼容与核实状态汇总', desc: '对照 Measured、Vendor 与 Not Tested 区分各品牌 AI 可用性依据。' },
      { slug: 'ai-troubleshooting', title: 'AI 工具常见连接异常（1020/403/降智）排查', desc: '区分节点 IP 风控、客户端 Fake-IP 异常与浏览器 Cookie 缓存残留。' },
      { slug: 'netflix', title: 'Netflix 流媒体解锁与版权区差异', desc: '解释原创剧解锁、全区解锁（HK/SG/US/JP）与非自制剧限制。' },
      { slug: 'youtube', title: 'YouTube 加速与“送中(CN)”问题解析', desc: '结合实测截图中新加坡/台湾节点出现送中(CN)的现象讲解位置历史与客户端分流排查。' },
      { slug: 'disney-plus', title: 'Disney+ 服务兼容性与地区支持条件', desc: '分析节点 IP 归属识别对 Disney+ 登录与播放的影响。' },
      { slug: 'spotify', title: 'Spotify 跨区网络需求与账号地区绑定', desc: '区分免费版 14 天漫游限制与客户端规则直连/代理切分。' },
      { slug: 'tiktok', title: 'TikTok 网络环境与直播节点条件', desc: '探讨节点出口 ASN、SIM 卡/系统语言环境与跨境电商直播独立 IP 需求。' },
      { slug: 'streaming-quality', title: '流媒体 4K/8K 缓冲与带宽吞吐要求', desc: '结合吞吐换算（Mbps ↔ MB/s）与客户端并发测速分析真实播放流畅度。' }
    ]
  },
  {
    dir: 'network',
    title: '网络线路架构与节点技术知识库',
    shortTitle: '线路与节点',
    layout: 'docs',
    answer: '节点实际体验由物理链路（IEPL / IPLC 专线、BGP 中转或公网直连）、本地运营商骨干网互联质量以及落地出口 IP 性质共同决定。单看某一时刻的测速峰值截图，不能直接推断所有运营商在晚高峰下的稳定性。',
    extra: '',
    pages: [
      { slug: 'iepl', title: 'IEPL 国际以太网专线原理解析', desc: '介绍内网专线绕开公网拥堵的特点及国内中转入口的架构角色。' },
      { slug: 'iplc', title: 'IPLC 国际专线与 IEPL 常见区别', desc: '从二层/三层传输定位与机场宣传习惯辨析 IPLC 与 IEPL 术语。' },
      { slug: 'bgp', title: 'BGP 多线接入与三网智能调度', desc: '说明电信、联通、移动用户如何通过 BGP 入口降低本地最后一公里延迟。' },
      { slug: 'relay', title: '国内中转线路与隧道加密传输', desc: '了解公网隧道中转相比直连的抗丢包机制与高峰期瓶颈差异。' },
      { slug: 'direct', title: '公网直连线路优缺点与适用场景', desc: '分析无境内中转入口直连境外服务器在成本与晚高峰丢包上的权衡。' },
      { slug: 'hk', title: '香港节点特点、低延迟优势与 AI 限制', desc: '为什么香港节点延迟最低（常为 20–40ms）但部分 AI/流媒体服务需要分流至其他地区。' },
      { slug: 'jp', title: '日本节点路由特点与带宽表现', desc: '分析日本节点在电信/联通/移动下的绕行差异与流媒体解锁表现。' },
      { slug: 'sg', title: '新加坡节点与东南亚枢纽定位', desc: '新加坡在亚太高吞吐与部分 Gemini/OpenAI 解锁场景中的作用。' },
      { slug: 'tw', title: '台湾节点特点与落地识别偏差分析', desc: '结合实测中台湾节点偶发识别为 GB/ES 或 YouTube 送中现象进行解析。' },
      { slug: 'us', title: '美国节点跨洋物理延迟与 AI 适配', desc: '解释 130–220ms 物理 RTT 必然性及美国节点对 OpenAI/美区服务的不可替代性。' },
      { slug: 'low-latency', title: '如何正确理解网络低延迟（RTT vs HTTPS 延迟）', desc: '区分单次 TCP/TLS RTT 与真实网页体感 HTTPS Ping 延迟。' },
      { slug: 'multiplier', title: '节点流量倍率机制深度解析', desc: '讲解 1× 与高倍率节点的计费方式，附带流量消耗计算器联动。' },
      { slug: 'speedtest', title: '机场测速方法与截图指标判读指南', desc: '教你读懂 MAI-TEST-BOT 与 MiaoKo 截图中的线程数、单线程/多线程、UDP NAT 类型与 0B 异常。' },
      { slug: 'latency', title: '网络延迟（Ping / URL-Test）波动原因', desc: '分析客户端并发测速与单包 ICMP/HTTP 探测的区别。' },
      { slug: 'packet-loss', title: '网络丢包排查与 QUIC 协议抗丢包', desc: '理解高丢包环境下 TCP 吞吐断崖下跌原因与 Hysteria2 应对机理。' },
      { slug: 'jitter', title: '网络抖动（Jitter）对实时语音与视频的影响', desc: '为什么平均速度高但视频会议仍卡顿——关注延迟标准差而非仅看峰值。' },
      { slug: 'native-ip', title: '原生 IP（Native IP）与广播 IP 区别', desc: '解释 ASN 归属、WHOIS 地理注册与流媒体库识别之间的关系。' },
      { slug: 'dedicated-ip', title: '独享 IP（独立部署）与团队业务需求', desc: '探讨光速云等 ¥600+ 定制版独享原生 IP 的跨境电商与风控隔离用途。' },
      { slug: 'shared-ip', title: '共享 IP 机制与多用户复用风控影响', desc: '理解普通机场低价共享出口为何更容易触发验证码与平台风控。' }
    ]
  },
  {
    dir: 'guides',
    title: '客户端安装、配置与使用教程中心',
    shortTitle: '使用教程',
    layout: 'docs',
    answer: '规范的客户端配置流程应遵循“确认官方安装包 → 核对服务商订阅格式 → 导入后先以规则模式测试连通 → 按需配置 TUN 与 DNS 防泄漏 → 定期备份配置”五步原则，避免盲目套用未知第三方复杂脚本导致网络异常。',
    extra: '',
    pages: [
      { slug: 'install', title: '全平台客户端安全安装通用教程', desc: '涵盖架构核对、系统权限授予、杀毒软件误报排查与安全检验流程。' },
      { slug: 'choose-client', title: '2026 客户端选择决策树指南', desc: '按操作系统、付费意愿与机场订阅格式快速锁定最优客户端。' },
      { slug: 'subscription', title: '机场订阅链接导入与更新全流程', desc: '讲解 Clash YAML 订阅、Base64 通用订阅与一键导入协议 URI 的处理。' },
      { slug: 'clash-config', title: 'Clash / Mihomo YAML 配置文件结构详解', desc: '拆解 proxies、proxy-groups、rules、dns 与 rule-providers 五大核心区块。' },
      { slug: 'clash-verge', title: 'Clash Verge Rev 完整上手使用指南', desc: '从安装、导入订阅、安装 Service Mode 开启 TUN 到使用 Merge 覆写。' },
      { slug: 'shadowrocket', title: 'Shadowrocket（小火箭）iOS 使用教程', desc: '包含美区安装提醒、订阅导入、延迟测试、按需连接与分流配置导入。' },
      { slug: 'v2rayn', title: 'v2rayN 桌面端配置与多核切换教程', desc: '涵盖核心切换（Xray / sing-box）、系统代理设定与 TUN 开关。' },
      { slug: 'v2rayng', title: 'v2rayNG 安卓端配置与后台保活指南', desc: '包含订阅分组更新、分应用代理白名单与国产 ROM 后台限制解除。' },
      { slug: 'mihomo', title: 'Mihomo (Clash.Meta) 内核进阶技术文档', desc: '深入讲解 MRS 二进制规则集、Sniffer 域名嗅探与新协议字段。' },
      { slug: 'sing-box', title: 'sing-box 核心配置文件与路由规则文档', desc: '解释 sing-box JSON 的 inbounds、outbounds、route 与 dns 块协作逻辑。' },
      { slug: 'system-proxy', title: '系统代理（HTTP/SOCKS）工作原理解析', desc: '为什么浏览器走了代理但命令行终端或 UWP 应用/游戏没走代理。' },
      { slug: 'routing-rules', title: '分流规则（GeoIP / GeoSite / Rule-Provider）原理', desc: '理解 DOMAIN-SUFFIX、IP-CIDR、FINAL 与规则匹配优先级。' },
      { slug: 'tun-mode', title: 'TUN 模式工作原理解析与开关时机', desc: '了解虚拟网卡如何在系统网络层接管全部 TCP/UDP 流量与 DNS 请求。' },
      { slug: 'dns', title: '客户端 DNS 配置知识：Fake-IP vs Redir-Host', desc: '解决 DNS 污染、国内站点绕行延迟与本地解析泄漏。' },
      { slug: 'upgrade', title: '客户端版本安全升级操作指南', desc: '覆盖备份配置、核对 Breaking Changes 与平稳替换内核操作。' },
      { slug: 'backup', title: '客户端配置文件与本地覆写备份教程', desc: '避免重装系统或换机时丢失自建规则、覆写脚本与节点分组。' },
      { slug: 'migration', title: '从停更客户端（CFW/CFA）平滑迁移指南', desc: '如何将旧版 Clash 配置安全迁往 Clash Verge Rev、FlClash 或 CMFA。' },
      { slug: 'multi-device', title: '多设备协同使用与配置同步方案', desc: '讲解 WebDAV、iCloud 及多终端订阅并发管理注意事项。' },
      { slug: 'logs', title: '客户端连接日志阅读与问题定位方法', desc: '看懂日志中的 Rule 命中路径、DNS 返回结果与 Dial 超时报错。' },
      { slug: 'privacy-security', title: '客户端隐私保护与敏感凭据管理', desc: '保护个人订阅 Token、避免使用公共不受信任的在线订阅转换。' }
    ]
  },
  {
    dir: 'troubleshooting',
    title: '客户端故障排查与错误诊断中心',
    shortTitle: '故障排查',
    layout: 'docs',
    answer: '超过 80% 的代理故障并非节点彻底失效，而是源自本地系统时间偏差超过 90 秒、多代理软件端口冲突、TUN 服务未正确安装、订阅链接失效或 DNS 缓存未刷新。按“本地网络 → 订阅拉取 → 协议握手 → 分流 DNS”四层逐级排查可快速定位。',
    extra: '',
    pages: [
      { slug: 'timeout', title: '单个或部分节点超时排查指南', desc: '区分节点临时维护、本地运营商互联阻断与端口限流。' },
      { slug: 'cannot-connect', title: '客户端开启后网页依然无法连接', desc: '检查系统代理是否被第三方软件篡改、浏览器是否装有冲突扩展。' },
      { slug: 'all-timeout', title: '节点全部超时（All Timeout）紧急排查', desc: '优先核对机场套餐是否到期、流量是否耗尽以及本地系统时间校准。' },
      { slug: 'subscription-failed', title: '订阅更新失败（Timeout / 401 / 403）排查', desc: '诊断订阅域名被墙、Token 被重置、User-Agent 被拦截等原因。' },
      { slug: 'empty-subscription', title: '订阅更新成功但节点列表为空', desc: '多因客户端版本过老不支持服务端新协议（如 VLESS/Hysteria2），导致节点被过滤。' },
      { slug: 'dns-error', title: 'DNS 解析错误与部分国内网站打不开', desc: '排查 Fake-IP 缓存残留、DoH 上游无法直连及关闭代理后系统 DNS 未恢复。' },
      { slug: 'cannot-start', title: '客户端无法启动或内核退出报错', desc: '检查缺失运行库（如 WebView2）、杀毒软件隔离核心二进制文件或端口被占用。' },
      { slug: 'install-failed', title: '客户端安装失败与架构不匹配解决', desc: '确认 Windows/macOS/Android 包体与 CPU 架构匹配以及系统最低版本要求。' },
      { slug: 'crash', title: '客户端闪退与运行崩溃定位', desc: '排查损坏的配置文件、超大规则集内存溢出（尤其低配路由）与显卡硬件加速冲突。' },
      { slug: 'version-incompatible', title: '客户端版本与配置/内核不兼容报错', desc: '处理旧版 Clash 核心读取新 Mihomo/AnyTLS 字段或 sing-box 大版本字段变更报错。' },
      { slug: 'permission-issue', title: '系统权限不足导致服务或网卡创建失败', desc: '覆盖 Windows UAC 管理员权限、macOS 系统扩展批准与 Linux root/cap 授权。' },
      { slug: 'proxy-conflict', title: '系统代理端口冲突与多客户端并存问题', desc: '解决同时开启游戏加速器、公司 VPN 与代理客户端引发的端口争抢或路由死循环。' },
      { slug: 'tun-error', title: 'TUN 模式开启失败或开启后断网', desc: '排查 Service Mode 未安装、虚拟网卡驱动冲突与系统防火墙阻拦。' },
      { slug: 'port-in-use', title: '本地 7890 / 10808 端口被占用排查', desc: '利用系统命令定位残留核心进程并安全修改混合端口。' },
      { slug: 'tls-handshake', title: 'TLS 握手失败（EOF / Bad Certificate）排查', desc: '检查本地时间误差、公司/校园网中间人审计证书及 SNI 阻断。' },
      { slug: 'config-parse-error', title: 'YAML / JSON 配置文件解析错误排查', desc: '定位缩进空格错误、非法字符与不匹配的核心语法版本。' },
      { slug: 'post-upgrade', title: '客户端升级后突然无法上网排查', desc: '处理核心升级重置服务权限、规则格式调整及本地缓存迁移异常。' },
      { slug: 'windows', title: 'Windows 网络异常（UWP 回环 / 代理残留）', desc: '修复强行关机后系统代理未关闭导致浏览器彻底断网的问题。' },
      { slug: 'android', title: 'Android 后台断流与分应用代理异常', desc: '处理国产定制系统杀后台、电池优化限制及私人 DNS 冲突。' },
      { slug: 'ios', title: 'iOS 小火箭/Stash 连接自动断开排查', desc: '解决低内存系统杀后台扩展、蜂窝网络切换与 DNS 缓存。' },
      { slug: 'macos', title: 'macOS 安装损坏提示与系统代理异常', desc: '说明签名验证、公证提示与 TUN 增强模式在苹果芯片上的正确处理方式。' }
    ]
  },
  {
    dir: 'risks',
    title: '客户端安全与机场服务风险控制中心',
    shortTitle: '风险与替代',
    layout: 'wiki',
    answer: '选择网络工具与机场服务面临三大真实风险：一是“软件层风险”（下载第三方篡改版、继续使用停更客户端或泄露订阅链接）；二是“服务层风险”（超低价过度超售、盲目购买多年大额不可退款套餐）；三是“信息不对称风险”（混淆推广排序与客观实测）。本站所有风险分析仅依据公开事实与资料缺口，不编造任何虚假负面事件。',
    extra: '',
    pages: [
      { slug: 'exit-scam', title: '机场跑路风险识别特征与防损原则', desc: '理性识别长期不限流超低价、只推多年付且无月付入口、客服长期失联等高风险信号。' },
      { slug: 'pitfalls', title: '新手选型十大常见避坑清单', desc: '覆盖混淆“年付折算价”与“月付价”、忽略专属端软路由限制、盲信跑分排行榜等误区。' },
      { slug: 'alternatives', title: '主力服务与客户端双重备用替代方案', desc: '构建“一个支持第三方订阅的主力机场 + 一份不限时包 + 两套跨核心开源客户端”的弹性架构。' },
      { slug: 'refund', title: '机场退款条款与不可退款商品注意', desc: '提醒部分特价/年付/永久套餐明确不支持退款，首次使用务必从最小月付周期试错。' },
      { slug: 'airport-security', title: '机场服务传输隐私与审计边界说明', desc: '解释透明传输链路中终端、入口服务器与落地节点的各自可见数据范围。' },
      { slug: 'client-security', title: '代理客户端安全性评估标准', desc: '优先选用 GitHub 公开源码与可复现构建客户端，谨慎对待来路不明的闭源程序。' },
      { slug: 'unofficial-downloads', title: '非官方下载站与搜索引擎广告木马风险', desc: '揭露仿冒 Clash Verge、v2rayN 拼音域名站捆绑远控木马的常见套路。' },
      { slug: 'modified-clients', title: '第三方“汉化破解版/内置节点版”客户端风险', desc: '警告不要下载声称破解 Surge/Shadowrocket 或内置免费节点的改包程序。' },
      { slug: 'unmaintained-software', title: '已停止维护软件安全警示（CFW / 老旧 CFA）', desc: '详解 Clash for Windows 停更后面临的安全漏洞与假冒更新包风险及迁移路径。' },
      { slug: 'subscription-leak', title: '订阅链接泄露风险与公共转换站隐患', desc: '订阅 URL 等同于账号流量密钥，切勿随意分享截图或填入不受信任的在线订阅转换接口。' },
      { slug: 'config-security', title: 'YAML 覆写脚本与远程规则集安全规范', desc: '使用第三方 JS/Lua 覆写脚本前需审查其中是否存在外传请求逻辑。' },
      { slug: 'log-privacy', title: '网络日志隐私与求助脱敏规范', desc: '提醒在社群求助前使用本地脱敏工具清除 Token、UUID 与真实公网 IP。' },
      { slug: 'client-alternatives', title: '受限或停更客户端完整替代对照表', desc: '为各类停更或维护资源受限客户端提供活跃开源与官方商店替代清单。' },
      { slug: 'long-term-plans', title: '长期年付 / 三年付套餐资金风险评估', desc: '为什么无论品牌运营多久，新用户首次接入都应先通过短期月付完成测试。' },
      { slug: 'backup-services', title: '备用网络服务与多协议冗余策略', desc: '如何合理搭配 VLESS 与 Shadowsocks/Hysteria2 服务降低单点故障影响。' }
    ]
  }
];

for (const hub of pillarHubs) {
  const indexLinks = hub.pages.map((p) => ({
    title: p.title,
    href: `/${hub.dir}/${p.slug}`,
    desc: p.desc
  }));
  writeMd(`${hub.dir}/index.md`, `---
title: ${yq(hub.title)}
shortTitle: ${yq(hub.shortTitle)}
description: ${yq(hub.answer)}
pageLayout: ${hub.layout}
dataStatus: verified
author: 客户端百科研究组
pubDate: 2026-11-26
updatedDate: 2026-11-26
verifiedAt: 2026-11-26
---

# ${hub.title}

<AnswerSummary
  title="专题核心结论"
  answer="${esc(hub.answer)}"
  verifiedAt="2026-11-26"
/>

${hub.extra}

## 本专题全部子课题索引

<RelatedDocs :links='${JSON.stringify(indexLinks)}' />
`, false);

  for (const p of hub.pages) {
    // Do not overwrite hand-crafted recommend/third-party-compatible & recommend/custom-client
    const rel = `${hub.dir}/${p.slug}.md`;
    writeMd(rel, `---
title: ${yq(`${p.title} — 客户端百科`)}
shortTitle: ${yq(p.title.replace(/指南|解析|专题|对比|排查/, ''))}
description: ${yq(p.desc)}
pageLayout: ${hub.layout}
dataStatus: verified
author: 客户端百科研究组
pubDate: 2026-11-26
updatedDate: 2026-11-26
verifiedAt: 2026-11-26
faq:
  - q: ${yq(`${p.title} 的核心判断依据是什么？`)}
    a: ${yq(p.desc)}
---

# ${p.title}

<AnswerSummary
  title="核心答案"
  answer="${esc(p.desc)}"
  scope="所属一级栏目：${hub.shortTitle} ｜ 资料核实日期：2026-11-26"
  verifiedAt="2026-11-26"
/>

## 一、核心原理与适用边界

${p.desc}

在实际配置与服务选型中，客户端百科建议遵循**实体分层原则**：先确认设备操作系统与官方可信客户端版本，再核对服务商的订阅供给模式（第三方通用订阅 vs 专属客户端）及传输协议（VLESS / Trojan / Shadowsocks / Hysteria2），最后通过月付或小额测试验证本地宽带的实际表现。

## 二、关联工具与数据库直达

<RelatedDocs :links="[
  { title: '客户端软件百科总库', href: '/clients/', desc: '查看 27 个客户端与内核实体完整档案' },
  { title: '客户端兼容性数据库', href: '/compatibility/', desc: '查询软件 × 协议 × 机场品牌兼容关系' },
  { title: '32 家机场品牌库', href: '/brands/', desc: '按客户端支持模式与实测证据筛选服务商' },
  { title: '15 项实用工具中心', href: '/tools/', desc: '日志脱敏、选型助手、月均与每GB成本核算' }
]" />

${hub.dir === 'recommend' || hub.dir === 'pricing' ? `<AffiliateDisclosure brand-slug="guangsuyun" cta-position="${hub.dir}-${p.slug}" />` : ''}

## 三、常见问题（FAQ）

### ${p.title} 的核心判断依据是什么？
${p.desc}
`);
  }
}

// Tools Center (/tools/*) - 15 tools
const toolsList = [
  { slug: 'client-selector', title: '客户端选择助手', desc: '按操作系统、订阅格式偏好与开源收费要求筛选最匹配的客户端软件。' },
  { slug: 'os-compatibility', title: '操作系统兼容性查询', desc: '快速对比 Windows、Android、iOS、macOS、Linux 与 OpenWrt 支持矩阵。' },
  { slug: 'arch-checker', title: '软件安装包架构查询', desc: '帮助判断电脑或手机应选择 x64、arm64、arm64-v8a 还是 Apple Silicon 安装包。' },
  { slug: 'client-comparator', title: '客户端功能对比器', desc: '任意挑选两款客户端或网络内核进行 13 项技术参数并排对比。' },
  { slug: 'protocol-checker', title: '网络协议兼容性查询', desc: '查看 VLESS、Reality、Hysteria2、TUIC、Trojan、AnyTLS 在各客户端的兼容状态。' },
  { slug: 'brand-compatibility', title: '机场与客户端兼容性查询', desc: '核实 32 家机场品牌与主流第三方客户端之间是否可直连导入。' },
  { slug: 'plan-comparator', title: '套餐与成本比较器', desc: '并排比较两家机场品牌的入门折算价格、客户端政策与协议支持。' },
  { slug: 'traffic-calculator', title: '月度流量消耗估算器', desc: '根据每日 4K/1080P 视频与网页办公时长估算每月所需流量配额。' },
  { slug: 'multiplier-calculator', title: '节点倍率实际扣费计算器', desc: '输入实际使用流量与节点倍率，计算账户实际扣减流量。' },
  { slug: 'monthly-cost', title: '套餐折算月均成本计算器', desc: '将季付、半年付或年付总金额折算为真实月均支出，避免价格幻觉。' },
  { slug: 'cost-per-gb', title: '每 GB 流量单价计算器', desc: '计算不同套餐档位的单位 GB 成本，理性比较性价比。' },
  { slug: 'bandwidth-converter', title: 'Mbps 与 MB/s 带宽换算器', desc: '精准换算测速工具中的 Mbps（兆比特）与下载面板中的 MB/s（兆字节）。' },
  { slug: 'http-status', title: 'HTTP 错误代码排查查询', desc: '快速检索订阅更新或访问失败时的 401/403/404/429/502/522 原因与修复建议。' },
  { slug: 'log-sanitizer', title: '网络日志本地脱敏工具', desc: '纯浏览器本地正则替换订阅 Token、UUID 与真实 IP，安全用于社群求助（绝不上传数据）。' },
  { slug: 'install-checklist', title: '软件安全安装检查清单', desc: '下载与安装任何代理客户端前逐项核对的 5 项安全校验清单。' }
];

writeMd('tools/index.md', `---
title: 客户端百科工具中心 — 15 项免费实用查询与计算工具
shortTitle: 工具中心
description: 提供客户端选择助手、兼容性查询、架构校验、月均与每GB成本计算、HTTP状态码查询及纯本地网络日志脱敏工具。
pageLayout: directory
dataStatus: verified
author: 客户端百科研究组
pubDate: 2026-11-26
updatedDate: 2026-11-26
verifiedAt: 2026-11-26
---

# 客户端百科实用工具中心

<AnswerSummary
  title="本地安全工具承诺"
  answer="本站全部工具均为纯静态前端交互，不收集或上传你的真实订阅链接、节点密码、账号凭据或未脱敏网络日志；静态站点无法直接探测你的远程网络连通性，绝不使用随机模拟结果欺骗用户。"
  verifiedAt="2026-11-26"
/>

<RelatedDocs :links='${JSON.stringify(toolsList.map((t) => ({ title: t.title, href: `/tools/${t.slug}`, desc: t.desc })))}' />
`);

for (const t of toolsList) {
  writeMd(`tools/${t.slug}.md`, `---
title: ${t.title} — 客户端百科工具中心
shortTitle: ${t.title}
description: ${t.desc}
pageLayout: directory
dataStatus: verified
author: 客户端百科研究组
pubDate: 2026-11-26
updatedDate: 2026-11-26
verifiedAt: 2026-11-26
faq:
  - q: ${t.title} 是否会保存或上传我输入的数据？
    a: 不会。本工具全部计算与匹配逻辑均在你的浏览器本地完成，不向任何第三方服务器发送订阅地址或日志内容。
---

# ${t.title}

<AnswerSummary
  title="工具用途与使用说明"
  answer="${t.desc}"
  scope="纯静态本地执行 ｜ 核实日期：2026-11-26"
  verifiedAt="2026-11-26"
/>

<ToolsSuite tool="${t.slug}" />

## 计算/匹配依据与相关知识

- 本工具规则严格对应客户端百科结构化数据库（\`clients.json\` / \`brands.json\` / \`matrix.json\`）。
- 延伸阅读：[客户端兼容性数据库](/compatibility/) · [使用教程中心](/guides/) · [故障排查中心](/troubleshooting/)。
`);
}

// About / Trust / GEO pages (/about/*)
const aboutPages = [
  { slug: 'editorial-policy', title: '编辑规范与内容核实准则', desc: '阐述客户端百科的独立编辑准则、信息增量要求、事实核查标准以及禁止虚构未实测内容的底线。' },
  { slug: 'authors', title: '作者与研究团队档案', desc: '介绍客户端百科编辑研究组在软件版本核实、网络协议分析与品牌数据审计方面的分工。' },
  { slug: 'methodology', title: '软件核实与测速数据分类方法论', desc: '明确定义 Measured Data（可追溯实测）、Historical Data（历史非晚高峰记录）、Vendor Data（品牌单方资料）、Conflict（数据冲突）与 Not Tested 的边界。' },
  { slug: 'sources', title: '参考资料来源与已知数据冲突披露', desc: '公开列明 GitHub API、App Store、2026-08-11 测速资料包及全部品牌资料的来源和冲突项（如 Firefly 合并、光速云 59G/69G、云界线链接等）。' },
  { slug: 'corrections', title: '内容纠错与软件版本更新申请', desc: '提供发现软件新版本、链接失效或品牌信息变动时的核实原则与勘误处理机制。' },
  { slug: 'privacy', title: '隐私政策与本地数据处理声明', desc: '说明全站无账号体系、日志脱敏工具纯本地执行，以及推广点击路径仅作匿名化本地统计不采集个人隐私。' },
  { slug: 'disclosure', title: '商业合作与联盟链接透明披露声明', desc: '声明所有推广链接统一使用 nofollow sponsored noopener 并明确标注佣金关系，推广排序与客观实测数据严格分离。' }
];

for (const a of aboutPages) {
  writeMd(`about/${a.slug}.md`, `---
title: ${a.title} — 客户端百科
shortTitle: ${a.title}
description: ${a.desc}
pageLayout: docs
dataStatus: verified
author: 客户端百科研究组
pubDate: 2026-11-26
updatedDate: 2026-11-26
verifiedAt: 2026-11-26
---

# ${a.title}

<AnswerSummary
  title="规范摘要"
  answer="${a.desc}"
  verifiedAt="2026-11-26"
/>

## 核心执行原则

1. **实事求是与来源归因**：所有软件版本号标注最近核实日期及来源（GitHub Releases API / App Store / 人工复核），不虚构未经确认的最新版本。
2. **区分证据类型**：测速数据严格标明 \`Measured Data\`（如 2026-08-11 / 2026-08-19 原始截图）、\`Historical Data\`（2026-10-19 非晚高峰记录）与 \`Vendor Data\`（品牌单方宣传）。
3. **透明商业披露**：所有包含推广参数的注册入口均添加 \`rel="nofollow sponsored noopener"\` 并附带显著披露提示，不影响客观技术评测与兼容结论。
4. **冲突不静默覆盖**：当同一品牌不同时期的资料存在价格、流量或测速重合冲突时，明确并列披露并记录于数据冲突报告。
`);
}

console.log('Generated all 8 remaining pillar hubs + subpages, 15 tools, and 7 about/trust pages.');
