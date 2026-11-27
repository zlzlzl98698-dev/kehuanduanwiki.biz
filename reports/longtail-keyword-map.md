# 长尾关键词矩阵与页面映射报告（`longtail-keyword-map.md`）

- 维护日期：2026-11-26
- 资产文件位置：
  - [article-keyword-map.json](file:///c:/Users/Pro%20User/Desktop/kehuanduanwiki.biz/data/keywords/article-keyword-map.json)（87 条精确映射页面记录）
  - [cluster-map.json](file:///c:/Users/Pro%20User/Desktop/kehuanduanwiki.biz/data/keywords/cluster-map.json)（主题词簇 + `/compare/brands/` 对比词簇结构）
  - [longtail-master.csv](file:///c:/Users/Pro%20User/Desktop/kehuanduanwiki.biz/data/keywords/longtail-master.csv)（182 行主长尾关键词库）
  - [content-priority.csv](file:///c:/Users/Pro%20User/Desktop/kehuanduanwiki.biz/data/keywords/content-priority.csv)（87 项优先级排期表）

## 一、三层关键词意图与防蚕食架构

全站严格推行 **一页一主关键词（`primaryKeyword` 全局唯一）**：

| 内容层级 | 搜索意图特征 | 核心承接路径 | 代表主关键词示例 |
|---|---|---|---|
| **一级/二级专题页** | 泛选型、操作系统、分类集合 | `/recommend/`、`/clients/windows/`、`/pricing/monthly` | `Clash 兼容机场`、`Windows 客户端推荐`、`月付机场` |
| **三级教程与排障文章** | 实操步骤（How-To）、错误码排查（Debug） | `/guides/*`、`/troubleshooting/*`、`/network/*`、`/risks/*` | `机场订阅链接如何使用`、`节点全部超时怎么解决`、`IEPL 专线原理`、`订阅链接泄露与在线转换安全` |
| **独立品牌深度评测** | 品牌调研、套餐核算、真伪与冲突查验 | `/brands/<slug>` | `光速云评测`、`飞猫云评测`、`二猫云评测`、`一翻云评测`、`小明Cloud评测` |
| **品牌对比中心** | 二选一购买决策、客户端架构路线抉择 | `/compare/brands/*` | `光速云和飞猫云哪个好`、`光速云和二猫云对比`、`专属客户端和第三方客户端区别` |

## 二、碰撞清零与词簇覆盖统计

- **词表总量**：`longtail-master.csv` 收录 **182 条** 长尾词；`article-keyword-map.json` 完成 **87 篇**重点内容精细绑定。
- **关键词碰撞验证**：执行 `scripts/check-content-quality.mjs` 全库扫描，前期发现的 4 组与旧页交叉碰撞（`/pricing/`、`/services/`、`/vpn/`、`/clients/recommend`）已重标唯一 `primaryKeyword`，现 **碰撞数 = 0**。
- **重点已投产词簇**：
  - 核心教程 8 篇（订阅导入、Clash Verge、v2rayN、Shadowrocket、TUN 模式、DNS/Fake-IP、分流规则、跨端迁移）
  - 核心排障 8 篇（节点全超时、单节点超时、订阅失败、订阅返空、DNS 故障、TUN 异常、连上打不开网页、无法启动）
  - 线路核心 6 篇（IEPL、IPLC、测速指标、倍率、原生 IP、独享 IP）
  - 风险防御 5 篇（跑路特征、主备 1+1+2、年付 vs 月付、退款条款、订阅泄露）
  - 品牌对比中心 6 篇（总索引 + 5 篇高搜品牌/架构对比）
  - 旗舰与第一梯队品牌评测 12 篇
