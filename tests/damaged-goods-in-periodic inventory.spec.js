import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://sales.devsub.smartlifesys.online/login');
  await page.getByRole('textbox', { name: 'Company name Company name' }).fill('test_maram20');
  await page.getByRole('textbox', { name: 'Username' }).click();
  await page.getByRole('textbox', { name: 'Username' }).fill('test_maram20');
  await page.getByRole('textbox', { name: 'Password' }).click();
  await page.getByRole('textbox', { name: 'Password' }).fill('12345678');
  await page.getByRole('button', { name: 'Login' }).click();
  await page.locator('div').filter({ hasText: '!Dear Customer, In order to' }).first().click();
  await page.getByRole('link', { name: ' EN ' }).click();
  await page.getByRole('link', { name: 'Arabic' }).click();
  await page.getByRole('button', { name: 'موافق' }).click();
  await page.locator('#page-header').getByRole('link').filter({ hasText: /^$/ }).click();
  await page.locator('a').filter({ hasText: 'النظام المحاسبي' }).first().click();
  await page.getByRole('link', { name: 'شجرة الحسابات' }).click();
  await page.locator('#j1_304 > .jstree-icon.jstree-ocl').click();
  await page.locator('#j1_306 > .jstree-icon.jstree-ocl').click();
  await page.locator('#j1_312 > .jstree-icon.jstree-ocl').click();
  await page.getByText('النظام المحاسبي شجرة الحسابات الحسابات القيود اليومية سندات الصرف سندات القبض سن').click();
  await page.getByRole('link', { name: 'شجرة الحسابات' }).click();
  await page.locator('div').filter({ hasText: 'شجرة الحسابات بحث الفرع كل الفروع كل الفروع المعرض المعرض2 فرع3 فرع1 فرع1' }).nth(1).click();
  await page.getByRole('treeitem', { name: ' صافي المشتريات ' }).press('ArrowDown');
  await page.getByRole('treeitem', { name: ' صافي المبيعات ' }).press('ArrowDown');
  await page.locator('#j1_292 > .jstree-icon.jstree-ocl').click();
  await page.locator('#j1_280 > .jstree-icon.jstree-ocl').click();
  await page.getByRole('link', { name: 'الحسابات', exact: true }).click();
  await page.getByRole('textbox', { name: 'اسم الحساب' }).click();
  await page.getByRole('row', { name: 'الرصيد للسنة المالية (2026) الحساب الرئيسي نوع الحساب الفرع العملة الإجراءات' }).getByPlaceholder('اسم الحساب').fill('تالف');
});

