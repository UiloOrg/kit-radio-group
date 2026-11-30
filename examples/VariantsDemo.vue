<script setup lang="ts">
import { ref } from 'vue';

import { URadioGroup } from '@uilo/kit-radio-group';

const defaultValue = ref('a');
const buttonValue = ref('a');
const options = [
  { label: '选项 A', value: 'a' },
  { label: '选项 B', value: 'b' },
  { label: '选项 C', value: 'c', disabled: true },
];
</script>

<template>
  <div class="demo">
    <section class="demo-item">
      <h3 class="demo-item__title">默认样式</h3>
      <URadioGroup
        v-model="defaultValue"
        :options="options"
        direction="horizontal"
        aria-label="默认样式"
      />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">按钮样式</h3>
      <URadioGroup
        v-model="buttonValue"
        :options="options"
        direction="horizontal"
        variant="button"
        aria-label="按钮样式"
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
