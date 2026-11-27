<script setup lang="ts">
import { ref, computed } from 'vue';
import clientsData from '../../../../data/clients/clients.json';

const platforms = [
  { key: 'Windows', label: 'Windows 电脑', link: '/clients/windows/', desc: 'Clash Verge Rev / v2rayN / FlClash 等' },
  { key: 'Android', label: 'Android 安卓', link: '/clients/android/', desc: 'v2rayNG / FlClash / CMFA / Karing 等' },
  { key: 'iOS', label: 'iOS / iPadOS', link: '/clients/ios/', desc: 'Shadowrocket / Stash / 圈 X / Surge 等' },
  { key: 'macOS', label: 'macOS 苹果电脑', link: '/clients/macos/', desc: 'Intel 与 Apple Silicon 双架构指引' },
  { key: 'Linux', label: 'Linux 桌面/服务器', link: '/clients/linux/', desc: 'DEB / RPM / AppImage 与 v2rayA Web' },
  { key: 'OpenWrt', label: 'OpenWrt 软路由', link: '/clients/openwrt/', desc: 'OpenClash / PassWall2 / Nikki / HomeProxy' }
];

const activePlatform = ref('Windows');

const matchedClients = computed(() =>
  (clientsData as any[]).filter(
    (c) =>
      c.maintenanceStatus !== 'archived' &&
      c.operatingSystems.some((o: string) => o.toLowerCase().includes(activePlatform.value.toLowerCase()))
  )
);
</script>

<template>
  <div class="cw-platform-wrap">
    <div class="cw-platform-tabs" role="tablist" aria-label="操作系统选择">
      <button
        v-for="p in platforms"
        :key="p.key"
        type="button"
        role="tab"
        :aria-selected="activePlatform === p.key"
        class="cw-plat-tab"
        :class="{ active: activePlatform === p.key }"
        @click="activePlatform = p.key"
      >
        <strong>{{ p.label }}</strong>
        <span>{{ p.desc }}</span>
      </button>
    </div>

    <div class="cw-plat-panel">
      <div class="cw-plat-panel-head">
        <span>当前显示 <strong>{{ activePlatform }}</strong> 平台已收录软件（{{ matchedClients.length }} 个）</span>
        <a :href="platforms.find((p) => p.key === activePlatform)?.link" class="cw-btn-primary">
          进入 {{ activePlatform }} 完整专题 →
        </a>
      </div>
      <div class="cw-plat-list">
        <a
          v-for="c in matchedClients"
          :key="c.clientId"
          :href="c.entityType === 'core' ? `/cores/${c.slug}` : `/clients/${c.slug}/`"
          class="cw-plat-chip"
        >
          <img :src="c.logo" :alt="c.name" width="24" height="24" />
          <span>{{ c.name }}</span>
          <small>{{ c.networkCore[0] }}</small>
        </a>
      </div>
    </div>
  </div>
</template>

<style scoped>
.cw-platform-tabs {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 0.65rem;
  margin-bottom: 1rem;
}

.cw-plat-tab {
  text-align: left;
  padding: 0.85rem;
  border-radius: 10px;
  border: 1px solid var(--cw-border);
  background: var(--cw-surface);
  cursor: pointer;
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.cw-plat-tab strong {
  font-size: 0.95rem;
  color: var(--cw-ink);
}

.cw-plat-tab span {
  font-size: 0.78rem;
  color: var(--cw-muted);
}

.cw-plat-tab.active {
  background: var(--cw-primary-soft);
  border-color: var(--cw-primary);
}

.cw-plat-tab.active strong {
  color: var(--cw-primary-dark);
}

.cw-plat-panel {
  border: 1px solid var(--cw-border);
  border-radius: 12px;
  padding: 1rem 1.15rem;
  background: #ffffff;
}

.cw-plat-panel-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  margin-bottom: 0.85rem;
  font-size: 0.9rem;
}

.cw-plat-list {
  display: flex;
  flex-wrap: wrap;
  gap: 0.55rem;
}

.cw-plat-chip {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.42rem 0.72rem;
  border-radius: 8px;
  border: 1px solid var(--cw-border);
  background: var(--cw-surface);
  color: var(--cw-ink);
  text-decoration: none;
  font-size: 0.86rem;
  font-weight: 500;
}

.cw-plat-chip:hover {
  border-color: var(--cw-primary);
  color: var(--cw-primary-dark);
}

.cw-plat-chip small {
  color: var(--cw-muted);
  font-size: 0.75rem;
}
</style>
