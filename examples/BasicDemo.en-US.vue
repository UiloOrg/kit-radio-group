<script setup lang="ts">
import { ref } from 'vue';

import { URadioGroup } from '@uilo/kit-radio-group';

const horizontal = ref('email');
const vertical = ref('comfortable');
const message = ref('');
const options = [
  { label: 'Email', value: 'email' },
  { label: 'SMS', value: 'sms' },
  { label: 'Inbox', value: 'inbox' },
];
const spacingOptions = [
  { label: 'Compact', value: 'compact' },
  { label: 'Comfortable', value: 'comfortable' },
  { label: 'Spacious', value: 'spacious' },
];
</script>

<template>
  <div class="demo">
    <section class="demo-item">
      <h3 id="radio-group-label" class="demo-item__title">Horizontal</h3>
      <URadioGroup
        id="radio-group-basic"
        v-model="horizontal"
        name="notification"
        :options="options"
        direction="horizontal"
        required
        aria-labelledby="radio-group-label"
        @change="message = `Selected: ${$event}`"
      />
      <p class="demo-value">
        Current value: {{ horizontal }}; {{ message || 'change not fired yet' }}
      </p>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Vertical</h3>
      <URadioGroup
        v-model="vertical"
        :options="spacingOptions"
        direction="vertical"
        aria-label="Spacing"
      />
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
