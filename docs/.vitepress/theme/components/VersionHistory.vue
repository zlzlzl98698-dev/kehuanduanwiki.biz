<script setup lang="ts">
import { computed, ref } from 'vue';
import versionsData from '../../../../data/versions/versions.json';

const props = defineProps<{ clientId?: string; limit?: number }>();
const statusFilter = ref('all');

const records = computed(() => {
  let list = (versionsData as any).records || [];
  if (props.clientId) {
    list = list.filter((r: any) => r.clientId === props.clientId);
  }
  if (statusFilter.value === 'verified') {
    list = list.filter((r: any) => r.fetchStatus === 'verified');
  } else if (statusFilter.value === 'manual') {
    list = list.filter((r: any) => r.fetchStatus !== 'verified');
  }
  if (props.limit) {
    list = list.slice(0, props.limit);
  }
  return list;
});
</script>

<template>
  <div class="cw-version-box">
    <div v-if="!clientId" class="cw-ver-toolbar">
      <span class="cw-ver-note">
        数据构建批次：<code>{{ (versionsData as any).generatedAt?.slice(0, 10) }}</code>（静态构建写入，非浏览器端伪造实时检测）
      </span>
      <div class="cw-ver-filters">
        <button type="button" :class="{ active: statusFilter === 'all' }" @click="statusFilter = 'all'">全部</button>
        <button type="button" :class="{ active: statusFilter === 'verified' }" @click="statusFilter = 'verified'">GitHub API 已核实</button>
        <button type="button" :class="{ active: statusFilter === 'manual' }" @click="statusFilter = 'manual'">人工审核 / 商店 / 归档</button>
      </div>
    </div>

    <div class="cw-ver-table-wrap">
      <table>
        <thead>
          <tr>
            <th>软件 / 核心</th>
            <th>已核实版本</th>
            <th>发布日期</th>
            <th>发布状态</th>
            <th>来源渠道</th>
            <th>核实状态</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="r in records" :key="r.clientId">
            <td>
              <a :href="['mihomo', 'sing-box', 'xray-core'].includes(r.clientId) ? `/cores/${r.clientId}` : `/clients/${r.clientId}/`">
                <strong>{{ r.name }}</strong>
              </a>
            </td>
            <td><code>{{ r.version }}</code></td>
            <td>{{ r.releaseDate || '待核实' }}</td>
            <td>
              <span class="cw-badge" :class="r.channel === 'archived' ? 'cw-badge-archived' : r.channel === 'stable' ? 'cw-badge-active' : 'cw-badge-slate'">
                {{ r.channel === 'stable' ? '正式版' : r.channel === 'prerelease' ? '预发布' : r.channel === 'archived' ? '已停更' : '商店/人工' }}
              </span>
            </td>
            <td>
              <a v-if="r.sourceUrl && r.sourceUrl.startsWith('https://')" :href="r.sourceUrl" target="_blank" rel="noopener noreferrer">
                {{ r.sourceType === 'github-releases-api' ? 'GitHub Releases' : '官方商店/主页' }} ↗
              </a>
              <span v-else>{{ r.sourceType }}</span>
            </td>
            <td>
              <span class="cw-badge" :class="r.fetchStatus === 'verified' ? 'cw-badge-active' : 'cw-badge-limited'">
                {{ r.fetchStatus === 'verified' ? '已自动核实' : r.fetchStatus.includes('404') ? '待人工复核 (404)' : '人工/归档' }}
              </span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<style scoped>
.cw-ver-toolbar {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 0.65rem;
  margin-bottom: 0.85rem;
}

.cw-ver-note {
  font-size: 0.84rem;
  color: var(--cw-muted);
}

.cw-ver-filters {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
}

.cw-ver-filters button {
  font-size: 0.8rem;
  padding: 0.3rem 0.65rem;
  border-radius: 7px;
  border: 1px solid var(--cw-border-strong);
  background: var(--cw-surface);
  cursor: pointer;
}

.cw-ver-filters button.active {
  background: var(--cw-primary);
  border-color: var(--cw-primary);
  color: #ffffff;
}

.cw-ver-table-wrap {
  overflow-x: auto;
}
</style>
