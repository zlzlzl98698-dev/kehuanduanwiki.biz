---
title: "YAML / JSON 配置文件解析错误排查 — 缩进空格、特殊符号与废弃字段修复"
shortTitle: "YAML / JSON 配置解析排查"
description: "快速解决导入或修改 Clash YAML 与 sing-box JSON 配置文件时出现的 Config Parse Error、found character cannot start any token、Proxy group not found 等语法报错。"
pageLayout: docs
dataStatus: verified
author: 客户端百科研究组
pubDate: "2026-11-26"
updatedDate: "2026-11-26"
verifiedAt: "2026-11-26"
primaryKeyword: "配置文件解析错误怎么修复"
faq:
  - q: "打开客户端或导入覆写规则时弹窗报“yaml: line xx: did not find expected key”或“found character that cannot start any token”，错在哪一行？"
    a: "95% 是手工复制或编辑 YAML 时混入了非法缩进与中文字符！常见凶手有三：1）用键盘 Tab 制表符替代了 2 个英文半角空格缩进；2）冒号或数组横线后面漏打了一个半角空格（写成了 mode:rule 或 -DOMAIN）；3）误用中文全角标点符号（如把英文逗号 , 打成中文逗号 ， 或全角引号）。直接根据提示的行号 line xx 去核对前后两行的对齐与标点即解。"
  - q: "机场链接能正常下载，为什么软件报“Proxy group [xxx] not found”或者“unknown outbound tag”？"
    a: "这是因为你在规则里写的出口目标策略组名称（例如写着 - MATCH,节点选择），在当前文件的 proxy-groups 块中找不到完全一模一样的名字（比如机场昨天在后台把它改名成了 🚀 节点选择 或 PROXY）。使用 Clash Verge Rev 覆写功能时，一定要核对新配置里实际存在的策略组名称完全一致（含 Emoji 和空格）。"
  - q: "sing-box 核心启动直接抛出 JSON syntax error 或“unknown field / deprecated”怎么处理？"
    a: "JSON 格式不允许对象/数组最后一项末尾保留“多余的尾巴逗号”（trailing comma），也不允许直接写双斜杠注释。而如果出现 deprecated / unknown field，则是因为拿了旧年代的 JSON 模板投喂给新版 sing-box 核心（例如 1.12+ 以后废除了 geoip/geosite.db 与旧入站 sniff 写法），建议删除旧手写配置改由 Karing / Hiddify / v2rayN 重新生成。"
  - q: "平时改规则总是不小心把原配置改报错怎么办？有什么零失误替代手段？"
    a: "绝对不要用 Windows 自带记事本去直接改长篇原始 YAML！改用 VS Code 等代码编辑器（自带红线语法高亮警告）；更好做法是利用 Clash Verge Rev 的可视化图形“全局扩展覆写规则”窗口逐行添加，系统会自动拼接语法且不损坏原订阅文件。"
---

# YAML / JSON 配置文件解析错误排查：五分钟精确定位语法与字段故障

<AnswerSummary
  title="解析排错口诀：YAML 盯紧两格空格、英文标点与策略组同名；JSON 消灭末尾多余逗号并核查核心版本代差"
  answer="只要看见客户端红框抛出 Parse Error / syntax error，切忌盲目卸载重装，问题 100% 出在正在加载的某一份配置文件或扩展脚本文本里：1）针对 Clash / Mihomo YAML，先看提示行号 line xx 前后是否混入了 Tab 缩进、中文全角冒号/逗号、冒号后缺空格，或是自建脚本引用的 proxy-group 名称与新订阅不匹配；2）针对 sing-box JSON，排查大括号或中括号最后一项是否多留了末尾逗号，并确认没有把已被 1.12+ 新核废止的老旧字段照抄进来；3）一旦找不到，先在客户端关闭个人覆写脚本开关看官方原始配置能否跑通。"
  scope="所属一级栏目：故障排查 ｜ 基础语法文档：/guides/clash-config / /guides/sing-box ｜ 核实日期：2026-11-26"
  status="Diagnostic Playbook"
  verifiedAt="2026-11-26"
/>

## 一、高频解析报错信息与秒修对照表

| 报错关键词（弹窗/Logs 原文片段） | 所属格式 | 真实代码毛病 | 直接修复做法 |
|---|---|---|---|
| **`found character that cannot start any token`** | YAML | 按了 `Tab` 键缩进、或者开头误写了 `@` / `*` 未加引号 | 将光标移到提示行，删掉行首空白改敲**半角空格**；含特殊字符节点名/密码加单引号 |
| **`did not find expected key`** / **`mapping values are not allowed in this context`** | YAML | 某一行**少打或多打了 2 个空格**对齐错位；或者 `key:value` 冒号后漏了空格 | 对照上面兄弟行的对齐列数重新对齐，并补上英文冒号后面的 1 个空格 |
| **`Proxy group [xxx] not found`** | YAML | 规则末尾写的策略组名 `xxx` 在当前 `proxy-groups` 里压根不存在 | 打开当前有效 YAML 复制真实准确的分组名（包括空格和图标）填进你的规则末尾 |
| **`invalid character '}' looking for beginning of object key string`** | JSON | 在 JSON 数组或对象的最后一项后面**多打了一个逗号 `,`** | 删掉最后一个字段末尾的逗号（JSON 标准严禁 Trailing Comma） |
| **`unknown field ...` / `legacy geoip/geosite deprecated`** | sing-box JSON | 拿了早期旧版本教程 JSON 喂给最新 sing-box (`v1.14.4`) 内核 | 参照 [sing-box 文档](/guides/sing-box)迁移到 `.srs` rule_set 体系，或让客户端自动重生成 |
| **`script error: ReferenceError / TypeError`** | JS 覆写脚本 | 从网上下了别人写死的 Clash Verge 扩展脚本，里边操作了某个原订阅不存在的字段 | **立刻关闭该扩展 Script 开关**观察原文件恢复正常，再逐行排查空值判断 (`if (!config.proxies)`) |

## 二、两步二分定位法：区分“机场原订阅坏了”还是“自己覆写改坏了”

如果你在 **Clash Verge Rev / FlClash** 里改过全局规则或下载过网友的美化覆写，出错后别乱拆配置，按这两步 30 秒抓凶手：

1. **先关掉本地所有全局扩展配置与 JS 脚本开关**：把配置页左侧的“全局扩展覆写 / Merge / Script”全部切回关闭，只保留最纯净的机场远端订阅点击生效。
   - 如果立刻启动绿灯了 → **100% 实锤是你自己刚写或网上抄的某一行覆写代码语法有误**，打开编辑器检查即可；
   - 如果什么覆写都没开原配置依然报错 → 先在浏览器直接访问该订阅 URL，核对服务端有没有吐出非 YAML 文本（比如 HTML 404 错误页或“网站维护通知”直接被存成配置了！）。
2. **用在线或本地校验器看语法红线**：如果自己写了 `Rule-Provider` 或上百行本地规则，千万别用“记事本”硬看，贴入纯本地编辑器（如 VS Code）看红色波浪报错标示（**再次提醒：不要把含真实付费节点密码和订阅地址的文件传到未知公共在线 YAML 格式化网站，以免Token泄露！**）。

<RelatedDocs :links="[
  { title: 'Clash / Mihomo YAML 结构百科', href: '/guides/clash-config', desc: '对照标准 5 大区块与半角缩进书写规范' },
  { title: 'sing-box 核心 JSON 配置文档', href: '/guides/sing-box', desc: '了解 1.14+ 时代废除旧字段与 .srs 规则集的最新写法' },
  { title: '版本核心不兼容报错专项排查', href: '/troubleshooting/version-incompatible', desc: '排除因老端或核版本错配造成的字段不识别故障' },
  { title: '覆写脚本安全审查建议', href: '/risks/config-security', desc: '不要直接运行看不懂的来路不明扩展 JS 脚本' }
]" />

## 三、常见问题（FAQ）

### 打开客户端或导入覆写规则时弹窗报“yaml: line xx: did not find expected key”或“found character that cannot start any token”，错在哪一行？
基本都是编辑缩进或标点失误：混用了 Tab 缩进、英文冒号/短横线后漏掉空格、或是混用了中文逗号及全角引号，按提示行号精准排查即可。

### 机场链接能正常下载，为什么软件报“Proxy group [xxx] not found”或者“unknown outbound tag”？
你规则里指向的分流分组名（如自己手加规则的末端名）在订阅自带的 `proxy-groups` 中找不到完全一致的名字，改用当前配置真实存在的组名即可。

### sing-box 核心启动直接抛出 JSON syntax error 或“unknown field / deprecated”怎么处理？
属于老旧配置文件遇到新版本内核语法废止，改用现代 Karing / Hiddify / v2rayN 直接导入订阅由软件替你全新自动生成新版 JSON 最稳妥。

### 平时改规则总是不小心把原配置改报错怎么办？有什么零失误替代手段？
使用 Clash Verge Rev 自带的图形化增删覆写，或用 VS Code 仅编辑不含节点密码的独立规则片段文件，绝对不要把含密钥的整套配置喂给不明网页格式工具验证。
