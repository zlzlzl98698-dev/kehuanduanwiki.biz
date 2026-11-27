<script setup lang="ts">
import { computed } from 'vue';
import clientsData from '../../../../data/clients/clients.json';

const props = defineProps<{ clientId: string }>();
const c = computed(() => (clientsData as any[]).find((x) => x.clientId === props.clientId));
</script>

<template>
  <div v-if="c" class="cw-info-table-wrap">
    <table>
      <tbody>
        <tr>
          <th>软件实体 ID</th>
          <td><code>{{ c.clientId }}</code>（{{ c.entityType === 'core' ? '网络核心' : c.entityType === 'router-plugin' ? 'OpenWrt 路由插件' : '图形客户端' }}）</td>
          <th>标准名称 / 别名</th>
          <td>{{ c.name }}（{{ c.aliases?.join(' / ') || c.englishName }}）</td>
        </tr>
        <tr>
          <th>开发者 / 维护组织</th>
          <td>{{ c.developer }}</td>
          <th>维护状态</th>
          <td>{{ c.maintenanceStatus === 'active' ? '活跃维护' : c.maintenanceStatus === 'limited' ? '维护资源受限' : '已停止维护' }}</td>
        </tr>
        <tr>
          <th>开源协议与可用性</th>
          <td>{{ c.license }}（{{ c.sourceAvailability }}）</td>
          <th>已核实版本</th>
          <td><code>{{ c.latestVerifiedVersion }}</code>（{{ c.releaseDate }}）</td>
        </tr>
        <tr>
          <th>支持操作系统</th>
          <td>{{ c.operatingSystems.join('、') }}</td>
          <th>支持 CPU 架构</th>
          <td>{{ c.architectures.join('、') }}</td>
        </tr>
        <tr>
          <th>网络内核</th>
          <td>{{ c.networkCore.join('、') }}</td>
          <th>支持协议</th>
          <td>{{ c.supportedProtocols.join('、') }}</td>
        </tr>
        <tr>
          <th>配置格式与订阅</th>
          <td>{{ c.configurationFormats.join('、') }}（{{ c.subscriptionSupport }}）</td>
          <th>收费模式</th>
          <td>{{ c.pricingModel }}</td>
        </tr>
        <tr>
          <th>TUN / 虚拟网卡</th>
          <td>{{ c.tunSupport }}</td>
          <th>最近核实日期</th>
          <td>{{ c.verifiedAt }}</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<style scoped>
.cw-info-table-wrap {
  overflow-x: auto;
  margin: 1rem 0 1.4rem;
}

.cw-info-table-wrap th {
  width: 150px;
  white-space: nowrap;
}
</style>
