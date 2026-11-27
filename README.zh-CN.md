# URadioGroup 单选组

[English](https://github.com/UiloOrg/kit-radio-group/blob/main/README.md) | 简体中文

> 自动生成，请修改组件 `<script>` 块的 TSDoc、`src/i18n/*.json` 文案或 `package.json` 的 `uilo` 后运行 `pnpm docs:gen`。

一组互斥的单选项。

- 分类：表单
- 起始版本：0.1.0
- 仓库：[UiloOrg/kit-radio-group](https://github.com/UiloOrg/kit-radio-group)
- 文档：[uilo.dev/zh-CN/components/radio-group](https://uilo.dev/zh-CN/components/radio-group)

## 安装

```bash
pnpm add @uilo/kit-radio-group
```

## 使用

```ts
import { URadioGroup } from '@uilo/kit-radio-group';
```

## 示例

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
      <h3 class="demo-item__title">横排</h3>
      <URadioGroup v-model="horizontal" direction="horizontal" :options="options" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">纵排</h3>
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

## API

### 属性

| 属性          | 类型                         | 默认值       | 说明           |
| ------------- | ---------------------------- | ------------ | -------------- |
| `modelValue?` | `string \| number`           | `—`          | 当前选中值。   |
| `options?`    | `RadioOption[]`              | `—`          | 选项列表。     |
| `direction?`  | `'horizontal' \| 'vertical'` | `'vertical'` | 排列方向。     |
| `disabled?`   | `boolean`                    | `false`      | 是否整体禁用。 |
| `name?`       | `string`                     | `—`          | 原生 name。    |

### 事件

| 事件                | 参数                        | 说明               |
| ------------------- | --------------------------- | ------------------ |
| `update:modelValue` | `[value: string \| number]` | 选中值变化。       |
| `change`            | `[value: string \| number]` | 选中值变化后触发。 |

### 类型定义

#### `RadioOption`

单选项。

| 字段        | 类型               | 默认值  | 说明       |
| ----------- | ------------------ | ------- | ---------- |
| `label`     | `string`           | `—`     | 可见标签。 |
| `value`     | `string \| number` | `—`     | 选项值。   |
| `disabled?` | `boolean`          | `false` | 是否禁用。 |
