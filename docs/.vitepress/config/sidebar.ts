import type { DefaultTheme } from 'vitepress';

export const sidebar: DefaultTheme.Sidebar = {
  '/clients/': [
    {
      text: '客户端百科总库',
      items: [
        { text: '客户端软件总览', link: '/clients/' },
        { text: '官方下载中心', link: '/downloads/' },
        { text: '软件版本更新库', link: '/versions/' },
        { text: '客户端兼容性数据库', link: '/compatibility/' },
        { text: '客户端对比中心', link: '/compare/clients/' }
      ]
    },
    {
      text: '六大操作系统专题',
      items: [
        { text: 'Windows 客户端', link: '/clients/windows/' },
        { text: 'Android 客户端', link: '/clients/android/' },
        { text: 'iOS / iPadOS 客户端', link: '/clients/ios/' },
        { text: 'macOS 客户端', link: '/clients/macos/' },
        { text: 'Linux 客户端', link: '/clients/linux/' },
        { text: 'OpenWrt 软路由', link: '/clients/openwrt/' }
      ]
    },
    {
      text: '软件分类与研究',
      collapsed: true,
      items: [
        { text: '第三方通用客户端', link: '/clients/third-party' },
        { text: '服务商专属客户端', link: '/clients/custom-clients' },
        { text: '开源客户端清单', link: '/clients/open-source' },
        { text: '商业付费客户端', link: '/clients/commercial' },
        { text: '免费客户端清单', link: '/clients/free' },
        { text: '多平台客户端', link: '/clients/cross-platform' },
        { text: '图形界面客户端', link: '/clients/gui' },
        { text: '网络核心与命令行', link: '/clients/cli-and-cores' },
        { text: '路由器网络工具', link: '/clients/router-tools' },
        { text: '客户端推荐指南', link: '/clients/recommend' },
        { text: '客户端排行榜方法论', link: '/clients/ranking' },
        { text: '客户端安全性评估', link: '/clients/security' },
        { text: '停更与替代方案', link: '/clients/alternatives' }
      ]
    },
    {
      text: '核心客户端集群',
      items: [
        { text: 'Clash Verge Rev', link: '/clients/clash-verge-rev/' },
        { text: 'v2rayN', link: '/clients/v2rayn/' },
        { text: 'Shadowrocket (小火箭)', link: '/clients/shadowrocket/' },
        { text: 'v2rayNG', link: '/clients/v2rayng/' },
        { text: 'FlClash', link: '/clients/flclash/' },
        { text: 'Hiddify', link: '/clients/hiddify/' },
        { text: 'Karing', link: '/clients/karing/' }
      ]
    },
    {
      text: '全部客户端与内核档案',
      collapsed: true,
      items: [
        { text: 'Clash Meta for Android', link: '/clients/clash-meta-for-android/' },
        { text: 'Clash Mi', link: '/clients/clash-mi/' },
        { text: 'Clash Nyanpasu', link: '/clients/clash-nyanpasu/' },
        { text: 'Mihomo Party', link: '/clients/mihomo-party/' },
        { text: 'NekoBox for Android', link: '/clients/nekobox/' },
        { text: 'Stash', link: '/clients/stash/' },
        { text: 'Quantumult X', link: '/clients/quantumult-x/' },
        { text: 'Surge (Surge 5 / Mac)', link: '/clients/surge/' },
        { text: 'Streisand', link: '/clients/streisand/' },
        { text: 'Potatso', link: '/clients/potatso/' },
        { text: 'OneClick', link: '/clients/oneclick/' },
        { text: 'v2rayA', link: '/clients/v2raya/' },
        { text: 'OpenClash', link: '/clients/openclash/' },
        { text: 'PassWall2', link: '/clients/passwall2/' },
        { text: 'Nikki', link: '/clients/nikki/' },
        { text: 'HomeProxy', link: '/clients/homeproxy/' },
        { text: 'Clash for Windows (已停更)', link: '/clients/clash-for-windows/' }
      ]
    }
  ],
  '/cores/': [
    {
      text: '网络内核与传输协议',
      items: [
        { text: 'Mihomo (Clash.Meta) 内核', link: '/cores/mihomo' },
        { text: 'sing-box 通用平台', link: '/cores/sing-box' },
        { text: 'Xray-core 内核', link: '/cores/xray-core' },
        { text: 'VLESS 协议解析', link: '/protocols/vless' },
        { text: 'VMess 协议解析', link: '/protocols/vmess' },
        { text: 'Trojan 协议解析', link: '/protocols/trojan' },
        { text: 'Shadowsocks 协议解析', link: '/protocols/shadowsocks' },
        { text: 'Hysteria2 协议解析', link: '/protocols/hysteria2' },
        { text: 'TUIC / Reality / AnyTLS', link: '/protocols/reality' }
      ]
    }
  ],
  '/protocols/': [
    {
      text: '网络内核与传输协议',
      items: [
        { text: 'Mihomo (Clash.Meta) 内核', link: '/cores/mihomo' },
        { text: 'sing-box 通用平台', link: '/cores/sing-box' },
        { text: 'Xray-core 内核', link: '/cores/xray-core' },
        { text: 'VLESS 协议解析', link: '/protocols/vless' },
        { text: 'VMess 协议解析', link: '/protocols/vmess' },
        { text: 'Trojan 协议解析', link: '/protocols/trojan' },
        { text: 'Shadowsocks 协议解析', link: '/protocols/shadowsocks' },
        { text: 'Hysteria2 协议解析', link: '/protocols/hysteria2' },
        { text: 'TUIC 协议解析', link: '/protocols/tuic' },
        { text: 'REALITY 无证书伪装', link: '/protocols/reality' },
        { text: 'AnyTLS 协议说明', link: '/protocols/anytls' }
      ]
    }
  ],
  '/brands/': [
    {
      text: '品牌研究总库',
      items: [
        { text: '32 家机场品牌数据库', link: '/brands/' },
        { text: '机场品牌评测总中心', link: '/brands/reviews' },
        { text: '机场品牌横向对比中心', link: '/compare/brands/' },
        { text: '品牌官网与防伪识别', link: '/brands/official-sites' },
        { text: '按品牌查套餐资费表', link: '/brands/plans' },
        { text: '光速云（第一主推旗舰）', link: '/brands/guangsuyun' },
        { text: '光速云客户端适配专题', link: '/brands/guangsuyun-clients' },
        { text: '历史资料品牌归档说明', link: '/brands/archive' }
      ]
    },
    {
      text: '第一推广梯队（1–11）',
      items: [
        { text: '1. 光速云', link: '/brands/guangsuyun' },
        { text: '2. 暮光加速', link: '/brands/muguang' },
        { text: '3. 飞猫云', link: '/brands/feimao' },
        { text: '4. 微风网络', link: '/brands/weifeng' },
        { text: '5. 大佬云', link: '/brands/dalaoyun' },
        { text: '6. 星岛梦', link: '/brands/xingdaomeng' },
        { text: '7. 隐形人', link: '/brands/yinxingren' },
        { text: '8. 小明Cloud', link: '/brands/xiaoming' },
        { text: '9. 无忧链接', link: '/brands/wuyou' },
        { text: '10. 唯兔云', link: '/brands/weitu' },
        { text: '11. Firefly（萤火虫）', link: '/brands/firefly' }
      ]
    },
    {
      text: '其余品牌研究（12–32）',
      collapsed: true,
      items: [
        { text: '二猫云', link: '/brands/ermao' },
        { text: '宇宙云', link: '/brands/yuzhou' },
        { text: 'U1S1', link: '/brands/u1s1' },
        { text: '灵猫网络', link: '/brands/lingmao' },
        { text: '极连云', link: '/brands/jilian' },
        { text: '光年梯', link: '/brands/guangnian' },
        { text: '一翻云', link: '/brands/yifan' },
        { text: 'SOGO 云', link: '/brands/sogo' },
        { text: '可信云', link: '/brands/kexin' },
        { text: '速界', link: '/brands/sujie' },
        { text: '闪跃', link: '/brands/shanyue' },
        { text: '全球云', link: '/brands/quanqiu' },
        { text: '闪电鼠', link: '/brands/shandianshu' },
        { text: '云界线', link: '/brands/yunjiexian' },
        { text: '榴莲云', link: '/brands/liulianyun' },
        { text: '神行加速', link: '/brands/shenxing' },
        { text: '环球梯', link: '/brands/huanqiuti' },
        { text: '梯子云', link: '/brands/tiziyun' },
        { text: '灵动云（历史档案）', link: '/brands/lingdong' },
        { text: '浪网（历史档案）', link: '/brands/langwang' },
        { text: '边缘节点 EdgeNova（历史）', link: '/brands/edgenova' }
      ]
    }
  ],
  '/compare/brands/': [
    {
      text: '机场品牌横向对比专题',
      items: [
        { text: '品牌对比中心总览', link: '/compare/brands/' },
        { text: '光速云 vs 飞猫云', link: '/compare/brands/guangsuyun-vs-feimao' },
        { text: '光速云 vs 二猫云', link: '/compare/brands/guangsuyun-vs-ermao' },
        { text: '飞猫云 vs 星岛梦', link: '/compare/brands/feimao-vs-xingdaomeng' },
        { text: '一翻云 vs 微风网络', link: '/compare/brands/yifan-vs-weifeng' },
        { text: '专属端 vs 第三方端机场', link: '/compare/brands/custom-vs-third-party-brands' }
      ]
    },
    {
      text: '延伸入口',
      items: [
        { text: '32 家机场品牌总库', link: '/brands/' },
        { text: '客户端对比研究中心', link: '/compare/clients/' }
      ]
    }
  ],
  '/tools/': [
    {
      text: '客户端百科工具中心',
      items: [
        { text: '全部 15 项交互工具总览', link: '/tools/' },
        { text: '客户端选择助手', link: '/tools/client-selector' },
        { text: '操作系统兼容性查询', link: '/tools/os-compatibility' },
        { text: '软件安装包架构查询', link: '/tools/arch-checker' },
        { text: '客户端功能对比器', link: '/tools/client-comparator' },
        { text: '网络协议兼容性查询', link: '/tools/protocol-checker' },
        { text: '机场与客户端兼容性查询', link: '/tools/brand-compatibility' },
        { text: '套餐与成本比较器', link: '/tools/plan-comparator' },
        { text: '流量消耗估算器', link: '/tools/traffic-calculator' },
        { text: '节点倍率计算器', link: '/tools/multiplier-calculator' },
        { text: '月均成本计算器', link: '/tools/monthly-cost' },
        { text: '每 GB 成本计算器', link: '/tools/cost-per-gb' },
        { text: 'Mbps 与 MB/s 换算', link: '/tools/bandwidth-converter' },
        { text: 'HTTP 状态码排查查询', link: '/tools/http-status' },
        { text: '网络日志隐私脱敏工具', link: '/tools/log-sanitizer' },
        { text: '软件安全安装检查清单', link: '/tools/install-checklist' }
      ]
    }
  ]
};
