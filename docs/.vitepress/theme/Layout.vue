<script setup lang="ts">
import { ref, watch } from 'vue';
import DefaultTheme from 'vitepress/theme';
import { useData } from 'vitepress';
import BrandHeaderNav from './components/BrandHeaderNav.vue';
import PagefindSearch from './components/PagefindSearch.vue';
import Breadcrumb from './components/Breadcrumb.vue';
import SourceNote from './components/SourceNote.vue';

const { Layout } = DefaultTheme;
const { frontmatter, page } = useData();
const searchOpen = ref(false);

function fmtDate(val: unknown): string {
  if (val instanceof Date) return val.toISOString().slice(0, 10);
  const s = String(val || '');
  return s.length >= 10 ? s.slice(0, 10) : s;
}

watch(
  () => page.value.relativePath,
  () => {
    searchOpen.value = false;
  }
);
</script>

<template>
  <div :class="`cw-shell cw-layout-${frontmatter.pageLayout || 'wiki'}`">
    <BrandHeaderNav @open-search="searchOpen = true" />
    <PagefindSearch :open="searchOpen" @close="searchOpen = false" @open="searchOpen = true" />

    <Layout>
      <template #doc-before>
        <Breadcrumb />
        <div
          v-if="frontmatter.pageLayout && frontmatter.pageLayout !== 'home'"
          class="cw-page-meta-bar"
          data-pagefind-ignore="all"
        >
          <span class="cw-badge cw-badge-indigo">
            {{
              frontmatter.pageLayout === 'brand'
                ? '机场品牌研究'
                : frontmatter.pageLayout === 'directory'
                  ? '软件目录与工具'
                  : frontmatter.pageLayout === 'docs'
                    ? '技术使用文档'
                    : '软件百科档案'
            }}
          </span>
          <span v-if="frontmatter.dataStatus" class="cw-badge cw-badge-slate">
            状态: {{ frontmatter.dataStatus }}
          </span>
          <span v-if="frontmatter.verifiedAt" class="cw-meta-date">
            核实日期：{{ fmtDate(frontmatter.verifiedAt) }}
          </span>
        </div>
      </template>

      <template #doc-after>
        <SourceNote />
      </template>
    </Layout>
  </div>
</template>

<style scoped>
.cw-page-meta-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 0.9rem;
}

.cw-meta-date {
  font-size: 0.82rem;
  color: var(--cw-muted);
}
</style>
