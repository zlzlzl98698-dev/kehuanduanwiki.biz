<script setup lang="ts">
import { computed, ref } from 'vue';
import { getBrandBySlug } from '../../../../data/brands/links';

const props = defineProps<{ brandSlug: string }>();
const brand = computed(() => getBrandBySlug(props.brandSlug));
const activeZoom = ref<string | null>(null);

const snapshotStatus = computed(() => {
  if (!brand.value) return 'Pending Verification';
  if (brand.value.speedtests.measuredAssets.length > 0) return 'Measured Data';
  if (brand.value.speedtests.historical20261019) {
    return brand.value.speedtests.historical20261019.dataStatus === 'conflict'
      ? 'Data Conflict / Review'
      : 'Historical Data';
  }
  if (brand.value.speedtests.historicalSummary) return 'Historical Summary';
  return 'Not Tested';
});
</script>

<template>
  <section v-if="brand" class="cw-observatory" :style="{ '--obs-accent': brand.accentColor }">
    <div class="cw-obs-header">
      <div>
        <div class="cw-obs-kicker">INFRASTRUCTURE SERVICE SNAPSHOT · NETWORK OBSERVATORY</div>
        <h3>{{ brand.name }}（{{ brand.englishName }}）性能观测与线路档案</h3>
      </div>
      <div class="cw-obs-badges">
        <span class="cw-obs-pill" :class="{ warn: snapshotStatus.includes('Conflict') || snapshotStatus === 'Not Tested' }">
          <i class="cw-dot"></i>
          {{ snapshotStatus }}
        </span>
        <span class="cw-obs-pill neutral">客户端模式：{{ brand.clientModeLabel.split('（')[0] }}</span>
      </div>
    </div>

    <div class="cw-obs-kpi-grid">
      <div class="cw-obs-kpi">
        <span>运营起始年份</span>
        <strong>{{ brand.sinceYear || '待核实' }}</strong>
      </div>
      <div class="cw-obs-kpi">
        <span>主线架构</span>
        <strong>{{ brand.lineArchitecture[0] }}</strong>
      </div>
      <div class="cw-obs-kpi">
        <span>标注协议</span>
        <strong>{{ brand.protocols[0] }}</strong>
      </div>
      <div class="cw-obs-kpi">
        <span>原图测试快照</span>
        <strong>{{ brand.speedtests.measuredAssets.length }} 份</strong>
      </div>
    </div>

    <!-- Raw Measured Evidence Gallery -->
    <div v-if="brand.speedtests.measuredAssets.length" class="cw-obs-section">
      <h4>原始节点测速截图证据（Measured Evidence）</h4>
      <div class="cw-obs-gallery">
        <figure v-for="(asset, idx) in brand.speedtests.measuredAssets" :key="idx" class="cw-obs-figure">
          <img
            :src="asset.file"
            :alt="`${brand.name} ${asset.testedAt} 节点测速截图，包含节点地区、协议、延迟和速度结果`"
            loading="lazy"
            @click="activeZoom = activeZoom === asset.file ? null : asset.file"
          />
          <figcaption>
            <div class="cw-obs-mono">测试时间：{{ asset.testedAt }} · 工具：{{ asset.tool }} · 协议：{{ asset.protocol }}</div>
            <div>{{ asset.note }}。本图记录当次测试环境下的节点延迟与吞吐结果，仅代表该时间点和测试线路，不代表长期表现。</div>
          </figcaption>
        </figure>
      </div>
    </div>

    <!-- Historical 2026-10-19 Speed Bar Chart -->
    <div v-if="brand.speedtests.historical20261019" class="cw-obs-section">
      <div class="cw-obs-sec-head">
        <h4>
          五地区延迟与带宽参考记录（{{ brand.speedtests.historical20261019.date }} · {{ brand.speedtests.historical20261019.condition }}）
        </h4>
        <span class="cw-obs-mono cw-obs-tag">
          {{ brand.speedtests.historical20261019.dataStatus === 'conflict' ? 'CONFLICT / DUPLICATE' : 'HISTORICAL NON-PEAK' }}
        </span>
      </div>

      <p v-if="brand.speedtests.historical20261019.conflictNote" class="cw-obs-conflict">
        ⚠ 数据冲突警示：{{ brand.speedtests.historical20261019.conflictNote }}
      </p>

      <div class="cw-obs-bars">
        <div v-for="row in brand.speedtests.historical20261019.rows" :key="row.region" class="cw-obs-bar-row">
          <span class="cw-obs-region">{{ row.region }}</span>
          <span class="cw-obs-mono cw-obs-lat">{{ row.latencyMs }} ms</span>
          <div class="cw-obs-track">
            <div
              class="cw-obs-fill"
              :style="{ width: `${Math.min(100, Math.round((row.downloadMbps / 600) * 100))}%` }"
            ></div>
          </div>
          <span class="cw-obs-mono cw-obs-mbps">{{ row.downloadMbps }} Mbps</span>
        </div>
      </div>
      <p class="cw-obs-meta">
        数据来源：品牌清单原始记录（2026-10-19 非晚高峰） · 仅作历史非晚高峰参考，严禁改写为晚高峰实测。
      </p>
    </div>

    <div v-else-if="brand.speedtests.historicalSummary" class="cw-obs-section">
      <h4>历史批次测速与解锁摘要</h4>
      <p class="cw-obs-summary">{{ brand.speedtests.historicalSummary }}</p>
    </div>

    <div v-else class="cw-obs-section">
      <h4>测速数据状态：Not Tested / Pending Verification</h4>
      <p class="cw-obs-summary">
        当前资料库尚未收录该品牌的可追溯节点测速截图或独立测试批次数值；本站不以示范数字填充，待补充真实测试批次后更新。
      </p>
    </div>

    <!-- Network Path Observatory Conceptual Diagram -->
    <div class="cw-obs-section">
      <div class="cw-obs-sec-head">
        <h4>线路传输路径架构（技术概念示意）</h4>
        <span class="cw-obs-mono cw-obs-tag">CONCEPTUAL ARCHITECTURE</span>
      </div>
      <div class="cw-obs-topo">
        <div class="cw-topo-node">
          <small>CLIENT</small>
          <strong>{{ brand.clientMode === 'custom-only' ? '官方专属客户端' : '第三方 / 自研客户端' }}</strong>
          <span>{{ brand.protocols[0] }}</span>
        </div>
        <div class="cw-topo-arrow">── 加密传输 ──▶</div>
        <div class="cw-topo-node">
          <small>INGRESS / RELAY</small>
          <strong>境内入口 / 中转调度</strong>
          <span>{{ brand.lineArchitecture[0] }}</span>
        </div>
        <div class="cw-topo-arrow cw-topo-highlight">══ 跨境通道 ══▶</div>
        <div class="cw-topo-node">
          <small>EGRESS</small>
          <strong>{{ brand.regions.slice(0, 4).join(' / ') }}</strong>
          <span>落地出口与目标服务</span>
        </div>
      </div>
      <p class="cw-obs-meta">
        说明：以上节点路径为基于品牌公开线路描述（{{ brand.lineArchitecture.join('、') }}）绘制的技术概念示意，非实时 BGP/MTR 物理抓包拓扑。
      </p>
    </div>

    <div v-if="activeZoom" class="cw-lightbox" @click="activeZoom = null">
      <img :src="activeZoom" alt="放大查看原始测速截图" />
    </div>
  </section>
</template>

<style scoped>
.cw-obs-header {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: flex-start;
  gap: 0.75rem;
  border-bottom: 1px solid var(--cw-obs-border);
  padding-bottom: 0.9rem;
}

.cw-obs-kicker {
  font-family: var(--vp-font-family-mono);
  font-size: 0.72rem;
  letter-spacing: 0.08em;
  color: #94a3b8;
  margin-bottom: 0.2rem;
}

.cw-obs-badges {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
}

.cw-obs-pill {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  font-size: 0.76rem;
  padding: 0.25rem 0.65rem;
  border-radius: 999px;
  background: rgba(16, 185, 129, 0.14);
  color: #6ee7b7;
  border: 1px solid rgba(16, 185, 129, 0.35);
}

.cw-obs-pill.warn {
  background: rgba(245, 158, 11, 0.14);
  color: #fcd34d;
  border-color: rgba(245, 158, 11, 0.35);
}

.cw-obs-pill.neutral {
  background: rgba(148, 163, 184, 0.12);
  color: #cbd5e1;
  border-color: #334155;
}

.cw-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: currentColor;
}

.cw-obs-kpi-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 0.7rem;
  margin: 1rem 0;
}

.cw-obs-kpi {
  background: var(--cw-obs-card);
  border: 1px solid var(--cw-obs-border);
  border-left: 3px solid var(--obs-accent, #3b5bdb);
  border-radius: 9px;
  padding: 0.7rem 0.85rem;
}

.cw-obs-kpi span {
  display: block;
  font-size: 0.74rem;
  color: #94a3b8;
}

.cw-obs-kpi strong {
  font-size: 0.96rem;
  color: #f8fafc;
}

.cw-obs-section {
  background: var(--cw-obs-card);
  border: 1px solid var(--cw-obs-border);
  border-radius: 10px;
  padding: 1rem;
  margin-top: 0.9rem;
}

.cw-obs-sec-head {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 0.75rem;
}

.cw-obs-tag {
  font-size: 0.72rem;
  padding: 0.18rem 0.5rem;
  border-radius: 5px;
  background: #1e293b;
  color: #93c5fd;
}

.cw-obs-conflict {
  background: rgba(245, 158, 11, 0.14);
  border: 1px solid rgba(245, 158, 11, 0.4);
  color: #fde68a;
  padding: 0.55rem 0.75rem;
  border-radius: 7px;
  font-size: 0.84rem;
  margin-bottom: 0.75rem;
}

.cw-obs-bars {
  display: flex;
  flex-direction: column;
  gap: 0.55rem;
}

.cw-obs-bar-row {
  display: grid;
  grid-template-columns: 60px 68px 1fr 90px;
  align-items: center;
  gap: 0.6rem;
  font-size: 0.86rem;
}

@media (max-width: 560px) {
  .cw-obs-bar-row {
    grid-template-columns: 48px 56px 1fr 78px;
    gap: 0.4rem;
    font-size: 0.8rem;
  }
}

.cw-obs-track {
  height: 10px;
  border-radius: 999px;
  background: #1e293b;
  overflow: hidden;
}

.cw-obs-fill {
  height: 100%;
  border-radius: 999px;
  background: linear-gradient(90deg, var(--obs-accent, #3b5bdb), #38bdf8);
}

.cw-obs-lat {
  color: #6ee7b7;
}

.cw-obs-mbps {
  text-align: right;
  color: #f8fafc;
}

.cw-obs-gallery {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 0.9rem;
}

.cw-obs-figure {
  margin: 0;
  background: #0f172a;
  border: 1px solid #1e293b;
  border-radius: 9px;
  overflow: hidden;
}

.cw-obs-figure img {
  width: 100%;
  max-height: 280px;
  object-fit: cover;
  object-position: top;
  cursor: zoom-in;
  display: block;
}

.cw-obs-figure figcaption {
  padding: 0.65rem 0.75rem;
  font-size: 0.76rem;
  color: #94a3b8;
  line-height: 1.5;
}

.cw-obs-topo {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.6rem;
}

.cw-topo-node {
  flex: 1;
  min-width: 160px;
  background: #0f172a;
  border: 1px solid #334155;
  border-radius: 9px;
  padding: 0.65rem 0.8rem;
}

.cw-topo-node small {
  display: block;
  font-family: var(--vp-font-family-mono);
  font-size: 0.68rem;
  color: #94a3b8;
}

.cw-topo-node strong {
  display: block;
  font-size: 0.88rem;
  color: #f8fafc;
}

.cw-topo-node span {
  font-size: 0.76rem;
  color: #38bdf8;
}

.cw-topo-arrow {
  font-family: var(--vp-font-family-mono);
  font-size: 0.76rem;
  color: #94a3b8;
}

.cw-topo-highlight {
  color: #38bdf8;
  font-weight: 600;
}

.cw-obs-meta,
.cw-obs-summary {
  margin: 0.6rem 0 0;
  font-size: 0.82rem;
  color: #94a3b8;
}

.cw-lightbox {
  position: fixed;
  inset: 0;
  z-index: 200;
  background: rgba(2, 6, 23, 0.88);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1.5rem;
  cursor: zoom-out;
}

.cw-lightbox img {
  max-width: 95vw;
  max-height: 92vh;
  border-radius: 8px;
}
</style>
