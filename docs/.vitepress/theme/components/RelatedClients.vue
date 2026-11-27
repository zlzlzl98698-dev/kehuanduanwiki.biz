<script setup lang="ts">
import { computed } from 'vue';
import clientsData from '../../../../data/clients/clients.json';

const props = defineProps<{ ids?: string[]; os?: string }>();

const items = computed(() => {
  let list = clientsData as any[];
  if (props.ids?.length) {
    list = list.filter((c) => props.ids!.includes(c.clientId));
  } else if (props.os) {
    list = list.filter((c) =>
      c.operatingSystems.some((o: string) => o.toLowerCase().includes(props.os!.toLowerCase()))
    );
  } else {
    list = list.slice(0, 6);
  }
  return list;
});
</script>

<template>
  <div class="cw-rel-grid">
    <a
      v-for="c in items"
      :key="c.clientId"
      :href="c.entityType === 'core' ? `/cores/${c.slug}` : `/clients/${c.slug}/`"
      class="cw-rel-item"
    >
      <img :src="c.logo" :alt="c.name" width="28" height="28" />
      <div>
        <strong>{{ c.name }}</strong>
        <small>{{ c.networkCore[0] }} · {{ c.operatingSystems.slice(0, 3).join('/') }}</small>
      </div>
    </a>
  </div>
</template>

<style scoped>
.cw-rel-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));
  gap: 0.65rem;
  margin: 0.9rem 0;
}

.cw-rel-item {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  padding: 0.65rem 0.8rem;
  border: 1px solid var(--cw-border);
  border-radius: 9px;
  background: var(--cw-surface);
  text-decoration: none;
  color: var(--cw-ink);
}

.cw-rel-item:hover {
  border-color: var(--cw-primary);
}

.cw-rel-item strong {
  display: block;
  font-size: 0.9rem;
}

.cw-rel-item small {
  font-size: 0.76rem;
  color: var(--cw-muted);
}
</style>
