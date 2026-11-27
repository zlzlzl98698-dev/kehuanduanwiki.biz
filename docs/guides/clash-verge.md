---
title: "Clash Verge Rev 完整上手指南 — 安装、订阅导入、TUN Service Mode 与 AI 分流"
shortTitle: "Clash Verge Rev 使用指南"
description: "基于 Clash Verge Rev v2.5.10 的全流程实操指南：从官方 GitHub Releases 安装包校验、导入订阅、安装 Service Mode 开启 TUN 到配置规则分流 ChatGPT 与常见启动报错排查。"
pageLayout: docs
dataStatus: verified
author: 客户端百科研究组
pubDate: "2026-11-26"
updatedDate: "2026-11-26"
verifiedAt: "2026-11-26"
primaryKeyword: "Clash Verge Rev 如何安装"
faq:
  - q: "Clash Verge Rev 和以前停更的 Clash Verge / Clash for Windows 是什么关系？"
    a: "原版 Clash for Windows 及初代 Clash Verge 早已停止维护更新；Clash Verge Rev 是开源社区接手重制并持续活跃迭代的继任版本（截至 2026-11-26 最新核实版本 v2.5.10），基于轻量 Tauri 框架与最新 Mihomo (Clash.Meta) 内核，彻底支持 VLESS、REALITY、Hysteria2 与 AnyTLS，是目前 Windows 与 macOS 首推桌面端。"
  - q: "在 Clash Verge Rev 里面为什么有时“系统代理”能打开网页，“TUN 模式”开关却怎么点都弹报错或无效果？"
    a: "Windows 系统中创建底层的虚拟网卡接口必须拥有系统级服务权限。你必须首先打开软件左侧 设置（Settings） → 找到 Clash 设置 中的 服务模式（Service Mode） 点击旁边小齿轮或盾牌安装并启用；待提示服务处于活跃绿色状态后重启一次 Verge，再把 TUN 模式拨开即可秒通命令行与所有桌面软件。"
  - q: "刚导入订阅点连上节点了，怎么确保国内百度、淘宝、微信不走代理，而 ChatGPT 不踩进香港节点？"
    a: "第一步：在左侧 代理（Proxies） 页面顶部（或设置页确认模式）确保当前正处于 规则模式（Rule） 而非全局（Global）；第二步：在代理列表下方找到机场下发的 OpenAI / ChatGPT / AI 独立策略分组，点击展开并手动固定选定为日本、新加坡或美国节点；主分组日常看香港即可。"
  - q: "Clash Verge Rev 在 macOS 苹果电脑第一次打开提示“已损坏无法打开”怎么办？"
    a: "首先确保你的 .dmg 文件确实下自官方仓库 github.com/clash-verge-rev/clash-verge-rev/releases 并挑对了架构（M 芯片用 aarch64/arm64，Intel 用 x64）；之后到系统“隐私与安全性”滑至下方点仍要打开，或在确认来源安全的前提下按 macOS 排障教程清理隔离属性即可正常开启。"
  - q: "怎么查看某个网页或者程序到底走的是直连还是哪个代理节点，是不是成功生效了？"
    a: "点击 Clash Verge Rev 左侧栏的 连接（Connections） 或 日志（Logs） 页面，实时就能看到你电脑所有软件发出的目标域名、命中的分流规则条款（比如 MATCH、GeoSite:CN -> DIRECT）以及实际分配到的远端节点名——排障定位百发百中。"
---

# Clash Verge Rev 完整上手使用指南（v2.5.10 核实基准）

<AnswerSummary
  title="快速上手机场实操路径：官方 GitHub 下正版 → 导 YAML 订阅 → 留 Rule 模式 → 按需装 Service 开 TUN"
  answer="Clash Verge Rev（当前核实版本 v2.5.10）是接替已停更 Clash for Windows 的主流跨平台开源桌面软件，内置活跃 Mihomo 内核全面支持 VLESS/Reality/Hysteria2。标准安装配置五步搞定：1）从 GitHub 官方 Releases 按系统挑包（Win 多选 x64，Mac M芯片选 arm64）；2）进配置页粘贴兼容服务的 Clash YAML 订阅并导入；3）在代理页确保模式处于 Rule（规则）并测延迟挑通节点；4）在设置里一键开启系统代理；5）需要接管终端 Git/IDE/Docker 时先点装 Service Mode 再开 TUN。"
  scope="所属一级栏目：使用教程 ｜ 对应实体档案：/clients/clash-verge-rev/ ｜ 严格遵循 v2.5.10 官方发行规范。"
  status="Step-by-Step Tutorial"
  verifiedAt="2026-11-26"
/>

## 一、适用系统与下载安装前准备

- **覆盖平台**：Windows 10/11、macOS（Intel 与 Apple Silicon M 系列芯片）、Linux（DEB / RPM / AppImage）。
- **唯一正版获取渠道**：前往 [Clash Verge Rev 官方下载页](/clients/clash-verge-rev/download) 跳转真实 GitHub Releases 仓库（`github.com/clash-verge-rev/clash-verge-rev/releases`）或官方站点 `clashverge.dev`。**绝不通过任何国内百度竞价站下载所谓的“绿色汉化版”**。
- **架构选择检查**：
  - Windows 主流台式/笔记本选 `x64-setup.exe`（仅极少数骁龙本选 `arm64`）；
  - macOS M1–M4 芯片选 `aarch64.dmg`，老款英特尔选 `x64.dmg`；
  - 前期未安装任何需要封闭自研端服务的机场（确保已选用[Clash 兼容服务](/recommend/clash)）。

## 二、核心配置四步操作指南

### 第 1 步：导入第三方订阅链接
1. 打开 Clash Verge Rev，在左侧主导航切换到 **`订阅 / 配置（Profiles）`**。
2. 复制服务商面板中提供的 **`Clash / Mihomo YAML` 订阅链接**（若不会区分看[订阅链接区分说明](/guides/subscription)），粘贴进页面顶部的 URL 输入栏，点击右侧 **`导入（Import）`**。
3. 看到下方生成新配置卡片并弹出导入成功提示后，**点击一下这张配置卡片让它亮起当前激活状态框**；同时可点击卡片菜单设好定时自动更新间隔（如每 12 小时）。

### 第 2 步：选择工作模式并测试节点延迟
1. 在左侧栏切换到 **`代理（Proxies）`**，检查右侧顶部工作模式切换开关牢牢处在 **`规则（Rule）`** 上（切忌日常长期停在 `全局 Global`，否则国内外一切网页都要出国绕行极慢）。
2. 在主要默认代理分组里点一下右上角 **`测速 / Wi-Fi 延迟测试`** 按钮，看到节点右侧出现类似 `45ms`、`120ms` 延迟数值即代表配置解析正常。
3. **AI 业务独立设定**：如果服务商订阅自带 `OpenAI / AI / ChatGPT` 策略分组，点击展开它并将出口节点选在**日本、新加坡或美国**可用节点，避免误挂香港专线触发网页受限（可结合 [ChatGPT 分流说明](/services/chatgpt) 核对）。

### 第 3 步：打开“系统代理”并验证浏览
1. 切到左侧 **`设置（Settings）`**，将 **`系统代理（System Proxy）`** 开关拨到开启状态。
2. 打开电脑浏览器（Chrome / Edge / Safari），分别尝试加载一个国内常看站点（确认极速直连不转圈）及海外目标网页确认加载成功。

### 第 4 步：按需安装 Service Mode 开启 TUN 模式（仅用命令行/游戏/Cursor IDE 时）
普通只用浏览器查资料不需要开 TUN；但当你需要终端 `git clone`、`npm`、`Docker` 或 `Cursor IDE` 也同步出海时：
1. 在 **`设置（Settings）`** 找到 **`服务模式（Service Mode）`**，点击右侧设置图标按提示完成安装系统服务并给予管理员/密码授权（安装完建议彻底重启一次客户端确认状态变为活跃绿标）；
2. 随后将 **`TUN 模式`** 开关拨开（系统下将生成虚拟网卡接管全机器进程，此时依然受 `Rule` 分流保护）。注意打高竞技网游打开专业游戏加速器前请先关闭此开关防抢网卡冲突。

## 三、常见报错与立即可用的自检方法

- **怎么确认某个域名到底走了直连还是走了哪台境外机器？**
  - 点左侧 **`连接（Connections）`**，能直观看到每一个后台软件正连向哪里、用了那条 Rule 规则，方便瞬间找出“为什么这个网站打不开”的原因。
- **开启后全部网页均无法连接 / 退出后桌面断网**：参考 [代理冲突排查](/troubleshooting/proxy-conflict) 与 [无法启动或权限异常](/troubleshooting/cannot-start) 检查系统设置代理状态是否残留死端口。
- **订阅导进来只有一两个字或显示空的**：大概率以前是从 CFW 导出老文件或者复制成了 Base64 接口，换回标准 Clash 接口重导即可（见[空列表排障](/troubleshooting/empty-subscription)）。

<RelatedDocs :links="[
  { title: 'Clash Verge Rev 软件实体百科', href: '/clients/clash-verge-rev/', desc: '完整查看版本号、支持协议清单及平台下载分流页面' },
  { title: 'TUN 模式深度原理与开关时机', href: '/guides/tun-mode', desc: '彻底弄懂什么时候该开系统代理、什么时候必须装服务开 TUN' },
  { title: 'Clash 分流规则与 Merge 覆写', href: '/guides/routing-rules', desc: '为缺失 AI 分组的订阅自己加 5 行配置完美锁定节点' },
  { title: '从停更 CFW 平滑迁移全指南', href: '/guides/migration', desc: '老用户如何安全卸载旧客户端并无损导入原订阅' }
]" />

## 四、常见问题（FAQ）

### Clash Verge Rev 和以前停更的 Clash Verge / Clash for Windows 是什么关系？
原 CFW 与早期 Verge 均已停止维护。Clash Verge Rev 是社区接力活跃维护版本（核实至 `v2.5.10`），搭载 Mihomo 新核原生支撑 VLESS/Reality/Hysteria2。

### 在 Clash Verge Rev 里面为什么有时“系统代理”能打开网页，“TUN 模式”开关却怎么点都弹报错或无效果？
因为操作系统不允许普通用户态软件私自创建全局虚拟网卡。务必在设置界面先安装启用 `Service Mode` 系统服务并重启客户端后再开 TUN。

### 刚导入订阅点连上节点了，怎么确保国内百度、淘宝、微信不走代理，而 ChatGPT 不踩进香港节点？
保持在 Rule 规则模式下，让国内请求自动匹配直连；并在策略组专门为 `AI / ChatGPT` 挑定日/新/美节点，日常默认大组留香港。

### Clash Verge Rev 在 macOS 苹果电脑第一次打开提示“已损坏无法打开”怎么办？
只是缺少苹果商用年费签名触发的 Gatekeeper 拦截，只要确认下载自真实 GitHub 官方 Releases 仓库并挑对了 M 芯片 `aarch64` 包，去系统安全设置授权即可。

### 怎么查看某个网页或者程序到底走的是直连还是哪个代理节点，是不是成功生效了？
点开客户端左侧的 `Connections（连接）` 面板，每个请求的域名、命中分流条件及当前所用远端服务器名一目了然。
