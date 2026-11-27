<script setup lang="ts">
import { computed } from 'vue';
import { useData, useRoute } from 'vitepress';
import { breadcrumbLabelMap, indexedBreadcrumbDirs } from '../../config/breadcrumbs';

const route = useRoute();
const { frontmatter } = useData();

const crumbs = computed(() => {
  const parts = route.path.replace(/\.html$/, '').split('/').filter(Boolean);
  const items: Array<{ label: string; href: string; isLast: boolean }> = [
    { label: '首页', href: '/', isLast: false }
  ];
  let acc = '';
  parts.forEach((seg, idx) => {
    acc += `/${seg}`;
    const isLast = idx === parts.length - 1;
    const relDir = acc.slice(1);
    const label = isLast
      ? (frontmatter.value.shortTitle || frontmatter.value.title || breadcrumbLabelMap[seg] || seg)
      : (breadcrumbLabelMap[seg] || seg);
    items.push({
      label,
      href: !isLast && indexedBreadcrumbDirs.has(relDir) ? `${acc}/` : '',
      isLast
    });
  });
  return items;
});
</script>

<template>
  <nav v-if="crumbs.length > 1" class="cw-breadcrumb" aria-label="面包屑导航" data-pagefind-ignore="all">
    <template v-for="(c, idx) in crumbs" :key="idx">
      <span v-if="idx > 0" class="cw-crumb-sep">/</span>
      <a v-if="c.href" :href="c.href" class="cw-crumb-link">{{ c.label }}</a>
      <span v-else :class="c.isLast ? 'cw-crumb-current' : 'cw-crumb-label'">{{ c.label }}</span>
    </template>
  </nav>
</template>

<style scoped>
.cw-breadcrumb {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.35rem;
  font-size: 0.84rem;
  color: var(--cw-muted);
  margin-bottom: 0.75rem;
}

.cw-crumb-link {
  color: var(--cw-muted);
  text-decoration: none;
}

.cw-crumb-link:hover {
  color: var(--cw-primary);
}

.cw-crumb-current {
  color: var(--cw-ink);
  font-weight: 500;
}
</style>
