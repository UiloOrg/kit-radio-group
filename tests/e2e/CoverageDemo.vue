<script setup lang="ts">
import { ref } from 'vue';

import { URadioGroup, type RadioGroupValue } from '@uilo/kit-radio-group';

const value = ref<RadioGroupValue>('b');
const group = ref<InstanceType<typeof URadioGroup> | null>(null);
const options = [
  { label: '覆盖 A', value: 'a' },
  { label: '覆盖 B', value: 'b' },
  { label: '覆盖 C', value: 'c' },
];

const focusGroup = (): void => {
  group.value?.focus();
};

const blurGroup = (): void => {
  group.value?.blur();
};
</script>

<template>
  <div class="demo">
    <URadioGroup
      id="coverage-radio"
      ref="group"
      v-model="value"
      :options="options"
      aria-label="覆盖单选组"
    />
    <button id="coverage-focus" type="button" @click="focusGroup">聚焦单选组</button>
    <button id="coverage-blur" type="button" @click="blurGroup">单选组失焦</button>
  </div>
</template>
