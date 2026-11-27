<script setup lang="ts">
import { computed } from 'vue';
import clientsData from '../../../../data/clients/clients.json';

const props = defineProps<{ clientId: string }>();

const item = computed(() => (clientsData as any[]).find((c) => c.clientId === props.clientId));
const isSafeExternal = computed(
  () => item.value?.officialDownloadUrl && String(item.value.officialDownloadUrl).startsWith('https://')
);
const channelType = computed(() => {
  const url = item.value?.officialDownloadUrl || '';
  if (url.includes('github.com')) return 'GitHub Releases 官方发布页';
  if (url.includes('apps.apple.com')) return 'Apple App Store 官方页面';
  if (url.startsWith('https://')) return '软件官方网站';
  return '无官方下载源（已归档）';
});
</script>

<template>
  <section v-if="item" class="cw-download-card">
    <div class="cw-dl-head">
      <div class="cw-dl-brand">
        <img :src="item.logo" :alt="`${item.name} 官方下载`" width="44" height="44" />
        <div>
          <h3>{{ item.name }} 官方下载渠道</h3>
          <span class="cw-badge cw-badge-indigo">{{ channelType }}</span>
        </div>
      </div>
      <span
        class="cw-badge"
        :class="
          item.maintenanceStatus === 'active'
            ? 'cw-badge-active'
            : item.maintenanceStatus === 'limited'
              ? 'cw-badge-limited'
              : 'cw-badge-archived'
        "
      >
        {{
          item.maintenanceStatus === 'active'
            ? '活跃维护'
            : item.maintenanceStatus === 'limited'
              ? '维护受限'
              : '已停止维护'
        }}
      </span>
    </div>

    <div class="cw-dl-meta">
      <div><strong>已核实版本：</strong><code>{{ item.latestVerifiedVersion }}</code></div>
      <div><strong>发布日期：</strong><span>{{ item.releaseDate }}</span></div>
      <div><strong>支持平台：</strong><span>{{ item.operatingSystems.join(' / ') }}</span></div>
      <div><strong>支持架构：</strong><span>{{ item.architectures.join(' / ') }}</span></div>
      <div><strong>常见包格式：</strong><span>{{ item.packageFormats.join('、') }}</span></div>
      <div><strong>授权与费用：</strong><span>{{ item.pricingModel }}（{{ item.license }}）</span></div>
    </div>

    <div class="cw-dl-security">
      <strong>安全校验提示：</strong>
      <span>{{ item.securityNotes }}</span>
    </div>

    <div class="cw-dl-actions">
      <a
        v-if="isSafeExternal && item.maintenanceStatus !== 'archived'"
        :href="item.officialDownloadUrl"
        target="_blank"
        rel="noopener noreferrer"
        class="cw-btn-download"
      >
        前往官方下载源（非本站托管）↗
      </a>
      <a v-else href="/risks/unmaintained-software" class="cw-btn-secondary">
        查看停更警示与安全替代客户端
      </a>

      <a
        v-if="item.officialWebsite && item.officialWebsite.startsWith('https://')"
        :href="item.officialWebsite"
        target="_blank"
        rel="noopener noreferrer"
        class="cw-btn-secondary"
      >
        访问项目主页 / 商店页 ↗
      </a>
      <a
        :href="item.entityType === 'core' ? `/cores/${item.slug}` : `/clients/${item.slug}/`"
        class="cw-btn-secondary"
      >
        {{ item.entityType === 'core' ? '查看内核百科与文档' : '查看软件百科与使用文档' }}
      </a>
    </div>
  </section>
</template>

<style scoped>
.cw-download-card {
  border: 1px solid #99f6e4;
  background: #ffffff;
  border-radius: 12px;
  padding: 1.15rem 1.25rem;
  margin: 1rem 0;
  box-shadow: 0 4px 16px rgba(15, 118, 110, 0.06);
}

.cw-dl-head {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 0.75rem;
  padding-bottom: 0.8rem;
  border-bottom: 1px solid var(--cw-border);
}

.cw-dl-brand {
  display: flex;
  align-items: center;
  gap: 0.7rem;
}

.cw-dl-brand h3 {
  margin: 0 0 0.25rem !important;
  font-size: 1.08rem !important;
}

.cw-dl-meta {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 0.5rem 1rem;
  margin: 0.9rem 0;
  font-size: 0.88rem;
}

.cw-dl-security {
  background: var(--cw-surface);
  border-left: 3px solid var(--cw-teal);
  padding: 0.65rem 0.85rem;
  border-radius: 6px;
  font-size: 0.85rem;
  color: var(--cw-ink-2);
  margin-bottom: 0.9rem;
}

.cw-dl-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
}
</style>
