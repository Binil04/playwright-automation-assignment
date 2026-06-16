import { test, expect } from '@playwright/test';

async function acceptCookies(page) {
  const consentButton =
    page.getByRole('button', { name: 'Consent' });

  if (await consentButton.isVisible()) {
    await consentButton.click();
  }
}

test('Navigate to Home Page', async ({ page }) => {
  await page.goto('https://automationexercise.com/');
  await acceptCookies(page);
  await expect(page).toHaveTitle(/Automation Exercise/);
});

test('Navigate to Products Page', async ({ page }) => {
  await page.goto('https://automationexercise.com/');
  await acceptCookies(page);
  await page.getByRole('link', { name: /Products/i }).click();
  await expect(page).toHaveURL(/products/);
});

test('Navigate to Login Page', async ({ page }) => {
  await page.goto('https://automationexercise.com/');
  await acceptCookies(page);
  await page.getByRole('link', { name: /Signup \/ Login/i }).click();
  await expect(page).toHaveURL(/login/);
});

test('Navigate to Contact Us Page', async ({ page }) => {
  await page.goto('https://automationexercise.com/');
  await acceptCookies(page);
  await page.getByRole('link', { name: /Contact us/i }).click();
  await expect(page).toHaveURL(/contact_us/);
});