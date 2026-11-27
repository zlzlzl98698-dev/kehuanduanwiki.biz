<script setup lang="ts">
import { ref } from 'vue';
import { useRoute } from 'vitepress';
import { navPillars } from '../../config/nav';

const emit = defineEmits<{ (e: 'open-search'): void }>();
const route = useRoute();
const activeDropdown = ref<string | null>(null);
const mobileOpen = ref(false);
const mobileExpanded = ref<Record<string, boolean>>({});

function isActive(match: string): boolean {
  try {
    return new RegExp(match).test(route.path);
  } catch {
    return false;
  }
}

function toggleMobileGroup(text: string) {
  mobileExpanded.value[text] = !mobileExpanded.value[text];
}

function closeAll() {
  activeDropdown.value = null;
  mobileOpen.value = false;
}
</script>

<template>
  <header class="cw-header" data-pagefind-ignore="all">
    <div class="cw-header-inner">
      <a href="/" class="cw-brand" @click="closeAll">
        <img src="/images/avatar.webp" alt="客户端百科头像" width="34" height="34" class="cw-brand-avatar" />
        <span class="cw-brand-text">
          <strong>客户端百科</strong>
          <small>Client Wiki</small>
        </span>
      </a>

      <nav class="cw-desktop-nav" aria-label="主导航">
        <div
          v-for="(pillar, idx) in navPillars"
          :key="pillar.link"
          class="cw-nav-item"
          @mouseenter="activeDropdown = pillar.link"
          @mouseleave="activeDropdown = null"
        >
          <a
            :href="pillar.link"
            class="cw-nav-link"
            :class="{ 'is-active': isActive(pillar.activeMatch) }"
            @click="activeDropdown = null"
          >
            <span>{{ pillar.text }}</span>
            <span v-if="pillar.badge" class="cw-nav-pill">{{ pillar.badge }}</span>
          </a>

          <div
            v-show="activeDropdown === pillar.link"
            class="cw-dropdown"
            :class="{ 'cw-dropdown-right': idx >= 6 }"
            role="menu"
          >
            <div class="cw-dropdown-header">
              <a :href="pillar.link" class="cw-dropdown-title" @click="closeAll">
                进入「{{ pillar.text }}」专题首页 →
              </a>
            </div>
            <div class="cw-dropdown-grid">
              <a
                v-for="sub in pillar.items"
                :key="sub.link"
                :href="sub.link"
                class="cw-dropdown-link"
                @click="closeAll"
              >
                <span class="cw-sub-title">{{ sub.text }}</span>
                <span v-if="sub.desc" class="cw-sub-desc">{{ sub.desc }}</span>
              </a>
            </div>
          </div>
        </div>
      </nav>

      <div class="cw-header-actions">
        <button
          type="button"
          class="cw-search-btn"
          aria-label="全站搜索"
          @click="emit('open-search')"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.3-4.3" />
          </svg>
          <span class="cw-search-label">搜索软件 / 品牌 / 排障</span>
          <kbd class="cw-kbd">Ctrl K</kbd>
        </button>

        <button
          type="button"
          class="cw-mobile-toggle"
          :aria-expanded="mobileOpen"
          aria-label="打开导航菜单"
          @click="mobileOpen = !mobileOpen"
        >
          <svg v-if="!mobileOpen" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M3 6h18M3 12h18M3 18h18" />
          </svg>
          <svg v-else width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M18 6 6 18M6 6l12 12" />
          </svg>
        </button>
      </div>
    </div>

    <div v-show="mobileOpen" class="cw-mobile-drawer">
      <div class="cw-mobile-quick">
        <a href="/downloads/" @click="closeAll">官方下载中心</a>
        <a href="/compatibility/" @click="closeAll">兼容性查询</a>
        <a href="/tools/" @click="closeAll">实用工具</a>
        <a href="/brands/guangsuyun" @click="closeAll">光速云专题</a>
      </div>

      <div v-for="pillar in navPillars" :key="pillar.link" class="cw-mobile-group">
        <div class="cw-mobile-group-head">
          <a :href="pillar.link" class="cw-mobile-pillar-link" @click="closeAll">
            {{ pillar.text }}
          </a>
          <button
            type="button"
            class="cw-mobile-expand"
            :aria-expanded="Boolean(mobileExpanded[pillar.text])"
            @click="toggleMobileGroup(pillar.text)"
          >
            {{ mobileExpanded[pillar.text] ? '收起' : '展开' }}
          </button>
        </div>
        <div v-show="mobileExpanded[pillar.text]" class="cw-mobile-sublist">
          <a
            v-for="sub in pillar.items"
            :key="sub.link"
            :href="sub.link"
            class="cw-mobile-sublink"
            @click="closeAll"
          >
            {{ sub.text }}
          </a>
        </div>
      </div>
    </div>
  </header>
</template>

<style scoped>
.cw-header {
  position: sticky;
  top: 0;
  z-index: 40;
  background: rgba(255, 255, 255, 0.96);
  backdrop-filter: blur(8px);
  border-bottom: 1px solid var(--cw-border);
}

.cw-header-inner {
  max-width: 1400px;
  margin: 0 auto;
  height: 64px;
  padding: 0 1rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
}

.cw-brand {
  display: flex;
  align-items: center;
  gap: 0.55rem;
  text-decoration: none;
  color: var(--cw-ink);
  flex-shrink: 0;
}

.cw-brand-avatar {
  width: 34px;
  height: 34px;
  border-radius: 50%;
  object-fit: cover;
  border: 1px solid var(--cw-border-strong);
  flex-shrink: 0;
}

.cw-brand-text {
  display: flex;
  flex-direction: column;
  line-height: 1.15;
}

.cw-brand-text strong {
  font-size: 1rem;
  font-weight: 700;
}

.cw-brand-text small {
  font-size: 0.7rem;
  color: var(--cw-muted);
}

.cw-desktop-nav {
  display: none;
  align-items: center;
  gap: 0.15rem;
}

@media (min-width: 1180px) {
  .cw-desktop-nav {
    display: flex;
  }
}

.cw-nav-item {
  position: relative;
}

.cw-nav-link {
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  padding: 0.42rem 0.52rem;
  font-size: 0.84rem;
  font-weight: 500;
  color: var(--cw-ink-2);
  text-decoration: none;
  border-radius: 7px;
  white-space: nowrap;
  transition: background 0.15s, color 0.15s;
}

.cw-nav-link:hover,
.cw-nav-link.is-active {
  background: var(--cw-primary-soft);
  color: var(--cw-primary-dark);
}

.cw-nav-pill {
  font-size: 0.65rem;
  padding: 0.08rem 0.35rem;
  border-radius: 999px;
  background: var(--cw-primary);
  color: #fff;
}

.cw-dropdown {
  position: absolute;
  top: 100%;
  left: 0;
  min-width: 480px;
  max-width: calc(100vw - 2rem);
  background: #ffffff;
  border: 1px solid var(--cw-border);
  border-radius: 12px;
  box-shadow: 0 18px 36px rgba(15, 23, 42, 0.1);
  padding: 0.85rem;
  z-index: 50;
}

.cw-dropdown-right {
  left: auto;
  right: 0;
}

.cw-dropdown-header {
  border-bottom: 1px solid var(--cw-border);
  padding-bottom: 0.5rem;
  margin-bottom: 0.55rem;
}

.cw-dropdown-title {
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--cw-primary);
  text-decoration: none;
}

.cw-dropdown-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.35rem 0.65rem;
}

.cw-dropdown-link {
  display: flex;
  flex-direction: column;
  padding: 0.38rem 0.5rem;
  border-radius: 7px;
  text-decoration: none;
  color: var(--cw-ink-2);
}

.cw-dropdown-link:hover {
  background: var(--cw-surface);
  color: var(--cw-primary-dark);
}

.cw-sub-title {
  font-size: 0.83rem;
  font-weight: 500;
}

.cw-sub-desc {
  font-size: 0.72rem;
  color: var(--cw-muted);
}

.cw-header-actions {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.cw-search-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.42rem 0.7rem;
  border: 1px solid var(--cw-border-strong);
  border-radius: 8px;
  background: var(--cw-surface);
  color: var(--cw-muted);
  font-size: 0.82rem;
  cursor: pointer;
}

.cw-search-btn:hover {
  border-color: var(--cw-primary);
  color: var(--cw-ink);
}

.cw-search-label {
  display: none;
}

@media (min-width: 640px) {
  .cw-search-label {
    display: inline;
  }
}

.cw-kbd {
  display: none;
  font-family: var(--vp-font-family-mono);
  font-size: 0.7rem;
  background: #ffffff;
  border: 1px solid var(--cw-border);
  border-radius: 4px;
  padding: 0.08rem 0.32rem;
}

@media (min-width: 768px) {
  .cw-kbd {
    display: inline-block;
  }
}

.cw-mobile-toggle {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 38px;
  height: 38px;
  border-radius: 8px;
  border: 1px solid var(--cw-border);
  background: #fff;
  color: var(--cw-ink);
  cursor: pointer;
}

@media (min-width: 1180px) {
  .cw-mobile-toggle {
    display: none;
  }
}

.cw-mobile-drawer {
  max-height: calc(100vh - 64px);
  overflow-y: auto;
  background: #ffffff;
  border-top: 1px solid var(--cw-border);
  padding: 0.85rem 1rem 1.5rem;
}

.cw-mobile-quick {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.5rem;
  margin-bottom: 0.85rem;
}

.cw-mobile-quick a {
  text-align: center;
  padding: 0.45rem;
  border-radius: 8px;
  background: var(--cw-primary-soft);
  color: var(--cw-primary-dark);
  font-size: 0.84rem;
  font-weight: 600;
  text-decoration: none;
}

.cw-mobile-group {
  border-bottom: 1px solid var(--cw-border);
  padding: 0.45rem 0;
}

.cw-mobile-group-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.cw-mobile-pillar-link {
  font-weight: 600;
  font-size: 0.95rem;
  color: var(--cw-ink);
  text-decoration: none;
  padding: 0.35rem 0;
}

.cw-mobile-expand {
  font-size: 0.78rem;
  color: var(--cw-primary);
  background: var(--cw-surface);
  border: 1px solid var(--cw-border);
  border-radius: 6px;
  padding: 0.2rem 0.55rem;
}

.cw-mobile-sublist {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.35rem;
  padding: 0.4rem 0 0.5rem;
}

.cw-mobile-sublink {
  font-size: 0.82rem;
  color: var(--cw-ink-2);
  text-decoration: none;
  padding: 0.25rem 0.35rem;
  border-radius: 5px;
  background: var(--cw-surface);
}
</style>
