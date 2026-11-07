/** 单选项。 */
export interface RadioOption {
  /** 可见标签。 */
  label: string;
  /** 选项值。 */
  value: string | number;
  /**
   * 是否禁用。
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
