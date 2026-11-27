---
title: "Shadowrocket 与 Quantumult X 对比"
shortTitle: "Shadowrocket vs Quantumult X"
description: "小火箭开箱即用适合 95% 机场用户；圈 X 强在 HTTP 重写（Rewrite）、MITM 抓包与 JS Task 定时脚本，但原生对部分新协议与 Clash 订阅需解析脚本。"
pageLayout: wiki
dataStatus: verified
author: 客户端百科研究组
pubDate: "2026-11-26"
updatedDate: "2026-11-26"
verifiedAt: "2026-11-26"
faq:
  - q: "我是 iPhone 用户，只想稳定用 ChatGPT、TikTok 和看油管，买 Shadowrocket 还是 Quantumult X？"
    a: "强烈推荐 Shadowrocket（小火箭，约 $2.99 买断）。小火箭协议跟进极快（第一时间兼容 REALITY、Hysteria2、AnyTLS），价格不到圈 X 一半，且全站主流机场均直接支持小火箭一键导入或复制节点订阅。"
  - q: "Quantumult X（圈 X）贵出一倍多，它的核心不可替代玩法究竟是什么？"
    a: "Quantumult X 的核心乐趣与价值在于深度 HTTP 请求重写（Rewrite）、MITM HTTPS 解密抓包（如修改响应体、去开屏模块、重定向网页接口）以及丰富的社区 Task 定时签到/监控脚本体系。"
  - q: "如果机场主推 Hysteria2 或 VLESS-Reality 节点，Quantumult X 能直接流畅使用吗？"
    a: "需要格外注意版本与协议边界！Quantumult X 在传统 Shadowsocks、VMess、Trojan 生态极稳，但对部分最新极客传输协议或复杂 Clash 策略组的开箱即用适配往往不如 Shadowrocket 全面，或需要依赖第三方远程资源解析器转换。"
  - q: "两款软件都需要外区 Apple ID 购买吗？国内身份证能买吗？"
    a: "两款软件均未在中国大陆区 App Store 上架，均需要切换海外区（如美区 / 港区）Apple ID 搭配对应区礼品卡支付买断费用；购买后不要在“iCloud 主设置”登录共享陌生账号以防锁机风险。"
---

# Shadowrocket 与 Quantumult X 对比

<AnswerSummary
  title="对比核心结论"
  answer="Shadowrocket（小火箭）与 Quantumult X（圈 X）是苹果 iOS 商店最具历史口碑的两款一次性付费代理工具：Shadowrocket 以低廉买断价格与几乎覆盖全部现代新协议的惊人兼容度，成为 95% 普通机场用户的首选；Quantumult X 定价更高，核心卖点聚焦于可编程 HTTP 重写（Rewrite）、MITM 抓包调试与定时 JS 任务。"
  scope="对比立足两者 App Store 付费门槛、传输协议兼容范围及特色网络调试能力。"
  verifiedAt="2026-11-26"
/>

## 苹果商店两大资深付费应用参数对照

<ClientComparison default-a="shadowrocket" default-b="quantumult-x" locked />

## 日常机场代理体验 vs 可编程抓包重写边界

| 对比维度 | Shadowrocket（小火箭） | Quantumult X（圈 X） |
|---|---|---|
| **官方定价定位** | 约 \$2.99 一次性买断（性价比极高） | 约 \$7.99 一次性买断（进阶调试级定价） |
| **新协议支持及时性** | **极快**：第一时间适配 REALITY、Hysteria2、TUIC、AnyTLS 等 | 相对保守稳重，优先保稳传统协议，部分极新协议需看更新排期 |
| **导入机场订阅便利度** | 几乎 100% 开放第三方订阅的机场均有小火箭专用格式或一键唤起 | 需机场给出圈 X 专属订阅，或借助资源解析器（Parser）转换 |
| **HTTP 重写与 MITM 脚本** | 支持基础规则与简单脚本重写，偏轻量辅助 | **王牌强项**：精细至请求头/响应体正则修改、BoxJS 与社区 Task 生态成熟 |
| **苹果芯片 Mac (Apple Silicon) 运行** | 同一购买 ID 可在 M 系列 Mac App Store 跨装 iPad 版运行 | 同理支持 Apple Silicon Mac 兼容安装，无独立原生 macOS 菜单栏重建版 |

## 苹果用户买前避坑决策指南

1. **绝大多数只是为了连机场、看流媒体、使用 ChatGPT/Claude 等 AI 工具的果粉**：直接购买 **[Shadowrocket](/clients/shadowrocket/)**，省钱省心且永不怕换一家用 Hysteria2 / REALITY 的新机场时连不上。
2. **热衷写规则调试网络请求、使用 MITM 脚本配合重写去广告、享受折腾精细配置成就感的用户**：**[Quantumult X](/clients/quantumult-x/)** 是一座极具趣味的网络瑞士军刀，不过建议买前先确认手里主力机场节点所用协议处于其稳健支持清单内。

## 常见问题（FAQ）

### 我是 iPhone 用户，只想稳定用 ChatGPT、TikTok 和看油管，买 Shadowrocket 还是 Quantumult X？

强烈推荐 Shadowrocket（小火箭，约 $2.99 买断）。小火箭协议跟进极快（第一时间兼容 REALITY、Hysteria2、AnyTLS），价格不到圈 X 一半，且全站主流机场均直接支持小火箭一键导入或复制节点订阅。

### Quantumult X（圈 X）贵出一倍多，它的核心不可替代玩法究竟是什么？

Quantumult X 的核心乐趣与价值在于深度 HTTP 请求重写（Rewrite）、MITM HTTPS 解密抓包（如修改响应体、去开屏模块、重定向网页接口）以及丰富的社区 Task 定时签到/监控脚本体系。

### 如果机场主推 Hysteria2 或 VLESS-Reality 节点，Quantumult X 能直接流畅使用吗？

需要格外注意版本与协议边界！Quantumult X 在传统 Shadowsocks、VMess、Trojan 生态极稳，但对部分最新极客传输协议或复杂 Clash 策略组的开箱即用适配往往不如 Shadowrocket 全面，或需要依赖第三方远程资源解析器转换。

### 两款软件都需要外区 Apple ID 购买吗？国内身份证能买吗？

两款软件均未在中国大陆区 App Store 上架，均需要切换海外区（如美区 / 港区）Apple ID 搭配对应区礼品卡支付买断费用；购买后不要在“iCloud 主设置”登录共享陌生账号以防锁机风险。

<RelatedDocs :links="[
  { title: 'Shadowrocket 正版购买与使用指南', href: '/clients/shadowrocket/', desc: '核对官方 App Store ID 932747118 防假冒软件' },
  { title: 'Shadowrocket vs Stash 对比', href: '/compare/clients/shadowrocket-vs-stash', desc: '如果电脑用 Clash，苹果端买小火箭还是 Stash？' },
  { title: 'iOS 苹果全系列客户端横评', href: '/clients/ios/', desc: '一次看清 Shadowrocket、Stash、Surge、Karing 与 Clash Mi' }
]" />
