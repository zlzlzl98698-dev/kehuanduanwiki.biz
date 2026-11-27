<script setup lang="ts">
import { ref } from 'vue';
import clientsData from '../../../../data/clients/clients.json';
import versionsData from '../../../../data/versions/versions.json';
import { brands, affiliateDisclosureText } from '../../../../data/brands/links';
import ClientCard from './ClientCard.vue';
import PlatformSelector from './PlatformSelector.vue';
import CompatibilityMatrix from './CompatibilityMatrix.vue';

const heroQuery = ref('');
const popularClientIds = ['clash-verge-rev', 'v2rayn', 'shadowrocket', 'v2rayng', 'flclash', 'hiddify', 'karing', 'clash-mi'];
const popularClients = (clientsData as any[]).filter((c) => popularClientIds.includes(c.clientId));
const recentVersions = ((versionsData as any).records || []).filter((r: any) => r.fetchStatus === 'verified').slice(0, 8);
const guangsuyun = brands.find((b) => b.brandId === 'guangsuyun')!;
const tier1Others = brands.filter((b) => b.tier === 1 && b.brandId !== 'guangsuyun').slice(0, 6);

function triggerHeaderSearch() {
  const btn = document.querySelector('.cw-search-btn') as HTMLButtonElement | null;
  btn?.click();
}
</script>

<template>
  <div class="cw-home">
    <!-- 1. Hero: Brand Intro + Search + Knowledge Graph -->
    <section class="cw-hero">
      <div class="cw-hero-left">
        <span class="cw-badge cw-badge-indigo">Client Software Encyclopedia · 简体中文专业软件百科</span>
        <h1>客户端百科 — 网络客户端软件、官方下载、兼容性与品牌研究库</h1>
        <p class="cw-hero-lead">
          系统梳理 Windows、Android、iOS、macOS、Linux 与 OpenWrt 主流客户端、网络内核（Mihomo / sing-box / Xray-core）、官方发布渠道与 32 家机场品牌兼容性证据。
        </p>

        <div class="cw-hero-search" @click="triggerHeaderSearch">
          <input
            v-model="heroQuery"
            type="text"
            readonly
            placeholder="搜索 Clash Verge 下载、v2rayN、Shadowrocket、Mihomo、光速云..."
          />
          <button type="button" class="cw-btn-primary">全文检索</button>
        </div>

        <div class="cw-hero-ctas">
          <a href="/clients/" class="cw-btn-primary">浏览全部客户端百科</a>
          <a href="/downloads/" class="cw-btn-download">进入官方下载中心</a>
          <a href="/compatibility/" class="cw-btn-secondary">查询软件兼容性</a>
        </div>
      </div>

      <div class="cw-hero-right" aria-label="客户端软件知识实体关系图">
        <svg viewBox="0 0 500 320" class="cw-kg-svg" role="img">
          <title>客户端百科知识图谱关系示意</title>
          <rect x="6" y="8" width="488" height="304" rx="14" fill="#F8FAFC" stroke="#E2E8F0" />
          <path d="M150 85 L245 140 M150 160 L245 140 M150 235 L245 140 M255 140 L350 85 M255 140 L350 160 M255 140 L350 235" stroke="#94A3B8" stroke-width="1.8" stroke-dasharray="4 3" />
          <g>
            <rect x="18" y="58" width="136" height="50" rx="9" fill="#FFFFFF" stroke="#3B5BDB" stroke-width="1.6" />
            <text x="86" y="80" text-anchor="middle" font-size="12" font-weight="700" fill="#0F172A">图形客户端</text>
            <text x="86" y="97" text-anchor="middle" font-size="9.5" fill="#64748B">Verge / v2rayN / 小火箭</text>
          </g>
          <g>
            <rect x="18" y="135" width="136" height="50" rx="9" fill="#FFFFFF" stroke="#0F766E" stroke-width="1.6" />
            <text x="86" y="157" text-anchor="middle" font-size="12" font-weight="700" fill="#0F172A">网络内核</text>
            <text x="86" y="174" text-anchor="middle" font-size="9.5" fill="#64748B">Mihomo / sing-box / Xray</text>
          </g>
          <g>
            <rect x="18" y="212" width="136" height="50" rx="9" fill="#FFFFFF" stroke="#64748B" stroke-width="1.6" />
            <text x="86" y="234" text-anchor="middle" font-size="12" font-weight="700" fill="#0F172A">六大系统</text>
            <text x="86" y="251" text-anchor="middle" font-size="9.5" fill="#64748B">Win / Mac / iOS / Android</text>
          </g>
          <g>
            <rect x="196" y="114" width="108" height="54" rx="11" fill="#3B5BDB" />
            <text x="250" y="138" text-anchor="middle" font-size="12.5" font-weight="700" fill="#FFFFFF">兼容性矩阵</text>
            <text x="250" y="156" text-anchor="middle" font-size="9.5" fill="#E0E7FF">协议 × 配置 × 版本</text>
          </g>
          <g>
            <rect x="346" y="58" width="136" height="50" rx="9" fill="#FFFFFF" stroke="#3B5BDB" stroke-width="1.6" />
            <text x="414" y="80" text-anchor="middle" font-size="12" font-weight="700" fill="#0F172A">官方下载源</text>
            <text x="414" y="97" text-anchor="middle" font-size="9.5" fill="#64748B">Releases / App Store</text>
          </g>
          <g>
            <rect x="346" y="135" width="136" height="50" rx="9" fill="#FFFFFF" stroke="#B45309" stroke-width="1.6" />
            <text x="414" y="157" text-anchor="middle" font-size="12" font-weight="700" fill="#0F172A">32 家品牌研究</text>
            <text x="414" y="174" text-anchor="middle" font-size="9.5" fill="#64748B">专属端 vs 第三方订阅</text>
          </g>
          <g>
            <rect x="346" y="212" width="136" height="50" rx="9" fill="#FFFFFF" stroke="#0F766E" stroke-width="1.6" />
            <text x="414" y="234" text-anchor="middle" font-size="12" font-weight="700" fill="#0F172A">排障与工具</text>
            <text x="414" y="251" text-anchor="middle" font-size="9.5" fill="#64748B">日志脱敏 / 流量换算</text>
          </g>
        </svg>
      </div>
    </section>

    <!-- 2. Six OS Entry -->
    <section class="cw-sec">
      <div class="cw-sec-head">
        <h2>按操作系统查找客户端</h2>
        <a href="/clients/">全部软件总库 →</a>
      </div>
      <PlatformSelector />
    </section>

    <!-- 3. Popular Client Cards -->
    <section class="cw-sec">
      <div class="cw-sec-head">
        <h2>核心客户端软件百科</h2>
        <a href="/clients/">查看全部 27 个实体 →</a>
      </div>
      <div class="cw-grid-2">
        <ClientCard v-for="c in popularClients" :key="c.clientId" :client="c" compact />
      </div>
    </section>

    <!-- 4. Client Category Directory -->
    <section class="cw-sec">
      <div class="cw-sec-head">
        <h2>软件类型与技术体系分类</h2>
        <a href="/cores/mihomo">内核与协议文档 →</a>
      </div>
      <div class="cw-grid-3">
        <a href="/clients/third-party" class="cw-card cw-cat-link">
          <strong>第三方通用客户端</strong>
          <span>支持导入 Clash / Xray / sing-box 订阅，不锁定单一服务商</span>
        </a>
        <a href="/clients/custom-clients" class="cw-card cw-cat-link">
          <strong>服务商专属客户端</strong>
          <span>账号登录即用，免去订阅配置但受限于官方支持平台</span>
        </a>
        <a href="/clients/open-source" class="cw-card cw-cat-link">
          <strong>开源客户端与核心</strong>
          <span>GitHub 公开源码与 Releases，可核实构建版本与依赖内核</span>
        </a>
        <a href="/clients/commercial" class="cw-card cw-cat-link">
          <strong>商业付费客户端</strong>
          <span>Shadowrocket、Stash、Quantumult X、Surge 授权模式说明</span>
        </a>
        <a href="/clients/router-tools" class="cw-card cw-cat-link">
          <strong>OpenWrt 路由器工具</strong>
          <span>OpenClash、PassWall2、Nikki、HomeProxy 固件依赖对照</span>
        </a>
        <a href="/clients/alternatives" class="cw-card cw-cat-link">
          <strong>停更软件安全替代</strong>
          <span>Clash for Windows 停更后向 Clash Verge Rev / FlClash 迁移</span>
        </a>
      </div>
    </section>

    <!-- 5. Official Download Center Preview -->
    <section class="cw-sec cw-sec-tint">
      <div class="cw-sec-head">
        <h2>官方软件下载中心</h2>
        <a href="/downloads/">进入完整下载筛选中心 →</a>
      </div>
      <p>
        本站仅收录 GitHub Releases、App Store 及软件官方主页分发通道，不托管修改版、破解版或未知网盘镜像，下载按钮与商业推广入口严格隔离。
      </p>
      <div class="cw-grid-3">
        <a href="/clients/clash-verge-rev/download" class="cw-card cw-cat-link"><strong>Clash Verge Rev 官方下载</strong><span>Windows / macOS / Linux</span></a>
        <a href="/clients/v2rayn/download" class="cw-card cw-cat-link"><strong>v2rayN 官方下载</strong><span>Windows / macOS / Linux</span></a>
        <a href="/clients/shadowrocket/download" class="cw-card cw-cat-link"><strong>Shadowrocket 官方入口</strong><span>海外区 App Store (ID: 932747118)</span></a>
        <a href="/clients/v2rayng/download" class="cw-card cw-cat-link"><strong>v2rayNG 官方下载</strong><span>Android APK 多架构说明</span></a>
        <a href="/clients/flclash/download" class="cw-card cw-cat-link"><strong>FlClash 官方下载</strong><span>全桌面 + Android 统一界面</span></a>
        <a href="/clients/karing/download" class="cw-card cw-cat-link"><strong>Karing 官方下载</strong><span>含 iOS / Windows / Android</span></a>
      </div>
    </section>

    <!-- 6. Recent Verified Software Versions -->
    <section class="cw-sec">
      <div class="cw-sec-head">
        <h2>软件版本档案与近期核实记录</h2>
        <a href="/versions/">查看全部版本库 →</a>
      </div>
      <div class="cw-ver-mini">
        <table>
          <thead>
            <tr>
              <th>软件 / 核心</th>
              <th>已核实版本</th>
              <th>发布日期</th>
              <th>版本通道</th>
              <th>验证来源</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="v in recentVersions" :key="v.clientId">
              <td>
                <a
                  class="cw-ver-name"
                  :href="['mihomo','sing-box','xray-core'].includes(v.clientId) ? `/cores/${v.clientId}` : `/clients/${v.clientId}/`"
                >
                  <strong>{{ v.name }}</strong>
                </a>
              </td>
              <td class="cw-nowrap"><code>{{ v.version }}</code></td>
              <td class="cw-nowrap cw-muted-cell">{{ v.releaseDate }}</td>
              <td class="cw-nowrap">
                <span class="cw-badge" :class="v.channel === 'prerelease' ? 'cw-badge-limited' : 'cw-badge-active'">
                  {{ v.channel === 'prerelease' ? '预发布版' : '正式版' }}
                </span>
              </td>
              <td class="cw-nowrap cw-muted-cell">GitHub Releases API</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <!-- 7. Popular Client Comparisons -->
    <section class="cw-sec">
      <div class="cw-sec-head">
        <h2>热门客户端对比研究</h2>
        <a href="/compare/clients/">进入对比中心 →</a>
      </div>
      <div class="cw-grid-3">
        <a href="/compare/clients/clash-verge-rev-vs-v2rayn" class="cw-card cw-cat-link"><strong>Clash Verge Rev vs v2rayN</strong><span>Mihomo 与 Xray/sing-box 桌面主力差异</span></a>
        <a href="/compare/clients/clash-verge-rev-vs-flclash" class="cw-card cw-cat-link"><strong>Clash Verge Rev vs FlClash</strong><span>高级覆写 vs 跨端简洁界面</span></a>
        <a href="/compare/clients/shadowrocket-vs-stash" class="cw-card cw-cat-link"><strong>Shadowrocket vs Stash</strong><span>小火箭全协议 vs Clash YAML 原生</span></a>
        <a href="/compare/clients/v2rayng-vs-flclash" class="cw-card cw-cat-link"><strong>v2rayNG vs FlClash</strong><span>安卓端轻量核心与 Mihomo 规则取舍</span></a>
        <a href="/compare/clients/hiddify-vs-karing" class="cw-card cw-cat-link"><strong>Hiddify vs Karing</strong><span>两款全平台 sing-box 客户端对比</span></a>
        <a href="/compare/clients/mihomo-vs-sing-box" class="cw-card cw-cat-link"><strong>Mihomo vs sing-box 核心区别</strong><span>YAML 生态与通用 JSON 平台对比</span></a>
      </div>
    </section>

    <!-- 8. Compatibility Query Preview -->
    <section class="cw-sec">
      <div class="cw-sec-head">
        <h2>客户端兼容性数据库</h2>
        <a href="/compatibility/">打开完整四维矩阵 →</a>
      </div>
      <CompatibilityMatrix default-tab="os" />
    </section>

    <!-- 9. Guides & 10. Troubleshooting -->
    <section class="cw-sec cw-grid-2">
      <div class="cw-card">
        <div class="cw-sec-head">
          <h2>新手教程与进阶文档</h2>
          <a href="/guides/">全部教程 →</a>
        </div>
        <ul class="cw-clean-list">
          <li><a href="/guides/choose-client">客户端选择指南：按设备与订阅格式决策</a></li>
          <li><a href="/guides/subscription">机场订阅导入全流程（YAML / Base64）</a></li>
          <li><a href="/guides/tun-mode">系统代理与 TUN 虚拟网卡模式原理解析</a></li>
          <li><a href="/guides/dns">DNS 防泄漏与 Fake-IP / Redir-Host 说明</a></li>
          <li><a href="/guides/migration">从 Clash for Windows 迁移至 Clash Verge Rev</a></li>
        </ul>
      </div>
      <div class="cw-card">
        <div class="cw-sec-head">
          <h2>常见客户端故障排查</h2>
          <a href="/troubleshooting/">全部排障 →</a>
        </div>
        <ul class="cw-clean-list">
          <li><a href="/troubleshooting/subscription-failed">订阅更新失败与 HTTP 错误排查</a></li>
          <li><a href="/troubleshooting/all-timeout">节点全部超时 / 延迟测试无响应</a></li>
          <li><a href="/troubleshooting/tun-error">TUN 模式无法联网与系统服务权限问题</a></li>
          <li><a href="/troubleshooting/proxy-conflict">系统代理端口占用与多客户端冲突</a></li>
          <li><a href="/troubleshooting/tls-handshake">TLS 握手失败与系统时间偏差检查</a></li>
        </ul>
      </div>
    </section>

    <!-- 11. Custom Client vs Third-Party Compatible Services -->
    <section class="cw-sec">
      <div class="cw-sec-head">
        <h2>专属客户端与第三方订阅服务对比</h2>
        <a href="/recommend/third-party-compatible/">查看兼容专题 →</a>
      </div>
      <div class="cw-grid-2">
        <a href="/recommend/third-party-compatible/" class="cw-card cw-cat-link">
          <strong>支持第三方客户端的机场服务 →</strong>
          <span>支持 Clash Verge Rev、Shadowrocket、v2rayN、OpenWrt 软路由自由导入订阅与自定义分流（光速云、小明Cloud、一翻云、星岛梦等）</span>
        </a>
        <a href="/recommend/custom-client/" class="cw-card cw-cat-link">
          <strong>提供自研专属客户端的服务 →</strong>
          <span>账号登录一键连接，零配置门槛，同时提示专属端限制与部分不支持第三方订阅的品牌边界（飞猫云、隐形人、SOGO 云、梯子云等）</span>
        </a>
      </div>
    </section>

    <!-- 12. Guangsuyun Flagship + Brand Research -->
    <section class="cw-sec cw-flagship-box">
      <div class="cw-sec-head">
        <h2>光速云旗舰品牌研究与 32 家机场档案</h2>
        <a href="/brands/">浏览全部 32 家品牌 →</a>
      </div>
      <div class="cw-flagship-inner">
        <div class="cw-flagship-main">
          <div class="cw-flagship-top">
            <img :src="guangsuyun.logo!" alt="光速云 Logo" width="52" height="52" />
            <div>
              <span class="cw-badge cw-badge-indigo">第一主推品牌 · 2020年运营</span>
              <h3><a href="/brands/guangsuyun">光速云 — 自研客户端与第三方订阅双模式旗舰专题</a></h3>
            </div>
          </div>
          <p>
            光速云以 IEPL/IPLC 专线与企业级内网专线为定位，支持自研客户端并兼容 Clash、Shadowrocket 等第三方订阅导入；同时具备 2026-08-11 及 2026-08-19 电信/移动/联通/流媒体多组原始实测截图证据。优惠码 <code>AMM</code>，轻量版年付 ¥99（折算约 ¥8.25/月，非月付价）。
          </p>
          <div class="cw-flagship-actions">
            <a href="/brands/guangsuyun" class="cw-btn-primary">阅读光速云万字深度评测</a>
            <a href="/brands/guangsuyun-clients" class="cw-btn-secondary">光速云客户端适配专题</a>
            <a :href="guangsuyun.registerUrl" target="_blank" rel="nofollow sponsored noopener" class="cw-btn-commercial">前往光速云官网注册 ↗</a>
          </div>
          <p class="cw-flagship-disc">{{ affiliateDisclosureText }}</p>
        </div>

        <div class="cw-flagship-others">
          <strong>第一推广梯队其余品牌速览：</strong>
          <div class="cw-mini-brands">
            <a v-for="b in tier1Others" :key="b.brandId" :href="`/brands/${b.slug}`">
              <span>{{ b.name }}</span>
              <small>{{ b.entryMonthlyEquivalent.split('（')[0] }}</small>
            </a>
          </div>
        </div>
      </div>
    </section>

    <!-- 13. Editorial Policy, Sources & Tools -->
    <section class="cw-sec cw-trust-footer">
      <div class="cw-grid-3">
        <a href="/tools/" class="cw-card cw-cat-link"><strong>15 项客户端实用工具</strong><span>选型助手 / 架构匹配 / 日志脱敏 / 成本计算</span></a>
        <a href="/about/methodology" class="cw-card cw-cat-link"><strong>测试方法与数据分类规范</strong><span>区分 Measured / Historical / Vendor / Conflict</span></a>
        <a href="/about/editorial-policy" class="cw-card cw-cat-link"><strong>编辑规范、来源与商业披露</strong><span>作者档案、内容纠错、隐私政策与联盟透明声明</span></a>
      </div>
    </section>
  </div>
</template>

<style scoped>
.cw-home {
  max-width: 1180px;
  margin: 0 auto;
  padding: 1.5rem 1rem 3rem;
}

.cw-hero {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.5rem;
  align-items: center;
  padding: 1.25rem 0 2rem;
  border-bottom: 1px solid var(--cw-border);
}

@media (min-width: 960px) {
  .cw-hero {
    grid-template-columns: 1.2fr 1fr;
  }
}

.cw-hero-left h1 {
  font-size: 2rem;
  line-height: 1.25;
  margin: 0.7rem 0 0.85rem;
  color: var(--cw-ink);
}

.cw-hero-lead {
  font-size: 1rem;
  color: var(--cw-ink-2);
  margin-bottom: 1.1rem;
}

.cw-hero-search {
  display: flex;
  gap: 0.5rem;
  margin-bottom: 1rem;
  cursor: pointer;
}

.cw-hero-search input {
  flex: 1;
  padding: 0.62rem 0.9rem;
  border: 1px solid var(--cw-border-strong);
  border-radius: 9px;
  background: var(--cw-surface);
  font-size: 0.92rem;
  cursor: pointer;
}

.cw-hero-ctas {
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
}

.cw-kg-svg {
  width: 100%;
  height: auto;
  display: block;
}

.cw-sec {
  margin-top: 2.5rem;
}

.cw-sec-tint {
  background: var(--cw-surface);
  border: 1px solid var(--cw-border);
  border-radius: 14px;
  padding: 1.25rem;
}

.cw-sec-head {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: baseline;
  gap: 0.5rem;
  margin-bottom: 1rem;
}

.cw-sec-head h2 {
  margin: 0 !important;
  border: none !important;
  padding: 0 !important;
  font-size: 1.38rem;
  color: var(--cw-ink);
}

.cw-sec-head a {
  font-size: 0.88rem;
  font-weight: 600;
  color: var(--cw-primary);
  text-decoration: none;
}

.cw-cat-link {
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
  text-decoration: none;
  color: var(--cw-ink);
}

.cw-cat-link span {
  font-size: 0.84rem;
  color: var(--cw-muted);
}

.cw-ver-mini {
  overflow-x: auto;
  border-radius: 12px;
  border: 1px solid var(--cw-border);
  background: #ffffff;
}

.cw-ver-mini :deep(table) {
  border: none;
  border-radius: 0;
}

.cw-ver-name {
  color: var(--cw-ink);
  text-decoration: none;
}

.cw-ver-name:hover {
  color: var(--cw-primary);
}

.cw-nowrap {
  white-space: nowrap;
}

.cw-muted-cell {
  color: var(--cw-muted);
  font-size: 0.86rem;
}

.cw-clean-list {
  margin: 0;
  padding-left: 1.15rem;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  font-size: 0.93rem;
}

.cw-clean-list a {
  color: var(--cw-ink-2);
  text-decoration: none;
}

.cw-clean-list a:hover {
  color: var(--cw-primary);
  text-decoration: underline;
}

.cw-flagship-box {
  background: var(--cw-surface);
  border: 1px solid #c7d2fe;
  border-radius: 14px;
  padding: 1.35rem;
}

.cw-flagship-inner {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.25rem;
}

@media (min-width: 900px) {
  .cw-flagship-inner {
    grid-template-columns: 1.5fr 1fr;
  }
}

.cw-flagship-top {
  display: flex;
  align-items: center;
  gap: 0.8rem;
  margin-bottom: 0.65rem;
}

.cw-flagship-top img {
  border-radius: 12px;
}

.cw-flagship-top h3 {
  margin: 0.25rem 0 0 !important;
  font-size: 1.12rem !important;
}

.cw-flagship-top a {
  color: var(--cw-ink);
  text-decoration: none;
}

.cw-flagship-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
  margin-top: 0.8rem;
}

.cw-flagship-disc {
  font-size: 0.8rem;
  color: var(--cw-muted);
  margin: 0.6rem 0 0;
}

.cw-mini-brands {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.5rem;
  margin-top: 0.65rem;
}

.cw-mini-brands a {
  background: #ffffff;
  border: 1px solid var(--cw-border);
  border-radius: 8px;
  padding: 0.55rem 0.7rem;
  text-decoration: none;
  color: var(--cw-ink);
  display: flex;
  flex-direction: column;
}

.cw-mini-brands small {
  color: var(--cw-muted);
  font-size: 0.74rem;
}
</style>
