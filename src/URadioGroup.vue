<script setup lang="ts">
import { computed } from 'vue';

import type { Emits, Props, RadioOption } from './radio-group.types';

const props = withDefaults(defineProps<Props>(), {
  options: () => [],
  direction: 'vertical',
  disabled: false,
});
const emit = defineEmits<Emits>();

const items = computed(() => props.options);

const select = (option: RadioOption): void => {
  if (props.disabled || option.disabled || option.value === props.modelValue) return;
  emit('update:modelValue', option.value);
  emit('change', option.value);
};
</script>

<template>
  <div class="u-radio-group" :class="`u-radio-group--${direction}`" role="radiogroup">
    <label
      v-for="option in items"
      :key="option.value"
      class="u-radio-group__item"
      :class="{ 'is-disabled': disabled || option.disabled }"
    >
      <input
        class="u-radio-group__input"
        type="radio"
        :name="name"
        :value="String(option.value)"
        :checked="option.value === modelValue"
        :disabled="disabled || option.disabled"
        @change="select(option)"
      />
      <span class="u-radio-group__dot" aria-hidden="true" />
      <span>{{ option.label }}</span>
    </label>
  </div>
</template>

<style scoped>
.u-radio-group {
  display: flex;
  gap: var(--uilo-space-3);
}

.u-radio-group--vertical {
  flex-direction: column;
}

.u-radio-group--horizontal {
  flex-direction: row;
  flex-wrap: wrap;
}

.u-radio-group__item {
  display: inline-flex;
  align-items: center;
  gap: var(--uilo-space-2);
  color: var(--uilo-color-text-primary);
  cursor: pointer;
}

.u-radio-group__item.is-disabled {
  color: var(--uilo-color-text-disabled);
  cursor: not-allowed;
}

.u-radio-group__input {
  position: absolute;
  width: 1px;
  height: 1px;
  opacity: 0;
}

.u-radio-group__dot {
  display: inline-flex;
  width: 16px;
  height: 16px;
  border: 1px solid var(--uilo-color-border-default);
  border-radius: var(--uilo-radius-full);
  background: var(--uilo-color-bg-surface);
}

.u-radio-group__input:checked + .u-radio-group__dot {
  border-color: var(--uilo-color-action-primary);
  box-shadow: inset 0 0 0 4px var(--uilo-color-action-primary);
}

.u-radio-group__input:focus-visible + .u-radio-group__dot {
  outline: var(--uilo-focus-ring-width) solid var(--uilo-color-focus-ring);
  outline-offset: var(--uilo-focus-ring-offset);
}
</style>
