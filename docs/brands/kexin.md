---
title: "可信云评测与截图日期核查 — 第三方 VLESS/SS 开放支持、¥25/150G 与图底日期不完整提示"
shortTitle: "可信云评测"
description: "可信云（Kexin Cloud）独立评测：分析其 IEPL 专线定位、纯第三方通用订阅（无专属端绑定）及 ¥25/150G 基础月付，同时如实注明 2026-08-11 原图底部日期不完整需按批次推定及 VLESS/SS 并存细节。"
pageLayout: brand
dataStatus: measured-and-vendor
author: 客户端百科研究组
pubDate: "2026-11-26"
updatedDate: "2026-11-26"
verifiedAt: "2026-11-26"
primaryKeyword: "可信云评测"
faq:
  - q: "可信云对第三方开源客户端（Clash Verge Rev / v2rayN / Shadowrocket / Karing）支持度如何？"
    a: "相当纯净且没有专属端束缚！可信云在品牌数据库中属于纯粹的“支持第三方客户端订阅（third-party-only）”阵营，服务定位明确放行标准订阅导出。由于档案同时记录有“品牌资料注明 VLESS”与“08-11 截图显 Shadowsocks”两种协议特征，推荐全程使用全面兼容两者的活跃开源新端，绝对避开已停更的老版本 CFW。"
  - q: "可信云档案里提到的“截图底部日期不完整（date-inferred-from-batch-time-visible-in-image）”是什么意思？影响可信度吗？"
    a: "客户端百科对每张图片原件做像素级日期考据时发现：可信云那张 08-11 测速截图底端保留了时钟小时分钟等信息，但完整年份日期在截裁边缘呈现不完整，其 2026-08-11 归属日期是经同批次测速原始文件元数据推断验证的（batch time）。这并不代表截图系造假，只是我们按学术级严谨要求主动向用户交待元数据细节瑕疵，绝不欺瞒。"
  - q: "可信云除了 ¥25/150GB 基础月付之外，为什么没有看到年付或永久套餐详单？"
    a: "因为原输入材料仅在该条记录里明确载明了“基础月付档 ¥25/月 150GB”，其余年付、不限时包及同时在线设备限制在当前档案库里暂无权威出处，页面中维持“待核实”留白而不猜写，建议前往其官方面板查看实时完整套餐列表。"
  - q: "同为 ¥25/150GB 起步且支持第三方开放端，可信云跟星岛梦比核心差异在哪？"
    a: "最大差距不在价钱而在“档案完备度与已知生态附加值”：同踩 ¥25/150GB 起步线，[星岛梦](/brands/xingdaomeng)既有 2020 年起长期背景、完整全线 1 倍率不限设备条款、韩国与东南亚区节点、以及从 ¥96 年付到 ¥600 永久包全套清晰表；而可信云当前仍有多个高阶维度有待补充与独立晚高峰复测。"
---

# 可信云（Kexin Cloud）独立评测：开放 VLESS/SS 订阅与截图日期元数据细节披露

<AnswerSummary
  title="可信云核心结论：纯第三方开放订阅（¥25/150G 起），但存在截图底部日期不完整推断与高阶细节留白"
  answer="可信云（Kexin Cloud）主打 IEPL 专线与开放第三方通用订阅模式，月付入门摘要为 ¥25/150GB（折约 ¥0.167/GB），协议层面兼见品牌标注 VLESS 与 08-11 测速截图显现 Shadowsocks，适配主流 Clash Verge Rev、Shadowrocket、v2rayN 与 Karing。需要诚实说明两处档案边界：1）库内留存的 1 份测速原图底部年份日期截断不完整（系依托同批次 2026-08-11 文件时序推断）；2）目前缺少年付、设备数限制与 2026 专项 AI 解锁完整数据，推荐按需先做单月测试。"
  scope="所属研究体系：机场品牌独立评测 ｜ 资料核实：2026-11-26 ｜ 原图证据：1 份（批次日期推断标记）"
  status="Measured + Vendor"
  verifiedAt="2026-11-26"
/>

<AffiliateDisclosure brand-slug="kexin" cta-position="top-brand-review" />

## 一、元数据透明度：关于 `08-11` 测速图日期与协议并存的说明

大多数站点拿到一张测速图片往往直接写“最新测速”，而客户端百科考据审计在检查可信云底图时发现了两处必须告知读者的细节：

1. **原图底部日期截断推断（`date-inferred-from-batch-time-visible-in-image`）**：图片最下方时间戳边缘未完全露出完整年月日字符串，其 `2026-08-11` 归档标签是从同批次 `speedtest-manifest` 同步落盘时间与图片可见钟点交叉互证推断得出的；
2. **`VLESS` 与 `Shadowsocks` 双记录共存**：官方文字宣传列出 **VLESS**，但该实测原图界面跑出来的具体协议名显示为 **Shadowsocks**。

这两点不构成欺诈，但客观提醒新用户：**不能仅凭一张缺少明确晚高峰与多运营商对比的历史单图就直接下单长周期套餐**。

<SpeedChart brand-slug="kexin" />

<ServiceMatrix brand-slug="kexin" />

## 二、客户端开放度（无专属端锁死，兼容 6 款主力开源与苹果端）

可信云彻底属于开放订阅支持型品牌（`third-party-only`），无论你是桌面 `VLESS/SS` 多核用户还是苹果商店党，均可按对应接口粘入以下维护端（避免使用已停止更新无法通吃新 VLESS 节点的停更端）：

<RelatedClients :ids='["clash-verge-rev","shadowrocket","v2rayn","v2rayng","flclash","karing"]' />

## 三、入门套餐摘要（`¥25 / 150GB`）

库内目前载明的基础标杆价格为 **¥25 / 月（150GB）**，其余高流量月付、年付或按量包在当前底稿未全量覆盖，具体在售 SKU 及在线终端限制请以官网个人控制台展示为准：

<PlanTable brand-slug="kexin" />

## 四、选型决策：同起步价格带怎么横向权衡？

| 横评对照维度 | 可信云目前档案实况 | 更完整或具互补特色对照项 |
|---|---|---|
| **¥25 / 150GB 开放第三方** | 图底日期经推断、缺并发与大包详单 | 看同样 ¥25/150G 开放全表 + 韩国东南亚的 **[星岛梦](/brands/xingdaomeng)**（2020老牌） |
| **需要三网 + 70节点 AI 详图** | 暂无独立晚间 AI 解锁验证矩阵 | 看留存 6 份三网与解锁原图的 **[光速云（¥25/168G）](/brands/guangsuyun)** |

<RelatedDocs :links="[
  { title: '星岛梦深度评测（同 ¥25/150G 全开放老牌对比）', href: '/brands/xingdaomeng', desc: '对比同在 ¥25 起步价且信息完整至 1TB 永久包的 2020 老牌档案' },
  { title: '机场测速截图时间窗与元数据判读法', href: '/network/speedtest', desc: '看懂图片底部完整时间戳、批次推断与 0B 节点比例的严谨审核方法' },
  { title: '订阅返回空列表故障排除', href: '/troubleshooting/empty-subscription', desc: '使用支持 VLESS 机场时切记避开老旧停更客户端以免节点隐身' },
  { title: '飞猫云 vs 星岛梦同口径对比', href: '/compare/brands/feimao-vs-xingdaomeng', desc: '看 ¥25/150G 门槛在开放生态与闭源体系之间该如何拿捏' }
]" />

## 五、常见问题（FAQ）

### 可信云对第三方开源客户端（Clash Verge Rev / v2rayN / Shadowrocket / Karing）支持度如何？
极佳，属于纯第三方订阅模式；因建档内同时出现 VLESS（正文）和 Shadowsocks（08-11 图），使用上述现代多核维护端均可平稳运行，切莫用停更 CFW。

### 可信云档案里提到的“截图底部日期不完整（date-inferred-from-batch-time-visible-in-image）”是什么意思？影响可信度吗？
它诚实反映截图原件边缘对年月日的裁剪情况（依托同批 2026-08-11 元数据互证），只意味着不可拿这一张孤证当作今日全天稳定保证，实际应靠单月测试做主。

### 可信云除了 ¥25/150GB 基础月付之外，为什么没有看到年付或永久套餐详单？
受限于当前入库原文本摘要较简短，未记录完整年付或多倍流量梯度，页面不擅自虚构缺席档位；实际面板购买时查看完整商城卡片即可。

### 同为 ¥25/150GB 起步且支持第三方开放端，可信云跟星岛梦比核心差异在哪？
可直接对比拥有完整全周期表、1 倍率与不限设备的 **[星岛梦](/brands/xingdaomeng)**，或者留存 6 份 2026-08-19 三网及解锁图的 **[光速云](/brands/guangsuyun)**。

<AffiliateDisclosure brand-slug="kexin" cta-position="bottom-brand-review" />
