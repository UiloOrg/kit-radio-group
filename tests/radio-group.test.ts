import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';

import { URadioGroup } from '../src';

const options = [
  { label: 'A', value: 'a' },
  { label: 'B', value: 'b' },
];

describe('URadioGroup', () => {
  it('渲染全部选项', () => {
    const wrapper = mount(URadioGroup, { props: { options } });
    expect(wrapper.findAll('input')).toHaveLength(2);
  });

  it('选择后回传值', async () => {
    const wrapper = mount(URadioGroup, { props: { options, modelValue: 'a' } });
    await wrapper.findAll('input')[1]!.trigger('change');
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual(['b']);
  });
});
