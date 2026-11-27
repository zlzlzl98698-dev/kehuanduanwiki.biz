<script setup lang="ts">
import { computed } from 'vue';
import { brands } from '../../../../data/brands/links';

const props = defineProps<{ slugs?: string[]; mode?: string }>();

const list = computed(() => {
  if (props.slugs?.length) {
    return brands.filter((b) => props.slugs!.includes(b.slug));
  }
  if (props.mode) {
    return brands.filter((b) => b.clientMode === props.mode).slice(0, 6);
  }
  return brands.slice(0, 6);
});
</script>

<template>
  <div class="cw-relb-grid">
    <a v-for="b in list" :key="b.brandId" :href="`/brands/${b.slug}`" class="cw-relb-item">
      <div>
        <strong>{{ b.name }}</strong>
        <small>{{ b.clientModeLabel.split('（')[0] }} · {{ b.entryMonthlyEquivalent.split('（')[0] }}</small>
      </div>
      <span class="cw-badge cw-badge-slate">评测档案 →</span>
    </a>
  </div>
</template>

<style scoped>
.cw-relb-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 0.65rem;
  margin: 0.9rem 0;
}

.cw-relb-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  padding: 0.7rem 0.85rem;
  border: 1px solid var(--cw-border);
  border-radius: 9px;
  background: var(--cw-surface);
  text-decoration: none;
  color: var(--cw-ink);
}

.cw-relb-item:hover {
  border-color: var(--cw-primary);
}

.cw-relb-item strong {
  display: block;
  font-size: 0.92rem;
}

.cw-relb-item small {
  font-size: 0.76rem;
  color: var(--cw-muted);
}
</style>
