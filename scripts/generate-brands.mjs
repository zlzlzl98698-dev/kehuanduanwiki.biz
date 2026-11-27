import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const docsDir = path.join(root, 'docs');
const brands = JSON.parse(fs.readFileSync(path.join(root, 'data/brands/brands.json'), 'utf8'));

// Brand-specific unique research angle (no word-swapped boilerplate!)
const researchAngles = {
  muguang: {
    focus: '跨平台协同与多档位大流量阶梯分析',
    clientDeep: '暮光加速在资料中着重强调覆盖 Windows、macOS、iOS、Android、Linux 全平台并支持多设备同时在线，面向个人多终端与小团队协同场景。其未设置强制专属客户端壁垒，适合在桌面端使用 Clash Verge Rev 或 v2rayN、移动端使用 Shadowrocket / FlClash 的跨端用户。',
    extraAnalysis: '套餐设计上从 ¥109/年（70GB/月）延伸至 ¥180/月（1500GB/月），并配套 ¥219–¥959 三档不限时包与 ¥600 独享定制方案。需要注意的资料冲突在于：品牌清单顶部列出了优惠码 `muguang5555`，但同条正文末尾却写“目前没有查到公开的优惠码信息”，下单时需在结算页实测折扣是否生效。'
  },
  feimao: {
    focus: '纯专属客户端模式与新手使用门槛权衡',
    clientDeep: '飞猫云是典型“省事优先”的新手向服务商，彻底省去用户寻找第三方软件、复制订阅链接和理解 Clash YAML 分流规则的负担，下载官方专属客户端登录账号即可直连。但这种模式的另一面是：无法导入 OpenWrt 软路由，也无法使用开源端自定义规则。',
    extraAnalysis: '资料包保留了 2026-08-11 08:52:30 CST 的 MAI-TEST-BOT 实测截图（Shadowsocks 协议，珠海联通 5Gbps）。不过原文明确交代飞猫云的定位并非追求顶级专线极致吞吐，而是作为 ¥84/年学生版（折合 7 元/月）的轻快日常或备用机场。'
  },
  weifeng: {
    focus: '50 节点 VLESS 实测原图解读与入门价格核实',
    clientDeep: '微风网络标明采用 IEPL 专线与 VLESS 协议，支持导入第三方客户端，能够顺利搭配 v2rayN、v2rayNG、Clash Verge Rev 与 Shadowrocket。',
    extraAnalysis: '在 `2026-07-19 18:38:20 CST` 的 MiaoKo 9Gbps 32 线程实测原图中（50/50 节点），香港节点均速达 468–546 MB/s，新加坡 194–401 MB/s；但同时也真实记录到台湾02 为 `0.00B` 与日本05 为 `8.00KB` 的故障节点。此外需提示读者：微风摘要头曾写“约7元/月 50GB”，而实际套餐表最低为清风 ¥137/年 100GB/月（折合 ¥11.42/月），且与 Firefly 等品牌存在同系关系记录。'
  },
  dalaoyun: {
    focus: '5.6 元低价梯队规格透明度与同类对比',
    clientDeep: '大佬云标明支持“自研客户端 + 第三方订阅导入”，采用 VLESS + IEPL 标注组合，季付及以上享 7 折。',
    extraAnalysis: '在 32 家品牌审计中，大佬云与闪电鼠、云界线、榴莲云、环球梯同处“年付约 5.6 元/月（60GB/月）”规格带，五者参数高度趋同且均缺少 2026-08-11 原始测速截图与完整中高端月付详表。选择此类极低预算年付方案时，务必先核实官网当前月付/季付试水档位再做长期投入。'
  },
  xingdaomeng: {
    focus: '2020 年老牌运营、1 倍率不限设备与韩国/东南亚地区覆盖',
    clientDeep: '星岛梦未强制绑定专属客户端，兼容 Clash、Shadowrocket、Stash 与 OpenClash，且标明全节点 1 倍率、不限设备数量，适合家庭多端共享或工作室多终端同时在线。',
    extraAnalysis: '地区分布除常见港台日新美外，还明确延伸至韩国与东南亚地区；套餐覆盖 ¥96/年轻量包至 ¥600/1TB 不限时包。需留意的是：正文标注协议为 Trojan，而 2026-08-11 01:48:13 CST 的测速图显示为 Shadowsocks，且测速时间为凌晨时段，不能直接等同于晚高峰体验。'
  },
  yinxingren: {
    focus: '强制专属客户端（无第三方订阅）的限制与企业 IPLC 定位',
    clientDeep: '隐形人是客户端限制最明确的品牌之一：品牌资料明确标注“不提供订阅链接，只能使用自带客户端，Clash、Shadowrocket 等第三方客户端均用不了”。这一机制意味着 OpenWrt 软路由用户、Linux 服务器端用户或必须依赖规则脚本的高阶玩家不适合选择隐形人。',
    extraAnalysis: '套餐起步较高（月付白银纪元 ¥24 / 144GB，年付星耀风暴 ¥109 / 80GB，另有最高 ¥1199 的 1TB 一次性包），且缺乏 2026-08-11/10-19 有效测速数据（原表全为 `—`）与免费试用。正文中的“1小时修复承诺”属于品牌单方资料描述，已标注 `vendor` 状态。'
  },
  xiaoming: {
    focus: '极致低价大流量（¥5/600GB）与数据冲突深度审计',
    clientDeep: '小明Cloud 支持 Clash、Shadowrocket 等第三方客户端订阅导入，底层采用 VLESS 协议并披露上游线路名称（港/新 Gomami、美 DMIT、台/日 NEBURST 三网精品优化）。',
    extraAnalysis: '以 ¥5/月 600GB 与 ¥20/年 600GB 成为全库流量单价最低的代表之一。但必须向读者重点披露的数据冲突是：小明Cloud 原文附带的 2026-10-19 五地区测速数值与光速云 100% 完全相同，且未附带 2026-08-11 独立测试截图。因此，该测速表已标记为 `conflict`，超低价大流量方案建议先用 ¥5 月付实测本地晚高峰表现。'
  },
  wuyou: {
    focus: '2026-07-18 晚间双份实测证据与客户端策略转型分析',
    clientDeep: '无忧链接的客户端策略发生了明确的时间演进：汇总表曾保留“订阅无需转换”的早期记录，而正文说明“2026 年 10 月起直接采用官方专属客户端，下载登录即用，免去订阅配置”。因此若你强依赖 Clash Verge Rev 或软路由，购买前需向客服复核是否仍可获取第三方订阅。',
    extraAnalysis: '无忧链接拥有 2026-07-18 21:40 / 21:47 两份珍贵的晚间 50 节点 MiaoKo 实测原图：速度图显示香港多节点达 480–547 MB/s（新加坡 SIN-02 存在 17.59 KB 异常），御三家流媒体图验证了 YouTube、Netflix 与 Disney+ 大面积解锁（仅香港 HKG-01 YouTube 送中）。'
  },
  weitu: {
    focus: '10 档细粒度套餐、1 倍率不限设备与双协议记录差异',
    clientDeep: '唯兔云支持第三方客户端接入，主打 1 倍率、不限速、不限设备连接，兼容 Clash 系列与 Shadowrocket/Stash 等规则软件。',
    extraAnalysis: '套餐梯队从 ¥79.9/年限量款、¥14.9/月节假日限时款到 ¥100–¥340 三档永久包十分齐全。资料审计发现两处待核对项：正文描述为 Trojan 协议，而 2026-08-11 13:55:08 实测截图显示 Shadowsocks；汇总表另注有“60+节点 + 三网优化 + 智能负载均衡”。'
  },
  firefly: {
    focus: '重复档案合并审计、双推荐码保留与 2026-10 专属端限制',
    clientDeep: '本站将原清单中第 8 条 `Firefly` 与文末 `Firefly 萤火虫` 合并为同一品牌实体。核心客户端差异在于：2026 年 10 月新资料明确规定采用专属客户端下载登录即用、不提供订阅链接；而 2026-08-09 历史档案未限制订阅方式。',
    extraAnalysis: '合并后同时保留两份档案的真实信息与冲突：一处推荐码为 `2n7VURre`（8折年付不适用），另一处历史记录为 `jTp9wSgZ`（标注 8 年团队、无微信支付、季9/半85/年8折可叠至约 64 折），并明确其与微风、飞鸟、一云梯的同系关联。'
  },
  ermao: {
    focus: '全线 IEPL 长期路线、定制端与地区表述自相矛盾审计',
    clientDeep: '二猫云标注配备独家定制客户端并支持 VLESS，不限设备连接数；因资料库保有 2026-08-11 10:45:27 CST 第三方工具实测截图，判定其兼容状态需按最新后台政策复核。',
    extraAnalysis: '在数据审计中发现一处明确文本冲突：二猫云介绍正文称“节点覆盖香港、日本、美国，比不少同类机场少了新加坡这一站”，然而紧邻其上的 2026-10-19 测速表却清晰列出了“新加坡 46ms / 407Mbps”。本站保留原样冲突提示供用户核对。'
  },
  yuzhou: {
    focus: '历史档案数据缺口与 2026-08-11 VLESS 晚间截图价值',
    clientDeep: '宇宙云详细段落明确写明“使用方式待核实（不默认专属客户端或提供订阅链接）”，而汇总表曾写“IEPL + VLESS + 自研客户端”。',
    extraAnalysis: '原清单注明现有资料不足以列出全部套餐（仅保留 ¥96/年历史起价），同时正文写“暂无可核实实测数据”，但 2026-08-11 压缩包内却真实包含一张 `21:04:24 CST` 的 VLESS 晚间实测图（主端 4.3.3 / 喵速 4.7.0 9Gbps）。这一“文字记录滞后于实测原图”的事实已在本页面完整呈现。'
  },
  u1s1: {
    focus: '2025 年新晋 IPLC 品牌、高带宽宣传与晚间 22:33 实测快照',
    clientDeep: 'U1S1 不限设备同时连接，支持常规第三方客户端订阅，适合配合 Clash Verge Rev 或 Shadowrocket 使用。',
    extraAnalysis: '拥有 `2026-08-11 22:33:29 CST` 的晚间实测截图，且套餐从 ¥96/年（60GB/月）延展至 ¥180/月（1500GB/月）。需指出的是正文曾提及“1000GB 一次性大流量包”，但套餐明细表中并未列入；且作为 2025 年开业的新品牌，长期运维稳定性仍待更长周期观察。'
  },
  lingmao: {
    focus: '中转优化线路、2026-10 专属端切换与多处价目冲突',
    clientDeep: '灵猫网络自 2026 年 10 月起转向官方专属客户端，下载登录即用且不提供第三方订阅链接，支持不限设备在线。',
    extraAnalysis: '拥有 `2026-08-11 18:45:40 CST` 实测原图，但文本资料中存在多处前后不一致：基础数据写“19元/月 150GB”，汇总表写“含不限时套餐”，优惠码同时出现 `lmao888` 与 `lingmao`，而实际套餐明细表最低月付为 ¥25/150GB 且未列出不限时包，年付小包则为 ¥85/45GB。'
  },
  jilian: {
    focus: '18 元/100GB IEPL 价格带 AI 场景定位分析',
    clientDeep: '极连云采用自研客户端与第三方订阅双模式，适合既想免配置又偶尔需要 Clash/Shadowrocket 规则分流的用户。',
    extraAnalysis: '在 18 元月付价格带中，极连云给出 100GB/月配额并强调“覆盖常见 AI 工具使用场景”，同时保有 `2026-08-11 22:46:50 CST` 晚间测试图（图中协议为 Shadowsocks）。完整高阶档位资料尚待补齐。'
  },
  guangnian: {
    focus: '18 元/110GB 对比极连云的 10GB 增量与新站风险提示',
    clientDeep: '光年梯明确标注 VLESS 协议与“自研客户端 + 第三方订阅导入”，对第三方工具兼容性友好。',
    extraAnalysis: '与极连云同为 18 元档 IEPL 方案，光年梯多出 10GB 月流量（110GB vs 100GB）且保留 `2026-08-11 14:38:04 CST` 实测截图；但作为 2025 年新成立品牌，其长期稳定性与完整套餐结构仍需继续观察。'
  },
  yifan: {
    focus: 'Hysteria 2 / VLESS-Reality / Shadowsocks 三协议全兼容研究',
    clientDeep: '一翻云是 32 家品牌中极少数明确同时提供 Hysteria 2、VLESS-Reality 与 Shadowsocks 三种主流协议的服务商。这意味着无论你使用主打 QUIC 的 Hiddify/Karing、使用 Xray 核心的 v2rayN/v2rayNG，还是使用 Mihomo 内核的 Clash Verge Rev/OpenClash，都能找到原生契合的传输协议。',
    extraAnalysis: '配套有 `2026-08-11 00:21:30 CST` 测速截图、100GB–500GB 三档永久包以及台湾地区节点。需要注意的是官方不提供试用，且优惠码存在 `yfy6666` 与 `1FLYYUN`（9折）两种记录。'
  },
  sogo: {
    focus: '15 国地区覆盖、2026 新站与专属客户端封闭限制',
    clientDeep: 'SOGO 云宣传全平台自研客户端（含桌面、移动与主流软路由适配表述），同时明确不提供第三方订阅链接，Clash、Shadowrocket 等外部客户端不可直接导入。',
    extraAnalysis: '节点覆盖 15 个国家和地区，在本站收录中覆盖面最广，且保有 `2026-08-11 18:57:59 CST` 测速原图。需注意其为 2026 年新品牌、无免费试用，且优惠码存在 `SOGO10000`（9折）与 `sss777` 两套记录冲突。'
  },
  kexin: {
    focus: '数据诚实透明度研究与测速图片日期核实提示',
    clientDeep: '可信云标注 IEPL + VLESS 并支持第三方客户端订阅导入，适合追求规则自主权的通用客户端用户。',
    extraAnalysis: '可信云是 25 元/150GB 价格带中唯一主动注明“AI 与流媒体目前缺乏统一实测数据，应保持中性描述”的品牌，资料透明度高。同时本站按测速包规范提醒：`可信云-节点测速实测.png` 底部完整日历日期被截断，仅根据同批次 15:32:35 时间暂归为 2026-08-11，发布与参考时须保持审慎。'
  },
  sujie: {
    focus: '25 元/150GB 价格带 AI 生产力合规声明研究',
    clientDeep: '速界支持自研客户端与第三方订阅导入双模式，标注 VLESS + IEPL，可配合 Clash Verge Rev / Shadowrocket 将 AI 域名分流至指定地区节点。',
    extraAnalysis: '品牌资料突出 ChatGPT、Claude、Gemini 等 AI 使用场景，但未做绝对化承诺，明确写出“AI 可用性受 IP、地区和平台规则影响，不应承诺永久稳定”。保有一份 `2026-08-11 15:39:36 CST` 测速截图。'
  },
  shanyue: {
    focus: '纯 IPLC 高端定位、8 折码限制与专属客户端约束',
    clientDeep: '闪跃仅提供官方专属客户端下载登录即用，不提供第三方订阅链接。',
    extraAnalysis: '主打纯 IPLC 专线与原生 IP，月付档从闪动 ¥24（150GB）起可叠加优惠码 `shanyue` 享受 8 折，但明确标注年付版（¥96/60GB）不适用该优惠码。目前缺乏 2026-08-11 原始测速截图，协议与开业年份亦待补充。'
  },
  quanqiu: {
    focus: '60+ 节点规模、Trojan/SS 双协议与新站专属端分析',
    clientDeep: '全球云走专属客户端模式，不提供第三方订阅链接；后台标注采用 Trojan 与 Shadowsocks 双协议。',
    extraAnalysis: '提供从 ¥99/年（59GB/月）到 ¥680 独享私人专线及三档不限时包的丰富组合，并保留有 `2026-08-11 15:50:43 CST` 测速截图。注意优惠码在原文中存在 `qq88`（8折）与 `qqy7777` 两处不同记录。'
  },
  shandianshu: {
    focus: '5.6 元极限平价档标准配置与待补充维度',
    clientDeep: '闪电鼠支持自研端与第三方订阅导入，明确采用 VLESS 协议与 IEPL 专线，优惠码 `sd88` 及季付以上 7 折政策。',
    extraAnalysis: '作为 5.6 元/月（60GB）极限平价阵营成员之一，当前主要缺口在于没有 2026-08-11 独立测速截图与完整多档月付清单，适合先用短期周期验证后再评估长期稳定性。'
  },
  yunjiexian: {
    focus: '5.6 元平价配置与推广链接格式/双邀请码冲突审计',
    clientDeep: '云界线标注 IEPL + VLESS，支持自研客户端与第三方订阅导入。',
    extraAnalysis: '本页面的重要审计发现是云界线的推广 URL 存在两项异常：第一，正文第 23 条链接为 `?code=aycnwNUi`，汇总表为 `?code=HBaZ91c6`；第二，两条链接均缺少常规 SPA 的 `/#/` hash 前缀。本站已在数据档案中显式保留这两项冲突，访问前建议先验证入口是否正常跳转。'
  },
  liulianyun: {
    focus: '5.6 元阵营中唯一“协议类型未明确”的差异研究',
    clientDeep: '榴莲云支持自研端与第三方订阅导入，但在现有品牌资料中并未统一披露底层传输协议类型。',
    extraAnalysis: '如果你强依赖 VLESS-Reality 等特定新协议或需要搭配仅支持特定协议的客户端，建议优先确认榴莲云实际下发节点协议，或选择同价位已明确标注 VLESS 的同类服务商。'
  },
  shenxing: {
    focus: '14 元/120GB 中间档性价比与新用户 7 折定位',
    clientDeep: '神行加速支持自研客户端与第三方订阅导入，协议标注为 VLESS。',
    extraAnalysis: '在同系平价品牌中，神行加速以 ¥14/月折算提供 120GB/月流量（相当于 5.6 元档的两倍流量）并配有新用户 7 折码 `xs0077`，适合中等轻量年付预算用户；目前缺独立实测截图。'
  },
  huanqiuti: {
    focus: '5.6 元平价方案与联盟 URL 格式异常提醒',
    clientDeep: '环球梯标注 IEPL + VLESS，支持自研端与第三方订阅导入，优惠码 `HQ66`。',
    extraAnalysis: '与云界线类似，环球梯保存的推广链接 `https://qwerty.huanqiutiaff.com/?code=9I4KRNPH` 缺少常见 `/#/` 路径标记，原文已提示格式异常；且缺少独立测速截图，建议先核实注册页可用性。'
  },
  tiziyun: {
    focus: '“自研全平台一键客户端 + 通用订阅双支持”模板分析',
    clientDeep: '梯子云是品牌资料中最突出“小白一键登录 + 支持通用订阅双兼容”的代表：新手可以免配置直接安装自研全平台客户端，而当设备扩展到 OpenWrt 软路由或希望自行精细调优时，仍可提取通用订阅接入 Clash Verge Rev、v2rayN 或 Shadowrocket。',
    extraAnalysis: '品牌资料宣称具备 60+ 节点、2Gbps+ 独立带宽（含 500Mbps 高峰冗余）与主流流媒体/AI 解锁。依据合规核实原则，所有“完美解锁”“高峰冗余”字样在本评测中均明确标注为 `品牌资料显示 (vendor)`，因缺乏独立实测截图，不能直接升格为实测结论。'
  },
  lingdong: {
    focus: '2026-07-20/21 60 节点实测结果（含送中与失败点）档案研究',
    clientDeep: '灵动云属于 2026-08-09 历史品牌库档案记录，实测确认采用 VLESS 协议（历史页面文案曾混提 VLESS/Trojan），不限速不限设备，兼容通用第三方客户端。',
    extraAnalysis: '保留了极具参考价值的 2026-07-20/21（珠海联通 9Gbps，60 测速 / 60 解锁）站长实测摘要：速度 20–80 MB/s 属够用级、HTTPS 延迟偏高；OpenAI 基本全解锁是突出亮点，但同时也客观记录到 TikTok 多失败、新加坡/台湾 YouTube 送中、美国01 整节点失败及台湾落地识别偏欧（ES）等真实缺陷。当前优惠码与有效状态待核实。'
  },
  langwang: {
    focus: '历史品牌价格周期档与截图遮挡信息缺口审计',
    clientDeep: '浪网源自 2026-08-09 历史品牌库档案，原有资料明确标注“尚缺字段：设备限制、节点地区、具体协议、支付方式、客户端、试用/退款规则、速度与解锁实测”。',
    extraAnalysis: '其历史价值在于完整展开了入门、进阶、高端、商业四档从月付至三年付的全周期标价，以及三档一次性流量包与 ¥640 定制包；但由于入门档流量字样在原截图中被遮挡（记录为“截150G”）且全字段未实测，目前仅作为历史档案供对比参考，不得推荐盲目下单。'
  },
  edgenova: {
    focus: '高速直连 / IPLC 多线路自动分配历史档案评估',
    clientDeep: '边缘节点 EdgeNova 源自 2026-08-09 历史档案，未明确披露是否提供第三方订阅或仅限专属端，按“资料待核实”处理。',
    extraAnalysis: '历史资料记录其支持支付宝、微信与 USDT 支付，提供限时年付（¥108 / 45G）及极界·标准至极限四档多周期方案（优惠码 `TH888` 8 折），但缺乏协议类型、客户端兼容性与任何逐地区测速和 AI/流媒体测试记录。'
  }
};

function esc(s) {
  return String(s || '').replace(/"/g, '&quot;');
}

function yq(s) {
  return JSON.stringify(String(s || ''));
}

for (const b of brands) {
  if (b.slug === 'guangsuyun') continue; // Preserve hand-crafted flagship guangsuyun.md!
  const angle = researchAngles[b.slug] || {
    focus: '品牌基础资料与客户端兼容性审计',
    clientDeep: b.customClientInfo,
    extraAnalysis: '详细参数以品牌档案为准。'
  };

  const md = `---
title: ${yq(`${b.name}评测与客户端兼容全档案 — 套餐价格、线路协议与风险审计`)}
shortTitle: ${yq(`${b.name}评测`)}
description: ${yq(`${b.name}（${b.englishName}）深度评测：${angle.focus}。完整呈现套餐价格、每GB成本、客户端支持模式、实测/历史测速状态及数据冲突说明。`)}
pageLayout: brand
dataStatus: ${b.speedtests.measuredAssets.length ? 'measured-and-vendor' : b.speedtests.historical20261019 ? 'historical-and-vendor' : 'vendor-pending'}
author: 客户端百科研究组
pubDate: 2026-11-26
updatedDate: 2026-11-26
verifiedAt: ${b.verifiedAt}
primaryKeyword: ${yq(`${b.name}评测`)}
faq:
  - q: ${yq(`${b.name} 支持 Clash、Shadowrocket 等第三方客户端吗？`)}
    a: ${yq(`${b.clientModeLabel}。${b.customClientInfo}`)}
  - q: ${yq(`${b.name} 的入门套餐和最低月均折算价格是多少？`)}
    a: ${yq(`${b.entryMonthlyEquivalent}。请留意年付折算单价不等于实际按月付费价格。`)}
  - q: ${yq(`${b.name} 是否有可追溯的实测截图证据？`)}
    a: ${yq(b.speedtests.measuredAssets.length ? `本站资料库保留有 ${b.speedtests.measuredAssets.length} 份原始实测截图（测试时间见观测面板），同时明确标注单次快照局限。` : '当前尚无独立 2026-08-11 原始测速 PNG 截图，速度与解锁参考历史或品牌资料。')}
sources:
  - label: ${yq(`推广机场品牌清单（${b.name} 原始档案）`)}
  - label: ${yq(b.speedtests.measuredAssets.length ? '节点测速实测原始图片档案' : '品牌资料核实待补记录')}
---

# ${b.name}（${b.englishName}）独立评测与客户端兼容性研究

<AnswerSummary
  title="${b.name} 评测核心结论"
  answer="${b.name}（${b.sinceYear ? `${b.sinceYear} 年起运营` : '开业年份待核实'}）以 ${b.lineArchitecture.join('、')} 为主要架构定位，研究重点聚焦「${angle.focus}」。在客户端适配上属于「${b.clientModeLabel}」，入门参考价为 ${b.entryMonthlyEquivalent}。${b.isArchive ? '需特别提示：该品牌源自 2026-08-09 历史品牌库档案，当前实时可用性与套餐细节请以官网最新核实为准。' : ''}"
  scope="推广梯队位置：第 ${b.promotionRank} 位（推广顺序与客观性能无关） ｜ 原图实测证据：${b.speedtests.measuredAssets.length} 份 ｜ 核实日期：${b.verifiedAt}"
  status="${b.speedtests.measuredAssets.length ? 'Measured + Vendor' : 'Vendor / Historical'}"
  verifiedAt="${b.verifiedAt}"
/>

<AffiliateDisclosure brand-slug="${b.slug}" cta-position="top-brand-review" />

## 一、品牌实体档案与运营背景

在客户端百科 32 家机场品牌数据库中，**${b.name}** 的实体边界与当前核实状态如下：

| 实体字段 | 已核实档案内容 | 资料性质 |
|---|---|---|
| **品牌名称** | ${b.name}（${b.englishName}） | Entity |
| **运营起始年份** | ${b.sinceYear ? `${b.sinceYear} 年` : '待核实'} | Vendor / Historical |
| **线路架构定位** | ${b.lineArchitecture.join('、')} | Vendor |
| **网络传输协议** | ${b.protocols.join('、')} | Vendor / Measured |
| **客户端供给模式** | **${b.clientModeLabel}** | Compatibility |
| **支持操作系统** | ${b.supportedOS.join('、')} | Compatibility |
| **同时在线设备数** | ${b.deviceLimit} | Vendor |
| **节点规模与覆盖** | ${b.nodeCountText}（${b.regions.join('、')}） | Vendor / Measured |
| **公开优惠码** | \`${b.couponCode}\`（${b.couponDiscount}） | Commercial |
| **支付方式** | ${b.paymentMethods.join(' / ')} | Vendor |
| **退款与试用政策** | ${b.refundPolicy} | Vendor |

## 二、专属研究重点：${angle.focus}

${angle.extraAnalysis}

## 三、客户端支持模式、平台适配与门槛分析

${angle.clientDeep}

- **对桌面与移动端的影响**：${b.clientMode === 'custom-only' ? '由于不提供标准第三方订阅链接，你必须在官方支持的系统内安装其专属客户端；如果你习惯在 Clash Verge Rev 中自定义分流脚本，或在 OpenWrt 软路由运行全屋透明代理，则该品牌并不契合你的客户端架构。' : b.clientMode === 'pending-verification' ? '该品牌的第三方订阅兼容性与专属客户端提供情况尚未完整核实，在购置前请勿默认其必然兼容 Clash 或 Shadowrocket。' : `该品牌兼容第三方通用客户端订阅导入，建议结合协议类型（${b.protocols.join('、')}）优先选用活跃维护的开源客户端，切勿使用已停更的 Clash for Windows。`}

${b.compatibleClients.length ? `<RelatedClients :ids='${JSON.stringify(b.compatibleClients)}' />` : ''}

## 四、套餐价格体系与每 GB 成本核算

下表直接读取统一品牌结构化数据库，完整列示计费周期、折算月均成本及单位流量参考价：

<PlanTable brand-slug="${b.slug}" />

## 五、网络观测面板：测速记录与可用性矩阵

<SpeedChart brand-slug="${b.slug}" />

<ServiceMatrix brand-slug="${b.slug}" />

## 六、优势、局限性、风险与数据冲突审计

### 已知优势
${b.pros.map((p) => `- ${p}`).join('\n')}

### 局限性与不足
${b.cons.map((c) => `- ${c}`).join('\n')}

### 服务风险提示
${b.risks.map((r) => `- ${r}`).join('\n')}

${b.dataConflicts.length ? `### 资料冲突与待核实记录（透明披露）\n${b.dataConflicts.map((d) => `- ⚠ ${d}`).join('\n')}\n` : ''}

## 七、适合与不适合的人群

- **相对适合的人群**：${b.clientMode === 'custom-only' ? '追求“下载即用、无需折腾订阅规则”的新手用户，且仅在常规桌面或手机单机环境使用。' : '需要自主挑选开源客户端（Clash Verge Rev / FlClash / v2rayN / Shadowrocket）或在多设备间灵活配置分流策略的用户。'}
- **不建议直接选择的人群**：${b.clientMode === 'custom-only' ? '依赖 OpenWrt 软路由（OpenClash / PassWall2 / Nikki）、需要自写复杂规则或坚持只用开源审计客户端的用户。' : '对尚未完成全维度独立复测的新兴或历史档案品牌，不建议未经短期月付验证便直接购买多年大额套餐。'}

## 八、同类替代参考与常见排障

- 如需对比同价位或不同客户端模式的服务商，可前往 [支持第三方客户端的机场](/recommend/third-party-compatible/)、[专属客户端服务对比](/recommend/custom-client/) 或 [32 家机场品牌库](/brands/)。
- 使用中如遇订阅更新失败或节点超时，请参考 [订阅更新失败排查](/troubleshooting/subscription-failed) 与 [节点超时排查](/troubleshooting/timeout)。

## 九、常见问题（FAQ）

### ${b.name} 支持 Clash、Shadowrocket 等第三方客户端吗？
${b.clientModeLabel}。${b.customClientInfo}

### ${b.name} 的入门套餐和最低月均折算价格是多少？
${b.entryMonthlyEquivalent}。请留意年付折算单价不等于实际按月付费价格。

### ${b.name} 是否有可追溯的实测截图证据？
${b.speedtests.measuredAssets.length ? `本站资料库保留有 ${b.speedtests.measuredAssets.length} 份原始实测截图（测试时间见观测面板），同时明确标注单次快照局限。` : '当前尚无独立 2026-08-11 原始测速 PNG 截图，速度与解锁参考历史或品牌资料。'}

<AffiliateDisclosure brand-slug="${b.slug}" cta-position="bottom-brand-review" />
`;

  writeFileSafely(`brands/${b.slug}.md`, md);
}

// Also generate /brands/archive.md
writeFileSafely(`brands/archive.md`, `---
title: 历史资料品牌归档说明 — 灵动云、浪网、边缘节点 EdgeNova 与资料合并记录
shortTitle: 历史档案说明
description: 解释 2026-08-09 历史品牌库档案（灵动云、浪网、边缘节点 EdgeNova）的收录原则、字段缺口及 Firefly 重复记录合并规则。
pageLayout: brand
dataStatus: historical
author: 客户端百科研究组
pubDate: 2026-11-26
updatedDate: 2026-11-26
verifiedAt: 2026-11-26
---

# 历史资料品牌归档与合并说明

<AnswerSummary
  title="为什么单独区分历史档案品牌？"
  answer="在《推广机场品牌清单》末尾收录的灵动云、浪网、边缘节点 EdgeNova 明确标注源自 2026-08-09 的历史品牌库记录，存在套餐遮挡、协议未明或缺乏近 30 日复测的情况。为避免误导用户以为这些是当期已复核推荐品牌，本站保留独立评测档案并显式标记“历史档案”状态。"
  verifiedAt="2026-11-26"
/>

## 历史档案品牌入口

<RelatedBrands :slugs="['lingdong', 'langwang', 'edgenova']" />

## 重复条目合并记录：Firefly 与 Firefly 萤火虫

原清单同时存在第 8 条 \`Firefly\` 与文末 \`Firefly 萤火虫\`，经品牌名称、域名主体（\`vip02.fireflyaff.com\`）与核心套餐名称交叉核对，确认为同一品牌的不同时期记录。本站已将其合并为 [Firefly（萤火虫）唯一权威档案](/brands/firefly)，并完整保留两条来源的差异冲突。
`);

function writeFileSafely(relPath, content) {
  const full = path.join(docsDir, relPath);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, content, 'utf8');
}

console.log(`Generated ${brands.length - 1} brand review pages + archive.md.`);
