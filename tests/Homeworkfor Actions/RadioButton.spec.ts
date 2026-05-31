import { test } from '@playwright/test';

test('Radio Button Test', async ({ page }) => {

  await page.goto('https://demoqa.com/radio-button');
  await page.waitForTimeout(3000);

  await page.locator('label[for="yesRadio"]').click();
  await page.waitForTimeout(2000);

  await page.locator('label[for="impressiveRadio"]').click();
  await page.waitForTimeout(5000);

});