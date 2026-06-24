import { test, expect } from '@playwright/test';
 
test('CA1 - View List of Products', async ({ page }) => {
  await page.goto('https://automationexercise.com/products');
  await expect(page.getByRole('heading', { name: 'All Products' })).toBeVisible();
});
console.log('Test executed successfully');
test('CA2 - View Product Basic Information', async ({ page }) => {
  await page.goto('https://automationexercise.com/products');
  await expect(page.locator('body')).toContainText('Blue Top');
});
 
test('CA3 - View Product Information', async ({ page }) => {
  await page.goto('https://automationexercise.com/products');
  await page.getByRole('link', { name: ' View Product' }).first().click();
  await expect(page.getByText('Blue Top Category: Women >')).toBeVisible();
});