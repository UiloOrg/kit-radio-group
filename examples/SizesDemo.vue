<script setup lang="ts">
import { ref } from 'vue';

import { URadioGroup } from '@uilo/kit-radio-group';

const small = ref('a');
const medium = ref('a');
const large = ref('a');
const options = [
  { label: '选项 A', value: 'a' },
  { label: '选项 B', value: 'b' },
];
</script>

<template>
  <div class="demo">
    <URadioGroup
      v-model="small"
      :options="options"
      size="sm"
      direction="horizontal"
      aria-label="小尺寸"
    />
    <URadioGroup
      v-model="medium"
      :options="options"
      size="md"
      direction="horizontal"
      aria-label="默认尺寸"
    />
    <URadioGroup
      v-model="large"
      :options="options"
      size="lg"
      direction="horizontal"
      aria-label="大尺寸"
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
