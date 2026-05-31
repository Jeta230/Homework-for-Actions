import { test, expect } from '@playwright/test';

test('Text Box Test', async ({ page }) => {

  await page.goto('https://demoqa.com/text-box');
  await page.locator('#userName').fill('Arjeta');
  await page.waitForTimeout(3000);
  await page.locator('#userEmail').pressSequentially('arjeta@test.com', { delay: 300 });
await page.locator('#currentAddress').fill('Skopje');
await page.waitForTimeout(3000)
  await page.locator('#permanentAddress').fill('Chair');
  await page.waitForTimeout(3000)
  await page.locator('#submit').click();
  await page.waitForTimeout(3000);

});