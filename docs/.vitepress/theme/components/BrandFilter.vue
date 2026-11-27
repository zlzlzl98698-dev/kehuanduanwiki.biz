<script setup lang="ts">
import { ref, computed } from 'vue';
import { brands, affiliateDisclosureText } from '../../../../data/brands/links';
import BrandCard from './BrandCard.vue';

const props = defineProps<{
  defaultMode?: string;
}>();

const search = ref('');
const clientMode = ref(props.defaultMode || 'all');
const protocolFilter = ref('all');
const lineFilter = ref('all');
const evidenceOnly = ref(false);
const sortBy = ref('promotion');

const filtered = computed(() => {
  const q = search.value.trim().toLowerCase();
  const list = brands.filter((b) => {
    if (clientMode.value !== 'all' && b.clientMode !== clientMode.value) return false;
    if (protocolFilter.value !== 'all') {
      const hit = b.protocols.some((p) => p.toLowerCase().includes(protocolFilter.value.toLowerCase()));
      if (!hit) return false;
    }
    if (lineFilter.value !== 'all') {
      const hit = b.lineArchitecture.some((l) => l.toLowerCase().includes(lineFilter.value.toLowerCase()));
      if (!hit) return false;
    }
    if (evidenceOnly.value && b.speedtests.measuredAssets.length === 0) return false;
    if (q) {
      const hay = [b.name, b.englishName, b.couponCode, ...b.lineArchitecture, ...b.protocols].join(' ').toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  if (sortBy.value === 'price-asc') {
    return [...list].sort((a, b) => {
      const pa = Math.min(...a.plans.map((p) => p.monthlyEquivalent ?? p.price));
      const pb = Math.min(...b.plans.map((p) => p.monthlyEquivalent ?? p.price));
      return pa - pb;
    });
  }
  if (sortBy.value === 'evidence') {
    return [...list].sort((a, b) => b.speedtests.measuredAssets.length - a.speedtests.measuredAssets.length);
  }
  return [...list].sort((a, b) => a.promotionRank - b.promotionRank);
});

function reset() {
  search.value = '';
  clientMode.value = 'all';
  protocolFilter.value = 'all';
  lineFilter.value = 'all';
  evidenceOnly.value = false;
  sortBy.value = 'promotion';
}
</script>

<template>
  <div class="cw-bf">
    <div class="cw-bf-panel">
      <input
        v-model="search"
        type="search"
        class="cw-bf-search"
        placeholder="搜索品牌名称（如 光速云、飞猫云、小明Cloud）、协议或优惠码..."
      />

      <div class="cw-bf-controls">
        <select v-model="clientMode" aria-label="按客户端支持模式筛选">
          <option value="all">客户端模式：全部</option>
          <option value="both">自研客户端 + 第三方订阅</option>
          <option value="third-party-only">支持第三方订阅</option>
          <option value="custom-only">仅限专属客户端</option>
          <option value="pending-verification">待核实</option>
        </select>

        <select v-model="protocolFilter" aria-label="按协议筛选">
          <option value="all">协议：全部</option>
          <option value="VLESS">VLESS</option>
          <option value="Trojan">Trojan</option>
          <option value="Shadowsocks">Shadowsocks</option>
          <option value="Hysteria">Hysteria 2</option>
        </select>

        <select v-model="lineFilter" aria-label="按线路筛选">
          <option value="all">线路：全部</option>
          <option value="IEPL">IEPL 专线</option>
          <option value="IPLC">IPLC 专线</option>
          <option value="BGP">BGP 优化</option>
        </select>

        <select v-model="sortBy" aria-label="排序方式">
          <option value="promotion">默认排序（主推梯队与档案）</option>
          <option value="price-asc">按折算月价从低到高</option>
          <option value="evidence">按实测截图证据优先</option>
        </select>

        <label class="cw-bf-check">
          <input v-model="evidenceOnly" type="checkbox" />
          仅显示有实测截图的品牌
        </label>

        <button type="button" class="cw-btn-secondary" @click="reset">重置</button>
      </div>
    </div>

    <p class="cw-bf-disclosure">
      已检索 <strong>{{ filtered.length }}</strong> / {{ brands.length }} 家品牌 · {{ affiliateDisclosureText }}
    </p>

    <div v-if="filtered.length === 0" class="cw-card cw-bf-empty">
      <p>没有匹配当前条件的品牌记录。</p>
      <button type="button" class="cw-btn-primary" @click="reset">清空条件</button>
    </div>

    <div v-else class="cw-grid-2">
      <BrandCard v-for="b in filtered" :key="b.brandId" :brand="b" />
    </div>
  </div>
</template>

<style scoped>
.cw-bf-panel {
  background: var(--cw-surface);
  border: 1px solid var(--cw-border);
  border-radius: 12px;
  padding: 1rem;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  margin-bottom: 0.85rem;
}

.cw-bf-search {
  width: 100%;
  padding: 0.58rem 0.85rem;
  border-radius: 8px;
  border: 1px solid var(--cw-border-strong);
  background: #ffffff;
}

.cw-bf-controls {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.55rem;
}

.cw-bf-controls select {
  padding: 0.42rem 0.65rem;
  border-radius: 8px;
  border: 1px solid var(--cw-border-strong);
  background: #ffffff;
  font-size: 0.85rem;
}

.cw-bf-check {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  font-size: 0.85rem;
  color: var(--cw-ink-2);
}

.cw-bf-disclosure {
  font-size: 0.84rem;
  color: var(--cw-muted);
  margin-bottom: 1rem;
}

.cw-bf-empty {
  text-align: center;
  padding: 2rem 1rem;
}
</style>
