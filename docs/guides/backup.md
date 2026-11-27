---
title: "客户端配置文件与本地覆写备份教程 — Clash / v2rayN / Shadowrocket 迁移防丢指南"
shortTitle: "配置文件与本地覆写备份"
description: "详尽说明 Clash Verge Rev、v2rayN、Shadowrocket 与 sing-box 客户端本地订阅库、Rule-Provider、全局扩展覆写脚本与 WebDAV 备份方法，并警惕含明文 Token 订阅文件的云盘泄露风险。"
pageLayout: docs
dataStatus: verified
author: 客户端百科研究组
pubDate: "2026-11-26"
updatedDate: "2026-11-26"
verifiedAt: "2026-11-26"
primaryKeyword: "客户端配置文件如何备份"
faq:
  - q: "重新安装系统或升级客户端时，最容易丢失的往往不是订阅本身而是什么？"
    a: "最容易丢失且重做最费时的，是你自己长期打磨的“本地自定义覆写脚本（Merge / Script）”、全局分流前置规则（prepend-rules）、本地 DNS 精细配置，以及按用途分类的多条订阅备注列表。如果仅重贴单条机场 URL，所有个性化分流与内网白名单都会归零。"
  - q: "Clash Verge Rev 与 v2rayN 各自的配置和数据保存在电脑哪个目录？"
    a: "Clash Verge Rev 的配置与覆写文件一般存放在用户目录 AppData/Roaming/io.github.clash-verge-rev.clash-verge-rev（Windows）或 ~/.local/share 与 ~/Library/Application Support 对应应用目录（桌面内设置页通常可直接点击“打开配置目录”一键定位）；v2rayN 绿色解压版默认将 guiConfigs 目录与所有设置直接存储在程序同级目录的 guiConfigs 文件夹中。"
  - q: "可以把包含真实节点订阅 URL 的完整备份包直接上传到公共云盘或公开 GitHub 仓库吗？"
    a: "绝对不要！配置文件和订阅列表文件里包含了明文的机场鉴权 Token 或节点 UUID/密码，一旦传进公开仓库或未加密网盘分享链接，等价于把流量密钥直接交到外人手里。推荐做法是只备份不含敏感 Token 的本地规则覆写片段，或者使用端到端加密压缩包（7z/AES-256 强密码）存放于私密 WebDAV 或本地 U 盘。"
  - q: "苹果端 Shadowrocket（小火箭）怎么备份和跨设备迁移自定义规则或分流配置？"
    a: "Shadowrocket 内置官方 iCloud Drive 同步备份与本地 .conf 文件导出功能。在软件底栏“配置”页点击已定制规则旁的“更多 / 导出”，即可安全保存纯分流规则模板；而在换新 iPhone 后通过系统级加密备份或单独在新机重新粘贴订阅链接最为稳妥。"
---

# 客户端配置文件与本地覆写备份教程：换机不丢规则、备份不漏密钥

<AnswerSummary
  title="备份铁律：核心订阅 URL 加密保存，个性化覆写规则（Merge/Script）单独归档，绝不上公网仓库"
  answer="无论是重装系统、更换电脑还是客户端跨版本大升级，备份都要拆分成两层来做：第一层是个性化规则与参数（Clash Verge Rev 的全局扩展覆写、DNS 自定义模板、Shadowrocket .conf 分流文本），这部分不含个人密钥，适合直接导出或通过 WebDAV 同步；第二层是机场订阅链接与完整 Profiles 文件，里面包含明文 Token 与节点密钥，绝对禁止放入公开 GitHub 或普通无密码网盘，必须经强密码加密压缩后离线备份，或重新登录服务商官方控制台直接提取。"
  scope="所属一级栏目：使用教程 ｜ 覆盖软件：Clash Verge Rev、v2rayN、FlClash、Shadowrocket ｜ 核实日期：2026-11-26"
  status="How-To Guide"
  verifiedAt="2026-11-26"
/>

## 一、三大高频软件的本地配置目录与备份入口

不同客户端存储架构差异很大，动手备份前先找准对应目录：

| 客户端软件 | 配置文件核心内容 | 最安全便捷的备份入口与方式 |
|---|---|---|
| **[Clash Verge Rev](/clients/clash-verge-rev/)** (`v2.5.10`) | 远程 YAML 订阅缓存、`profiles.yaml`、**全局扩展覆写 (`Merge` / `Script`)** | 1）设置页点“打开配置目录”打包整个目录（含自写脚本）；<br>2）使用软件内置 **WebDAV 云备份功能**（配合坚果云等私人账号密码加密直传） |
| **[v2rayN](/clients/v2rayn/)** (`7.25.6`) | `guiConfigs/` 文件夹（含 `guiNConfig.json`、自定义路由表与 `bin/` 核心） | 如采用绿色免安装版，直接关闭客户端后把整个 **`guiConfigs` 文件夹** 压缩加密备份；换新机粘回同级目录即可还原全部列表与端口设置 |
| **[Shadowrocket](/clients/shadowrocket/)** | 本地 `.conf` 分流规则、订阅分组与插件模块（Modules） | 在底层“配置”标签点击右上角导出/同步至私有 **iCloud Drive**，订阅 URL 建议另存于离线密码管理器（如 Bitwarden / 1Password） |
| **[FlClash](/clients/flclash/)** / **[Karing](/clients/karing/)** | 覆写规则集与多订阅统一索引 | 优先利用软件设置内的原生备份导出（生成 `.zip` 或加密配置快照）及私有 WebDAV 同步 |

## 二、标准安全备份的四步实操流程

1. **退出运行内核确保写盘完成**：备份整个配置目录前，请先彻底关闭客户端进程（避免 JSON/SQLite 或配置缓存处于半写入状态导致备份文件损坏）。
2. **剔除核心缓存减少体积**：像 `cache.db`（Fake-IP/节点延迟临时历史记录）、`Country.mmdb` / `GeoSite.dat`（可一键联网重新拉取的大体积地理库）以及软件日志文件（`logs/`）均无需随身备份。
3. **规则覆写（干净模板）与订阅 Token（机密凭据）分开归档**：
   - 将你的 `prepend-rules`、自定义 DNS、`script` 导出为一个单独纯规则文件（不含机场网址）；
   - 将带有 `?token=` 的原始订阅 URL 放进加密密码库中。万一旧计算机彻底损坏，只需重装官方面板新订阅 + 导入纯净覆写脚本，3 分钟还原全部操作手感。
4. **验证备份可用性与完整性**：将压缩包另存时务必设置 **AES-256 强加密密码**，切忌直接把全套带节点信息的 YAML 同步到公共分享网盘或任何不设私密的 Git 仓库（参见[订阅泄露风险警报](/risks/subscription-leak)）。

## 三、换机/重装后如何恢复且不触发版本兼容问题？

- **大跨度跨核心软件不建议硬塞整包文件**：例如从已停更的旧 `Clash for Windows` 迁移到现代 `Clash Verge Rev`，请不要整目录覆盖过去（详见[停更端平滑迁移教程](/guides/migration)），正确做法是只重新导入原订阅地址，再对照把需要的几行自定义规则手动写进新端的覆写模板内。
- **恢复后首次更新前必查时间与端口**：导入恢复完成后核对本机系统时间与本地代理端口（Verge 默认常为 `7897`、v2rayN 常为 `10808/10809`），更新一次远程 `Rule-Provider` 规则集和 `GeoIP/GeoSite` 库再开启系统代理。

<RelatedDocs :links="[
  { title: 'Clash Verge Rev 详细配置指南', href: '/guides/clash-verge', desc: '掌握全局扩展覆写脚本写法，以后换电脑不再手动改 YAML' },
  { title: '客户端安全升级操作指南', href: '/guides/upgrade', desc: '更新软件大版本之前怎么做无损备份防止规则洗白' },
  { title: '订阅链接泄露风险与防范', href: '/risks/subscription-leak', desc: '为什么包含 Token 的配置备份文件绝不能直接上传公网网盘' },
  { title: '跨客户端安全迁移教程', href: '/guides/migration', desc: '从老旧 CFW 或停更端向现代开源端无痛转移全步骤' }
]" />

## 四、常见问题（FAQ）

### 重新安装系统或升级客户端时，最容易丢失的往往不是订阅本身而是什么？
最难重新配置的是自定义本地覆写规则（Merge/Script）、自加的内网/AI 分流策略以及多组订阅分类备注；这些本地调整在服务器后台并不存储。

### Clash Verge Rev 与 v2rayN 各自的配置和数据保存在电脑哪个目录？
Clash Verge Rev 可直接在软件“设置”里点击“打开配置目录”，并支持 WebDAV 自动同步备份；v2rayN 绿色包所有个人设定集中存放在软件同目录的 `guiConfigs` 文件夹中。

### 可以把包含真实节点订阅 URL 的完整备份包直接上传到公共云盘或公开 GitHub 仓库吗？
严禁明文上传至公开仓库或未加密公网盘。配置文件内的订阅链接等同于免密通行证，任何人抓取均可盗跑你的全部付费流量；本地离线备份也应加密压缩。

### 苹果端 Shadowrocket（小火箭）怎么备份和跨设备迁移自定义规则或分流配置？
可通过应用内自带的 iCloud 同步备份或“配置页 → 导出 `.conf`”保留分流脚本与模块；订阅网址本身建议存放在密码管理器，并在新 iPhone 上直接粘贴更新。
