import { test, expect } from '@playwright/test';
const users = {
  invalidUser: {
    email: 'wrong@test.com',
    password: 'wrong123'
  }
};

test('Open Login Page', async ({ page }) => {

    await page.goto('https://automationexercise.com/');

    const consentButton = page.getByRole('button', { name: 'Consent' });

    if (await consentButton.isVisible()) {
        await consentButton.click();
    }

    await page.getByRole('link', { name: /Signup \/ Login/i }).click();

    await expect(page).toHaveURL(/login/);

});

test('Invalid Login', async ({ page }) => {

    await page.goto('https://automationexercise.com/');

    const consentButton = page.getByRole('button', { name: 'Consent' });

    if (await consentButton.isVisible()) {
        await consentButton.click();
    }

    await page.getByRole('link', { name: /Signup \/ Login/i }).click();

    await page.locator('input[data-qa="login-email"]')
        .fill(users.invalidUser.email);

    await page.locator('input[data-qa="login-password"]')
        .fill(users.invalidUser.password);

    await page.locator('button[data-qa="login-button"]')
        .click();

    await expect(
        page.getByText('Your email or password is incorrect!')
    ).toBeVisible();

});