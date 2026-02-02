import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://demo.smarterp.top/login');
  await page.getByRole('textbox', { name: 'Company name Company name' }).fill('demo_maram1');
  await page.getByRole('textbox', { name: 'Username' }).click();
  await page.getByRole('textbox', { name: 'Username' }).fill('ismael');
  await page.getByRole('textbox', { name: 'Password' }).click();
  await page.getByRole('textbox', { name: 'Password' }).fill('12345678');
  await page.getByRole('button', { name: 'Login' }).click();
  await page.getByRole('button', { name: 'Ok' }).click();
  await page.getByRole('link').filter({ hasText: /^$/ }).click();
  await page.getByRole('link', { name: ' EN ' }).click();
  await page.getByRole('link', { name: 'Arabic' }).click();
  await page.locator('a').filter({ hasText: 'المبيعات' }).first().click();
  await page.locator('#products_mne a').filter({ hasText: 'المخزون' }).click();
  await page.getByRole('link', { name: 'قائمة الأصناف' }).click({
    button: 'right'
  });
  await page.locator('a').filter({ hasText: 'المبيعات' }).first().click();
  await page.getByRole('link', { name: 'قائمة المبيعات' }).click();
  await page.getByTitle('اضافة').click();
  await page.getByRole('textbox', { name: 'البحث عن المنتجات عبر الإسم / رقم الباركود' }).fill('m');
  await page.getByRole('link', { name: 'حبة(1)' }).click();
  await page.locator('#select2-drop-mask').click();
  await page.getByRole('link', { name: 'حبة(1)' }).click();
  await page.getByRole('option', { name: 'كرتون20(4)' }).click();
  await page.getByRole('link', { name: 'كرتون20(4)' }).click();
  await page.getByRole('option', { name: 'نص كرتون10(2)' }).click();
  await page.getByRole('button', { name: 'إتمام العملية' }).click();
  await page.getByRole('button', { name: 'موافق' }).click();
});