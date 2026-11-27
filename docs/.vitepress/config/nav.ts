export interface NavSubItem {
  text: string;
  link: string;
  desc?: string;
}

export interface NavPillar {
  text: string;
  link: string;
  activeMatch: string;
  badge?: string;
  items: NavSubItem[];
}

export const navPillars: NavPillar[] = [
  {
    text: '客户端软件',
    link: '/clients/',
    activeMatch: '^/(clients|downloads|versions|compatibility|compare|cores|protocols)/',
    badge: '核心库',
    items: [
      { text: '全部客户端百科总库', link: '/clients/', desc: '27 个软件与核心实体档案' },
      { text: '官方软件下载中心', link: '/downloads/', desc: 'GitHub Releases 与 App Store 官方来源' },
      { text: '软件版本更新库', link: '/versions/', desc: '已核实版本号、发布日志与同步记录' },
      { text: '客户端兼容性数据库', link: '/compatibility/', desc: '系统 × 协议 × 功能 × 品牌四维查询' },
      { text: '客户端深度对比中心', link: '/compare/clients/', desc: 'Clash Verge Rev / v2rayN / Shadowrocket 等对比' },
      { text: 'Windows 客户端专题', link: '/clients/windows/' },
      { text: 'Android 客户端专题', link: '/clients/android/' },
      { text: 'iOS / iPadOS 客户端专题', link: '/clients/ios/' },
      { text: 'macOS 客户端专题', link: '/clients/macos/' },
      { text: 'Linux 客户端专题', link: '/clients/linux/' },
      { text: 'OpenWrt 软路由专题', link: '/clients/openwrt/' },
      { text: '网络内核（Mihomo / sing-box）', link: '/cores/mihomo' }
    ]
  },
  {
    text: '机场推荐',
    link: '/recommend/',
    activeMatch: '^/recommend/',
    items: [
      { text: '机场推荐总览', link: '/recommend/' },
      { text: '机场综合排行（按资料维度）', link: '/recommend/ranking' },
      { text: '靠谱与稳定机场', link: '/recommend/reliable' },
      { text: '稳定低波动线路参考', link: '/recommend/stable' },
      { text: '好用易上手机场', link: '/recommend/easy' },
      { text: '新手入门机场推荐', link: '/recommend/beginner' },
      { text: '支持第三方客户端机场', link: '/recommend/third-party-compatible/' },
      { text: '提供专属客户端机场', link: '/recommend/custom-client/' },
      { text: 'Clash 兼容机场', link: '/recommend/clash' },
      { text: 'Shadowrocket 兼容机场', link: '/recommend/shadowrocket' },
      { text: 'v2rayN 兼容机场', link: '/recommend/v2rayn' },
      { text: '多设备同时在线机场', link: '/recommend/multi-device' },
      { text: '备用机场选择思路', link: '/recommend/backup' }
    ]
  },
  {
    text: '价格与套餐',
    link: '/pricing/',
    activeMatch: '^/pricing/',
    items: [
      { text: '价格与套餐总览', link: '/pricing/' },
      { text: '便宜机场筛选', link: '/pricing/cheap' },
      { text: '一元机场核实说明', link: '/pricing/1-yuan' },
      { text: '一分机场核实说明', link: '/pricing/1-fen' },
      { text: '月付机场方案', link: '/pricing/monthly' },
      { text: '年付机场方案', link: '/pricing/yearly' },
      { text: '不限时一次性流量包', link: '/pricing/never-expire' },
      { text: '高性价比套餐对比', link: '/pricing/value' },
      { text: '大流量套餐（500GB+）', link: '/pricing/high-traffic' },
      { text: '入门低门槛套餐', link: '/pricing/entry' },
      { text: '多设备家庭/团队套餐', link: '/pricing/multi-device' },
      { text: '套餐价格横向比较', link: '/pricing/comparison' },
      { text: '流量与倍率计算规则', link: '/pricing/traffic-multiplier' },
      { text: '优惠码与折扣核实汇总', link: '/pricing/coupons' }
    ]
  },
  {
    text: '机场品牌',
    link: '/brands/',
    activeMatch: '^/brands/',
    items: [
      { text: '32 家机场品牌数据库', link: '/brands/' },
      { text: '机场品牌横向对比中心', link: '/compare/brands/', desc: '同口径双品牌对比：光速云 vs 飞猫云/二猫云、专属 vs 第三方' },
      { text: '光速云旗舰专题（第一主推）', link: '/brands/guangsuyun', desc: '2020年运营 · IEPL/VLESS · 双端兼容' },
      { text: '光速云客户端适配专题', link: '/brands/guangsuyun-clients' },
      { text: '暮光加速评测档案', link: '/brands/muguang' },
      { text: '飞猫云评测档案', link: '/brands/feimao' },
      { text: '微风网络评测档案', link: '/brands/weifeng' },
      { text: '大佬云评测档案', link: '/brands/dalaoyun' },
      { text: '星岛梦评测档案', link: '/brands/xingdaomeng' },
      { text: '隐形人评测档案', link: '/brands/yinxingren' },
      { text: '小明Cloud评测档案', link: '/brands/xiaoming' },
      { text: '无忧链接评测档案', link: '/brands/wuyou' },
      { text: '唯兔云评测档案', link: '/brands/weitu' },
      { text: 'Firefly（萤火虫）档案', link: '/brands/firefly' },
      { text: '历史资料品牌归档说明', link: '/brands/archive' }
    ]
  },
  {
    text: 'VPN 与加速器',
    link: '/vpn/',
    activeMatch: '^/vpn/',
    items: [
      { text: 'VPN 与代理专题总览', link: '/vpn/' },
      { text: 'VPN 推荐评估标准', link: '/vpn/vpn-recommend' },
      { text: '免费 VPN 风险与边界', link: '/vpn/free-vpn' },
      { text: '手机 VPN 架构比较', link: '/vpn/mobile-vpn' },
      { text: '安卓 VPN 与代理端', link: '/vpn/android-vpn' },
      { text: 'iOS VPN 与 NetworkExtension', link: '/vpn/ios-vpn' },
      { text: 'Windows VPN 虚拟网卡', link: '/vpn/windows-vpn' },
      { text: 'macOS VPN 与网络扩展', link: '/vpn/macos-vpn' },
      { text: 'VPN 软件独立评测框架', link: '/vpn/vpn-reviews' },
      { text: 'VPN 软件比较维度', link: '/vpn/vpn-compare' },
      { text: 'VPN 与代理客户端核心区别', link: '/vpn/vpn-vs-proxy' },
      { text: '游戏加速器原理与区别', link: '/vpn/game-accelerator' },
      { text: 'VPN 安全与隐私边界', link: '/vpn/vpn-security' }
    ]
  },
  {
    text: 'AI 与流媒体',
    link: '/services/',
    activeMatch: '^/services/',
    items: [
      { text: 'AI 与流媒体兼容性总览', link: '/services/' },
      { text: 'ChatGPT 网络与节点条件', link: '/services/chatgpt' },
      { text: 'Claude 地区与 IP 需求', link: '/services/claude' },
      { text: 'Gemini 访问限制与实测分析', link: '/services/gemini' },
      { text: 'AI 工具通用网络需求', link: '/services/ai-network-requirements' },
      { text: 'AI 服务兼容性核查', link: '/services/ai-compatibility' },
      { text: 'AI 工具连接异常排查', link: '/services/ai-troubleshooting' },
      { text: 'Netflix 流媒体可用性', link: '/services/netflix' },
      { text: 'YouTube 加速与送中解析', link: '/services/youtube' },
      { text: 'Disney+ 服务兼容性', link: '/services/disney-plus' },
      { text: 'Spotify 跨区网络需求', link: '/services/spotify' },
      { text: 'TikTok 网络与环境需求', link: '/services/tiktok' },
      { text: '流媒体网络质量与解码', link: '/services/streaming-quality' }
    ]
  },
  {
    text: '线路与节点',
    link: '/network/',
    activeMatch: '^/network/',
    items: [
      { text: '线路与节点技术总览', link: '/network/' },
      { text: 'IEPL 专线原理', link: '/network/iepl' },
      { text: 'IPLC 专线原理', link: '/network/iplc' },
      { text: 'BGP 线路与多线入口', link: '/network/bgp' },
      { text: '中转线路与隧道传输', link: '/network/relay' },
      { text: '直连线路优缺点', link: '/network/direct' },
      { text: '香港节点特点与延迟', link: '/network/hk' },
      { text: '日本节点特点与路由', link: '/network/jp' },
      { text: '新加坡节点与东南亚', link: '/network/sg' },
      { text: '台湾节点与落地识别', link: '/network/tw' },
      { text: '美国节点与跨洋延迟', link: '/network/us' },
      { text: '低延迟与节点倍率解析', link: '/network/multiplier' },
      { text: '测速方法与指标判读', link: '/network/speedtest' },
      { text: '原生 IP / 独享 IP / 共享 IP', link: '/network/native-ip' }
    ]
  },
  {
    text: '使用教程',
    link: '/guides/',
    activeMatch: '^/guides/',
    items: [
      { text: '使用教程与技术文档中心', link: '/guides/' },
      { text: '客户端选择指南', link: '/guides/choose-client' },
      { text: '客户端安全安装教程', link: '/guides/install' },
      { text: '机场订阅导入全流程', link: '/guides/subscription' },
      { text: 'Clash YAML 配置结构详解', link: '/guides/clash-config' },
      { text: 'Clash Verge Rev 使用指南', link: '/guides/clash-verge' },
      { text: 'Shadowrocket 使用指南', link: '/guides/shadowrocket' },
      { text: 'v2rayN 使用指南', link: '/guides/v2rayn' },
      { text: 'v2rayNG 使用指南', link: '/guides/v2rayng' },
      { text: 'Mihomo 内核技术文档', link: '/guides/mihomo' },
      { text: 'sing-box 核心技术文档', link: '/guides/sing-box' },
      { text: '系统代理 vs TUN 模式原理', link: '/guides/tun-mode' },
      { text: '分流规则与 Rule-Provider', link: '/guides/routing-rules' },
      { text: 'DNS 防泄漏与 Fake-IP', link: '/guides/dns' },
      { text: '版本升级、备份与客户端迁移', link: '/guides/migration' }
    ]
  },
  {
    text: '故障排查',
    link: '/troubleshooting/',
    activeMatch: '^/troubleshooting/',
    items: [
      { text: '客户端故障排查总库', link: '/troubleshooting/' },
      { text: '节点超时与延迟异常', link: '/troubleshooting/timeout' },
      { text: '节点全部超时连接不上', link: '/troubleshooting/all-timeout' },
      { text: '订阅更新失败排查', link: '/troubleshooting/subscription-failed' },
      { text: '订阅内容为空或节点丢失', link: '/troubleshooting/empty-subscription' },
      { text: 'DNS 解析错误与污染', link: '/troubleshooting/dns-error' },
      { text: '客户端无法启动或安装失败', link: '/troubleshooting/cannot-start' },
      { text: '客户端闪退与版本不兼容', link: '/troubleshooting/crash' },
      { text: '系统权限与代理冲突', link: '/troubleshooting/proxy-conflict' },
      { text: 'TUN 模式异常排查', link: '/troubleshooting/tun-error' },
      { text: '端口占用与 TLS 握手失败', link: '/troubleshooting/tls-handshake' },
      { text: '配置文件解析错误', link: '/troubleshooting/config-parse-error' },
      { text: 'Windows 网络异常排查', link: '/troubleshooting/windows' },
      { text: 'Android / iOS / macOS 排查', link: '/troubleshooting/macos' }
    ]
  },
  {
    text: '风险与替代',
    link: '/risks/',
    activeMatch: '^/risks/',
    items: [
      { text: '风险控制与替代方案总览', link: '/risks/' },
      { text: '机场跑路风险识别特征', link: '/risks/exit-scam' },
      { text: '常见选型避坑指南', link: '/risks/pitfalls' },
      { text: '机场替代与冗余备用思路', link: '/risks/alternatives' },
      { text: '机场退款条款与消费保护', link: '/risks/refund' },
      { text: '非官方下载与修改版风险', link: '/risks/unofficial-downloads' },
      { text: '第三方修改版客户端风险', link: '/risks/modified-clients' },
      { text: '已停止维护软件安全警示', link: '/risks/unmaintained-software' },
      { text: '订阅泄露与配置文件安全', link: '/risks/subscription-leak' },
      { text: '网络日志与客户端隐私边界', link: '/risks/log-privacy' },
      { text: '长期年付套餐风险评估', link: '/risks/long-term-plans' },
      { text: '工具中心（日志脱敏/换算）', link: '/tools/' }
    ]
  }
];
