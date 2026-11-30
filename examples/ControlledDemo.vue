<script setup lang="ts">
import { ref } from 'vue';

import { URadioGroup } from '@uilo/kit-radio-group';

const controlled = ref('monthly');
const uncontrolled = ref('yearly');
const options = [
  { label: '按月', value: 'monthly' },
  { label: '按年', value: 'yearly' },
  { label: '一次性', value: 'lifetime' },
];
</script>

<template>
  <div class="demo">
    <section class="demo-item">
      <h3 class="demo-item__title">受控</h3>
      <URadioGroup
        v-model="controlled"
        :options="options"
        direction="horizontal"
        aria-label="计费周期（受控）"
      />
      <p class="demo-value">当前值：{{ controlled }}</p>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">非受控</h3>
      <URadioGroup
        :default-value="'yearly'"
        :options="options"
        direction="horizontal"
        aria-label="计费周期（非受控）"
        @change="uncontrolled = String($event)"
      />
      <p class="demo-value">当前值：{{ uncontrolled }}</p>
    </section>
  </div>
</template>

<style scoped>
.demo {
  display: grid;
  gap: var(--uilo-space-6);
}

.demo-item {
  display: grid;
  justify-items: start;
  gap: var(--uilo-space-2);
  min-width: 0;
}

.demo-item__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}

.demo-value {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-12);
}
</style>
