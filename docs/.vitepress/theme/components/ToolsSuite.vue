<script setup lang="ts">
import { ref, computed } from 'vue';
import clientsData from '../../../../data/clients/clients.json';
import { brands } from '../../../../data/brands/links';
import CompatibilityMatrix from './CompatibilityMatrix.vue';
import ClientComparison from './ClientComparison.vue';

const props = defineProps<{ tool: string }>();
const clients = clientsData as any[];

// 1. Client Selector
const selOs = ref('Windows');
const selGoal = ref('clash-yaml');
const selFreeOnly = ref(true);
const selectorMatches = computed(() =>
  clients.filter((c) => {
    if (c.maintenanceStatus === 'archived' || c.entityType === 'core') return false;
    const osOk = c.operatingSystems.some((o: string) => o.toLowerCase().includes(selOs.value.toLowerCase()));
    if (!osOk) return false;
    if (selFreeOnly.value && c.pricingModel.includes('商业')) return false;
    if (selGoal.value === 'clash-yaml') return c.configurationFormats.some((f: string) => f.includes('Clash') || f.includes('Mihomo'));
    if (selGoal.value === 'vless') return c.supportedProtocols.includes('VLESS');
    return true;
  })
);

// 2. Arch Checker
const archOs = ref('macOS');
const archCpu = ref('Apple Silicon (M1/M2/M3/M4)');
const archHint = computed(() => {
  if (archOs.value === 'macOS') {
    return archCpu.value.includes('Apple')
      ? '应选择 arm64 / aarch64 / apple-silicon 后缀的 .dmg 包（如 Clash Verge Rev darwin-aarch64）。'
      : '应选择 x64 / x86_64 / amd64 后缀的 .dmg 包。';
  }
  if (archOs.value === 'Windows') {
    return archCpu.value.includes('ARM')
      ? 'Surface / Snapdragon Windows 设备应选 arm64 安装包；普通 Intel/AMD 选 x64 / amd64。'
      : '绝大多数台式机与笔记本选 x64 / amd64；仅极老 32 位系统选 x86 / 386。';
  }
  if (archOs.value === 'Android') {
    return '现代手机和平板几乎全部使用 arm64-v8a；极老旧或电视盒子才需 armeabi-v7a；模拟器通常选 x86_64。';
  }
  return 'Linux / OpenWrt 请先执行 uname -m，x86_64 选 amd64，aarch64 选 arm64，并核对软件包格式（deb/rpm/AppImage/ipk/apk）。';
});

// 3. Brand Compatibility Query
const qBrand = ref('guangsuyun');
const qClient = ref('clash-verge-rev');
const brandCompatResult = computed(() => {
  const b = brands.find((x) => x.slug === qBrand.value);
  const c = clients.find((x) => x.clientId === qClient.value);
  if (!b || !c) return null;
  if (b.clientMode === 'custom-only') {
    return {
      status: '不支持直接导入',
      tone: 'warn',
      detail: `${b.name} 当前资料显示仅限使用官方专属客户端，不提供第三方订阅链接，因此无法直接导入 ${c.name}。`
    };
  }
  if (b.clientMode === 'pending-verification') {
    return {
      status: '资料待核实',
      tone: 'muted',
      detail: `${b.name} 的第三方订阅政策尚缺完整确认，不能直接保证兼容 ${c.name}，建议购前向官网客服确认订阅格式。`
    };
  }
  const hit = b.compatibleClients.includes(c.clientId);
  return {
    status: hit ? '品牌资料匹配兼容' : '需核对订阅格式或转换',
    tone: hit ? 'ok' : 'muted',
    detail: hit
      ? `${b.name} 支持第三方订阅导入，且标注协议（${b.protocols.join('、')}）与 ${c.name}（内核：${c.networkCore.join('/')}）匹配。`
      : `${b.name} 支持第三方订阅，但 ${c.name} 未在常规推荐清单中直接匹配，请确认机场是否下发对应格式（Clash YAML / Base64 / sing-box JSON）。`
  };
});

// 4. Plan Comparator
const planBrandA = ref('guangsuyun');
const planBrandB = ref('muguang');
const compA = computed(() => brands.find((b) => b.slug === planBrandA.value));
const compB = computed(() => brands.find((b) => b.slug === planBrandB.value));

// 5. Traffic Calculator
const hoursVideo4k = ref(1);
const hoursVideo1080 = ref(2);
const hoursBrowseAi = ref(4);
const daysPerMonth = ref(30);
const estMonthlyGb = computed(() => {
  const daily = hoursVideo4k.value * 4.5 + hoursVideo1080.value * 1.6 + hoursBrowseAi.value * 0.25;
  return Math.round(daily * daysPerMonth.value);
});

// 6. Multiplier Calculator
const rawTrafficGb = ref(50);
const nodeMultiplier = ref(1.5);
const billedTrafficGb = computed(() => +(rawTrafficGb.value * nodeMultiplier.value).toFixed(2));

// 7. Monthly Cost & Per-GB Calculator
const totalPaid = ref(99);
const cycleMonths = ref(12);
const monthlyQuotaGb = ref(69);
const avgMonthlyCost = computed(() => +(totalPaid.value / Math.max(1, cycleMonths.value)).toFixed(2));
const costPerGb = computed(() => +(avgMonthlyCost.value / Math.max(1, monthlyQuotaGb.value)).toFixed(3));

// 8. Bandwidth Converter
const mbpsVal = ref(500);
const mbsVal = computed(() => +(mbpsVal.value / 8).toFixed(2));

// 9. HTTP Status Lookup
const httpCodeQuery = ref('502');
const httpCodes = [
  { code: '400', title: 'Bad Request', cause: '订阅 URL 编码异常或请求头畸形', fix: '检查订阅链接是否复制完整，避免多余空格或换行。' },
  { code: '401', title: 'Unauthorized', cause: '订阅 Token 失效或被重置', fix: '登录服务商面板重置订阅链接并重新导入客户端。' },
  { code: '403', title: 'Forbidden', cause: '目标站拦截代理 IP 或 UA 被机场防火墙拦截', fix: '切换节点国家、更换原生 IP 节点，或修改订阅拉取 User-Agent。' },
  { code: '404', title: 'Not Found', cause: '订阅地址域名已变更或远程规则集链接失效', fix: '核对服务商最新官网域名与订阅入口。' },
  { code: '429', title: 'Too Many Requests', cause: '短时间内频繁点击更新订阅或触发 AI 平台限流', fix: '降低自动更新频率，更换独享/低复用率节点。' },
  { code: '502', title: 'Bad Gateway', cause: '中转入口与落地服务器之间握手失败或节点暂不可用', fix: '切换其他节点测试，检查本地系统时间误差是否超过 90 秒。' },
  { code: '503', title: 'Service Unavailable', cause: '落地服务过载或订阅服务器维护', fix: '稍后重试或切换备用机场节点。' },
  { code: '522', title: 'Connection Timed Out', cause: 'TCP 连接超时，常见于防火墙阻断或本地端口冲突', fix: '确认本地系统代理/TUN 未被杀软阻断，检查机场节点在线状态。' }
];
const matchedHttp = computed(() =>
  httpCodes.filter((h) => h.code.includes(httpCodeQuery.value.trim()) || h.title.toLowerCase().includes(httpCodeQuery.value.trim().toLowerCase()))
);

// 10. Log Sanitizer (runs 100% locally in browser, never sends anywhere)
const rawLogInput = ref('2026-11-26 19:20:01 [INFO] connect https://sub.example.com/api/v1/client/subscribe?token=abc123secret -> 203.0.113.45:443 uuid=550e8400-e29b-41d4-a716-446655440000');
const sanitizedLog = computed(() =>
  rawLogInput.value
    .replace(/([?&](?:token|code|auth|key|password|secret)=)[^&\s]+/gi, '$1[REDACTED_TOKEN]')
    .replace(/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/gi, '[REDACTED_UUID]')
    .replace(/\b(?:\d{1,3}\.){3}\d{1,3}\b/g, '[REDACTED_IP]')
    .replace(/(https?:\/\/)([^\s/]+)/gi, '$1[REDACTED_HOST]')
);

// 11. Install Checklist
const checklist = ref([
  { label: '确认下载页面属于官方 GitHub 仓库、App Store 或官方网站，而非搜索广告下载站', done: false },
  { label: '核对芯片与操作系统架构（如 macOS arm64 vs x64、Android arm64-v8a）', done: false },
  { label: '检查安装包 SHA-256 校验值或开发团队签名状态', done: false },
  { label: '确认服务商支持第三方订阅还是仅限专属客户端，避免买后无法导入', done: false },
  { label: '首次导入后先开启规则模式并测试基础连通性与 DNS 解析', done: false }
]);
</script>

<template>
  <div class="cw-tool-box">
    <div v-if="tool === 'client-selector'" class="cw-card">
      <h3>交互式客户端选择助手</h3>
      <div class="cw-tool-form">
        <label>操作系统：
          <select v-model="selOs">
            <option>Windows</option><option>Android</option><option>iOS</option><option>macOS</option><option>Linux</option><option>OpenWrt</option>
          </select>
        </label>
        <label>订阅/协议倾向：
          <select v-model="selGoal">
            <option value="clash-yaml">Clash / Mihomo YAML 订阅</option>
            <option value="vless">VLESS / 通用节点订阅</option>
          </select>
        </label>
        <label><input v-model="selFreeOnly" type="checkbox" /> 仅限免费/开源软件</label>
      </div>
      <p>匹配结果（<strong>{{ selectorMatches.length }}</strong> 款）：</p>
      <ul>
        <li v-for="c in selectorMatches" :key="c.clientId">
          <a :href="`/clients/${c.slug}/`"><strong>{{ c.name }}</strong></a> — 内核：{{ c.networkCore.join('/') }} · 费用：{{ c.pricingModel }}
        </li>
      </ul>
    </div>

    <div v-else-if="tool === 'os-compatibility'">
      <CompatibilityMatrix default-tab="os" />
    </div>

    <div v-else-if="tool === 'arch-checker'" class="cw-card">
      <h3>软件安装包架构匹配查询</h3>
      <div class="cw-tool-form">
        <label>系统：
          <select v-model="archOs">
            <option>Windows</option><option>macOS</option><option>Android</option><option>Linux</option><option>OpenWrt</option>
          </select>
        </label>
        <label>芯片类型：
          <select v-model="archCpu">
            <option>Apple Silicon (M1/M2/M3/M4)</option>
            <option>Intel / AMD 64位 (x86_64)</option>
            <option>ARM64 移动设备 / 软路由</option>
          </select>
        </label>
      </div>
      <div class="cw-tool-result">{{ archHint }}</div>
    </div>

    <div v-else-if="tool === 'client-comparator'">
      <ClientComparison />
    </div>

    <div v-else-if="tool === 'protocol-checker'">
      <CompatibilityMatrix default-tab="protocol" />
    </div>

    <div v-else-if="tool === 'brand-compatibility'" class="cw-card">
      <h3>机场品牌与客户端兼容性查询</h3>
      <div class="cw-tool-form">
        <label>选择机场品牌：
          <select v-model="qBrand">
            <option v-for="b in brands" :key="b.brandId" :value="b.slug">{{ b.name }}</option>
          </select>
        </label>
        <label>选择客户端：
          <select v-model="qClient">
            <option v-for="c in clients.filter(x => x.entityType !== 'core' && x.maintenanceStatus !== 'archived')" :key="c.clientId" :value="c.clientId">{{ c.name }}</option>
          </select>
        </label>
      </div>
      <div v-if="brandCompatResult" class="cw-tool-result">
        <strong>结论：{{ brandCompatResult.status }}</strong>
        <p>{{ brandCompatResult.detail }}</p>
      </div>
    </div>

    <div v-else-if="tool === 'plan-comparator'" class="cw-card">
      <h3>双品牌套餐与客户端策略比较器</h3>
      <div class="cw-tool-form">
        <label>品牌 A：
          <select v-model="planBrandA">
            <option v-for="b in brands" :key="b.brandId" :value="b.slug">{{ b.name }}</option>
          </select>
        </label>
        <label>品牌 B：
          <select v-model="planBrandB">
            <option v-for="b in brands" :key="b.brandId" :value="b.slug">{{ b.name }}</option>
          </select>
        </label>
      </div>
      <div v-if="compA && compB" class="cw-grid-2">
        <div class="cw-card">
          <h4>{{ compA.name }}</h4>
          <p>入门参考：{{ compA.entryMonthlyEquivalent }}</p>
          <p>客户端模式：{{ compA.clientModeLabel }}</p>
          <p>协议：{{ compA.protocols.join('、') }}</p>
          <a :href="`/brands/${compA.slug}`">查看完整套餐表 →</a>
        </div>
        <div class="cw-card">
          <h4>{{ compB.name }}</h4>
          <p>入门参考：{{ compB.entryMonthlyEquivalent }}</p>
          <p>客户端模式：{{ compB.clientModeLabel }}</p>
          <p>协议：{{ compB.protocols.join('、') }}</p>
          <a :href="`/brands/${compB.slug}`">查看完整套餐表 →</a>
        </div>
      </div>
    </div>

    <div v-else-if="tool === 'traffic-calculator'" class="cw-card">
      <h3>月度流量消耗估算器</h3>
      <div class="cw-tool-form">
        <label>每日 4K 视频小时数：<input v-model.number="hoursVideo4k" type="number" min="0" step="0.5" /></label>
        <label>每日 1080P 视频小时数：<input v-model.number="hoursVideo1080" type="number" min="0" step="0.5" /></label>
        <label>每日 AI/网页办公小时数：<input v-model.number="hoursBrowseAi" type="number" min="0" step="0.5" /></label>
        <label>每月使用天数：<input v-model.number="daysPerMonth" type="number" min="1" max="31" /></label>
      </div>
      <div class="cw-tool-result">
        估算月度消耗流量：<strong>约 {{ estMonthlyGb }} GB / 月</strong>（按 4K≈4.5GB/h、1080P≈1.6GB/h、网页/AI≈0.25GB/h 估算）。
      </div>
    </div>

    <div v-else-if="tool === 'multiplier-calculator'" class="cw-card">
      <h3>节点倍率实际扣费计算器</h3>
      <div class="cw-tool-form">
        <label>实际下载传输量 (GB)：<input v-model.number="rawTrafficGb" type="number" min="0" /></label>
        <label>节点倍率（如 1 / 1.5 / 2）：<input v-model.number="nodeMultiplier" type="number" min="0.1" step="0.1" /></label>
      </div>
      <div class="cw-tool-result">
        账户实际扣除流量：<strong>{{ billedTrafficGb }} GB</strong>
      </div>
    </div>

    <div v-else-if="tool === 'monthly-cost'" class="cw-card">
      <h3>套餐折算月均成本计算器</h3>
      <div class="cw-tool-form">
        <label>总支付金额 (¥)：<input v-model.number="totalPaid" type="number" min="1" /></label>
        <label>覆盖月数（年付填12）：<input v-model.number="cycleMonths" type="number" min="1" /></label>
      </div>
      <div class="cw-tool-result">
        折算月均支出：<strong>¥{{ avgMonthlyCost }} / 月</strong>（提示：年付折算价不代表支持按月付费，请结合资金风险评估）。
      </div>
    </div>

    <div v-else-if="tool === 'cost-per-gb'" class="cw-card">
      <h3>每 GB 流量单价计算器</h3>
      <div class="cw-tool-form">
        <label>支付金额 (¥)：<input v-model.number="totalPaid" type="number" min="1" /></label>
        <label>周期月数：<input v-model.number="cycleMonths" type="number" min="1" /></label>
        <label>每月可用流量 (GB)：<input v-model.number="monthlyQuotaGb" type="number" min="1" /></label>
      </div>
      <div class="cw-tool-result">
        单位流量成本：<strong>¥{{ costPerGb }} / GB</strong>
      </div>
    </div>

    <div v-else-if="tool === 'bandwidth-converter'" class="cw-card">
      <h3>网络测速单位换算（Mbps ↔ MB/s）</h3>
      <div class="cw-tool-form">
        <label>输入带宽速率 (Mbps)：<input v-model.number="mbpsVal" type="number" min="0" /></label>
      </div>
      <div class="cw-tool-result">
        理论下载速度：<strong>{{ mbsVal }} MB/s</strong>（按 1 Byte = 8 bits 标准换算；实际吞吐还受 TCP/TLS 协议头开销影响）。
      </div>
    </div>

    <div v-else-if="tool === 'http-status'" class="cw-card">
      <h3>客户端与订阅常见 HTTP 状态码查询</h3>
      <div class="cw-tool-form">
        <input v-model="httpCodeQuery" type="search" placeholder="输入状态码（如 403、502、522）..." />
      </div>
      <table>
        <thead><tr><th>代码</th><th>含义</th><th>常见原因</th><th>排查建议</th></tr></thead>
        <tbody>
          <tr v-for="h in matchedHttp" :key="h.code">
            <td><code>{{ h.code }}</code></td><td>{{ h.title }}</td><td>{{ h.cause }}</td><td>{{ h.fix }}</td>
          </tr>
        </tbody>
      </table>
    </div>

    <div v-else-if="tool === 'log-sanitizer'" class="cw-card">
      <h3>网络日志本地脱敏工具（纯浏览器本地处理，不上传服务器）</h3>
      <textarea v-model="rawLogInput" rows="4" class="cw-log-area" aria-label="粘贴需要脱敏的客户端日志"></textarea>
      <p><strong>脱敏输出结果：</strong></p>
      <pre class="cw-log-out">{{ sanitizedLog }}</pre>
    </div>

    <div v-else-if="tool === 'install-checklist'" class="cw-card">
      <h3>客户端安全安装与上线自检清单</h3>
      <ul class="cw-checklist">
        <li v-for="(item, idx) in checklist" :key="idx">
          <label><input v-model="item.done" type="checkbox" /> <span :class="{ done: item.done }">{{ item.label }}</span></label>
        </li>
      </ul>
      <p>已完成：<strong>{{ checklist.filter((i) => i.done).length }} / {{ checklist.length }}</strong> 项</p>
    </div>
  </div>
</template>

<style scoped>
.cw-tool-box {
  margin: 1rem 0 1.5rem;
}

.cw-tool-form {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem 1.25rem;
  margin: 0.85rem 0;
  font-size: 0.9rem;
}

.cw-tool-form select,
.cw-tool-form input[type="number"],
.cw-tool-form input[type="search"] {
  margin-left: 0.35rem;
  padding: 0.38rem 0.6rem;
  border-radius: 7px;
  border: 1px solid var(--cw-border-strong);
  background: #ffffff;
}

.cw-tool-result {
  background: var(--cw-primary-soft);
  border-left: 4px solid var(--cw-primary);
  padding: 0.75rem 1rem;
  border-radius: 8px;
  font-size: 0.94rem;
  margin-top: 0.5rem;
}

.cw-log-area {
  width: 100%;
  padding: 0.65rem;
  border: 1px solid var(--cw-border-strong);
  border-radius: 8px;
  font-family: var(--vp-font-family-mono);
  font-size: 0.84rem;
}

.cw-log-out {
  background: var(--cw-surface);
  border: 1px solid var(--cw-border);
  border-radius: 8px;
  padding: 0.75rem;
  font-family: var(--vp-font-family-mono);
  font-size: 0.84rem;
  white-space: pre-wrap;
  word-break: break-all;
}

.cw-checklist {
  list-style: none;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.cw-checklist .done {
  text-decoration: line-through;
  color: var(--cw-muted);
}
</style>
