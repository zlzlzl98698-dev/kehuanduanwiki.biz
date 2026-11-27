---
title: "客户端安全校验与防投毒准则"
shortTitle: "客户端安全校验与防投毒准则"
description: "详述代理软件下载安全防线：如何核对 GitHub 开源仓与 SHA-256 哈希、官方 App Store ID 验证，以及对停更 CFW、Play 商店 NekoBox 与改版汉化端的一票否决。"
pageLayout: wiki
schemaType: CollectionPage
dataStatus: verified
author: 客户端百科研究组
pubDate: "2026-11-26"
updatedDate: "2026-11-26"
verifiedAt: "2026-11-26"
primaryKeyword: "代理客户端安全"
faq:
  - q: "在电脑或手机安装客户端时，如何确保 100% 躲开网上假冒网站投毒的病毒版本？"
    a: "核心原则就一条：绝不通过百度、360、必应直接搜出来的前排中文广告下载站安装！ 所有开源程序一律核对进入 GitHub 官方作者仓库 Releases 页（可直接经由客户端百科 [官方下载中心](/downloads/) 点击直达安全校验链接）或核实海外区 App Store 真实 App ID（如 Shadowrocket 932747118、Stash 1596063349、Quantumult X 1443988620、Streisand 6450534064）。"
  - q: "目前全网公开存在高危安全事件、官方警告或停更不可逆隐患的三款工具分别是哪些？"
    a: "本站档案高危标红前三名：1）Clash for Windows (CFW)：已于 2023 年底停更删库，任何宣称 2024–2026 “最新汉化破解复活版”均极高概率含木马；2）Google Play 版 NekoBox：开源作者在仓库发严正警告称 Play 商店同名程序已由非官方第三方控盘接管；3）Mihomo Party：因曾历过改名和仓库迁移，安装前务必人工逐字复核目前可信官方来源归属。"
  - q: "下载了 .exe 或 .dmg 之后，如何做更高级别的二进制包完整性校验？"
    a: "对于部分在 Release 页同时提供 sha256 校验码的开源项目（如 v2rayN / Clash Verge Rev / Mihomo 等），Windows 可以在 PowerShell 输入 Get-FileHash 文件名 -Algorithm SHA256、macOS 终端敲 shasum -a 256 文件名，拿算出的 64 位字符串逐字符对比 GitHub 官方公布值，哪怕多篡改了一个字节都会彻底对不上！"
  - q: "电脑上的杀毒软件（如 Windows Defender / 火绒）对开源 GitHub 下载的 mihomo.exe 报毒是真病毒吗？"
    a: "要分两层核实：第一先看来源网址——如果你是从某不知名第三方网盘下的，直接当真病毒立刻删！第二如果是你亲眼从官方 GitHub Releases 下的且校验了哈希，由于代理工具执行内核网络隧道流量重定向、加之个人开源软件未购买高昂商务签名，国产杀软偶尔误报代理引擎行为。核清来源真实即可放心添加单文件白名单。"
---

# 客户端安全校验、官方溯源与防投毒核心准则

<AnswerSummary
  title="下载代理客户端记住三件事：拒广告假站、核官方 ID/仓库、禁用三大高危旧端"
  answer="网络客户端几乎掌握系统本地全部请求出口与内存环境，一旦装入篡改包比节点本身被监听的危害高出几个量级。安全下载必须做到：1）只通过开源项目的官方 GitHub Releases 或苹果官方海外区 App ID 安装；2）彻底停用已于 2023 年底停更删库的 Clash for Windows 并无视一切“CFW 汉化版”；3）谨遵 NekoBox 原作者安全声明，严禁在 Google Play 安装已由第三方控制的同名 NekoBox；安装开源软件前还可利用 SHA-256 哈希对比杜绝链路下载篡改。"
  scope="所属体系：客户端百科软件研究架构；相关风险警示同步记录在每款软件详情页面的 securityNotes 与安全专题。"
  status="Security Baseline"
  verifiedAt="2026-11-26"
/>

## 一、2026 年三大重点风险与警告级客户端审计名单

| 软件名称 | 当前真实风险 / 维护定性 | 具体危害与官方警示出处 | 安全处理与替代方案 |
|---|---|---|---|
| **Clash for Windows (CFW)** | **🔴 已停更高危归档** | 2023-11 原作者已停更撤库；搜中文汉化官网 99% 是钓鱼木马站，且内核缺 VLESS / Hy2 | 立即卸载，参考[迁移教程](/guides/migration)改用 [Clash Verge Rev](/clients/clash-verge-rev/) 或 [FlClash](/clients/flclash/) |
| **Google Play 同名 NekoBox** | **🟠 渠道控制风险警示** | 原项目仓库首页公开警告：Play 商店同名 `NekoBox` 已处于非原作者第三方控制下 | **绝不从 Play Store 安装**；安卓日常请用 FlClash / v2rayNG / CMA |
| **Mihomo Party** | **🟡 维护/归属核实警示** | 仓库地址与项目名曾经发生演进变动且维护态受限 | 不推荐盲装为新电脑首装软件；如需要使用请手动详实核对仓库最新归属权 |
| **网盘共享“免配内置节点版”** | **🔴 高危盗号篡改端** | 往开源壳打包内植入远程命令执行或本地 Cookie/助记词窃密插件 | 彻底删除全盘查杀，参见[修改版风险全析](/risks/modified-clients) |

## 二、客户端目录与防呆检查工具

<ClientDirectory />

## 三、深度延伸阅读

<RelatedDocs :links="[
  { title: '官方软件下载中心', href: '/downloads/', desc: '核实 GitHub Releases 与官方商店分发渠道' },
  { title: '安全安装检查交互清单', href: '/tools/install-checklist', desc: '安装软件前 6 项指标自检打勾工具' },
  { title: '客户端兼容性数据库', href: '/compatibility/', desc: '系统、协议、功能与品牌四维矩阵' },
  { title: '非官方下载与修改版安全风险', href: '/risks/unofficial-downloads', desc: '如何避免网盘改包与恶意后门' }
]" />

## 四、常见问题（FAQ）

### 在电脑或手机安装客户端时，如何确保 100% 躲开网上假冒网站投毒的病毒版本？
绝对拒绝搜索引擎广告位与国内普通下载站；只认准开源软件官方 GitHub Releases 与非大陆区 App Store 官方应用 ID（小火箭 ID `932747118`）。

### 目前全网公开存在高危安全事件、官方警告或停更不可逆隐患的三款工具分别是哪些？
已停更且假站泛滥的 Clash for Windows、原作者明确声明 Play 商店被第三方控盘的 NekoBox，以及经历仓库变动须核查归属的 Mihomo Party。

### 下载了 .exe 或 .dmg 之后，如何做更高级别的二进制包完整性校验？
在 Windows PowerShell 运行 `Get-FileHash 文件路径 -Algorithm SHA256`（Mac 运行 `shasum -a 256`），核对返回值与作者 GitHub Releases 文本附带哈希是否 100% 一致。

### 电脑上的杀毒软件（如 Windows Defender / 火绒）对开源 GitHub 下载的 mihomo.exe 报毒是真病毒吗？
先看下载渠道：来自未知网盘必为危险须删；若确属官方 GitHub 核验原包且校验一致，属于安全软件对无商业签名加密网关的常见行为误报，放行即可。
