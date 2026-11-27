---
title: "v2rayN 官方下载指南 — 多平台安装包与内核版本区分"
shortTitle: "v2rayN 下载"
description: "获取 v2rayN (7.25.6) 唯一官方 GitHub Releases（2dust/v2rayN）下载源，区分 Windows SelfContained 独立版、With-Core 含核版及 macOS/Linux 包体。"
pageLayout: directory
dataStatus: verified
author: 客户端百科研究组
pubDate: "2026-11-26"
updatedDate: "2026-11-26"
verifiedAt: "2026-11-26"
faq:
  - q: "GitHub 下载列表里 v2rayN-windows-64.zip 和 v2rayN-windows-64-SelfContained.zip 有什么区别？"
    a: "Standard 普通版依赖电脑预先装好对应版本的 Microsoft .NET Desktop Runtime，包体较小；SelfContained 独立版已经将所需的 .NET 运行时库打包在压缩包内，新装系统或提示缺少 .NET 环境打不开软件时直接下载 SelfContained 版解压即可启动。"
  - q: "为什么有些文件标着 With-Core，而有的版本解压后里面没有 xray.exe？"
    a: "不带 With-Core 字样的纯外壳包体积很小，适合老用户覆盖升级保留旧内核；新手第一次安装必须挑选包含核心文件的完整压缩包（如 v2rayN-windows-64-desktop.zip 或 SelfContained 含核整合包），否则点开后启用系统代理会提示找不到内核进程。"
---

# v2rayN 官方下载来源与安装校验

<AnswerSummary
  title="官方下载核实结论"
  answer="v2rayN（当前核实版本 7.25.6）唯一官方开源发行源位于 GitHub 仓库 2dust/v2rayN/releases，没有任何单独的中文付费官网或所谓会员下载站。自 v7 架构升级后，除 Windows 主力压缩包外，官方同步提供 macOS (.dmg) 与 Linux (.deb / .AppImage) 安装包。"
  scope="支持系统：Windows / macOS / Linux ｜ 内核依赖：Xray-core + sing-box"
  status="active"
  verifiedAt="2026-11-26"
/>

<DownloadCard client-id="v2rayn" />

## Windows / macOS / Linux 发行包命名含义速查

| 适用环境 | 推荐压缩包 / 安装包后缀 | 关键选包提示 |
|---|---|---|
| **Windows 新装机（零基础推荐）** | `v2rayN-windows-64-SelfContained.zip` | 内置 .NET 运行时及基础核心，彻底免除双击报错缺组件问题 |
| **Windows 已装 .NET 8/9 环境** | `v2rayN-windows-64.zip` | 若发现解压后缺 `xray.exe` / `sing-box.exe`，需选带 Core 版本或在软件内升级核心 |
| **macOS 苹果芯片 / Intel** | `v2rayN-macos-arm64.dmg` / `x64.dmg` | Apple Silicon 选 arm64，拖入应用程序目录后留意首次安全授权 |
| **Linux 桌面发行版** | `v2rayN-linux-64.deb` / `.AppImage` | Debian/Ubuntu 用 `.deb`；跨发行版用 `.AppImage`（注意赋予可执行权限） |

## 常见安装防坑要点（解压目录与杀软误报）

1. **先完整解压再双击启动**：切忌直接在 Windows 压缩包预览窗口里双击 `v2rayN.exe`，必须右键“全部解压缩”到单独纯英文路径文件夹（如 `D:\Tools\v2rayN`），不要放进需要高管理员权限写入的 `C:\Program Files`。
2. **谨防域名仿冒网站**：搜索结果里经常混有以 v2rayN 命名的非官方中文博客站，其中部分页面诱导下载被篡改后的老旧打包，务必认准地址栏 `https://github.com/2dust/v2rayN/releases`。

## 常见问题（FAQ）

### GitHub 下载列表里 v2rayN-windows-64.zip 和 v2rayN-windows-64-SelfContained.zip 有什么区别？

Standard 普通版依赖电脑预先装好对应版本的 Microsoft .NET Desktop Runtime，包体较小；SelfContained 独立版已经将所需的 .NET 运行时库打包在压缩包内，新装系统或提示缺少 .NET 环境打不开软件时直接下载 SelfContained 版解压即可启动。

### 为什么有些文件标着 With-Core，而有的版本解压后里面没有 xray.exe？

不带 With-Core 字样的纯外壳包体积很小，适合老用户覆盖升级保留旧内核；新手第一次安装必须挑选包含核心文件的完整压缩包（如 v2rayN-windows-64-desktop.zip 或 SelfContained 含核整合包），否则点开后启用系统代理会提示找不到内核进程。

<RelatedDocs :links="[
  { title: 'v2rayN 客户端完全档案', href: '/clients/v2rayn/', desc: '了解 Xray-core 与 sing-box 双核配置逻辑' },
  { title: '软件闪退或缺少 .NET 排查', href: '/troubleshooting/cannot-start', desc: '解决 Windows/Mac 无法启动的五项排障步骤' },
  { title: 'Clash Verge Rev vs v2rayN 对比', href: '/compare/clients/clash-verge-rev-vs-v2rayn', desc: '对比两款桌面主流开源端的选择依据' }
]" />
