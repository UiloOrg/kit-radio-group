import { expect, test, type Locator } from '@playwright/test';
import { captureStep } from '@uilo/test-utils/playwright';

const item = (scope: Locator, label: string): Locator =>
  scope
    .locator('.u-radio-group__item')
    .filter({ has: scope.page().locator(`.u-radio-group__label:text-is("${label}")`) });

test('radio-group：选择、键盘、状态、尺寸、外观与自定义选项', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/');
  await expect(page.locator('#app > *')).not.toHaveCount(0);
  await captureStep(page, testInfo, '01-entry');

  const basic = page.locator('#app');
  const sms = item(basic, '短信');
  await sms.click();
  await expect(sms.locator('input')).toBeChecked();
  await expect(basic.locator('.demo-value')).toContainText('当前值：sms');
  await expect(basic.locator('.demo-value')).toContainText('已选择：sms');
  await captureStep(page, testInfo, '02-basic');

  await sms.locator('input').focus();
  await page.keyboard.press('ArrowDown');
  const inbox = item(basic, '站内信');
  await expect(inbox.locator('input')).toBeChecked();
  await expect(basic.locator('.demo-value')).toContainText('当前值：inbox');
  await captureStep(page, testInfo, '03-keyboard');

  const controlled = page.locator('#controlled .u-radio-group').nth(0);
  const yearly = item(controlled, '按年');
  await yearly.click();
  await expect(yearly.locator('input')).toBeChecked();
  const uncontrolled = page.locator('#controlled .u-radio-group').nth(1);
  const lifetime = item(uncontrolled, '一次性');
  await lifetime.click();
  await expect(lifetime.locator('input')).toBeChecked();
  await captureStep(page, testInfo, '04-controlled');

  const states = page.locator('#states');
  const groups = states.locator('.u-radio-group');
  await expect(groups.nth(0).locator('input:disabled')).toHaveCount(3);
  const partiallyDisabled = groups.nth(1);
  await expect(item(partiallyDisabled, '不可用').locator('input')).toBeDisabled();
  await expect(item(partiallyDisabled, '可用').locator('input')).toBeChecked();
  await item(partiallyDisabled, '可用 B').click();
  await expect(item(partiallyDisabled, '可用 B').locator('input')).toBeChecked();

  const readonly = groups.nth(2);
  const readonlyA = item(readonly, '选项 A');
  const readonlyB = item(readonly, '选项 B');
  await readonlyB.click();
  await expect(readonlyA.locator('input')).toBeChecked();
  await expect(readonlyB.locator('input')).not.toBeChecked();
  await readonlyA.locator('input').focus();
  await page.keyboard.press('ArrowDown');
  expect(await readonlyB.locator('input').evaluate((el) => document.activeElement === el)).toBe(
    true,
  );
  await expect(readonlyA.locator('input')).toBeChecked();
  await captureStep(page, testInfo, '05-states');

  const sizes = page.locator('#sizes');
  await expect(sizes.locator('.u-radio-group--sm')).toHaveCount(1);
  await expect(sizes.locator('.u-radio-group--md')).toHaveCount(1);
  await expect(sizes.locator('.u-radio-group--lg')).toHaveCount(1);
  await captureStep(page, testInfo, '06-sizes');

  const variants = page.locator('#variants');
  const buttonGroup = variants.locator('.u-radio-group--button');
  const buttonB = item(buttonGroup, '选项 B');
  await buttonB.click();
  await expect(buttonB.locator('input')).toBeChecked();
  await expect(item(buttonGroup, '选项 C').locator('input')).toBeDisabled();
  await captureStep(page, testInfo, '07-variants');

  const custom = page.locator('#custom');
  await expect(custom.getByText('推荐', { exact: true })).toBeVisible();
  const enterprise = custom.locator('.u-radio-group__item').filter({ hasText: '企业版' });
  await enterprise.click();
  await expect(enterprise.locator('input')).toBeChecked();
  await expect(custom.locator('.demo-value')).toContainText('当前值：enterprise');
  await captureStep(page, testInfo, '08-custom');

  expect(errors).toEqual([]);
});

test('radio-group：只读 Home/End 与实例 focus/blur', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/');
  await expect(page.locator('#app > *')).not.toHaveCount(0);

  const readonly = page.locator('#states .u-radio-group').nth(2);
  const inputs = readonly.locator('input');
  await inputs.nth(0).focus();
  await page.keyboard.press('End');
  await expect(inputs.nth(2)).toBeFocused();
  await page.keyboard.press('Home');
  await expect(inputs.nth(0)).toBeFocused();
  await page.keyboard.press('Space');
  await expect(inputs.nth(0)).toBeChecked();
  await captureStep(page, testInfo, '09-readonly-home-end', { selector: '#states' });

  const coverage = page.locator('#coverage');
  const coverageInputs = coverage.locator('#coverage-radio input');
  await coverage.locator('#coverage-focus').click();
  await expect(coverageInputs.nth(1)).toBeFocused();
  await expect(coverageInputs.nth(1)).toBeChecked();
  await captureStep(page, testInfo, '10-focus-expose', { selector: '#coverage' });
  await coverage.locator('#coverage-blur').click();
  await expect(coverageInputs.nth(1)).not.toBeFocused();

  expect(errors).toEqual([]);
});
