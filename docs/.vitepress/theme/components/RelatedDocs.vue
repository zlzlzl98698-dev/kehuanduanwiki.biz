<script setup lang="ts">
defineProps<{
  links: Array<{ title: string; href: string; desc?: string }>;
}>();
</script>

<template>
  <div class="cw-reld-grid">
    <a v-for="l in links" :key="l.href" :href="l.href" class="cw-reld-card">
      <strong>{{ l.title }}</strong>
      <span v-if="l.desc">{{ l.desc }}</span>
    </a>
  </div>
</template>

<style scoped>
.cw-reld-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 0.65rem;
  margin: 0.9rem 0;
}

.cw-reld-card {
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
  padding: 0.75rem 0.9rem;
  border: 1px solid var(--cw-border);
  border-radius: 9px;
  background: #ffffff;
  text-decoration: none;
  color: var(--cw-ink);
}

.cw-reld-card:hover {
  border-color: var(--cw-primary);
  background: var(--cw-surface);
}

.cw-reld-card strong {
  font-size: 0.92rem;
}

.cw-reld-card span {
  font-size: 0.78rem;
  color: var(--cw-muted);
}
</style>
