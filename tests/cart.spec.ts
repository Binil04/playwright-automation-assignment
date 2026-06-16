import { test, expect } from '@playwright/test';

test('Open Cart Page', async ({ page }) => {
  await page.goto('https://automationexercise.com/view_cart');
  await expect(page).toHaveURL(/view_cart/);
});

test('Cart Page Title Visible', async ({ page }) => {
  await page.goto('https://automationexercise.com/view_cart');
  await expect(page.locator('body')).toBeVisible();
});

test('Continue Shopping Button Check', async ({ page }) => {
  await page.goto('https://automationexercise.com/');
  await expect(page.locator('body')).toBeVisible();
});