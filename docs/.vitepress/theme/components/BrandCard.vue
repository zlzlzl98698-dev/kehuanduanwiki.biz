<script setup lang="ts">
import { computed } from 'vue';
import { getBrandBySlug, type BrandRecord } from '../../../../data/brands/links';

const props = defineProps<{
  brandSlug?: string;
  brand?: BrandRecord;
}>();

const b = computed(() => props.brand || (props.brandSlug ? getBrandBySlug(props.brandSlug) : undefined));

const modeBadge = computed(() => {
  switch (b.value?.clientMode) {
    case 'both':
      return { text: '自研 + 第三方订阅', cls: 'cw-badge-active' };
    case 'third-party-only':
      return { text: '支持第三方订阅', cls: 'cw-badge-indigo' };
    case 'custom-only':
      return { text: '仅限专属客户端', cls: 'cw-badge-limited' };
    default:
      return { text: '兼容待核实', cls: 'cw-badge-slate' };
  }
});
</script>

<template>
  <article v-if="b" class="cw-card cw-brand-card" :style="{ '--brand-accent': b.accentColor }">
    <div class="cw-bc-head">
      <div class="cw-bc-id">
        <img
          v-if="b.logo"
          :src="b.logo"
          :alt="`${b.name} Logo`"
          width="44"
          height="44"
          class="cw-bc-logo"
        />
        <div v-else class="cw-bc-monogram" :style="{ background: b.accentColor }">
          {{ b.name.slice(0, 2) }}
        </div>
        <div>
          <h3 class="cw-bc-title">
            <a :href="`/brands/${b.slug}`">{{ b.name }}</a>
            <span v-if="b.isPrimaryFlagship" class="cw-badge cw-badge-indigo">第一主推</span>
            <span v-else-if="b.isArchive" class="cw-badge cw-badge-slate">历史档案</span>
          </h3>
          <span class="cw-bc-sub">
            {{ b.sinceYear ? `${b.sinceYear} 年运营` : '开业年份待核实' }} · {{ b.lineArchitecture[0] }}
          </span>
        </div>
      </div>
      <span class="cw-badge" :class="modeBadge.cls">{{ modeBadge.text }}</span>
    </div>

    <div class="cw-bc-metrics">
      <div>
        <small>入门折算/月付</small>
        <strong>{{ b.entryMonthlyEquivalent.split('（')[0] }}</strong>
      </div>
      <div>
        <small>标注协议</small>
        <strong>{{ b.protocols.join(' / ').slice(0, 28) }}</strong>
      </div>
      <div>
        <small>实测截图证据</small>
        <strong>{{ b.speedtests.measuredAssets.length ? `${b.speedtests.measuredAssets.length} 份原图` : '无原图/待测' }}</strong>
      </div>
    </div>

    <div class="cw-bc-tags">
      <span v-if="b.couponCode && !b.couponCode.includes('待核实')" class="cw-badge cw-badge-slate">
        优惠码: {{ b.couponCode }}
      </span>
      <span v-if="b.dataConflicts.length" class="cw-badge cw-badge-limited">
        含 {{ b.dataConflicts.length }} 项资料差异标注
      </span>
    </div>

    <div class="cw-bc-actions">
      <a :href="`/brands/${b.slug}`" class="cw-btn-primary">查看深度评测</a>
      <a
        :href="b.registerUrl"
        target="_blank"
        rel="nofollow sponsored noopener"
        class="cw-btn-secondary"
      >
        前往官网注册 ↗
      </a>
    </div>
  </article>
</template>

<style scoped>
.cw-brand-card {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  border-top: 3px solid var(--brand-accent, var(--cw-primary));
}

.cw-bc-head {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: flex-start;
  gap: 0.5rem;
}

.cw-bc-id {
  display: flex;
  align-items: center;
  gap: 0.65rem;
}

.cw-bc-logo,
.cw-bc-monogram {
  width: 44px;
  height: 44px;
  border-radius: 10px;
  object-fit: cover;
  flex-shrink: 0;
  border: 1px solid var(--cw-border);
  background: #ffffff;
}

.cw-bc-monogram {
  display: flex;
  align-items: center;
  justify-content: center;
  color: #ffffff;
  font-weight: 700;
  font-size: 0.95rem;
}

.cw-bc-title {
  margin: 0 !important;
  font-size: 1.05rem !important;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.4rem;
}

.cw-bc-title a {
  color: var(--cw-ink);
  text-decoration: none;
}

.cw-bc-sub {
  font-size: 0.78rem;
  color: var(--cw-muted);
}

.cw-bc-metrics {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(110px, 1fr));
  gap: 0.55rem;
  background: var(--cw-surface);
  border-radius: 8px;
  padding: 0.6rem 0.75rem;
}

.cw-bc-metrics small {
  display: block;
  font-size: 0.72rem;
  color: var(--cw-muted);
}

.cw-bc-metrics strong {
  font-size: 0.84rem;
  color: var(--cw-ink);
}

.cw-bc-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.35rem;
}

.cw-bc-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-top: auto;
}

.cw-bc-actions a {
  font-size: 0.83rem;
  padding: 0.42rem 0.85rem;
}
</style>
