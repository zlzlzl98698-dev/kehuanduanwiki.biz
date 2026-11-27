<script setup lang="ts">
import { computed } from 'vue';
import clientsData from '../../../../data/clients/clients.json';

const props = defineProps<{
  clientId?: string;
  client?: any;
  compact?: boolean;
}>();

const item = computed(() => {
  if (props.client) return props.client;
  return (clientsData as any[]).find((c) => c.clientId === props.clientId);
});

const statusLabel = computed(() => {
  const s = item.value?.maintenanceStatus;
  if (s === 'active') return { text: '活跃维护', cls: 'cw-badge-active' };
  if (s === 'limited') return { text: '维护受限', cls: 'cw-badge-limited' };
  if (s === 'archived') return { text: '已停止维护', cls: 'cw-badge-archived' };
  return { text: '待核实', cls: 'cw-badge-slate' };
});

const targetUrl = computed(() => {
  if (!item.value) return '/clients/';
  if (item.value.entityType === 'core') return `/cores/${item.value.slug}`;
  return `/clients/${item.value.slug}/`;
});
</script>

<template>
  <article v-if="item" class="cw-card cw-client-card">
    <div class="cw-cc-head">
      <div class="cw-cc-title-wrap">
        <img :src="item.logo" :alt="`${item.name} 图标`" width="42" height="42" class="cw-cc-logo" />
        <div>
          <h3 class="cw-cc-title">
            <a :href="targetUrl">{{ item.name }}</a>
          </h3>
          <span class="cw-cc-sub">
            {{ item.entityType === 'core' ? '网络核心' : item.entityType === 'router-plugin' ? '路由器插件' : '图形客户端' }}
            · {{ item.pricingModel.includes('商业') ? '商业付费' : '免费/开源' }}
          </span>
        </div>
      </div>
      <span class="cw-badge" :class="statusLabel.cls">{{ statusLabel.text }}</span>
    </div>

    <p v-if="!compact" class="cw-cc-summary">{{ item.summary }}</p>

    <div class="cw-cc-tags">
      <span v-for="os in item.operatingSystems.slice(0, 5)" :key="os" class="cw-badge cw-badge-slate">{{ os }}</span>
      <span v-for="core in item.networkCore.slice(0, 2)" :key="core" class="cw-badge cw-badge-indigo">{{ core }}</span>
    </div>

    <div class="cw-cc-meta">
      <span>核实版本：<code>{{ item.latestVerifiedVersion }}</code></span>
    </div>

    <div class="cw-cc-actions">
      <a :href="targetUrl" class="cw-btn-secondary">软件百科详情</a>
      <a
        v-if="item.entityType !== 'core' && item.maintenanceStatus !== 'archived'"
        :href="`/clients/${item.slug}/download`"
        class="cw-btn-download"
      >
        官方下载渠道
      </a>
      <a v-else-if="item.maintenanceStatus === 'archived'" href="/risks/unmaintained-software" class="cw-btn-secondary">
        安全迁移指南
      </a>
    </div>
  </article>
</template>

<style scoped>
.cw-client-card {
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
}

.cw-cc-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 0.5rem;
}

.cw-cc-title-wrap {
  display: flex;
  align-items: center;
  gap: 0.65rem;
}

.cw-cc-logo {
  border-radius: 10px;
  flex-shrink: 0;
}

.cw-cc-title {
  margin: 0 !important;
  font-size: 1.05rem !important;
  line-height: 1.3;
}

.cw-cc-title a {
  color: var(--cw-ink);
  text-decoration: none;
}

.cw-cc-title a:hover {
  color: var(--cw-primary);
}

.cw-cc-sub {
  font-size: 0.78rem;
  color: var(--cw-muted);
}

.cw-cc-summary {
  margin: 0;
  font-size: 0.88rem;
  color: var(--cw-ink-2);
  line-height: 1.6;
}

.cw-cc-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.35rem;
}

.cw-cc-meta {
  font-size: 0.8rem;
  color: var(--cw-muted);
}

.cw-cc-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-top: auto;
  padding-top: 0.25rem;
}

.cw-cc-actions a {
  font-size: 0.82rem;
  padding: 0.4rem 0.78rem;
}
</style>
