---
title: "Xray-core 网络内核技术百科 — 协议、架构与关联客户端"
shortTitle: "Xray-core 内核"
description: "VLESS、XTLS Vision 与 REALITY 协议的开源参考实现与核心引擎，广泛用于 v2rayN、v2rayNG、v2rayA 与 PassWall2。"
pageLayout: docs
dataStatus: verified
author: 客户端百科研究组
pubDate: "2026-11-26"
updatedDate: "2026-11-26"
verifiedAt: "2026-11-26"
sources:
  - label: "XTLS 官方文档"
    url: "https://xtls.github.io/"
  - label: "GitHub 官方仓库"
    url: "https://github.com/XTLS/Xray-core"
faq:
  - q: "Xray-core 和早期 V2Ray (v2fly/v2ray-core) 是什么关系？"
    a: "Xray-core 最初分支自 v2ray-core 并引入了 XTLS 协议栈，随后独立演进出完整的 VLESS、XTLS RPRX Vision 流控与无需自备证书的 REALITY 传输层技术。由于对新协议标准的第一时间规范定义，Xray-core 已成为当前 VLESS 生态的事实参考标准。"
  - q: "为什么桌面端的 v2rayN 需要同时带 Xray-core 和 sing-box 两个核心？"
    a: "Xray-core 在 VLESS + Vision + REALITY、XHTTP 与传统 VMess 协议上属于上游第一参考实现；但在 Hysteria2、TUIC 与部分特殊场景上则由 sing-box 补全。因此 v2rayN 将两套内核同时纳入并允许按节点自动匹配调度。"
  - q: "使用旧版 v2rayNG 或老旧 V2Ray 客户端连不上 REALITY 节点是内核问题吗？"
    a: "是的。REALITY 协议要求客户端所调用的 Xray-core 版本至少高于 v1.8.0（若要使用更新的 XHTTP 或新参数则需跟进更高版本）。老旧停更端往往停留在早期的 v2ray-core v4/v5，无法识别 pbk、sid 或 sni 里的 REALITY 握手参数。"
  - q: "Xray-core 能不能直接解析机场给的 Clash YAML 订阅？"
    a: "不能。Xray-core 自身仅识别标准 V2Ray/Xray JSON 配置。普通用户在图形端使用 Xray-core 时，通常是从机场面板复制“V2Ray / 通用 Base64 订阅”，再交由 v2rayN、v2rayNG 或 Shadowrocket 自动转为节点清单与核心配置。"
---

# Xray-core（Project X）网络内核实体档案

<AnswerSummary
  title="协议参考实现定位"
  answer="Xray-core（Project X）是 VLESS、XTLS Vision 与 REALITY 等现代传输协议的上游参考实现与核心网络引擎。凭借对零冗余加密流控（Vision）及无需独立域名的 REALITY 伪装握手的支持，它构成了 v2rayN、v2rayNG、v2rayA 以及 OpenWrt PassWall2 等主流软件的核心支柱。"
  scope="实体类型：底层网络核心 ｜ 当前核实版本：v26.11.9 ｜ 授权协议：MPL-2.0"
  status="Active Core"
  verifiedAt="2026-11-26"
/>

<SoftwareInfoTable client-id="xray-core" />

## 一、核心技术贡献：VLESS、Vision 与 REALITY

在理解现代客户端版本迭代时，Xray-core 的三大技术特性决定了大量“旧软件为什么突然连不上新机场”的根本原因：

1. **VLESS 极简传输协议**：去除早期 VMess 对系统时间同步（±90 秒内）与内置冗余对称加密块的强依赖，仅承担轻量化身份验证并交由外层 TLS 或 REALITY 保障传输安全性。
2. **XTLS RPRX-Vision 流控机制**：精准识别并消除“TLS-in-TLS”嵌套特征（TLS 套壳指纹），在保持完整加密的同时提升高并发吞吐性能。
3. **REALITY 无证书伪装握手**：服务端不再需要自行购买域名与申请 SSL 证书，即可直接向真实海外高信誉网站的 TLS 证书指纹进行对齐，在遇到阻断识别时具备极强的抗探测能力。

## 二、常见基于 Xray-core 的图形与服务端客户端

| 客户端名称 | 适用系统 | 使用方式与核心调度策略 | 相关入口 |
|---|---|---|---|
| **v2rayN** | Windows / macOS / Linux | 默认使用 Xray-core 处理 VLESS/VMess/Trojan/SS；遇到 Hy2 自动切 sing-box | [查看详情](/clients/v2rayn/) |
| **v2rayNG** | Android | 官方正统 Xray-core 安卓图形壳（集成 AndroidLibXrayLite），跟进最快 | [查看详情](/clients/v2rayng/) |
| **v2rayA** | Linux / 路由器 / NAS | 提供浏览器 Web 控制台，后端直接调用 Xray-core 实现局域网透明网关 | [查看详情](/clients/v2raya/) |
| **PassWall2** | OpenWrt 软路由 | 路由器重度分流插件，常配合 Xray-core 分片规则与 geosite 规则集使用 | [查看详情](/clients/passwall2/) |

## 三、选型与机场订阅格式搭配注意事项

- **订阅地址别拿错**：使用 v2rayN、v2rayNG 或 v2rayA 时，在机场后台应复制 **“V2Ray / 通用 Base64 订阅”**，切勿将专供 Clash 使用的 `.yaml` 链接直接粘贴导入，否则会出现节点列表为空或格式解析失败。
- **确保同步升级 GUI**：当发现新导入节点提示“不支持 `realitySettings` / `spiderX` / `xhttp`”时，说明客户端捆绑的 Xray-core 内核过于陈旧，应及时从官方 GitHub Releases 更新完整安装包（包含最新版 `xray.exe` 或安卓 APK）。

<DownloadCard client-id="xray-core" />

## 常见问题（FAQ）

### Xray-core 和早期 V2Ray (v2fly/v2ray-core) 是什么关系？

Xray-core 最初分支自 v2ray-core 并引入了 XTLS 协议栈，随后独立演进出完整的 VLESS、XTLS RPRX Vision 流控与无需自备证书的 REALITY 传输层技术。由于对新协议标准的第一时间规范定义，Xray-core 已成为当前 VLESS 生态的事实参考标准。

### 为什么桌面端的 v2rayN 需要同时带 Xray-core 和 sing-box 两个核心？

Xray-core 在 VLESS + Vision + REALITY、XHTTP 与传统 VMess 协议上属于上游第一参考实现；但在 Hysteria2、TUIC 与部分特殊场景上则由 sing-box 补全。因此 v2rayN 将两套内核同时纳入并允许按节点自动匹配调度。

### 使用旧版 v2rayNG 或老旧 V2Ray 客户端连不上 REALITY 节点是内核问题吗？

是的。REALITY 协议要求客户端所调用的 Xray-core 版本至少高于 v1.8.0（若要使用更新的 XHTTP 或新参数则需跟进更高版本）。老旧停更端往往停留在早期的 v2ray-core v4/v5，无法识别 pbk、sid 或 sni 里的 REALITY 握手参数。

### Xray-core 能不能直接解析机场给的 Clash YAML 订阅？

不能。Xray-core 自身仅识别标准 V2Ray/Xray JSON 配置。普通用户在图形端使用 Xray-core 时，通常是从机场面板复制“V2Ray / 通用 Base64 订阅”，再交由 v2rayN、v2rayNG 或 Shadowrocket 自动转为节点清单与核心配置。

<RelatedDocs :links="[
  { title: 'v2rayN 桌面客户端百科', href: '/clients/v2rayn/', desc: '内置 Xray-core 与 sing-box 的 Windows/macOS/Linux 主力端' },
  { title: 'v2rayNG 安卓端百科与 APK 下载', href: '/clients/v2rayng/', desc: 'Android 生态中最忠实还原 Xray-core 的官方免费客户端' },
  { title: 'REALITY 协议原理与客户端兼容性', href: '/protocols/reality', desc: '深入查看支持 VLESS-REALITY 的全平台软件列表' }
]" />
