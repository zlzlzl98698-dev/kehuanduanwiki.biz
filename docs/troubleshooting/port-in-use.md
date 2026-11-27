---
title: "本地 7890 / 7897 / 10808 端口被占用排查 — 查杀残留核心与安全改端口方法"
shortTitle: "7890/10808 端口占用排查"
description: "处理软件报 Address already in use / bind: Only one usage of each socket address is normally permitted，用系统命令行精确定位占用 7890、7897、10808 端口的幽灵核心进程或别款软件。"
pageLayout: docs
dataStatus: verified
author: 客户端百科研究组
pubDate: "2026-11-26"
updatedDate: "2026-11-26"
verifiedAt: "2026-11-26"
primaryKeyword: "代理端口被占用怎么解决"
faq:
  - q: "日志出现 “bind: Only one usage of each socket address” 或 “address already in use: 127.0.0.1:7890”，这是什么意思？"
    a: "意思是“同一个门牌号（端口号）已经被另一位程序抢先占走了”。常见原因有二：1）刚才你电脑上同时开了另一款代理工具（例如把 v2rayN、Clash Verge Rev 或某款网游加速器、甚至服务商专属客户端叠在一起同时打开了）；2）前一次关掉旧软件时 UI 界面关了，但它底下藏着的 mihomo.exe 或 clash-win64.exe 核心进程没死透卡死在后台占着 7890/7897 端口！"
  - q: "Windows 和 macOS 上分别用哪一条最快命令能揪出“到底是谁偷占了 7890 或 10808 端口”？"
    a: "在 Windows PowerShell 或 CMD 输入 netstat -ano | findstr :7890 ，看最右侧那串数字（PID 进程号），然后再查任务管理器“详细信息”对应 PID 就能看到程序名（或敲 tasklist | findstr 那个PID）；在 macOS 或 Linux 终端直接敲 lsof -i :7890 一眼就会打印出占坑程序的精准名字与 PID。"
  - q: "如果两个必须并存的程序确实都需要用本地监听口，直接进客户端设置改一个新端口号行不行？"
    a: "完全可以且非常推荐！只要是 1024 到 65535 之间没被其他软件使用的空端口（比如把 Clash Verge Rev 混合端口从 7890/7897 顺手改到 17897 或 27890）即可避开撞车。不过需要注意：改完端口号后，如果有单独配置在终端的 HTTP_PROXY 环境变量或者浏览器自定义扩展设置，记得同步更新成新的门牌号！"
  - q: "有时发现 7890 既没开第二个代理软件也没发现残留内核，Windows 却还是说端口被系统保留禁止绑定，这是怎么回事？"
    a: "Windows 系统启用 Hyper-V / WSL2 / Docker Desktop 后，系统网络栈会自动批量预划走几段“动态排除保留端口区间（Excluded Port Ranges）”，偶尔恰好把 7890、10808 或 7897 圈进禁用区导致任何普通软件都 bind 失败！用命令行 netsh interface ipv4 show excludedportrange protocol=tcp 查一下，避开被圈住的区间换个干净端口（如 27897）一秒通畅。"
---

# 本地 7890 / 7897 / 10808 端口被占用排查与保留端口区间解法

<AnswerSummary
  title="端口撞车极速排除：杀透后台幽灵核心进程 → 检查多端并发争抢 → Windows 用户查 Hyper-V 保留端口禁用表"
  answer="只要客户端启动提示 address already in use 或端口绑定失败，代表已有进程抢先占用本地监听门牌号。解决只需按三个层次查清：1）检查是否同时开了多款代理软件、网游加速器或机场专属 App；2）上一次关闭程序后 UI 退出但底层核心（mihomo.exe / xray.exe）卡在后台没有退干净，在 Windows 用 netstat -ano | findstr :端口号（Mac/Linux 用 lsof -i :端口号）揪出 PID 杀掉即可；3）如果装有 Docker/WSL2/Hyper-V 的 Windows 机器找不到占用进程却依旧报错，通常是系统动态预留了该端口，避开 excludedportrange 换到 27897 等干净端口即立效解决。"
  scope="所属一级栏目：故障排查 ｜ 关联排障：多代理端口冲突 / 假连通排查 ｜ 核实日期：2026-11-26"
  status="Diagnostic Playbook"
  verifiedAt="2026-11-26"
/>

## 一、快速排查四步动作

| 步骤 | 操作系统操作指令 | 怎么判断与解决？ |
|---|---|---|
| **1. 排查其他活跃代理** | 目视检查桌面托盘栏，或按任务管理器找多余代理软件 | 记住铁律：**同一台机器同一时刻只运行唯一一款代理客户端**（包括各种游戏加速器和专属 App，用另一个之前务必彻底退出前一个） |
| **2. 抓出幽灵核心进程 PID** | **Win**: `netstat -ano \| findstr :7897`<br>**Mac/Linux**: `lsof -i :7897` | 记下末尾的 **PID 数字**，查清是不是 `mihomo.exe`、`clash.exe` 或 `xray.exe` 死而不僵，直接 `taskkill /F /PID 编号`（或 Mac `kill -9 PID`）清空 |
| **3. 查 Windows 系统禁用区间** | `netsh interface ipv4 show excludedportrange protocol=tcp` | 若装了 **WSL2 / Hyper-V / Docker** 且看见 `7890` / `7897` / `10808` 恰好落在了打印出的范围黑名单内，无需折腾重启，直接跳去第 4 步 |
| **4. 修改客户端监听混合端口** | 在客户端设置页更改 `Mixed Port`（如改为 `27897` 或 `37890`） | 修改完后点击保存并重启客户端，同步验证“系统代理”是否自动更新为新端口 |

## 二、主流软件默认端口号记忆锚点（防撞车必备）

不同客户端出厂默认值经常彼此接近甚至重叠，多软件备胎并装在电脑里时极易撞车：
- **Clash Verge Rev**：常见默认混合端口 **`7897`**（旧版 `7890`）；
- **v2rayN**：默认 SOCKS5 为 **`10808`**、HTTP 为 **`10809`**、PAC 等衍生口顺延至 `10810+`；
- **FlClash / Stash / 机场定制专属端**：大量直接沿用了老 Clash 习惯的 **`7890`** 混合端口（所以如果你装了一个专属端又开了旧插件，极易在 `7890` 正面撞个正着）。

<RelatedDocs :links="[
  { title: '系统代理端口冲突与多端打架排查', href: '/troubleshooting/proxy-conflict', desc: '不仅查本地 bind 失败，更教你抓出浏览器插件死指旧端口造成的假断网' },
  { title: '节点延迟绿灯但打不开网页诊断', href: '/troubleshooting/cannot-connect', desc: '排查系统代理写死旧号段与 Connections 不进流量的根因' },
  { title: '系统代理 HTTP 与 SOCKS 工作机制', href: '/guides/system-proxy', desc: '改了混合端口号以后，别忘更新终端环境变量里的端口值' },
  { title: '1+1+2 备用客户端防冲突指南', href: '/risks/alternatives', desc: '在一台电脑安装两套备胎软件时如何正确错开启动' }
]" />

## 三、常见问题（FAQ）

### 日志出现 “bind: Only one usage of each socket address” 或 “address already in use: 127.0.0.1:7890”，这是什么意思？
说明 `7890` 号本地端口已经先被别的应用（或者上次没彻底退干净的后台幽灵核心进程）占住了，导致当前客户端绑定失败。

### Windows 和 macOS 上分别用哪一条最快命令能揪出“到底是谁偷占了 7890 或 10808 端口”？
Windows 终端敲 `netstat -ano | findstr :端口号` 后对照 PID 去任务管理器核对；macOS 或 Linux 敲 `lsof -i :端口号` 可直接看到进程全称与 PID。

### 如果两个必须并存的程序确实都需要用本地监听口，直接进客户端设置改一个新端口号行不行？
行得通。改到 `1024–65535` 范围内未冲突端口号并重启服务即可；只需同步更新你终端之前手动写死在环境变量里的端口号即可。

### 有时发现 7890 既没开第二个代理软件也没发现残留内核，Windows 却还是说端口被系统保留禁止绑定，这是怎么回事？
常见于开启了 Hyper-V、WSL2 或 Docker 的机器——Windows 系统会把一批端口动态划成保留独占区，用 `netsh interface ipv4 show excludedportrange protocol=tcp` 核对后避开换个新号即可。
