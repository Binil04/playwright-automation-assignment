import { test, expect } from '@playwright/test';

test('Open Products Page', async ({ page }) => {
  await page.goto('https://automationexercise.com/products');
  await expect(page).toHaveURL(/products/);
});

test('Verify Products List Visible', async ({ page }) => {
  await page.goto('https://automationexercise.com/products');
  await expect(page.locator('.features_items')).toBeVisible();
});

test('View Product Details', async ({ page }) => {

  await page.goto('https://automationexercise.com/products');

  const consent = page.getByRole('button', { name: 'Consent' });

  if (await consent.isVisible()) {
    await consent.click();
  }

  await page.locator('a[href*="product_details"]').first().click();

  await expect(page).toHaveURL(/product_details/);

});