<script setup lang="ts">
import { ref } from 'vue';

import { URadioGroup } from '@uilo/kit-radio-group';

const small = ref('a');
const medium = ref('a');
const large = ref('a');
const options = [
  { label: 'Option A', value: 'a' },
  { label: 'Option B', value: 'b' },
];
</script>

<template>
  <div class="demo">
    <URadioGroup
      v-model="small"
      :options="options"
      size="sm"
      direction="horizontal"
      aria-label="Small"
    />
    <URadioGroup
      v-model="medium"
      :options="options"
      size="md"
      direction="horizontal"
      aria-label="Default"
    />
    <URadioGroup
      v-model="large"
      :options="options"
      size="lg"
      direction="horizontal"
      aria-label="Large"
    />
  </div>
</template>

<style scoped>
.demo {
  display: grid;
  justify-items: start;
  gap: var(--uilo-space-4);
}
</style>
