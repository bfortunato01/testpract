import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://automationexercise.com/');
  await page.getByRole('link', { name: ' Products' }).click();
  await page.locator('.product-overlay').first().click();
  await page.getByRole('link', { name: ' View Product' }).first().click();
});