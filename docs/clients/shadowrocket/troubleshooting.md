---
title: Shadowrocket 常见故障排查指南 — 订阅失败、节点超时与权限异常
shortTitle: 故障排查
description: 整理 Shadowrocket 使用过程中高频出现的订阅更新失败、节点超时、TUN 异常及端口占用解决方案。
pageLayout: docs
dataStatus: verified
author: 客户端百科研究组
pubDate: 2026-11-26
updatedDate: 2026-11-26
verifiedAt: 2026-11-26
---

# Shadowrocket 常见故障排查与排错步骤

<AnswerSummary
  title="排障黄金四步"
  answer="遇到 Shadowrocket 无法联网时，请按顺序排查：① 核对本地系统时间偏差不超过 90 秒；② 测试订阅地址在浏览器能否打开及节点是否全超时；③ 检查是否存在其他 VPN/代理软件或端口占用冲突；④ 确认配置文件未被损坏。"
  verifiedAt="2026-11-26"
/>

## 本软件高频已知问题

- **中国大陆区 App Store 未上架，需海外区账号购买**
- **Apple Silicon Mac 可运行 iOS 版但部分系统桌面特性不如原生 macOS 客户端**

## 关联通用排障文档

<RelatedDocs :links="[
  { title: '订阅更新失败排查', href: '/troubleshooting/subscription-failed', desc: 'HTTP 401/403/404 与拉取超时原因' },
  { title: '节点全部超时解决思路', href: '/troubleshooting/all-timeout', desc: '排除机场过期、本地系统时间与防火墙阻断' },
  { title: 'TUN 模式异常排查', href: '/troubleshooting/tun-error', desc: 'Windows 服务权限与虚拟网卡路由冲突' },
  { title: '网络日志脱敏工具', href: '/tools/log-sanitizer', desc: '求助前先去除订阅 Token 与真实 IP' }
]" />
