<script setup lang="ts">
import { ref, computed } from 'vue';
import clientsData from '../../../../data/clients/clients.json';
import ClientCard from './ClientCard.vue';

const props = defineProps<{
  defaultOs?: string;
  mode?: 'directory' | 'downloads';
}>();

const search = ref('');
const selectedOs = ref(props.defaultOs || '全部');
const selectedType = ref('全部');
const selectedStatus = ref('全部');
const selectedPricing = ref('全部');
const selectedArch = ref('全部');

const osOptions = ['全部', 'Windows', 'Android', 'iOS', 'macOS', 'Linux', 'OpenWrt'];
const archOptions = ['全部', 'x86_64', 'ARM64', 'arm64-v8a', 'aarch64'];
const typeOptions = [
  { key: '全部', label: '全部类型' },
  { key: 'gui-client', label: '图形界面客户端' },
  { key: 'router-plugin', label: '路由器软路由工具' },
  { key: 'core', label: '网络内核组件' }
];

const filtered = computed(() => {
  const q = search.value.trim().toLowerCase();
  return (clientsData as any[]).filter((c) => {
    if (selectedOs.value !== '全部') {
      const osMatch = c.operatingSystems.some((o: string) =>
        o.toLowerCase().includes(selectedOs.value.toLowerCase())
      );
      if (!osMatch) return false;
    }
    if (selectedType.value !== '全部' && c.entityType !== selectedType.value) return false;
    if (selectedStatus.value !== '全部' && c.maintenanceStatus !== selectedStatus.value) return false;
    if (selectedPricing.value === '免费' && c.pricingModel.includes('商业')) return false;
    if (selectedPricing.value === '付费' && !c.pricingModel.includes('商业')) return false;
    if (selectedArch.value !== '全部') {
      const archMatch = c.architectures.some((a: string) =>
        a.toLowerCase().includes(selectedArch.value.toLowerCase())
      );
      if (!archMatch) return false;
    }
    if (q) {
      const hay = [c.name, c.englishName, ...(c.aliases || []), ...(c.networkCore || []), c.summary]
        .join(' ')
        .toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
});

function resetFilters() {
  search.value = '';
  selectedOs.value = '全部';
  selectedType.value = '全部';
  selectedStatus.value = '全部';
  selectedPricing.value = '全部';
  selectedArch.value = '全部';
}
</script>

<template>
  <div class="cw-dir">
    <div class="cw-dir-controls">
      <input
        v-model="search"
        type="search"
        class="cw-dir-search"
        placeholder="按软件名称、别名（小火箭/圈X）或内核（Mihomo/sing-box）搜索..."
      />

      <div class="cw-dir-selects">
        <select v-model="selectedOs" aria-label="按操作系统筛选">
          <option v-for="o in osOptions" :key="o" :value="o">系统：{{ o }}</option>
        </select>
        <select v-if="mode === 'downloads'" v-model="selectedArch" aria-label="按 CPU 架构筛选">
          <option v-for="a in archOptions" :key="a" :value="a">架构：{{ a }}</option>
        </select>
        <select v-model="selectedType" aria-label="按软件类型筛选">
          <option v-for="t in typeOptions" :key="t.key" :value="t.key">{{ t.label }}</option>
        </select>
        <select v-model="selectedStatus" aria-label="按维护状态筛选">
          <option value="全部">维护状态：全部</option>
          <option value="active">活跃维护</option>
          <option value="limited">维护受限</option>
          <option value="archived">已停止维护</option>
        </select>
        <select v-model="selectedPricing" aria-label="按收费模式筛选">
          <option value="全部">费用：全部</option>
          <option value="免费">免费 / 开源</option>
          <option value="付费">商业付费</option>
        </select>
        <button type="button" class="cw-btn-secondary" @click="resetFilters">重置</button>
      </div>
    </div>

    <p class="cw-dir-count">
      共匹配 <strong>{{ filtered.length }}</strong> 个软件与核心实体（数据库总计 {{ (clientsData as any[]).length }} 项）
    </p>

    <div v-if="filtered.length === 0" class="cw-card cw-empty">
      <p>未找到符合当前筛选条件的客户端软件。建议清空筛选条件或直接点击重置。</p>
      <button type="button" class="cw-btn-primary" @click="resetFilters">恢复全部展示</button>
    </div>

    <div v-else class="cw-grid-2">
      <ClientCard v-for="c in filtered" :key="c.clientId" :client="c" />
    </div>
  </div>
</template>

<style scoped>
.cw-dir-controls {
  background: var(--cw-surface);
  border: 1px solid var(--cw-border);
  border-radius: 12px;
  padding: 1rem;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  margin-bottom: 1rem;
}

.cw-dir-search {
  width: 100%;
  padding: 0.6rem 0.85rem;
  border: 1px solid var(--cw-border-strong);
  border-radius: 8px;
  background: #ffffff;
  font-size: 0.94rem;
}

.cw-dir-selects {
  display: flex;
  flex-wrap: wrap;
  gap: 0.55rem;
}

.cw-dir-selects select {
  padding: 0.45rem 0.65rem;
  border: 1px solid var(--cw-border-strong);
  border-radius: 8px;
  background: #ffffff;
  font-size: 0.86rem;
  color: var(--cw-ink);
}

.cw-dir-count {
  font-size: 0.88rem;
  color: var(--cw-muted);
  margin: 0.5rem 0 1rem;
}

.cw-empty {
  text-align: center;
  padding: 2rem 1rem;
}
</style>
