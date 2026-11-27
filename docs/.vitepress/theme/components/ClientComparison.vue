<script setup lang="ts">
import { ref, computed } from 'vue';
import clientsData from '../../../../data/clients/clients.json';

const props = defineProps<{
  defaultA?: string;
  defaultB?: string;
  locked?: boolean;
}>();

const list = clientsData as any[];
const idA = ref(props.defaultA || 'clash-verge-rev');
const idB = ref(props.defaultB || 'v2rayn');

const clientA = computed(() => list.find((c) => c.clientId === idA.value) || list[0]);
const clientB = computed(() => list.find((c) => c.clientId === idB.value) || list[1]);

const rows = computed(() => [
  { label: '实体类型', a: clientA.value.entityType === 'core' ? '网络核心' : '图形客户端', b: clientB.value.entityType === 'core' ? '网络核心' : '图形客户端' },
  { label: '支持平台', a: clientA.value.operatingSystems.join(' / '), b: clientB.value.operatingSystems.join(' / ') },
  { label: '软件费用与授权', a: `${clientA.value.pricingModel} (${clientA.value.license})`, b: `${clientB.value.pricingModel} (${clientB.value.license})` },
  { label: '开源情况', a: clientA.value.sourceAvailability, b: clientB.value.sourceAvailability },
  { label: '维护状态', a: clientA.value.maintenanceStatus, b: clientB.value.maintenanceStatus },
  { label: '已核实版本', a: `${clientA.value.latestVerifiedVersion} (${clientA.value.releaseDate})`, b: `${clientB.value.latestVerifiedVersion} (${clientB.value.releaseDate})` },
  { label: '网络内核', a: clientA.value.networkCore.join(' / '), b: clientB.value.networkCore.join(' / ') },
  { label: '协议支持', a: clientA.value.supportedProtocols.join('、'), b: clientB.value.supportedProtocols.join('、') },
  { label: '配置格式', a: clientA.value.configurationFormats.join('、'), b: clientB.value.configurationFormats.join('、') },
  { label: '订阅支持', a: clientA.value.subscriptionSupport, b: clientB.value.subscriptionSupport },
  { label: 'TUN 模式', a: clientA.value.tunSupport, b: clientB.value.tunSupport },
  { label: 'DNS 特性', a: clientA.value.dnsFeatures.join('、'), b: clientB.value.dnsFeatures.join('、') },
  { label: '分流特性', a: clientA.value.routingFeatures.join('、'), b: clientB.value.routingFeatures.join('、') }
]);
</script>

<template>
  <div class="cw-compare-box">
    <div v-if="!locked" class="cw-compare-selectors">
      <label>
        对比软件 A：
        <select v-model="idA">
          <option v-for="c in list" :key="c.clientId" :value="c.clientId">{{ c.name }}</option>
        </select>
      </label>
      <span class="cw-vs">VS</span>
      <label>
        对比软件 B：
        <select v-model="idB">
          <option v-for="c in list" :key="c.clientId" :value="c.clientId">{{ c.name }}</option>
        </select>
      </label>
    </div>

    <div class="cw-compare-table-wrap">
      <table>
        <thead>
          <tr>
            <th>比较维度</th>
            <th>
              <a :href="clientA.entityType === 'core' ? `/cores/${clientA.slug}` : `/clients/${clientA.slug}/`">{{ clientA.name }}</a>
            </th>
            <th>
              <a :href="clientB.entityType === 'core' ? `/cores/${clientB.slug}` : `/clients/${clientB.slug}/`">{{ clientB.name }}</a>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="r in rows" :key="r.label">
            <th>{{ r.label }}</th>
            <td>{{ r.a }}</td>
            <td>{{ r.b }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<style scoped>
.cw-compare-selectors {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.75rem;
  background: var(--cw-surface);
  border: 1px solid var(--cw-border);
  border-radius: 10px;
  padding: 0.85rem 1rem;
  margin-bottom: 1rem;
  font-size: 0.9rem;
}

.cw-compare-selectors select {
  margin-left: 0.35rem;
  padding: 0.4rem 0.65rem;
  border-radius: 7px;
  border: 1px solid var(--cw-border-strong);
  background: #ffffff;
}

.cw-vs {
  font-weight: 700;
  color: var(--cw-primary);
}

.cw-compare-table-wrap {
  overflow-x: auto;
}
</style>
