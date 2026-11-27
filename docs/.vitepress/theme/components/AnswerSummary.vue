<script setup lang="ts">
defineProps<{
  title?: string;
  answer: string;
  scope?: string;
  status?: string;
  verifiedAt?: string;
}>();
</script>

<template>
  <section class="cw-answer-box" aria-label="核心结论">
    <div class="cw-answer-head">
      <span class="cw-badge cw-badge-indigo">{{ title || '核心结论 (Answer-First)' }}</span>
      <span v-if="status" class="cw-badge cw-badge-slate">{{ status }}</span>
      <span v-if="verifiedAt" class="cw-answer-date">核实日期：{{ verifiedAt }}</span>
    </div>
    <p class="cw-answer-text">{{ answer }}</p>
    <p v-if="scope" class="cw-answer-scope">适用条件与范围：{{ scope }}</p>
  </section>
</template>

<style scoped>
.cw-answer-box {
  background: var(--cw-surface);
  border: 1px solid var(--cw-border);
  border-left: 4px solid var(--cw-primary);
  border-radius: 10px;
  padding: 1rem 1.2rem;
  margin: 1rem 0 1.4rem;
}

.cw-answer-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 0.55rem;
  max-width: 100%;
}

.cw-answer-head .cw-badge {
  white-space: normal;
  max-width: 100%;
  line-height: 1.35;
}

.cw-answer-date {
  font-size: 0.8rem;
  color: var(--cw-muted);
}

.cw-answer-text {
  margin: 0;
  color: var(--cw-ink);
  font-weight: 500;
  font-size: 0.98rem;
}

.cw-answer-scope {
  margin: 0.45rem 0 0;
  font-size: 0.86rem;
  color: var(--cw-muted);
}
</style>
