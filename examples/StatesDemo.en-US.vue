<script setup lang="ts">
import { ref } from 'vue';

import { URadioGroup } from '@uilo/kit-radio-group';

const partial = ref('enabled');

const options = [
  { label: 'Option A', value: 'a' },
  { label: 'Option B', value: 'b' },
  { label: 'Option C', value: 'c' },
];
const partialOptions = [
  { label: 'Enabled', value: 'enabled' },
  { label: 'Disabled', value: 'disabled', disabled: true },
  { label: 'Enabled B', value: 'enabled-b' },
];
</script>

<template>
  <div class="demo">
    <section class="demo-item">
      <h3 class="demo-item__title">Group disabled</h3>
      <URadioGroup
        :model-value="'a'"
        :options="options"
        direction="horizontal"
        disabled
        aria-label="Group disabled"
      />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Option disabled</h3>
      <URadioGroup
        v-model="partial"
        :options="partialOptions"
        direction="horizontal"
        aria-label="Option disabled"
      />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Readonly</h3>
      <URadioGroup
        :model-value="'a'"
        :options="options"
        direction="horizontal"
        readonly
        aria-label="Readonly"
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
