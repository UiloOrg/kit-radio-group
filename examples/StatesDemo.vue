<script setup lang="ts">
import { ref } from 'vue';

import { URadioGroup } from '@uilo/kit-radio-group';

const partial = ref('enabled');

const options = [
  { label: '选项 A', value: 'a' },
  { label: '选项 B', value: 'b' },
  { label: '选项 C', value: 'c' },
];
const partialOptions = [
  { label: '可用', value: 'enabled' },
  { label: '不可用', value: 'disabled', disabled: true },
  { label: '可用 B', value: 'enabled-b' },
];
</script>

<template>
  <div class="demo">
    <section class="demo-item">
      <h3 class="demo-item__title">整体禁用</h3>
      <URadioGroup
        :model-value="'a'"
        :options="options"
        direction="horizontal"
        disabled
        aria-label="整体禁用"
      />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">单项禁用</h3>
      <URadioGroup
        v-model="partial"
        :options="partialOptions"
        direction="horizontal"
        aria-label="单项禁用"
      />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">只读</h3>
      <URadioGroup
        :model-value="'a'"
        :options="options"
        direction="horizontal"
        readonly
        aria-label="只读"
      />
    </section>
  </div>
</template>

<style scoped>
.demo {
  display: grid;
  gap: var(--uilo-space-4);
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
</style>
