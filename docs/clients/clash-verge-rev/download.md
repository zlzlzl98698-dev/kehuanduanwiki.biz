---
title: "Clash Verge Rev 官方下载指南 — 安装包架构与防骗校验"
shortTitle: "Clash Verge Rev 下载"
description: "获取 Clash Verge Rev (v2.5.10) 官方 GitHub Releases 与 clashverge.dev 正版下载入口，精准区分 Windows x64/ARM64、macOS 芯片及 Linux 安装包。"
pageLayout: directory
dataStatus: verified
author: 客户端百科研究组
pubDate: "2026-11-26"
updatedDate: "2026-11-26"
verifiedAt: "2026-11-26"
faq:
  - q: "Windows 下载 Clash Verge Rev 时，应该选 setup.exe 还是 portable.zip 便携版？"
    a: "绝大多数桌面用户直接选 x64-setup.exe 安装包，能正确注册开箱所需的 WebView2 环境以及后台 Verge Service（TUN 模式必备）；portable 便携压缩包适合懂目录权限的 U 盘随身场景，但切换设备时需自行留意系统服务残留。"
  - q: "M1/M2/M3/M4 芯片的 MacBook 应该下哪个后缀，打开弹出已损坏怎么处理？"
    a: "Apple Silicon 芯片（M 系列）统一选 aarch64.dmg 或 arm64.dmg，Intel 老款 Mac 选 x64.dmg。因开源应用未购买苹果高额年费企业公证签名，首次拖入应用程序后若遇系统隔离提示，需参照 macOS 客户端指南放行。"
---

# Clash Verge Rev 官方下载来源与安装校验

<AnswerSummary
  title="官方下载核实结论"
  answer="Clash Verge Rev（当前核实版本 v2.5.10）由 GitHub 官方仓库 clash-verge-rev/clash-verge-rev 及官方主页 clashverge.dev 免费开源发布。下载安装时务必避开国内搜索引擎竞价广告中出现的仿冒拼音站及所谓内置免费节点的网盘重打包。"
  scope="支持系统：Windows / macOS / Linux ｜ 包格式：.exe / .msi / .dmg / .deb / .rpm / .AppImage"
  status="active"
  verifiedAt="2026-11-26"
/>

<DownloadCard client-id="clash-verge-rev" />

## 分系统架构选包快速对照表

| 操作系统 | 硬件处理器架构 | GitHub Releases 推荐文件名特征 | 核心安装注意事项 |
|---|---|---|---|
| **Windows 10 / 11** | 主流 Intel / AMD (64位) | `Clash.Verge_*_x64-setup.exe` | 首次安装确保系统自带 Microsoft Edge WebView2 运行时正常 |
| **Windows ARM** | Snapdragon 等 ARM64 笔记本 | `Clash.Verge_*_arm64-setup.exe` | 勿误装 x64 模拟转译包，原生 ARM64 兼容 WinTUN 更稳 |
| **macOS** | Apple Silicon (M1–M4) / Intel | M 系列选 `aarch64.dmg`；Intel 选 `x64.dmg` | 首次启动前请确认移入 Applications 文件夹并用终端移除隔离属性 |
| **Linux 桌面** | Ubuntu/Debian 或 Fedora/通用 | `.deb` / `.rpm` / `.AppImage` | Wayland 环境建议同步核对显卡渲染变量，无桌面服务器请用核心二进制 |

## 正版包体安全防投毒核对步骤

1. **核对 GitHub 仓库完整所有者**：地址栏必须严格显示 `github.com/clash-verge-rev/clash-verge-rev/releases`，绝不要点击名称相似、多一个连字符或少字母的镜像克隆仓库。
2. **比对官方发布页的校验摘要**：高安全性办公电脑上下载安装包后，可通过 Windows `CertUtil -hashfile` 或 macOS `shasum -a 256` 核对文件哈希值是否与 Releases 页面附带说明完全吻合。
3. **远离“绿色破解版 / 自带节点端”**：开源客户端本身不包含任何付费机场账号；所有号称打开即可免费看视频的网盘打包压缩包，常附带远程控制木马或窃取浏览器 Cookie 的恶意脚本。

## 常见问题（FAQ）

### Windows 下载 Clash Verge Rev 时，应该选 setup.exe 还是 portable.zip 便携版？

绝大多数桌面用户直接选 x64-setup.exe 安装包，能正确注册开箱所需的 WebView2 环境以及后台 Verge Service（TUN 模式必备）；portable 便携压缩包适合懂目录权限的 U 盘随身场景，但切换设备时需自行留意系统服务残留。

### M1/M2/M3/M4 芯片的 MacBook 应该下哪个后缀，打开弹出已损坏怎么处理？

Apple Silicon 芯片（M 系列）统一选 aarch64.dmg 或 arm64.dmg，Intel 老款 Mac 选 x64.dmg。因开源应用未购买苹果高额年费企业公证签名，首次拖入应用程序后若遇系统隔离提示，需参照 macOS 客户端指南放行。

<RelatedDocs :links="[
  { title: 'Clash Verge Rev 主百科档案', href: '/clients/clash-verge-rev/', desc: '查看核心特性、订阅格式与兼容机场指南' },
  { title: '如何清理旧 CFW Service 启动冲突', href: '/troubleshooting/tun-error', desc: '装完 Verge 开启 TUN 报红错误的排查修复' },
  { title: '订阅导入 3 分钟从零上手教程', href: '/guides/subscription', desc: '装好客户端后正确导入机场订阅链接' }
]" />
