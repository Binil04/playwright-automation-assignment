import { test, expect } from '@playwright/test';

test('Open Contact Page', async ({ page }) => {
  await page.goto('https://automationexercise.com/contact_us');
  await expect(page).toHaveURL(/contact_us/);
});

test('Verify Contact Form Visible', async ({ page }) => {
  await page.goto('https://automationexercise.com/contact_us');
  await expect(
  page.getByPlaceholder('Name')
).toBeVisible();
});

test('Verify Email Field Visible', async ({ page }) => {
  await page.goto('https://automationexercise.com/contact_us');
  await expect(page.locator('input[name="email"]')).toBeVisible();
});