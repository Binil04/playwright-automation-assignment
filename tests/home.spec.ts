import { test, expect } from '@playwright/test';

test('Verify Home Page Title', async ({ page }) => {

  await page.goto('https://automationexercise.com/');

  await expect(page).toHaveTitle(/Automation Exercise/);

});