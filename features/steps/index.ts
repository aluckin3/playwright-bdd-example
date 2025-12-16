import { expect, test } from '@playwright/test';
import { Given, When, Then } from './fixtures';

Given('I am on Playwright home page as dev', async ({ page }) => {
  test.use({ storageState: '.auth/admin.json' });
  await page.goto('https://playwright.dev');
  // await page.context().storageState({ path: '.auth/admin.json' });
});

Given('I am on Playwright home page as qa', async ({ page }) => {
  test.use({ storageState: '.auth/qa.json' });
  await page.goto('https://playwright.dev');
});

When('I click link {string}', async ({ page }, name: string) => {
  await page.getByRole('link', { name }).click();
});

Then('I see in title {string}', async ({ page }, text: string) => {
  await expect(page).toHaveTitle(new RegExp(text));
});

