---
title: "DNS 错误与国内网站打不开排查 — 198.18 假 IP 清理、解析污染与回环冲突修复"
shortTitle: "DNS 错误与断网修复"
description: "解决使用代理工具后或退出代理后出现的 DNS_PROBE_FINISHED_NXDOMAIN、国内网站慢成蜗牛、浏览器卡在“正在解析主机”以及 Fake-IP 198.18 残留断网的完整诊断操作。"
pageLayout: docs
dataStatus: verified
author: 客户端百科研究组
pubDate: "2026-11-26"
updatedDate: "2026-11-26"
verifiedAt: "2026-11-26"
primaryKeyword: "DNS 错误怎么排查"
faq:
  - q: "浏览器一打开网站就弹出 DNS_PROBE_FINISHED_NXDOMAIN、ERR_NAME_NOT_RESOLVED 或者一直转圈停在左下角“正在解析主机”，主要跟客户端哪几个设置有关？"
    a: "出现这两句报错说明操作系统向配置的 DNS 服务器请求“把域名翻译成 IP”，结果超出了等待时间或者拿到了空回答。常见三个原因：1）退出代理软件时浏览器死记了 Fake-IP（198.18.0.x）假地址缓存，而现在内核已经关了；2）自写 YAML 或某些过时配置里 dns: 区块填写了不可直连的海外上游 DNS IP（比如强塞一个连不上的 8.8.8.8）却忘了走代理解析；3）软件关闭后系统网络适配器的 DNS 被篡改留在了 127.0.0.1。"
  - q: "关闭退出代理客户端以后，国内所有百度/B站/淘宝网页瞬间提示打不开或解析超时，怎么一键急救？"
    a: "只需连续做完以下两项检查 1 分钟必恢复：第一步（清假 IP 缓存）：打开 Windows 终端（PowerShell/CMD）输入 ipconfig /flushdns（Mac 输入 sudo dscacheutil -flushcache）并重启一次浏览器；第二步（查网卡有没有残余被改死的 127.0.0.1 DNS）：前往控制面板/网络适配器属性 IPv4 检查 DNS 是否停在手动输入的 127.0.0.1，改回 自动获得 DNS 服务器地址（DHCP）（或设为 223.5.5.5）即刻全通！"
  - q: "开着客户端的时候能上 Google 和 YouTube，国内视频站（B站/淘宝/微信图片）却变得巨慢或者报错打不开怎么回事？"
    a: "典型的 DNS 分流与国内 CDN 匹配失效！你的配置错误地把原本国内网站的域名也送给海外 DNS 服务器（比如美国 Cloudflare 1.1.1.1）去翻译了——结果国内腾讯/阿里的服务器以为你在美国，给你分配了一条海外高延迟服务器 CDN 让你再爬一万公里回家，当然慢成卡死！换回标准带 GeoSite:CN 直连阿里/腾讯 DNS (223.5.5.5 / https://dns.alidns.com/dns-query) 分流的配置文件立刻恢复本地千兆满速。"
  - q: "在浏览器本身里（Chrome / Edge）有个“使用安全 DNS”设置，开着代理软件时它应该关掉还是打开？"
    a: "强烈建议在使用 Clash Verge Rev / OpenClash 等自带完整 DNS 接管模块的客户端时，关闭 Chrome/Edge 浏览器自带的“使用安全 DNS (DoH)”功能！ 因为浏览器的内置 DoH 会直接走加密 HTTPS 通道绕过代理客户端自己的系统 DNS 分流，常常导致分流规则失效（如本地国内 DoH 把海外站点解析了或国外 DoH 拖慢国内访问）。全部交由客户端内核统一接管最干净。"
  - q: "怎么检查某个国内或国外网址到底是不是因为 DNS 解析错导致打不开？"
    a: "Windows 命令行敲入一句 nslookup www.baidu.com 与 nslookup www.google.com：1）在未开 TUN 正常直连时如果返回 127.0.0.1 报错超时，说明本机网卡 DNS 被篡改残余；2）在开着 Fake-IP 运行 TUN 时若看到返回 198.18.x.x 段说明 Fake-IP 正常接管中；如果返回奇怪的国内运营商劫持页面 IP 或完全无回答则证实发生污染/故障。"
---

# 客户端 DNS 解析错误与国内网站断网排查全指南

<AnswerSummary
  title="DNS 故障最稳排除序：关浏览器自带安全 DNS → 查网卡是否残留 127.0.0.1 → 清 Fake-IP 缓存 ipconfig /flushdns"
  answer="代理客户端引发的 DNS 异常主要呈现三种症状：1）强杀软件退出后国内网全断（系统记着 198.18.x.x Fake-IP 假缓存或网卡残留 127.0.0.1，运行 ipconfig /flushdns 并将网卡 IPv4 DNS 调回自动获取秒恢复）；2）开代理时国外正常国内巨慢（配置未配 Split DNS 分流，用海外 DNS 解出绕地球一圈的国内 CDN）；3）开启部分内网工具或 Chrome 访问异常（检查并关闭浏览器自带“使用安全 DNS (DoH)”，以免与客户端核心分流抢接管）。"
  scope="所属一级栏目：故障排查 ｜ 原理深度：/guides/dns ｜ 适用 Windows / macOS / OpenWrt"
  status="Diagnostic Playbook"
  verifiedAt="2026-11-26"
/>

## 一、三大高频 DNS 故障现场症状与速查表

| 现场具体报错/症状 | 故障出在哪一环 | 一分钟直接修复行动 |
|---|---|---|
| **退出代理客户端后，百度/淘宝全部报 `ERR_NAME_NOT_RESOLVED` 或连不上 `198.18.x.x`** | 浏览器/OS 还留着 `Fake-IP` 缓存，或非正常退出把网卡 DNS 卡在 `127.0.0.1` | 1. 终端敲 **`ipconfig /flushdns`** 并完全重启浏览器；<br>2. 检查网络适配器 IPv4 DNS 是否停留在 `127.0.0.1`，点选**自动获得 DNS** |
| **开着软件上 Google 很快，但微信传图、B站、淘宝慢成幻灯片** | 国内域名走错了海外公共 DNS 解析（拿到了境外海外回源 CDN IP），或误开了“全局 Global” | 1. 切换模式回 **`Rule`（规则）**；<br>2. 关掉浏览器自带安全 DNS；<br>3. 确认配置里国内域名使用 `223.5.5.5` / 阿里 DoH |
| **开启软件期间打开外网也报 `DNS_PROBE_FINISHED_NXDOMAIN`** | 自写配置缺少可用 `dns` 模块、系统 `nameserver` 在当前网络彻底被阻断连不上 | 使用机场发行的正规完整含 DNS 段 YAML 订阅，不要自行乱删 `nameserver` 或用不可达海外纯 UDP DNS (`8.8.8.8:53` 直连易失效) |
| **局域网访问 NAS（`nas.local`）或者某些公司内网工具连接报错** | Fake-IP 给内网域分配了假网段导致校验失败 | 在配置文件 `fake-ip-filter` 补充加入 `*.local` 或公司域名；或切回 `Redir-Host` 模式验证 |

## 二、标准六步 DNS 故障排查与检验流程

1. **关闭浏览器独立加密 DNS（极易遗漏）**：进 Chrome / Edge 设置 → 搜索 **`安全 DNS`**（或 DNS），直接关掉 **`使用安全 DNS`**。浏览器自己搞一套加密 DoH 会绕开 Clash / Sing-box 规则导致双重混乱。
2. **排查物理网卡 DNS 属性（恢复正常直连的关键）**：
   - Windows 打开 `控制面板 → 网络和共享中心 → 更改适配器设置`，右键当前正在联网的 Wi-Fi 或以太网 → `属性` → 双击 **`Internet 协议版本 4 (TCP/IPv4)`**；
   - 确保如果不需要固定特殊 DNS，下方“使用下面的 DNS 服务器地址”里**不能**空着挂着个 **`127.0.0.1`**（常见于个别老旧软件或者异常 TUN 服务崩溃后遗留）！切回 **`自动获得 DNS 服务器地址`** 确定保存。
3. **清理本机所有 DNS 缓存**：
   - Windows 终端运行 `ipconfig /flushdns`（若 Chrome 依然卡着，直接在浏览器地址栏输 `chrome://net-internals/#dns` 点 **`Clear host cache`** 清理浏览器独立缓存！）；
   - macOS 终端运行 `sudo dscacheutil -flushcache; sudo killall -HUP mDNSResponder`。
4. **验证当前配置文件的 `dns:` 段落完整性**（针对开启 TUN 时）：确保启用了正确的国内外分流（国内 DoH 放前、境外 DoH / Fake-IP 放 `fallback` 或由远端落地代理直解，详见 [DNS 原理详解](/guides/dns)）。
5. **用终端 `nslookup` 验证结果恢复**：直连下 `nslookup www.baidu.com` 应顺利吐出正常公网百度地址而不是报超时。
6. **若仅出现特定软件（如某些手游或内网银行控件）报错**：将其加入 `fake-ip-filter` 白名单或切至 `Redir-Host` 绕过假段。

<RelatedDocs :links="[
  { title: 'DNS 配置机理（Fake-IP vs Redir-Host）', href: '/guides/dns', desc: '彻底弄明白两种 DNS 解析模式如何影响内外网速度' },
  { title: 'TUN 模式开启后没网排查', href: '/troubleshooting/tun-error', desc: '解决开启虚拟网卡瞬时因为未配置 dns-hijack 造成的全网失联' },
  { title: '系统代理端口冲突修复', href: '/troubleshooting/proxy-conflict', desc: '排查系统代理手动框与环境变量里死端口遗留导致的掉网' },
  { title: 'Clash 分流规则优先级说明', href: '/guides/routing-rules', desc: '加上 no-resolve 避免不必要的提前本地 DNS 泄漏和卡滞' }
]" />

## 三、常见问题（FAQ）

### 浏览器一打开网站就弹出 DNS_PROBE_FINISHED_NXDOMAIN、ERR_NAME_NOT_RESOLVED 或者一直转圈停在左下角“正在解析主机”，主要跟客户端哪几个设置有关？
表明域名未能翻译出可用 IP：要么退出代理后遗留了 198.18 Fake-IP 缓存或网卡死挂在 127.0.0.1，要么当前配置的公共上游 DNS IP 在你的网络里连不通。

### 关闭退出代理客户端以后，国内所有百度/B站/淘宝网页瞬间提示打不开或解析超时，怎么一键急救？
在 Windows 终端敲 `ipconfig /flushdns` 清缓存（浏览器再清理 `chrome://net-internals/#dns`），并去网卡 IPv4 属性确认 DNS 不是留在手工 `127.0.0.1`，改为自动获取秒解。

### 开着客户端的时候能上 Google 和 YouTube，国内视频站（B站/淘宝/微信图片）却变得巨慢或者报错打不开怎么回事？
因为国内域名拿去问了国外 DNS 导致分发回高延迟的海外回源 CDN IP，或者误开了全局模式。关掉浏览器内置安全 DNS、切回规则模式并用配置内置国内 DNS 直连即可。

### 在浏览器本身里（Chrome / Edge）有个“使用安全 DNS”设置，开着代理软件时它应该关掉还是打开？
浏览器自己走直连/加密 DoH 会彻底越过代理软件本身的 GeoSite 分流和 Fake-IP 接管引擎，造成同一网站网页和域名解析分裂失控。

### 怎么检查某个国内或国外网址到底是不是因为 DNS 解析错导致打不开？
打开黑框终端执行 `nslookup www.baidu.com`：直连态下如果报错或返回 `127.0.0.1`，证明本机网卡 DNS 配置有异常残留需重置。
