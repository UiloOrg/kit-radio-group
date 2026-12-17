import '../../../../commons/tokens/src/styles/tokens.css';
import { createApp } from 'vue';

import BasicDemo from '../../examples/BasicDemo.vue';
import ControlledDemo from '../../examples/ControlledDemo.vue';
import CustomOptionDemo from '../../examples/CustomOptionDemo.vue';
import SizesDemo from '../../examples/SizesDemo.vue';
import StatesDemo from '../../examples/StatesDemo.vue';
import VariantsDemo from '../../examples/VariantsDemo.vue';

import CoverageDemo from './CoverageDemo.vue';

createApp(BasicDemo).mount('#app');

for (const [id, component] of [
  ['controlled', ControlledDemo],
  ['states', StatesDemo],
  ['sizes', SizesDemo],
  ['variants', VariantsDemo],
  ['custom', CustomOptionDemo],
  ['coverage', CoverageDemo],
] as const) {
  const container = document.createElement('div');
  container.id = id;
  document.body.appendChild(container);
  createApp(component).mount(container);
}
