<script setup lang="ts">
import { computed } from 'vue';
import { getBrandBySlug } from '../../../../data/brands/links';

const props = defineProps<{ brandSlug: string }>();
const brand = computed(() => getBrandBySlug(props.brandSlug));

const items = computed(() => {
  const s = brand.value?.streamingAndAi || {};
  return [
    { key: 'chatgpt', label: 'ChatGPT / OpenAI', group: 'AI 工具', val: s.chatgpt },
    { key: 'claude', label: 'Claude', group: 'AI 工具', val: s.claude },
    { key: 'gemini', label: 'Gemini', group: 'AI 工具', val: s.gemini },
    { key: 'netflix', label: 'Netflix', group: '流媒体', val: s.netflix },
    { key: 'disneyPlus', label: 'Disney+', group: '流媒体', val: s.disneyPlus },
    { key: 'youtube', label: 'YouTube', group: '流媒体', val: s.youtube },
    { key: 'tiktok', label: 'TikTok', group: '流媒体', val: s.tiktok },
    { key: 'spotify', label: 'Spotify', group: '流媒体', val: s.spotify }
  ];
});

function formatStatus(val?: string) {
  if (!val) return { text: 'Not Tested / 待核实', cls: 'muted' };
  if (val === 'measured-supported') return { text: 'Measured · 解锁记录', cls: 'ok' };
  if (val === 'measured-partial') return { text: 'Measured · 分地区差异', cls: 'warn' };
  if (val === 'vendor-supported') return { text: 'Vendor Data · 资料宣称', cls: 'vendor' };
  if (val === 'partial') return { text: 'Partial · 视节点而定', cls: 'warn' };
  return { text: val, cls: 'muted' };
}
</script>

<template>
  <section v-if="brand" class="cw-observatory">
    <div class="cw-srv-head">
      <div>
        <div class="cw-srv-kicker">SERVICE AVAILABILITY MATRIX · AI &amp; STREAMING</div>
        <h4>{{ brand.name }} AI 工具与流媒体兼容性状态矩阵</h4>
      </div>
      <span class="cw-srv-status">数据性质：{{ brand.streamingAndAi.dataStatus || 'not-tested' }}</span>
    </div>

    <div class="cw-srv-grid">
      <div v-for="it in items" :key="it.key" class="cw-srv-cell">
        <small>{{ it.group }}</small>
        <strong>{{ it.label }}</strong>
        <span class="cw-srv-pill" :class="formatStatus(it.val).cls">
          {{ formatStatus(it.val).text }}
        </span>
      </div>
    </div>

    <p v-if="brand.streamingAndAi.notes" class="cw-srv-notes">
      说明：{{ brand.streamingAndAi.notes }}
    </p>
  </section>
</template>

<style scoped>
.cw-srv-head {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 0.6rem;
  margin-bottom: 0.9rem;
}

.cw-srv-kicker {
  font-family: var(--vp-font-family-mono);
  font-size: 0.72rem;
  color: #94a3b8;
}

.cw-srv-status {
  font-family: var(--vp-font-family-mono);
  font-size: 0.76rem;
  padding: 0.2rem 0.55rem;
  border-radius: 6px;
  background: #1e293b;
  color: #cbd5e1;
}

.cw-srv-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(175px, 1fr));
  gap: 0.65rem;
}

.cw-srv-cell {
  background: var(--cw-obs-card);
  border: 1px solid var(--cw-obs-border);
  border-radius: 9px;
  padding: 0.7rem 0.8rem;
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.cw-srv-cell small {
  font-size: 0.7rem;
  color: #94a3b8;
}

.cw-srv-cell strong {
  font-size: 0.92rem;
  color: #f8fafc;
}

.cw-srv-pill {
  font-size: 0.74rem;
  padding: 0.16rem 0.45rem;
  border-radius: 5px;
  width: fit-content;
}

.cw-srv-pill.ok {
  background: rgba(16, 185, 129, 0.15);
  color: #6ee7b7;
}

.cw-srv-pill.vendor {
  background: rgba(56, 189, 248, 0.15);
  color: #7dd3fc;
}

.cw-srv-pill.warn {
  background: rgba(245, 158, 11, 0.15);
  color: #fcd34d;
}

.cw-srv-pill.muted {
  background: rgba(148, 163, 184, 0.14);
  color: #94a3b8;
}

.cw-srv-notes {
  margin: 0.85rem 0 0;
  font-size: 0.82rem;
  color: #cbd5e1;
}
</style>
