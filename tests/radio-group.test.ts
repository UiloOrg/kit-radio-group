import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';
import { h } from 'vue';

import { URadioGroup } from '../src';

const options = [
  { label: 'A', value: 'a' },
  { label: 'B', value: 'b' },
];

describe('URadioGroup', () => {
  it('渲染全部选项与分组语义', () => {
    const wrapper = mount(URadioGroup, {
      props: {
        options,
        modelValue: 'a',
        id: 'group',
        name: 'plan',
        required: true,
        ariaLabel: '套餐',
        direction: 'horizontal',
      },
    });
    expect(wrapper.findAll('input')).toHaveLength(2);
    expect(wrapper.attributes('role')).toBe('radiogroup');
    expect(wrapper.attributes('id')).toBe('group');
    expect(wrapper.attributes('aria-label')).toBe('套餐');
    expect(wrapper.attributes('aria-required')).toBe('true');
    expect(wrapper.attributes('aria-orientation')).toBe('horizontal');
    expect(wrapper.classes()).toContain('u-radio-group--horizontal');
    expect(wrapper.findAll('input')[0]!.attributes('name')).toBe('plan');
  });

  it('未传 name 时自动生成同名输入', () => {
    const wrapper = mount(URadioGroup, { props: { options } });
    const names = wrapper.findAll('input').map((input) => input.attributes('name'));
    expect(names[0]).toBeTruthy();
    expect(names[0]).toBe(names[1]);
  });

  it('多个实例自动生成互不相同的 name', () => {
    const first = mount(URadioGroup, { props: { options } });
    const second = mount(URadioGroup, { props: { options } });
    const firstName = first.find('input').attributes('name');
    const secondName = second.find('input').attributes('name');
    expect(firstName).toBeTruthy();
    expect(secondName).toBeTruthy();
    expect(firstName).not.toBe(secondName);
  });

  it('受控选择后回传值', async () => {
    const wrapper = mount(URadioGroup, { props: { options, modelValue: 'a' } });
    await wrapper.findAll('input')[1]!.setValue(true);
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual(['b']);
    expect(wrapper.emitted('change')?.[0]).toEqual(['b']);
  });

  it('非受控 defaultValue 与内部选中', async () => {
    const wrapper = mount(URadioGroup, { props: { options, defaultValue: 'a' } });
    expect(wrapper.findAll('input')[0]!.element.checked).toBe(true);

    await wrapper.findAll('input')[1]!.setValue(true);
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual(['b']);
    expect(wrapper.findAll('input')[1]!.element.checked).toBe(true);
    expect(wrapper.findAll('.u-radio-group__item')[1]!.classes()).toContain('is-checked');
  });

  it('整体禁用、单项禁用与只读都不回传', async () => {
    const groupDisabled = mount(URadioGroup, {
      props: { options, modelValue: 'a', disabled: true },
    });
    expect(groupDisabled.findAll('input')[0]!.attributes('disabled')).toBeDefined();
    await groupDisabled.findAll('input')[1]!.setValue(true);
    expect(groupDisabled.emitted('update:modelValue')).toBeUndefined();

    const optionDisabled = mount(URadioGroup, {
      props: { options: [options[0]!, { ...options[1]!, disabled: true }], modelValue: 'a' },
    });
    await optionDisabled.findAll('input')[1]!.setValue(true);
    expect(optionDisabled.emitted('update:modelValue')).toBeUndefined();

    const readonly = mount(URadioGroup, {
      props: { options, modelValue: 'a', readonly: true },
    });
    await readonly.findAll('input')[1]!.setValue(true);
    expect(readonly.emitted('update:modelValue')).toBeUndefined();
    expect(readonly.attributes('aria-readonly')).toBe('true');
    expect(readonly.findAll('input')[0]!.element.checked).toBe(true);
    expect(readonly.findAll('input')[1]!.element.checked).toBe(false);
  });

  it('只读时方向键只移动焦点', async () => {
    const wrapper = mount(URadioGroup, {
      props: { options, modelValue: 'a', readonly: true },
      attachTo: document.body,
    });
    const inputs = wrapper.findAll('input');
    (inputs[0]!.element as HTMLInputElement).focus();
    await inputs[0]!.trigger('keydown', { key: 'ArrowDown' });

    expect(document.activeElement).toBe(inputs[1]!.element);
    expect(wrapper.emitted('update:modelValue')).toBeUndefined();
    expect((inputs[0]!.element as HTMLInputElement).checked).toBe(true);
    wrapper.unmount();
  });

  it('尺寸、外观与 ARIA 关联', () => {
    const wrapper = mount(URadioGroup, {
      props: {
        options,
        size: 'lg',
        variant: 'button',
        ariaLabelledby: 'group-label',
        readonly: true,
      },
    });
    expect(wrapper.classes()).toContain('u-radio-group--lg');
    expect(wrapper.classes()).toContain('u-radio-group--button');
    expect(wrapper.classes()).toContain('is-readonly');
    expect(wrapper.attributes('aria-labelledby')).toBe('group-label');
    expect(wrapper.findAll('.u-radio-group__dot')).toHaveLength(0);
  });

  it('自定义选项插槽', () => {
    const wrapper = mount(URadioGroup, {
      props: { options, modelValue: 'a' },
      slots: {
        option: ({ option, checked }) =>
          h('span', { class: 'custom-option' }, `${option.label}-${checked ? 'on' : 'off'}`),
      },
    });
    const items = wrapper.findAll('.custom-option');
    expect(items[0]!.text()).toBe('A-on');
    expect(items[1]!.text()).toBe('B-off');
  });

  it('focus 定位到当前选中项', () => {
    const wrapper = mount(URadioGroup, {
      props: { options, modelValue: 'b' },
      attachTo: document.body,
    });
    const vm = wrapper.vm as unknown as { focus: () => void; blur: () => void };
    vm.focus();
    expect(document.activeElement).toBe(wrapper.findAll('input')[1]!.element);
    vm.blur();
    expect(document.activeElement).not.toBe(wrapper.findAll('input')[1]!.element);
    wrapper.unmount();
  });

  it('只读时 Home 与 End 聚焦首尾可用项并跳过禁用项', async () => {
    const mixed = [
      { label: 'A', value: 'a' },
      { label: 'B', value: 'b', disabled: true },
      { label: 'C', value: 'c' },
    ];
    const wrapper = mount(URadioGroup, {
      props: { options: mixed, modelValue: 'a', readonly: true },
      attachTo: document.body,
    });
    const inputs = wrapper.findAll('input');
    (inputs[0]!.element as HTMLInputElement).focus();
    await inputs[0]!.trigger('keydown', { key: 'End' });
    expect(document.activeElement).toBe(inputs[2]!.element);
    await inputs[2]!.trigger('keydown', { key: 'Home' });
    expect(document.activeElement).toBe(inputs[0]!.element);
    wrapper.unmount();
  });

  it('只读时无其他可用项则保持焦点，空格阻止默认行为', () => {
    const wrapper = mount(URadioGroup, {
      props: {
        options: [
          { label: 'A', value: 'a' },
          { label: 'B', value: 'b', disabled: true },
        ],
        modelValue: 'a',
        readonly: true,
      },
      attachTo: document.body,
    });
    const input = wrapper.findAll('input')[0]!;
    (input.element as HTMLInputElement).focus();
    input.element.dispatchEvent(
      new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true, cancelable: true }),
    );
    expect(document.activeElement).toBe(input.element);

    const space = new KeyboardEvent('keydown', { key: ' ', bubbles: true, cancelable: true });
    input.element.dispatchEvent(space);
    expect(space.defaultPrevented).toBe(true);
    expect(wrapper.emitted('update:modelValue')).toBeUndefined();
    wrapper.unmount();
  });
});
