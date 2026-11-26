<script setup lang="ts">
import { ref } from 'vue';

import { URadioGroup } from '@uilo/kit-radio-group';

const horizontal = ref('a');
const vertical = ref('a');
const options = [
  { label: 'Option A', value: 'a' },
  { label: 'Option B', value: 'b' },
];
</script>

<template>
  <div class="radio-group-demo">
    <section class="demo-item">
      <h3 class="demo-item__title">Horizontal</h3>
      <URadioGroup v-model="horizontal" direction="horizontal" :options="options" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Vertical</h3>
      <URadioGroup v-model="vertical" direction="vertical" :options="options" />
    </section>
  </div>
</template>

<style scoped>
.radio-group-demo {
  display: flex;
  flex-direction: column;
  gap: var(--uilo-space-6);
}

.demo-item {
  display: grid;
  justify-items: start;
  gap: var(--uilo-space-2);
}

.demo-item__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}
</style>
