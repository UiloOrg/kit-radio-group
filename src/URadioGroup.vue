<script lang="ts">
let radioGroupInstance = 0;
const nextGroupInstance = (): number => (radioGroupInstance += 1);

/**
 * 单选项值。
 * @en Radio group value.
 */
export type RadioGroupValue = string | number | boolean;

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
  value: RadioGroupValue;
  /**
   * 是否禁用。
   * @en Whether disabled.
   * @default false
   */
  disabled?: boolean;
}

/** 单选组属性。 */
export interface Props {
  /**
   * 当前选中值；传入时受控。
   * @en Current selected value; controlled when provided.
   */
  modelValue?: RadioGroupValue;
  /**
   * 非受控时的初始选中值。
   * @en Initial selected value when uncontrolled.
   */
  defaultValue?: RadioGroupValue;
  /**
   * 选项列表。
   * @en Option list.
   */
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
  /**
   * 是否只读；可聚焦但不可更改。
   * @default false
   */
  readonly?: boolean;
  /**
   * 原生 required。
   * @default false
   */
  required?: boolean;
  /**
   * 原生 name；未传时自动生成，保证同组键盘行为。
   * @en Native name; generated automatically when omitted so the group keeps native keyboard behavior.
   */
  name?: string;
  /**
   * 根元素 id。
   * @en Root element id.
   */
  id?: string;
  /**
   * 可访问名称；无可见分组标题时使用。
   * @en Accessible name used when there is no visible group heading.
   */
  ariaLabel?: string;
  /**
   * 关联可见分组标题的 id。
   * @en Id of the visible group heading.
   */
  ariaLabelledby?: string;
  /**
   * 尺寸。
   * @default 'md'
   */
  size?: 'sm' | 'md' | 'lg';
  /**
   * 外观；按钮样式适合紧凑的互斥选择。
   * @default 'default'
   * @en Appearance; the button style suits compact exclusive choices.
   */
  variant?: 'default' | 'button';
}

/** 单选组事件。 */
export interface Emits {
  /** 选中值变化。 */
  'update:modelValue': [value: RadioGroupValue];
  /** 选中值变化后触发。 */
  change: [value: RadioGroupValue];
}

/** 单选组插槽。 */
export interface Slots {
  /** 自定义选项内容。 */
  option: (props: { option: RadioOption; index: number; checked: boolean }) => unknown;
}

/** 单选组实例。 */
export interface Expose {
  /**
   * 根元素。
   * @en Root element.
   */
  root: HTMLElement | null;
  /**
   * 聚焦当前选中项；没有选中项时聚焦第一个可用项。
   * @en Focus the selected option, or the first enabled option when nothing is selected.
   */
  focus: () => void;
  /**
   * 失焦。
   * @en Blur the focused input.
   */
  blur: () => void;
}
</script>

<script setup lang="ts">
import { useComponentProps, useComponentSize } from '@uilo/kit-config';
import { computed, nextTick, ref, useId } from 'vue';

const rawProps = withDefaults(defineProps<Props>(), {
  modelValue: undefined,
  defaultValue: undefined,
  options: () => [],
  direction: 'vertical',
  disabled: false,
  readonly: false,
  required: false,
  name: '',
  id: undefined,
  ariaLabel: '',
  ariaLabelledby: '',
  size: 'md',
  variant: 'default',
});
const emit = defineEmits<Emits>();
const props = useComponentProps('URadioGroup', rawProps);
const resolvedSize = useComponentSize(props, ['sm', 'md', 'lg'], 'URadioGroup');
defineSlots<Slots>();

const root = ref<HTMLElement>();
const uid = useId();
const instance = nextGroupInstance();
const groupName = computed(() => props.name || `u-radio-group-${uid}-${instance}`);
const innerValue = ref<RadioGroupValue | undefined>(props.defaultValue);
const value = computed(() =>
  props.modelValue === undefined ? innerValue.value : props.modelValue,
);

const isChecked = (option: RadioOption): boolean => option.value === value.value;

const inputElements = (): HTMLInputElement[] =>
  Array.from(root.value?.querySelectorAll<HTMLInputElement>('input[type="radio"]') ?? []);

const syncInputs = (): void => {
  const inputs = inputElements();
  props.options.forEach((option, index) => {
    if (inputs[index]) inputs[index].checked = isChecked(option);
  });
};

const select = (option: RadioOption): void => {
  if (props.disabled || props.readonly || option.disabled || isChecked(option)) {
    syncInputs();
    return;
  }
  if (props.modelValue === undefined) innerValue.value = option.value;
  emit('update:modelValue', option.value);
  emit('change', option.value);
  void nextTick(syncInputs);
};

const focus = (): void => {
  const checkedIndex = props.options.findIndex(
    (option) => !props.disabled && !option.disabled && isChecked(option),
  );
  const firstEnabled = props.options.findIndex((option) => !props.disabled && !option.disabled);
  const target = inputElements()[checkedIndex >= 0 ? checkedIndex : firstEnabled];
  target?.focus();
};

const blur = (): void => {
  root.value?.querySelector<HTMLInputElement>('input:focus')?.blur();
};

const nextEnabledIndex = (from: number, step: 1 | -1): number => {
  const count = props.options.length;
  for (let offset = 1; offset < count; offset += 1) {
    const index = (from + step * offset + count) % count;
    if (!props.disabled && !props.options[index]?.disabled) return index;
  }
  return from;
};

const edgeEnabledIndex = (fromEnd: boolean): number => {
  const indexes = props.options
    .map((option, index) => ({ option, index }))
    .filter(({ option }) => !props.disabled && !option.disabled)
    .map(({ index }) => index);
  return fromEnd ? (indexes.at(-1) ?? -1) : (indexes[0] ?? -1);
};

const focusIndex = (index: number): void => {
  if (index >= 0) inputElements()[index]?.focus();
};

const isArrowKey = (key: string): boolean =>
  ['ArrowDown', 'ArrowRight', 'ArrowUp', 'ArrowLeft'].includes(key);

const readonlyTarget = (key: string, index: number): number | null => {
  if (key === 'Home') return edgeEnabledIndex(false);
  if (key === 'End') return edgeEnabledIndex(true);
  if (!isArrowKey(key)) return null;
  const next = key === 'ArrowDown' || key === 'ArrowRight';
  const target = nextEnabledIndex(index, next ? 1 : -1);
  return target === index ? null : target;
};

const onItemKeydown = (event: KeyboardEvent, index: number): void => {
  if (!props.readonly || event.altKey || event.ctrlKey || event.metaKey) return;
  if (event.key === ' ') {
    event.preventDefault();
    return;
  }
  const target = readonlyTarget(event.key, index);
  if (target === null) return;
  event.preventDefault();
  focusIndex(target);
};

defineExpose({ root, focus, blur });
</script>

<template>
  <div
    :id="id"
    ref="root"
    class="u-radio-group"
    :class="[
      `u-radio-group--${direction}`,
      `u-radio-group--${resolvedSize}`,
      `u-radio-group--${variant}`,
      { 'is-disabled': disabled, 'is-readonly': readonly },
    ]"
    role="radiogroup"
    :aria-label="ariaLabel || undefined"
    :aria-labelledby="ariaLabelledby || undefined"
    :aria-required="required ? 'true' : undefined"
    :aria-disabled="disabled ? 'true' : undefined"
    :aria-readonly="readonly ? 'true' : undefined"
    :aria-orientation="direction"
  >
    <label
      v-for="(option, index) in options"
      :key="`${typeof option.value}-${String(option.value)}`"
      class="u-radio-group__item"
      :class="{
        'is-checked': isChecked(option),
        'is-disabled': disabled || option.disabled,
        'is-readonly': readonly,
      }"
      @keydown="onItemKeydown($event, index)"
    >
      <input
        class="u-radio-group__input"
        type="radio"
        :name="groupName"
        :value="String(option.value)"
        :checked="isChecked(option)"
        :disabled="disabled || option.disabled"
        :required="required"
        @change="select(option)"
      />
      <span v-if="variant === 'default'" class="u-radio-group__dot" aria-hidden="true" />
      <span class="u-radio-group__label">
        <slot name="option" :option="option" :index="index" :checked="isChecked(option)">
          {{ option.label }}
        </slot>
      </span>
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
  position: relative;
  display: inline-flex;
  align-items: center;
  min-height: var(--uilo-control-height-md);
  gap: var(--uilo-space-2);
  color: var(--uilo-color-text-primary);
  font-family: var(--uilo-font-sans);
  font-size: var(--uilo-font-size-13);
  line-height: var(--uilo-line-height-body);
  cursor: pointer;
}

.u-radio-group__item.is-disabled {
  color: var(--uilo-color-text-muted);
  cursor: not-allowed;
}

.u-radio-group__item.is-readonly {
  cursor: default;
}

.u-radio-group--sm .u-radio-group__item {
  min-height: var(--uilo-control-height-sm);
  gap: var(--uilo-space-1);
  font-size: var(--uilo-font-size-12);
}

.u-radio-group--lg .u-radio-group__item {
  min-height: var(--uilo-control-height-lg);
  font-size: var(--uilo-font-size-14);
}

.u-radio-group__input {
  position: absolute;
  width: var(--uilo-size-1);
  height: var(--uilo-size-1);
  overflow: hidden;
  clip-path: inset(50%);
}

.u-radio-group__dot {
  --radio-accent: var(--uilo-color-action-primary);
  --radio-ring: inset 0 0 0 var(--uilo-size-4) var(--radio-accent);

  display: inline-flex;
  flex-shrink: 0;
  width: var(--uilo-size-16);
  height: var(--uilo-size-16);
  border: var(--uilo-border-width-hairline) solid var(--uilo-color-border-input);
  border-radius: var(--uilo-radius-full);
  background: var(--uilo-color-bg-surface);
  transition:
    border-color var(--uilo-duration-fast) var(--uilo-ease-out),
    box-shadow var(--uilo-duration-fast) var(--uilo-ease-out);
}

.u-radio-group--sm .u-radio-group__dot {
  width: var(--uilo-size-14);
  height: var(--uilo-size-14);
}

.u-radio-group--lg .u-radio-group__dot {
  width: var(--uilo-size-20);
  height: var(--uilo-size-20);
}

.u-radio-group__input:focus-visible + .u-radio-group__dot {
  outline: var(--uilo-focus-ring-width) solid var(--uilo-color-focus-ring);
  outline-offset: var(--uilo-focus-ring-offset);
}

.u-radio-group__item:where(:not(.is-disabled, .is-readonly)):hover .u-radio-group__dot {
  border-color: var(--uilo-color-border-strong);
}

.u-radio-group__item:where(:not(.is-disabled, .is-readonly)):active .u-radio-group__dot {
  border-color: var(--uilo-color-border-strong);
  background: var(--uilo-color-bg-subtle);
}

.u-radio-group__item.is-checked .u-radio-group__dot {
  border-color: var(--radio-accent);
  box-shadow: var(--radio-ring);
}

.u-radio-group__item:where(.is-checked):where(:not(.is-disabled, .is-readonly)):hover
  .u-radio-group__dot {
  --radio-accent: var(--uilo-color-action-primary-hover);

  border-color: var(--radio-accent);
}

.u-radio-group__item:where(.is-checked):where(:not(.is-disabled, .is-readonly)):active
  .u-radio-group__dot {
  --radio-accent: var(--uilo-color-action-primary-pressed);

  background: var(--uilo-color-bg-surface);
}

.u-radio-group__item.is-disabled .u-radio-group__dot {
  --radio-accent: var(--uilo-color-text-muted);

  border-color: var(--uilo-color-border-default);
  background: var(--uilo-color-bg-subtle);
}

.u-radio-group--button {
  gap: var(--uilo-space-2);
}

.u-radio-group--button .u-radio-group__item {
  justify-content: center;
  gap: 0;
  padding: 0 var(--uilo-space-3);
  border: var(--uilo-border-width-hairline) solid var(--uilo-color-border-input);
  border-radius: var(--uilo-radius-sm);
  background: var(--uilo-color-bg-surface);
  font-weight: var(--uilo-font-weight-medium);
  transition:
    background-color var(--uilo-duration-fast) var(--uilo-ease-out),
    border-color var(--uilo-duration-fast) var(--uilo-ease-out),
    color var(--uilo-duration-fast) var(--uilo-ease-out);
}

.u-radio-group--button .u-radio-group__item:where(:not(.is-disabled, .is-readonly)):hover {
  border-color: var(--uilo-color-border-strong);
  background: var(--uilo-color-bg-subtle);
}

.u-radio-group--button .u-radio-group__item:where(:not(.is-disabled, .is-readonly)):active {
  border-color: var(--uilo-color-border-strong);
  background: var(--uilo-color-bg-subtle);
}

.u-radio-group--button .u-radio-group__item.is-checked {
  border-color: var(--uilo-color-action-primary);
  background: var(--uilo-color-action-primary);
  color: var(--uilo-color-action-primary-fg);
}

.u-radio-group--button
  .u-radio-group__item:where(.is-checked):where(:not(.is-disabled, .is-readonly)):hover {
  border-color: var(--uilo-color-action-primary-hover);
  background: var(--uilo-color-action-primary-hover);
}

.u-radio-group--button
  .u-radio-group__item:where(.is-checked):where(:not(.is-disabled, .is-readonly)):active {
  border-color: var(--uilo-color-action-primary-pressed);
  background: var(--uilo-color-action-primary-pressed);
}

.u-radio-group--button .u-radio-group__item.is-disabled {
  border-color: var(--uilo-color-border-default);
  background: var(--uilo-color-bg-subtle);
  color: var(--uilo-color-text-muted);
}

.u-radio-group--button .u-radio-group__item:has(:where(.u-radio-group__input:focus-visible)) {
  outline: var(--uilo-focus-ring-width) solid var(--uilo-color-focus-ring);
  outline-offset: var(--uilo-focus-ring-offset);
}
</style>
