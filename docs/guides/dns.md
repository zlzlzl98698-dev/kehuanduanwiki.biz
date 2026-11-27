---
title: "客户端 DNS 配置知识 — Fake-IP vs Redir-Host 原理、防泄漏与常见断网修复"
shortTitle: "DNS 配置与 Fake-IP 解析"
description: "彻查代理分流里最难懂却最影响体验的 DNS 模块：讲解传统 DNS 污染怎么发生、Fake-IP（198.18.0.1）vs Redir-Host 两种工作机制差异、如何防范 DNS 泄漏及国内应用打不开如何回退。"
pageLayout: docs
dataStatus: verified
author: 客户端百科研究组
pubDate: "2026-11-26"
updatedDate: "2026-11-26"
verifiedAt: "2026-11-26"
primaryKeyword: "DNS 配置应该注意什么"
faq:
  - q: "打开代理客户端看网站，为什么明明节点测速绿灯飞快，每次点开新网页却要干等 3–5 秒才加载，或者突然报错“无法访问此网站 / DNS_PROBE_FINISHED”？"
    a: "九成原因在于DNS 解析延迟过长、发生本地污染或 DNS 泄漏！平时点开任何网址前电脑必须先把域名翻译成 IP 地址；如果这一步 DNS 查询错走了慢速海外公共服务器去查国内网站，或者反向用国内本地宽带默认 DNS 去查海外网站拿回被污染假 IP，整套传输链从起跑第一步就已经瘫痪了。"
  - q: "在 Mihomo / Clash Verge Rev / OpenClash 配置里的 Fake-IP 和 Redir-Host 究竟有什么实际差别？普通人开哪个好？"
    a: "简单直观对比：Redir-Host（真实 IP 模式）先去远端或本地拿到网页真实 IP 地址后再按规则判定直连还是转发，对内网穿透、局域网下载/P2P 兼容极好，但偶尔多一轮查询略耗毫秒并易留缓存；而 Fake-IP（虚假保留 IP 模式）在你的电脑问“Google IP 是多少”时立刻秒回一个保留内网段假 IP（198.18.x.x），同时悄悄把真实域名直接送进远端机场节点代为解析，速度极快且彻底防本地 DNS 泄漏，是目前现代 Mihomo/sing-box 客户端在桌面与路由上的主流默认首选！"
  - q: "开启 Fake-IP 模式后，偶尔遇到局域网 NAS 打印机、某些公司内网工具、或者玩游戏时连接报 198.18.x.x 出错怎么办？"
    a: "由于 Fake-IP 对未加排除列表的域名一律先给假地址 198.18.0.1 段，部分强验证本地真实 IP 互联或依赖传统直连检测的特殊客户端软件（如个别公司内网安全插件或游戏 P2P 检测）会不认这个假地址！解决办法是把它的域名放进配置里的 fake-ip-filter（跳过假 IP 白名单），或者针对软路由/特定工作机直接临时切回 Redir-Host 即可！"
  - q: "如果我退出代理客户端之后，电脑上突然所有国内网页都显示地址 198.18.0.x 连不上，该怎么急救？"
    a: "这是因为软件异常强退后，Windows 或浏览器的系统本地 DNS 缓存还记着刚才代理时分配出的 198.18.x.x 临时假 IP！一行命令秒解：Windows 终端运行 ipconfig /flushdns（macOS 执行 sudo dscacheutil -flushcache 并重启一次浏览器）清空系统本地 DNS 缓存，所有国内网站立刻瞬间复活。"
  - q: "如何确认我的客户端有没有把海外访问的域名解析泄漏给本地宽带默认 DNS？"
    a: "只需保障以下三条基本配置无误即防漏：1）在桌面开 TUN 时使用正常维护机场下发且带 dns: 区块与 Fake-IP / DoH 的完整配置文件；2）在配置 nameserver / fallback 分流里，让国内域名走阿里/腾讯等高速国内 DNS（如 223.5.5.5、https://dns.alidns.com/dns-query）确保国内 CDN 最近最快，海外加密走 DoH / Proxy 远程解析，不把国外敏感域交给默认 ISP DNS。"
---

# 客户端 DNS 配置知识：Fake-IP vs Redir-Host 与防泄漏修复全解

<AnswerSummary
  title="DNS 核心建议：普通上网用 Fake-IP（更快防漏），遇到内网/特殊工具报错用 filter 或切换 Redir-Host"
  answer="DNS（域名翻译为 IP）是决定代理软件起速快慢、国内 CDN 准不准以及是否防泄漏的底层中枢。现代内核（Mihomo / sing-box）主要采用两种模式：1）Fake-IP 模式直接给应用秒回 198.18.0.1 网段假地址并把真实域名交给远端节点去解析，速度极快、零本地 DNS 泄漏、是目前桌面 TUN 与 OpenClash 主流默认项（若退软体后遗留 198.18 卡网，清一次本地 DNS 缓存即解决）；2）Redir-Host 模式返回真实 IP，适合强依赖真实 IP 校验的内网/游戏/局域网 NAS 服务但需细致做防污染。"
  scope="所属一级栏目：使用教程 ｜ 关联排障剧本：/troubleshooting/dns-error ｜ 适用软件：Clash Verge Rev、FlClash、Karing、OpenClash、Nikki。"
  status="Protocol & DNS Mechanics"
  verifiedAt="2026-11-26"
/>

## 一、Fake-IP vs Redir-Host 全方位对比（再也不瞎猜选项）

| 技术对比项 | `Fake-IP` 模式（当前推荐默认） | `Redir-Host` 模式（传统兼容方案） |
|---|---|---|
| **查询返回机制** | 秒级返回保留私有网段假 IP (`198.18.0.1/16`)，后续直接用域名交由机场节点解析 | 实实在在等待远端/加密 DNS 解析出真实 IPv4 后再往下发起 TCP 连接 |
| **网页启动首包反应速度** | **最快**（省去一次远程解析往返 RTT 等待） | 相对多一次查询耗时（尤其海外无缓存新网站时略慢半拍） |
| **防本地 DNS 污染与泄漏** | **极强**：本地完全不主动把海外域名拿去查本地运营商 DNS | 需严格配置国内/国外分流 DNS 列表及 `nameserver-policy` 防污染 |
| **国内 CDN 就近精准调度** | 良好（直连域名放入 `fake-ip-filter` 跳过并查真实国内 DNS） | 良好 |
| **特殊局域网 / 内网插件 / 网游兼容** | 少数旧程序不认 `198.18.x.x` 会报错连接失败 | **原生完美兼容**（永远看到最真实的物理目标 IP） |
| **强杀程序断后遗留症状** | 浏览器短期缓存记着 `198.18.x.x` 导致断网（**`ipconfig /flushdns` 秒解**） | 不存在假 IP 污染系统本地缓存问题 |

## 二、科学且安全的“国内外 DNS 分流”黄金原则

不管采用哪一套核心软件，一个绝不跑慢国内百度淘宝、又不泄露污染海外网站的好配置必须遵循 **分流解析（Split DNS）**：

1. **中国大陆域名（`GeoSite:CN` / `nameserver`）**：交由极低延迟、支持加密 DoH 的国内公共 DNS（如 `https://dns.alidns.com/dns-query` 阿里 DNS 或 `119.29.29.29` 腾讯 DNSPod）直接解析——确保你在打开淘宝、腾讯视频、国内游戏更新时拿到离你城市最近的省内高速 CDN 节点！
2. **海外及代理域名（`fallback` / `proxy-server-nameserver`）**：绝不能拿本地宽带运营商默认 DNS 去查 Google 或 ChatGPT，必须经代理通道交给可信远程 DoH/DoT（或由机场服务端落地机房代为远程解析），确保返回未受污染、且与机场落地节点同州近距离的高速 CDN IP（如 Netflix/YouTube 最近节点）。
3. **直连防假 IP 白名单（`fake-ip-filter`）**：日常开启 Fake-IP 时确保内嵌保留名单包含了各种网络连通测试域名（如 `msftconnecttest.com`、`pool.ntp.org`、局域网 `*.local`、STUN 穿透域名及常见网游防反作弊域），这样电脑就不会经常右下角莫名弹“无 Internet 访问”小地球图标！

## 三、DNS 相关异常 30 秒急救自查表

| 实际遇到症状 | 背后原因判定 | 立即修复动作 |
|---|---|---|
| **退出代理之后，国内网点不动显示 `198.18.x.x` 超时** | 本地电脑/浏览器缓存死记住了 Fake-IP | Win 终端敲 `ipconfig /flushdns` 并关掉重开一次浏览器；Mac 跑 `dscacheutil -flushcache` |
| **开启后电脑能上 Google，但淘宝视频打开极慢** | 国外 DNS 把国内网站解析成了海外兜转 CDN 机房 IP | 检查规则模式是不是错放成全局，或者配置文件缺了国内直连 DNS 配置段 |
| **Windows 右下角老出现“无网络连接小地球”但实际能上网** | 系统自带的 `dns.msftncsi.com` 探测走到了 Fake-IP 假返回 | 在配置 `fake-ip-filter` 加回 `*.msftconnecttest.com` 与 `*.msftncsi.com` 放行 |
| **访问特定站点或公司内网软件彻底连不上** | 目标软件硬性校验真实目标 IP，排斥 `198.18` 假段 | 把对应域加进 `fake-ip-filter` 或者在高级设置临时切换回 `Redir-Host` 验证 |

<RelatedDocs :links="[
  { title: 'DNS 解析错误与断网专项排障', href: '/troubleshooting/dns-error', desc: '碰到 DNS 错误代码、国内网站全瘫及污染恢复的一站式诊断' },
  { title: 'TUN 模式工作原理解析', href: '/guides/tun-mode', desc: '看懂 TUN 虚拟网卡是如何把全机所有应用的 53 端口请求劫持进 DNS 模块的' },
  { title: 'Clash YAML 配置文件结构图解', href: '/guides/clash-config', desc: '在文本文件层面一眼看穿 dns 区块各个参数（enable/ipv6/enhanced-mode）写法' },
  { title: '系统安全与 DNS 防泄漏守则', href: '/vpn/vpn-security', desc: '防止浏览器 WebRTC 与未隔离本地 DNS 泄漏真实地址' }
]" />

## 四、常见问题（FAQ）

### 打开代理客户端看网站，为什么明明节点测速绿灯飞快，每次点开新网页却要干等 3–5 秒才加载，或者突然报错“无法访问此网站 / DNS_PROBE_FINISHED”？
多因 DNS 解析路径配置错误：例如海外域走了被污染或超时本地 DNS，或者国内常用站却绕大圈去了国外公共 DNS。

### 在 Mihomo / Clash Verge Rev / OpenClash 配置里的 Fake-IP 和 Redir-Host 究竟有什么实际差别？普通人开哪个好？
日常桌面端与现代软路由首选默认自带的 `Fake-IP`——更快且根本防泄漏；唯有经常跑特定需要校验真实 IP 的局域网工具、公司插件时选配 `fake-ip-filter` 或切 `Redir-Host`。

### 开启 Fake-IP 模式后，偶尔遇到局域网 NAS 打印机、某些公司内网工具、或者玩游戏时连接报 198.18.x.x 出错怎么办？
这是本地保留了刚才代理期间产生的假 IP 缓存。在 Windows 命令行敲 `ipconfig /flushdns` 清理系统 DNS 缓存并刷新重启浏览器即可秒恢复。

### 如果我退出代理客户端之后，电脑上突然所有国内网页都显示地址 198.18.0.x 连不上，该怎么急救？
向配置中的 `fake-ip-filter` 跳过列表补进该对应域名，或者先临时将该客户端切至 `Redir-Host` 验证恢复。

### 如何确认我的客户端有没有把海外访问的域名解析泄漏给本地宽带默认 DNS？
保持开启基于 GeoSite 分流的 Split DNS（国内域名用国内可靠 DoH 如 223.5.5.5，海外与未知域经代理通道走远程解析）即可两全其美。
