<script setup lang="ts">
import { ref, computed } from 'vue';
import clientsData from '../../../../data/clients/clients.json';
import matrixData from '../../../../data/compatibility/matrix.json';
import { brands } from '../../../../data/brands/links';

const props = defineProps<{
  defaultTab?: 'os' | 'protocol' | 'feature' | 'brand';
  filterClientId?: string;
}>();

const activeTab = ref<'os' | 'protocol' | 'feature' | 'brand'>(props.defaultTab || 'os');
const search = ref('');

const clients = computed(() => {
  let list = (clientsData as any[]).filter((c) => c.maintenanceStatus !== 'archived');
  if (props.filterClientId) {
    list = list.filter((c) => c.clientId === props.filterClientId);
  }
  const q = search.value.trim().toLowerCase();
  if (q) {
    list = list.filter((c) => c.name.toLowerCase().includes(q) || c.clientId.includes(q));
  }
  return list;
});

const brandFiltered = computed(() => {
  const q = search.value.trim().toLowerCase();
  if (!q) return brands;
  return brands.filter(
    (b) => b.name.toLowerCase().includes(q) || b.slug.includes(q) || b.clientModeLabel.toLowerCase().includes(q)
  );
});

function hasOs(c: any, os: string) {
  return c.operatingSystems.some((o: string) => o.toLowerCase().includes(os.toLowerCase()));
}

function hasProtocol(c: any, proto: string) {
  return c.supportedProtocols.some((p: string) => p.toLowerCase().includes(proto.toLowerCase()));
}

function featStatus(clientId: string, key: string): string {
  return (matrixData as any).clientFeatures?.[clientId]?.[key] || 'partial';
}
</script>

<template>
  <div class="cw-matrix-wrap">
    <div class="cw-matrix-bar">
      <div class="cw-matrix-tabs">
        <button type="button" :class="{ active: activeTab === 'os' }" @click="activeTab = 'os'">客户端 × 操作系统</button>
        <button type="button" :class="{ active: activeTab === 'protocol' }" @click="activeTab = 'protocol'">客户端 × 网络协议</button>
        <button type="button" :class="{ active: activeTab === 'feature' }" @click="activeTab = 'feature'">客户端 × 软件功能</button>
        <button type="button" :class="{ active: activeTab === 'brand' }" @click="activeTab = 'brand'">机场品牌 × 客户端模式</button>
      </div>
      <input v-model="search" type="search" class="cw-matrix-search" placeholder="筛选客户端或机场名称..." />
    </div>

    <div v-if="activeTab === 'os'" class="cw-matrix-scroll">
      <table>
        <thead>
          <tr>
            <th>客户端 / 核心</th>
            <th v-for="os in (matrixData as any).operatingSystems" :key="os">{{ os }}</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="c in clients" :key="c.clientId">
            <td><strong>{{ c.name }}</strong></td>
            <td v-for="os in (matrixData as any).operatingSystems" :key="os">
              <span v-if="hasOs(c, os)" class="cw-badge cw-badge-active">支持</span>
              <span v-else class="cw-badge cw-badge-slate">—</span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <div v-if="activeTab === 'protocol'" class="cw-matrix-scroll">
      <table>
        <thead>
          <tr>
            <th>客户端 / 核心</th>
            <th>内核</th>
            <th v-for="p in (matrixData as any).protocols" :key="p">{{ p }}</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="c in clients" :key="c.clientId">
            <td><strong>{{ c.name }}</strong></td>
            <td>{{ c.networkCore[0] }}</td>
            <td v-for="p in (matrixData as any).protocols" :key="p">
              <span v-if="hasProtocol(c, p)" class="cw-badge cw-badge-active">支持</span>
              <span v-else class="cw-badge cw-badge-slate">—</span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <div v-if="activeTab === 'feature'" class="cw-matrix-scroll">
      <table>
        <thead>
          <tr>
            <th>客户端</th>
            <th v-for="f in (matrixData as any).features" :key="f.key">{{ f.label }}</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="c in clients.filter((x) => x.entityType !== 'core')" :key="c.clientId">
            <td><strong>{{ c.name }}</strong></td>
            <td v-for="f in (matrixData as any).features" :key="f.key">
              <span
                class="cw-badge"
                :class="
                  featStatus(c.clientId, f.key) === 'supported'
                    ? 'cw-badge-active'
                    : featStatus(c.clientId, f.key) === 'partial'
                      ? 'cw-badge-limited'
                      : 'cw-badge-slate'
                "
              >
                {{
                  featStatus(c.clientId, f.key) === 'supported'
                    ? '支持'
                    : featStatus(c.clientId, f.key) === 'partial'
                      ? '部分/需配置'
                      : '不支持'
                }}
              </span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <div v-if="activeTab === 'brand'" class="cw-matrix-scroll">
      <table>
        <thead>
          <tr>
            <th>机场品牌</th>
            <th>客户端兼容状态</th>
            <th>标注协议</th>
            <th>第三方推荐兼容端</th>
            <th>核实说明</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="b in brandFiltered" :key="b.brandId">
            <td>
              <a :href="`/brands/${b.slug}`"><strong>{{ b.name }}</strong></a>
            </td>
            <td>
              <span
                class="cw-badge"
                :class="
                  b.clientMode === 'both'
                    ? 'cw-badge-active'
                    : b.clientMode === 'third-party-only'
                      ? 'cw-badge-indigo'
                      : b.clientMode === 'custom-only'
                        ? 'cw-badge-limited'
                        : 'cw-badge-slate'
                "
              >
                {{
                  b.clientMode === 'both'
                    ? '自研 + 第三方订阅'
                    : b.clientMode === 'third-party-only'
                      ? '支持第三方订阅'
                      : b.clientMode === 'custom-only'
                        ? '仅限专属客户端'
                        : '资料待核实'
                }}
              </span>
            </td>
            <td>{{ b.protocols.join('、') }}</td>
            <td>
              {{ b.compatibleClients.length ? b.compatibleClients.join(', ') : b.clientMode === 'custom-only' ? '不提供第三方订阅' : '待核实' }}
            </td>
            <td>{{ b.clientModeLabel }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<style scoped>
.cw-matrix-bar {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 0.9rem;
}

.cw-matrix-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
}

.cw-matrix-tabs button {
  padding: 0.42rem 0.75rem;
  border-radius: 8px;
  border: 1px solid var(--cw-border-strong);
  background: var(--cw-surface);
  font-size: 0.84rem;
  cursor: pointer;
}

.cw-matrix-tabs button.active {
  background: var(--cw-primary);
  border-color: var(--cw-primary);
  color: #ffffff;
}

.cw-matrix-search {
  padding: 0.45rem 0.75rem;
  border-radius: 8px;
  border: 1px solid var(--cw-border-strong);
  min-width: 220px;
}

.cw-matrix-scroll {
  overflow-x: auto;
  border: 1px solid var(--cw-border);
  border-radius: 12px;
  background: #ffffff;
}

.cw-matrix-scroll :deep(table) {
  border: none;
  border-radius: 0;
}

.cw-matrix-scroll :deep(th:first-child),
.cw-matrix-scroll :deep(td:first-child) {
  min-width: 155px;
}
</style>
