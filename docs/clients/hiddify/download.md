---
title: "Hiddify 官方下载指南 — 全平台开源安装与商店获取方式"
shortTitle: "Hiddify 下载"
description: "获取 Hiddify (v5.9.15) 官方 GitHub Releases（hiddify/hiddify-app）与官方官网 hiddify.com 下载入口，覆盖 Windows、Android、iOS、macOS 及 Linux 五大平台。"
pageLayout: directory
dataStatus: verified
author: 客户端百科研究组
pubDate: "2026-11-26"
updatedDate: "2026-11-26"
verifiedAt: "2026-11-26"
faq:
  - q: "Windows 安装 Hiddify 时，选 Hiddify-Windows-Setup-x64.exe 还是 Portable 便携版好？"
    a: "常规办公及家用 Windows 10/11 推荐直接选 Setup-x64.exe 安装程序，能在系统正确配置快捷方式与 TUN 服务提权；仅有受限电脑无法写入 Program Files 目录时才使用 Portable 压缩包。"
  - q: "iPhone 在哪里下载正版免费的 Hiddify？需要美区 Apple ID 吗？"
    a: "是的。虽然 Hiddify 在 iOS 上完全免费，但同样未上架中国大陆区 App Store。你需要使用非国区（如美区 / 港区 / 台区）Apple ID 登录 App Store 搜索 Hiddify Proxy & VPN 并免费下载。"
---

# Hiddify 官方下载来源与安装校验

<AnswerSummary
  title="官方下载核实结论"
  answer="Hiddify（当前核实版本 v5.9.15）是基于 sing-box 引擎打造的全开源跨平台免费软件（GPL-3.0 协议），官方唯一下载仓库为 github.com/hiddify/hiddify-app/releases 与官方项目主站 hiddify.com，覆盖 Windows、macOS、Linux、Android 以及非国区 Apple App Store。"
  scope="支持系统：Windows / Android / iOS / macOS / Linux ｜ 包格式：.exe / .msix / .apk / .dmg / .AppImage / .deb / App Store"
  status="active"
  verifiedAt="2026-11-26"
/>

<DownloadCard client-id="hiddify" />

## 五大操作系统官方包体精准对照

| 目标设备 | 官方发布分发通道 | 推荐选择的文件标识 / 说明 |
|---|---|---|
| **Windows 10/11** | GitHub Releases / Microsoft Store | `Hiddify-Windows-Setup-x64.exe`（若为 ARM64 本则选对应 arm64 包） |
| **Android 手机** | GitHub Releases / Google Play | 现代手机选 `Hiddify-Android-arm64.apk` 或 `universal.apk` |
| **iOS / iPadOS** | 海外区 Apple App Store | 免费下载，切勿相信任何第三方网页推送的免越狱“企业签 IPA” |
| **macOS 电脑** | GitHub Releases | `Hiddify-MacOS.dmg`（通用架构，根据商店及开源页提示拖入应用目录） |
| **Linux 桌面** | GitHub Releases | `Hiddify-Linux-x64.AppImage` 或 `.deb`（视 Ubuntu/Debian 包管理习惯） |

## 装完首次打开的两个核心检查动作

1. **先选“地区预设（Region）”**：Hiddify 初始化时会询问所在地区语言或直连规则集（如选择 `China` 规则集），确保国内网站与微信自动直连而海外流量走节点。
2. **核对无广告与零内置节点**：官方原版 Hiddify 界面干净无任何弹窗广告；任何弹窗提示“充值会员解锁 VIP 通道”的同名客户端均属第三方盗版二改应用。

## 常见问题（FAQ）

### Windows 安装 Hiddify 时，选 Hiddify-Windows-Setup-x64.exe 还是 Portable 便携版好？

常规办公及家用 Windows 10/11 推荐直接选 Setup-x64.exe 安装程序，能在系统正确配置快捷方式与 TUN 服务提权；仅有受限电脑无法写入 Program Files 目录时才使用 Portable 压缩包。

### iPhone 在哪里下载正版免费的 Hiddify？需要美区 Apple ID 吗？

是的。虽然 Hiddify 在 iOS 上完全免费，但同样未上架中国大陆区 App Store。你需要使用非国区（如美区 / 港区 / 台区）Apple ID 登录 App Store 搜索 Hiddify Proxy & VPN 并免费下载。

<RelatedDocs :links="[
  { title: 'Hiddify 全端技术档案', href: '/clients/hiddify/', desc: '了解 GPL-3.0 全开源属性与 sing-box 特性' },
  { title: 'Hiddify vs Karing 横向对比', href: '/compare/clients/hiddify-vs-karing', desc: '全开源极简切换与多订阅合并引擎怎么挑' },
  { title: '客户端安装五步安全核查', href: '/tools/install-checklist', desc: '装前排查来源与权限规范' }
]" />
