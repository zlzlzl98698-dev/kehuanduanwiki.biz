---
title: 官方软件下载中心 — 正版 GitHub Releases 与 App Store 导航
shortTitle: 官方下载中心
description: 客户端百科官方下载导航中心，按操作系统、CPU 架构、软件类型与维护状态筛选正版下载通道，严格区分官方软件下载与机场商业推广链接。
pageLayout: directory
dataStatus: verified
author: 客户端百科研究组
pubDate: 2026-11-26
updatedDate: 2026-11-26
verifiedAt: 2026-11-26
---

# 官方软件下载中心

<AnswerSummary
  title="官方下载安全原则"
  answer="代理客户端涉及系统全部网络流量、TLS 证书及本地配置权限，切勿从搜索引擎竞价广告、未知网盘或非授权汉化站下载安装包。本站所有官方下载卡片仅指向软件开发者公开的 GitHub 项目 Releases、官方商店页面（App Store）或软件官方主页，不托管修改版、破解版，也不将商业推广按钮伪装成软件下载按钮。"
  scope="开源项目的版本号与发布日期在每次静态构建前通过 GitHub Releases API 核实；商店闭源应用与待复核项目均标注核实状态。"
  status="Official Source Directory"
  verifiedAt="2026-11-26"
/>

## 一、快速筛选官方下载入口

<ClientDirectory mode="downloads" />

## 二、安装包格式与 CPU 架构速查

| 操作系统 | 常见安装包格式 | CPU 架构确认要点 |
|---|---|---|
| **Windows** | `.exe`（安装程序）、`.msi`、`.zip`（便携包） | 常规 Intel/AMD 选 `x64` / `amd64`；ARM 笔记本选 `arm64` |
| **macOS** | `.dmg`、`.pkg`、App Store | Apple Silicon（M1–M4）选 `arm64 / aarch64`；Intel Mac 选 `x64 / x86_64` |
| **Android** | `.apk`（含架构包或 `universal` 通用包） | 现代手机几乎全选 `arm64-v8a`；老旧设备或盒子按需选 `armeabi-v7a` |
| **iOS / iPadOS** | App Store 官方应用 | Shadowrocket、Stash、Quantumult X、Surge 5 等需非中国大陆区 App Store，部分为付费应用 |
| **Linux** | `.deb`、`.rpm`、`.AppImage`、Docker | Ubuntu/Debian 选 `.deb`；Fedora/RHEL 选 `.rpm`；服务器推荐 `v2rayA` |
| **OpenWrt** | `.ipk`、`.apk`（OpenWrt 24.10+） | 必须同时核对 OpenWrt 大版本、防火墙框架（fw3/fw4）与路由器芯片架构 |

## 三、核心客户端下载卡片直达

<DownloadCard client-id="clash-verge-rev" />
<DownloadCard client-id="v2rayn" />
<DownloadCard client-id="shadowrocket" />
<DownloadCard client-id="v2rayng" />
<DownloadCard client-id="flclash" />
<DownloadCard client-id="hiddify" />
<DownloadCard client-id="karing" />
