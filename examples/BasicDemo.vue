<script setup lang="ts">
import { ref } from 'vue';

import { URadioGroup } from '@uilo/kit-radio-group';

const horizontal = ref('email');
const vertical = ref('comfortable');
const message = ref('');
const options = [
  { label: '邮件', value: 'email' },
  { label: '短信', value: 'sms' },
  { label: '站内信', value: 'inbox' },
];
const spacingOptions = [
  { label: '紧凑', value: 'compact' },
  { label: '舒适', value: 'comfortable' },
  { label: '宽松', value: 'spacious' },
];
</script>

<template>
  <div class="demo">
    <section class="demo-item">
      <h3 id="radio-group-label" class="demo-item__title">横排</h3>
      <URadioGroup
        id="radio-group-basic"
        v-model="horizontal"
        name="notification"
        :options="options"
        direction="horizontal"
        required
        aria-labelledby="radio-group-label"
        @change="message = `已选择：${$event}`"
      />
      <p class="demo-value">当前值：{{ horizontal }}；{{ message || '尚未触发 change' }}</p>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">纵排</h3>
      <URadioGroup
        v-model="vertical"
        :options="spacingOptions"
        direction="vertical"
        aria-label="间距"
      />
    </section>
  </div>
</template>

<style scoped>
.demo {
  display: grid;
  gap: var(--uilo-space-6);
}

.demo-item {
  display: grid;
  justify-items: start;
  gap: var(--uilo-space-2);
  min-width: 0;
}

.demo-item__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}

.demo-value {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-12);
}
</style>
