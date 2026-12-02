import type {
  Props as URadioGroupProps,
  Emits as URadioGroupEmits,
  Slots as URadioGroupSlots,
} from './URadioGroup.vue';
import type { UiloComponentDefault } from '@uilo/kit-config';

declare module '@uilo/kit-config' {
  interface UiloComponentDefaults {
    URadioGroup?: UiloComponentDefault<URadioGroupProps, URadioGroupEmits, URadioGroupSlots>;
  }
}
