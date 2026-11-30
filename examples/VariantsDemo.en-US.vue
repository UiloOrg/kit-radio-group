<script setup lang="ts">
import { ref } from 'vue';

import { URadioGroup } from '@uilo/kit-radio-group';

const defaultValue = ref('a');
const buttonValue = ref('a');
const options = [
  { label: 'Option A', value: 'a' },
  { label: 'Option B', value: 'b' },
  { label: 'Option C', value: 'c', disabled: true },
];
</script>

<template>
  <div class="demo">
    <section class="demo-item">
      <h3 class="demo-item__title">Default style</h3>
      <URadioGroup
        v-model="defaultValue"
        :options="options"
        direction="horizontal"
        aria-label="Default style"
      />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Button style</h3>
      <URadioGroup
        v-model="buttonValue"
        :options="options"
        direction="horizontal"
        variant="button"
        aria-label="Button style"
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
