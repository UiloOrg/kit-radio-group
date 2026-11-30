<script setup lang="ts">
import { ref } from 'vue';

import { URadioGroup } from '@uilo/kit-radio-group';

const controlled = ref('monthly');
const uncontrolled = ref('yearly');
const options = [
  { label: 'Monthly', value: 'monthly' },
  { label: 'Yearly', value: 'yearly' },
  { label: 'Lifetime', value: 'lifetime' },
];
</script>

<template>
  <div class="demo">
    <section class="demo-item">
      <h3 class="demo-item__title">Controlled</h3>
      <URadioGroup
        v-model="controlled"
        :options="options"
        direction="horizontal"
        aria-label="Billing period (controlled)"
      />
      <p class="demo-value">Current value: {{ controlled }}</p>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Uncontrolled</h3>
      <URadioGroup
        :default-value="'yearly'"
        :options="options"
        direction="horizontal"
        aria-label="Billing period (uncontrolled)"
        @change="uncontrolled = String($event)"
      />
      <p class="demo-value">Current value: {{ uncontrolled }}</p>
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
