<script setup lang="ts">
import { ref } from 'vue';

import { URadioGroup } from '@uilo/kit-radio-group';

const value = ref('a');
const options = [
  { label: 'Option A', value: 'a' },
  { label: 'Option B', value: 'b' },
];
</script>

<template>
  <URadioGroup v-model="value" :options="options" />
</template>
