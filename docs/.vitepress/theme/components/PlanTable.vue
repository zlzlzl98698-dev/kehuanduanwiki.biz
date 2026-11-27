<script setup lang="ts">
import { computed } from 'vue';
import { getBrandBySlug } from '../../../../data/brands/links';

const props = defineProps<{ brandSlug: string }>();
const brand = computed(() => getBrandBySlug(props.brandSlug));
</script>

<template>
  <div v-if="brand" class="cw-plan-wrap">
    <table>
      <thead>
        <tr>
          <th>套餐名称</th>
          <th>计费周期</th>
          <th>标价</th>
          <th>流量规格</th>
          <th>周期说明</th>
          <th>月均折算 / 单价参考</th>
          <th>资料备注</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(p, idx) in brand.plans" :key="idx">
          <td><strong>{{ p.name }}</strong></td>
          <td>{{ p.cycle }}</td>
          <td><code>¥{{ p.price }}</code></td>
          <td>{{ p.traffic }}</td>
          <td>{{ p.trafficPeriod }}</td>
          <td>
            <span v-if="p.monthlyEquivalent !== null">¥{{ p.monthlyEquivalent.toFixed(2) }}/月</span>
            <span v-else>一次性包</span>
            <span v-if="p.perGbCost !== null"> · ¥{{ p.perGbCost.toFixed(2) }}/GB</span>
          </td>
          <td>{{ p.note || '—' }}</td>
        </tr>
      </tbody>
    </table>
    <p class="cw-plan-footnote">
      价格数据状态：<code>vendor / historical</code>（最近核实日期：{{ brand.verifiedAt }}）。年付折算月成本不等于月付单期账单价格，实际优惠与在售档位以官网结账页为准。
    </p>
  </div>
</template>

<style scoped>
.cw-plan-wrap {
  overflow-x: auto;
  margin: 1rem 0;
}

.cw-plan-footnote {
  font-size: 0.82rem;
  color: var(--cw-muted);
  margin-top: 0.4rem;
}
</style>
