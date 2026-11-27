---
title: "FlClash 官方下载指南 — 桌面四端与 Android 架构匹配"
shortTitle: "FlClash 下载"
description: "获取 FlClash (v0.9.5) 唯一官方 GitHub Releases（chen08209/FlClash）正版下载入口，覆盖 Windows、macOS、Linux 与 Android 多平台安装指引。"
pageLayout: directory
dataStatus: verified
author: 客户端百科研究组
pubDate: "2026-11-26"
updatedDate: "2026-11-26"
verifiedAt: "2026-11-26"
faq:
  - q: "为什么 GitHub 上的 FlClash 有 setup.exe 安装版和 android APK，却没有 iOS 商店版本？"
    a: "由于开发者专注以 Flutter + Mihomo 服务 Windows、macOS、Linux 与 Android 四端免费开源用户，目前并未提交 Apple App Store 上架版；如果同时需要在 iPhone 上用同款 Mihomo YAML 生态，iOS 可配合 Clash Mi、Karing 或 Stash。"
  - q: "在电脑安装 FlClash 覆盖升级新版本时，原有的机场订阅和 WebDAV 同步设置会丢失吗？"
    a: "不会。桌面版覆盖安装或 Android 原签名同包升级均会保留本地应用配置数据目录；但仍建议养成在进行大版本号跨越前先点一次 WebDAV 备份或导出配置副本的习惯。"
---

# FlClash 官方下载来源与安装校验

<AnswerSummary
  title="官方下载核实结论"
  answer="FlClash（当前核实版本 v0.9.5）是一款采用 Flutter 与 Mihomo 核心的免费开源跨平台客户端，唯一官方下载来源为 GitHub 仓库 chen08209/FlClash/releases，原生涵盖 Windows、Android、macOS 与 Linux 四大系统。"
  scope="支持系统：Windows / Android / macOS / Linux ｜ 包格式：.exe / .apk / .dmg / .deb / .AppImage"
  status="active"
  verifiedAt="2026-11-26"
/>

<DownloadCard client-id="flclash" />

## 四大平台官方包体选型参照表

| 目标设备 | 官方推荐发行包特征 | 典型系统适配注意点 |
|---|---|---|
| **Windows 电脑** | `FlClash-*-windows-amd64-setup.exe` | 安装完成后若需开启 TUN 虚拟网卡接管全系统流量，请允许管理员提权授权 |
| **Android 手机/平板** | `FlClash-*-android-arm64-v8a.apk` | 老旧 32 位安卓机选 `armeabi-v7a.apk`，国产手机装完建议设后台电池白名单 |
| **macOS 电脑** | Apple 芯片选 `macos-arm64.dmg`；Intel 选 `amd64.dmg` | 首次放入应用程序目录打不开时，通过终端移除隔离标即可正常启动 |
| **Linux 桌面** | `linux-amd64.deb` / `.AppImage` | Debian / Ubuntu 系列推荐直接安装 `.deb` 包获得完整桌面菜单快捷方式 |

## 安全下载与配置同步建议

- **认准唯一开源仓库地址**：确认浏览器访问的是 `https://github.com/chen08209/FlClash/releases`。任何搜索广告跳转出的汉语拼音仿冒下载站点（如“flclash中文官网.com”）均为高风险非官方站点。
- **善用内置 WebDAV 打通 PC 与安卓**：如果同时给家里 Windows 电脑与随身安卓手机装了 FlClash，可以在两台设备上绑定同一套坚果云或私有 WebDAV 目录，实现订阅清单与分流设置的轻量备份与恢复。

## 常见问题（FAQ）

### 为什么 GitHub 上的 FlClash 有 setup.exe 安装版和 android APK，却没有 iOS 商店版本？

由于开发者专注以 Flutter + Mihomo 服务 Windows、macOS、Linux 与 Android 四端免费开源用户，目前并未提交 Apple App Store 上架版；如果同时需要在 iPhone 上用同款 Mihomo YAML 生态，iOS 可配合 Clash Mi、Karing 或 Stash。

### 在电脑安装 FlClash 覆盖升级新版本时，原有的机场订阅和 WebDAV 同步设置会丢失吗？

不会。桌面版覆盖安装或 Android 原签名同包升级均会保留本地应用配置数据目录；但仍建议养成在进行大版本号跨越前先点一次 WebDAV 备份或导出配置副本的习惯。

<RelatedDocs :links="[
  { title: 'FlClash 完整百科与用法指南', href: '/clients/flclash/', desc: '查看适用人群、特色能力与 WebDAV 说明' },
  { title: 'FlClash vs Clash Verge Rev 对比', href: '/compare/clients/clash-verge-rev-vs-flclash', desc: '看桌面精细覆写与 Flutter 跨端极简如何抉择' },
  { title: 'v2rayNG vs FlClash 安卓对比', href: '/compare/clients/v2rayng-vs-flclash', desc: '安卓手机该选 Base64 轻量还是 Clash 分流？' }
]" />
