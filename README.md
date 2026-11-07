# URadioGroup 单选组

> 自动生成，请修改 `src/*.types.ts` 的 TSDoc 或 `src/meta.ts` 后运行 `pnpm docs:gen`。

一组互斥的单选项。

- 分类：表单
- 起始版本：0.1.0
- 文档：[radio-group](../../../docs/components/radio-group.md)

## 安装

```bash
pnpm add @uilo/kit-radio-group
```

按需引入样式：

```ts
import '@uilo/kit-radio-group/style.css';
```

## 使用

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { URadioGroup } from '@uilo/kit-radio-group';

const value = ref('a');
const options = [
  { label: '选项 A', value: 'a' },
  { label: '选项 B', value: 'b' },
];
</script>

<template>
  <URadioGroup v-model="value" :options="options" />
</template>
```

## API

### 属性

| 属性          | 类型            | 默认值      | 说明           |
| ------------- | --------------- | ----------- | -------------- |
| `modelValue?` | `string         | number`     | `—`            | 当前选中值。 |
| `options?`    | `RadioOption[]` | `—`         | 选项列表。     |
| `direction?`  | `'horizontal'   | 'vertical'` | `'vertical'`   | 排列方向。   |
| `disabled?`   | `boolean`       | `false`     | 是否整体禁用。 |
| `name?`       | `string`        | `—`         | 原生 name。    |

### 事件

| 事件                | 参数            | 说明     |
| ------------------- | --------------- | -------- |
| `update:modelValue` | `[value: string | number]` | 选中值变化。       |
| `change`            | `[value: string | number]` | 选中值变化后触发。 |

## 示例

- `BasicDemo.vue`：基础用法
