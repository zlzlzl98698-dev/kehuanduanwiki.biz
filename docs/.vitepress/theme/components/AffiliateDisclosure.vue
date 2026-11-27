<script setup lang="ts">
import { computed } from 'vue';
import { useRoute } from 'vitepress';
import { affiliateDisclosureText, getBrandBySlug } from '../../../../data/brands/links';

const props = defineProps<{
  brandSlug?: string;
  ctaPosition?: string;
  showButton?: boolean;
}>();

const route = useRoute();
const brand = computed(() => (props.brandSlug ? getBrandBySlug(props.brandSlug) : undefined));

function handleTrackClick() {
  if (typeof window === 'undefined' || !brand.value) return;
  try {
    const key = 'cw_anon_cta_clicks';
    const existing = JSON.parse(window.localStorage.getItem(key) || '[]');
    existing.push({
      sourcePath: route.path,
      brandId: brand.value.brandId,
      ctaPosition: props.ctaPosition || 'disclosure-box',
      ts: new Date().toISOString().slice(0, 10)
    });
    window.localStorage.setItem(key, JSON.stringify(existing.slice(-100)));
  } catch {
    // ignore storage errors
  }
}
</script>

<template>
  <div class="cw-disclosure" data-pagefind-ignore="all">
    <div class="cw-disclosure-text">
      <span class="cw-badge cw-badge-limited">商业关系披露</span>
      <p>{{ affiliateDisclosureText }}</p>
    </div>

    <div v-if="showButton !== false && brand" class="cw-disclosure-actions">
      <a :href="`/brands/${brand.slug}`" class="cw-btn-secondary">查看品牌评测</a>
      <a
        :href="brand.registerUrl"
        target="_blank"
        rel="nofollow sponsored noopener"
        class="cw-btn-commercial"
        @click="handleTrackClick"
      >
        前往{{ brand.name }}官网注册（含推广链接）
      </a>
    </div>
  </div>
</template>

<style scoped>
.cw-disclosure {
  background: var(--cw-amber-soft);
  border: 1px solid #fde68a;
  border-radius: 10px;
  padding: 0.9rem 1.1rem;
  margin: 1rem 0;
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
}

.cw-disclosure-text {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.55rem;
}

.cw-disclosure-text p {
  margin: 0;
  font-size: 0.86rem;
  color: #78350f;
}

.cw-disclosure-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
}
</style>
