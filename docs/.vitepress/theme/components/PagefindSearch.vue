<script setup lang="ts">
import { ref, watch, onMounted, onUnmounted, nextTick, computed } from 'vue';

const props = defineProps<{ open: boolean }>();
const emit = defineEmits<{ (e: 'close'): void; (e: 'open'): void }>();

interface SearchResultItem {
  url: string;
  title: string;
  excerpt: string;
  category: string;
}

const query = ref('');
const selectedCategory = ref('all');
const results = ref<SearchResultItem[]>([]);
const loading = ref(false);
const errorMsg = ref('');
const inputRef = ref<HTMLInputElement | null>(null);
let pagefindApi: any = null;

const categories = [
  { key: 'all', label: '全部结果' },
  { key: '/clients/', label: '客户端百科' },
  { key: '/downloads/', label: '官方下载' },
  { key: '/brands/', label: '机场品牌' },
  { key: '/guides/', label: '使用教程' },
  { key: '/troubleshooting/', label: '故障排查' },
  { key: '/compatibility/', label: '兼容性' }
];

const quickQueries = [
  'Clash Verge 下载',
  '安卓客户端',
  '苹果客户端',
  'v2rayN',
  'Mihomo',
  '光速云',
  '订阅失败',
  'TUN 模式',
  '客户端兼容性'
];

async function initPagefind() {
  if (pagefindApi) return pagefindApi;
  try {
    const pfUrl = '/pagefind/pagefind.js';
    pagefindApi = await import(/* @vite-ignore */ pfUrl);
    await pagefindApi.init();
    return pagefindApi;
  } catch {
    errorMsg.value =
      '当前处于开发预览模式，Pagefind 索引将在执行静态构建后生成（npm run build）。你仍可直接浏览站内百科导航。';
    return null;
  }
}

async function runSearch(q: string) {
  const trimmed = q.trim();
  if (!trimmed) {
    results.value = [];
    return;
  }
  loading.value = true;
  errorMsg.value = '';
  const api = await initPagefind();
  if (!api) {
    loading.value = false;
    return;
  }
  try {
    const search = await api.search(trimmed);
    const items = await Promise.all(
      search.results.slice(0, 24).map(async (r: any) => {
        const data = await r.data();
        const url = (data.url || '').replace(/index\.html$/, '').replace(/\.html$/, '');
        return {
          url: url || '/',
          title: data.meta?.title || url,
          excerpt: data.excerpt || '',
          category: detectCategory(url)
        };
      })
    );
    results.value = items;
  } catch {
    errorMsg.value = '搜索请求执行异常，请重试。';
  } finally {
    loading.value = false;
  }
}

function detectCategory(url: string): string {
  if (url.startsWith('/downloads')) return '官方下载';
  if (url.startsWith('/clients')) return '客户端百科';
  if (url.startsWith('/brands')) return '机场品牌';
  if (url.startsWith('/guides')) return '使用教程';
  if (url.startsWith('/troubleshooting')) return '故障排查';
  if (url.startsWith('/compatibility')) return '兼容性';
  if (url.startsWith('/cores') || url.startsWith('/protocols')) return '内核与协议';
  return '知识文档';
}

const filteredResults = computed(() => {
  if (selectedCategory.value === 'all') return results.value;
  return results.value.filter((item) => item.url.startsWith(selectedCategory.value));
});

watch(query, (val) => {
  runSearch(val);
});

watch(
  () => props.open,
  async (val) => {
    if (val) {
      await nextTick();
      inputRef.value?.focus();
    }
  }
);

function handleKeydown(e: KeyboardEvent) {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    emit('open');
  } else if (e.key === 'Escape' && props.open) {
    emit('close');
  }
}

onMounted(() => {
  window.addEventListener('keydown', handleKeydown);
});

onUnmounted(() => {
  window.removeEventListener('keydown', handleKeydown);
});
</script>

<template>
  <Teleport to="body">
    <div v-if="open" class="cw-search-backdrop" role="dialog" aria-modal="true" aria-label="全站搜索" @click.self="emit('close')">
      <div class="cw-search-modal">
        <div class="cw-search-top">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.3-4.3" />
          </svg>
          <input
            ref="inputRef"
            v-model="query"
            type="search"
            class="cw-search-input"
            placeholder="输入中英文关键词：Clash Verge 下载、v2rayN、Mihomo、光速云、订阅失败..."
          />
          <button type="button" class="cw-close-btn" @click="emit('close')">ESC</button>
        </div>

        <div class="cw-search-filters">
          <button
            v-for="cat in categories"
            :key="cat.key"
            type="button"
            class="cw-filter-chip"
            :class="{ active: selectedCategory === cat.key }"
            @click="selectedCategory = cat.key"
          >
            {{ cat.label }}
          </button>
        </div>

        <div class="cw-search-body">
          <div v-if="!query.trim()" class="cw-quick-box">
            <p class="cw-quick-title">常用检索词测试与快速入口：</p>
            <div class="cw-quick-tags">
              <button
                v-for="q in quickQueries"
                :key="q"
                type="button"
                class="cw-quick-tag"
                @click="query = q"
              >
                {{ q }}
              </button>
            </div>
          </div>

          <p v-else-if="loading" class="cw-status-msg">正在检索 Pagefind 全文索引...</p>
          <p v-else-if="errorMsg" class="cw-status-msg cw-status-warn">{{ errorMsg }}</p>
          <p v-else-if="filteredResults.length === 0" class="cw-status-msg">
            未找到与「{{ query }}」匹配的索引结果，可切换上方分类或尝试客户端英文名称。
          </p>

          <ul v-else class="cw-result-list">
            <li v-for="item in filteredResults" :key="item.url" class="cw-result-item">
              <a :href="item.url" class="cw-result-link" @click="emit('close')">
                <div class="cw-result-head">
                  <span class="cw-result-title">{{ item.title }}</span>
                  <span class="cw-badge cw-badge-slate">{{ item.category }}</span>
                </div>
                <p class="cw-result-excerpt" v-html="item.excerpt"></p>
                <span class="cw-result-url">{{ item.url }}</span>
              </a>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<style scoped>
.cw-search-backdrop {
  position: fixed;
  inset: 0;
  z-index: 100;
  background: rgba(15, 23, 42, 0.45);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: flex-start;
  justify-content: center;
  padding: 4.5rem 1rem 1rem;
}

.cw-search-modal {
  width: 100%;
  max-width: 720px;
  background: #ffffff;
  border: 1px solid var(--cw-border);
  border-radius: 14px;
  box-shadow: 0 24px 48px rgba(15, 23, 42, 0.18);
  overflow: hidden;
}

.cw-search-top {
  display: flex;
  align-items: center;
  gap: 0.65rem;
  padding: 0.85rem 1rem;
  border-bottom: 1px solid var(--cw-border);
  color: var(--cw-muted);
}

.cw-search-input {
  flex: 1;
  border: none;
  outline: none;
  font-size: 1rem;
  color: var(--cw-ink);
  background: transparent;
}

.cw-close-btn {
  font-size: 0.75rem;
  font-family: var(--vp-font-family-mono);
  padding: 0.25rem 0.5rem;
  border: 1px solid var(--cw-border);
  border-radius: 6px;
  background: var(--cw-surface);
  color: var(--cw-muted);
  cursor: pointer;
}

.cw-search-filters {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  padding: 0.65rem 1rem;
  background: var(--cw-surface);
  border-bottom: 1px solid var(--cw-border);
}

.cw-filter-chip {
  font-size: 0.78rem;
  padding: 0.22rem 0.65rem;
  border-radius: 999px;
  border: 1px solid var(--cw-border-strong);
  background: #ffffff;
  color: var(--cw-ink-2);
  cursor: pointer;
}

.cw-filter-chip.active {
  background: var(--cw-primary);
  border-color: var(--cw-primary);
  color: #ffffff;
}

.cw-search-body {
  max-height: 60vh;
  overflow-y: auto;
  padding: 0.85rem 1rem 1.25rem;
}

.cw-quick-title {
  font-size: 0.85rem;
  color: var(--cw-muted);
  margin: 0 0 0.6rem;
}

.cw-quick-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
}

.cw-quick-tag {
  font-size: 0.84rem;
  padding: 0.35rem 0.7rem;
  border-radius: 8px;
  border: 1px solid var(--cw-border);
  background: var(--cw-surface);
  color: var(--cw-ink);
  cursor: pointer;
}

.cw-quick-tag:hover {
  border-color: var(--cw-primary);
  color: var(--cw-primary-dark);
}

.cw-status-msg {
  font-size: 0.9rem;
  color: var(--cw-muted);
  padding: 1rem 0;
}

.cw-status-warn {
  color: var(--cw-amber);
}

.cw-result-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
}

.cw-result-link {
  display: block;
  padding: 0.75rem 0.9rem;
  border: 1px solid var(--cw-border);
  border-radius: 10px;
  text-decoration: none;
  color: inherit;
}

.cw-result-link:hover {
  border-color: var(--cw-primary);
  background: var(--cw-surface);
}

.cw-result-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  margin-bottom: 0.3rem;
}

.cw-result-title {
  font-weight: 600;
  color: var(--cw-ink);
  font-size: 0.96rem;
}

.cw-result-excerpt {
  font-size: 0.84rem;
  color: var(--cw-ink-2);
  margin: 0 0 0.25rem;
}

.cw-result-url {
  font-size: 0.75rem;
  font-family: var(--vp-font-family-mono);
  color: var(--cw-muted);
}
</style>
