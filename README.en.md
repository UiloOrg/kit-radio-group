# URadioGroup Radio Group

> Auto-generated. Edit TSDoc in `src/*.types.ts` or `src/meta.ts`, then run `pnpm docs:gen`.

A group of mutually exclusive radio options.

- Category：Form
- Since：0.1.0
- Docs：[radio-group](../../../docs/en/components/radio-group.md)

## Install

```bash
pnpm add @uilo/kit-radio-group
```

Import styles：

```ts
import '@uilo/kit-radio-group/style.css';
```

## Usage

```vue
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
```

## API

### Props

| Prop          | Type            | Default     | Description       |
| ------------- | --------------- | ----------- | ----------------- |
| `modelValue?` | `string         | number`     | `—`               | Current value.    |
| `options?`    | `RadioOption[]` | `—`         | Option list.      |
| `direction?`  | `'horizontal'   | 'vertical'` | `'vertical'`      | Layout direction. |
| `disabled?`   | `boolean`       | `false`     | Whether disabled. |
| `name?`       | `string`        | `—`         | Native name.      |

### Events

| Event               | Payload         | Description |
| ------------------- | --------------- | ----------- |
| `update:modelValue` | `[value: string | number]`    | Emitted when selected.           |
| `change`            | `[value: string | number]`    | Emitted after selection changes. |

## Examples

- `BasicDemo.en-US.vue`: Basic usage
