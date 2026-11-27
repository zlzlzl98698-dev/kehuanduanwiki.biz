<script setup lang="ts">
import { computed, ref } from 'vue';
import { brands, type BrandRecord } from '../../../../data/brands/links';

const props = withDefaults(
  defineProps<{
    mode?: string;
    client?: string;
    planCycle?: string;
    slugs?: string[];
    title?: string;
    maxRows?: number;
  }>(),
  {
    mode: 'all',
    client: '',
    planCycle: '',
    maxRows: 32
  }
);

const query = ref('');
const sortBy = ref<'rank' | 'price' | 'year'>('rank');

function parseEntryPrice(b: BrandRecord): number {
  const m = String(b.entryMonthlyEquivalent || '').match(/¥(\d+(?:\.\d+)?)/);
  return m ? Number(m[1]) : 9999;
}

function getMatchedPlansText(b: BrandRecord): string {
  if (!props.planCycle || props.planCycle === 'all') {
    return b.entryMonthlyEquivalent;
  }
  const matched = b.plans.filter((p) => {
    const cy = `${p.cycle} ${p.name} ${p.trafficPeriod}`;
    if (props.planCycle === 'monthly') return cy.includes('月付');
    if (props.planCycle === 'yearly') return cy.includes('年付');
    if (props.planCycle === 'never-expire') return cy.includes('一次性') || cy.includes('永久') || cy.includes('不限时');
    if (props.planCycle === 'high-traffic') return /(?:500GB|568GB|600GB|700GB|750GB|800GB|850GB|900GB|1000GB|1200GB|1500GB|1600GB|2000GB|1\.0?TB|1\.1TB|1\.2TB|1\.5TB|1\.6TB|3000GB)/i.test(p.traffic);
    if (props.planCycle === 'cheap') return (p.monthlyEquivalent !== null && p.monthlyEquivalent <= 15) || p.price <= 20;
    if (props.planCycle === 'value') return p.perGbCost !== null && p.perGbCost <= 0.17;
    if (props.planCycle === 'coupons') return Boolean(b.couponCode && !b.couponCode.includes('待核实'));
    return true;
  });
  if (!matched.length) return b.entryMonthlyEquivalent;
  return matched
    .slice(0, 2)
    .map((p) => `${p.name} ¥${p.price}/${p.traffic}`)
    .join('；');
}

const filtered = computed(() => {
  const q = query.value.trim().toLowerCase();
  let list = brands.filter((b) => {
    if (props.slugs?.length && !props.slugs.includes(b.slug)) return false;
    if (props.client && !b.compatibleClients.includes(props.client)) return false;
    if (props.mode === 'third-party-compatible') {
      if (b.clientMode !== 'third-party-only' && b.clientMode !== 'both') return false;
    } else if (props.mode === 'multi-device') {
      if (!/不限|多设备/.test(b.deviceLimit)) return false;
    } else if (props.mode === 'measured') {
      if (!(b.speedtests?.measuredAssets?.length > 0)) return false;
    } else if (props.mode && props.mode !== 'all') {
      if (b.clientMode !== props.mode) return false;
    }

    if (props.planCycle && props.planCycle !== 'all') {
      if (props.planCycle === 'coupons') {
        if (!b.couponCode || b.couponCode.includes('待核实')) return false;
      } else {
        const hasPlan = b.plans.some((p) => {
          const cy = `${p.cycle} ${p.name} ${p.trafficPeriod}`;
          if (props.planCycle === 'monthly') return cy.includes('月付');
          if (props.planCycle === 'yearly') return cy.includes('年付');
          if (props.planCycle === 'never-expire') return cy.includes('一次性') || cy.includes('永久') || cy.includes('不限时');
          if (props.planCycle === 'high-traffic') return /(?:500GB|568GB|600GB|700GB|750GB|800GB|850GB|900GB|1000GB|1200GB|1500GB|1600GB|2000GB|1\.0?TB|1\.1TB|1\.2TB|1\.5TB|1\.6TB|3000GB)/i.test(p.traffic);
          if (props.planCycle === 'cheap') return (p.monthlyEquivalent !== null && p.monthlyEquivalent <= 15) || p.price <= 20;
          if (props.planCycle === 'value') return p.perGbCost !== null && p.perGbCost <= 0.17;
          return true;
        });
        if (!hasPlan) return false;
      }
    }

    if (q) {
      const hay = [b.name, b.englishName, b.slug, b.couponCode, ...b.protocols, ...b.lineArchitecture]
        .join(' ')
        .toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  if (sortBy.value === 'price') {
    list = [...list].sort((a, b) => parseEntryPrice(a) - parseEntryPrice(b));
  } else if (sortBy.value === 'year') {
    list = [...list].sort((a, b) => (a.sinceYear || 2099) - (b.sinceYear || 2099));
  }
  return list.slice(0, props.maxRows);
});
</script>

<template>
  <section class="cw-slice-box" aria-label="实时品牌与套餐交叉筛选器">
    <div class="cw-slice-head">
      <div>
        <strong class="cw-slice-title">{{ title || '实时数据库交叉筛选（源自 brands.json）' }}</strong>
        <span class="cw-slice-count">当前匹配 {{ filtered.length }} 家品牌</span>
      </div>
      <div class="cw-slice-controls">
        <input v-model="query" type="search" placeholder="筛选品牌名/协议/优惠码..." aria-label="筛选品牌" />
        <select v-model="sortBy" aria-label="排序方式">
          <option value="rank">按数据库档案序</option>
          <option value="price">按折算起步价由低到高</option>
          <option value="year">按运营年份由早到晚</option>
        </select>
      </div>
    </div>

    <div class="cw-slice-scroll">
      <table>
        <thead>
          <tr>
            <th>品牌</th>
            <th>客户端支持模式</th>
            <th>协议 / 线路</th>
            <th>匹配套餐或起步折算</th>
            <th>优惠码</th>
            <th>实测/冲突</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="b in filtered" :key="b.brandId">
            <td>
              <a :href="`/brands/${b.slug}`"><strong>{{ b.name }}</strong></a>
              <div class="cw-slice-sub">{{ b.sinceYear ? `${b.sinceYear} 年起` : '年份待核' }}</div>
            </td>
            <td>{{ b.clientModeLabel.split('（')[0] }}</td>
            <td>{{ b.protocols[0] || '待核实' }}</td>
            <td>{{ getMatchedPlansText(b) }}</td>
            <td><code>{{ b.couponCode || '无/待核实' }}</code></td>
            <td>
              <span v-if="b.speedtests?.measuredAssets?.length" class="cw-badge cw-badge-active">
                {{ b.speedtests.measuredAssets.length }} 份原图
              </span>
              <span v-else class="cw-badge cw-badge-slate">无实测图</span>
              <span v-if="b.dataConflicts?.length" class="cw-badge cw-badge-limited">
                {{ b.dataConflicts.length }} 项冲突
              </span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>

<style scoped>
.cw-slice-box {
  background: var(--cw-surface);
  border: 1px solid var(--cw-border);
  border-radius: 12px;
  padding: 1rem;
  margin: 1.1rem 0 1.4rem;
}

.cw-slice-head {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 0.85rem;
}

.cw-slice-title {
  display: block;
  font-size: 0.96rem;
  color: var(--cw-ink);
}

.cw-slice-count {
  font-size: 0.78rem;
  color: var(--cw-muted);
}

.cw-slice-controls {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.cw-slice-controls input,
.cw-slice-controls select {
  padding: 0.42rem 0.65rem;
  border: 1px solid var(--cw-border-strong);
  border-radius: 7px;
  background: #ffffff;
  color: var(--cw-ink);
  font-size: 0.84rem;
}

.cw-slice-scroll {
  overflow-x: auto;
  max-width: 100%;
}

.cw-slice-sub {
  font-size: 0.76rem;
  color: var(--cw-muted);
}
</style>
