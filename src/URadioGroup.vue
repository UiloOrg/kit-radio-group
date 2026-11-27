<script lang="ts">
/**
 * 单选项。
 * @en Radio option.
 */
export interface RadioOption {
  /**
   * 可见标签。
   * @en Visible label.
   */
  label: string;
  /**
   * 选项值。
   * @en Option value.
   */
  value: string | number;
  /**
   * 是否禁用。
   * @en Whether disabled.
   * @default false
   */
  disabled?: boolean;
}

/** 单选组属性。 */
export interface Props {
  /** 当前选中值。 */
  modelValue?: string | number;
  /** 选项列表。 */
  options?: RadioOption[];
  /**
   * 排列方向。
   * @default 'vertical'
   */
  direction?: 'horizontal' | 'vertical';
  /**
   * 是否整体禁用。
   * @default false
   */
  disabled?: boolean;
  /** 原生 name。 */
  name?: string;
}

/** 单选组事件。 */
export interface Emits {
  /** 选中值变化。 */
  'update:modelValue': [value: string | number];
  /** 选中值变化后触发。 */
  change: [value: string | number];
}
</script>

<script setup lang="ts">
import { computed } from 'vue';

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
  flex-flow: row wrap;
  gap: var(--uilo-space-6);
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
  box-shadow: var(--uilo-shadow-inset-ring);
}

.u-radio-group__input:focus-visible + .u-radio-group__dot {
  outline: var(--uilo-focus-ring-width) solid var(--uilo-color-focus-ring);
  outline-offset: var(--uilo-focus-ring-offset);
}
</style>
