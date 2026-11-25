# URadioGroup Radio Group

English | [简体中文](https://github.com/UiloOrg/kit-radio-group/blob/main/README.zh-CN.md)

> Auto-generated. Edit TSDoc in the component `<script>` block, copy in `src/i18n/*.json`, or `uilo` in `package.json`, then run `pnpm docs:gen`.

A group of mutually exclusive radio options.

- Category：Form
- Since：0.1.0
- Repository：[UiloOrg/kit-radio-group](https://github.com/UiloOrg/kit-radio-group)

## Install

```bash
pnpm add @uilo/kit-radio-group
```

## Usage

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { URadioGroup } from '@uilo/kit-radio-group';

const horizontal = ref('a');
const vertical = ref('a');
const options = [
  { label: '选项 A', value: 'a' },
  { label: '选项 B', value: 'b' },
];
</script>

<template>
  <div class="radio-group-demo">
    <section class="demo-item">
      <h3 class="demo-item__title">Horizontal</h3>
      <URadioGroup v-model="horizontal" direction="horizontal" :options="options" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Vertical</h3>
      <URadioGroup v-model="vertical" direction="vertical" :options="options" />
    </section>
  </div>
</template>

<style scoped>
.radio-group-demo {
  display: flex;
  flex-direction: column;
  gap: var(--uilo-space-6);
}

.demo-item {
  display: grid;
  justify-items: start;
  gap: var(--uilo-space-2);
}

.demo-item__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}
</style>
```

## Examples

- `BasicDemo.en-US.vue`: Basic usage

## API

### Props

| Prop          | Type                         | Default      | Description       |
| ------------- | ---------------------------- | ------------ | ----------------- |
| `modelValue?` | `string \| number`           | `—`          | Current value.    |
| `options?`    | `RadioOption[]`              | `—`          | Option list.      |
| `direction?`  | `'horizontal' \| 'vertical'` | `'vertical'` | Layout direction. |
| `disabled?`   | `boolean`                    | `false`      | Whether disabled. |
| `name?`       | `string`                     | `—`          | Native name.      |

### Events

| Event               | Payload                     | Description                      |
| ------------------- | --------------------------- | -------------------------------- |
| `update:modelValue` | `[value: string \| number]` | Emitted when selected.           |
| `change`            | `[value: string \| number]` | Emitted after selection changes. |

### Type definitions

#### `RadioOption`

单选项。

| Field       | Type               | Default | Description |
| ----------- | ------------------ | ------- | ----------- |
| `label`     | `string`           | `—`     | 可见标签。  |
| `value`     | `string \| number` | `—`     | 选项值。    |
| `disabled?` | `boolean`          | `false` | 是否禁用。  |
