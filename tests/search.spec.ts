import { test, expect } from '@playwright/test';

async function acceptCookies(page) {
  try {
    const consentButton =
      page.getByRole('button', { name: 'Consent' });

    await consentButton.waitFor({ timeout: 5000 });
    await consentButton.click();
  } catch {}
}

test('Search Existing Product', async ({ page }) => {

  await page.goto('https://automationexercise.com/products');

  await acceptCookies(page);

  await page.fill('#search_product', 'Blue Top');

  await page.click('#submit_search');

  await expect(page.getByText('Searched Products')).toBeVisible();

});

test('Search Men Tshirt', async ({ page }) => {

  await page.goto('https://automationexercise.com/products');

  await acceptCookies(page);

  await page.fill('#search_product', 'Men Tshirt');

  await page.click('#submit_search');

  await expect(page.getByText('Searched Products')).toBeVisible();

});

test('Search Non Existing Product', async ({ page }) => {

  await page.goto('https://automationexercise.com/products');

  await acceptCookies(page);

  await page.fill('#search_product', 'XYZ123456');

  await page.click('#submit_search');

  await expect(page.getByText('Searched Products')).toBeVisible();

});

test('Search With Empty Value', async ({ page }) => {

  await page.goto('https://automationexercise.com/products');

  await acceptCookies(page);

  await page.click('#submit_search');

  await expect(page).toHaveURL(/products/);

});