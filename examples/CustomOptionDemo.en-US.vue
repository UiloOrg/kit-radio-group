<script setup lang="ts">
import { ref } from 'vue';

import { URadioGroup } from '@uilo/kit-radio-group';

const value = ref('team');
const options = [
  { label: 'Personal', value: 'personal' },
  { label: 'Team', value: 'team' },
  { label: 'Enterprise', value: 'enterprise' },
];
</script>

<template>
  <div class="demo">
    <URadioGroup v-model="value" :options="options" direction="vertical" aria-label="Plan">
      <template #option="{ option, checked }">
        <span class="demo-option">
          <span class="demo-option__label">{{ option.label }}</span>
          <span v-if="option.value === 'team'" class="demo-option__badge">Recommended</span>
          <span v-if="checked" class="demo-option__state">Selected</span>
        </span>
      </template>
    </URadioGroup>
    <p class="demo-value">Current value: {{ value }}</p>
  </div>
</template>

<style scoped>
.demo {
  display: grid;
  justify-items: start;
  gap: var(--uilo-space-2);
}

.demo-option {
  display: inline-flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--uilo-space-2);
}

.demo-option__label {
  font-weight: var(--uilo-font-weight-medium);
}

.demo-option__badge {
  padding: 0 var(--uilo-space-1);
  border-radius: var(--uilo-radius-full);
  background: var(--uilo-color-action-subtle);
  color: var(--uilo-color-action-primary);
  font-size: var(--uilo-font-size-12);
}

.demo-option__state,
.demo-value {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-12);
}
</style>
