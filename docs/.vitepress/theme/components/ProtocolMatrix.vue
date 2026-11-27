<script setup lang="ts">
import CompatibilityMatrix from './CompatibilityMatrix.vue';
defineProps<{ filterClientId?: string }>();
</script>

<template>
  <CompatibilityMatrix default-tab="protocol" :filter-client-id="filterClientId" />
</template>
