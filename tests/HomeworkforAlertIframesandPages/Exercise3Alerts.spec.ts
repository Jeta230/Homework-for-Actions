import { test, expect } from '@playwright/test';

test('Prompt alert', async ({ page }) => {

  await page.goto('https://demoqa.com');
  await page.waitForTimeout(2000);
  await page.getByText('Alerts, Frame & Windows').click();
  await page.waitForTimeout(2000);
  await page.getByRole('link', { name: 'Alerts' }).click();
  await page.waitForTimeout(2000);
  page.on('dialog', async dialog => {
    console.log(dialog.message());
    await page.waitForTimeout(2000);
    await dialog.accept('Arjeta');

  });

  await page.locator('#promtButton').click();
  await page.waitForTimeout(3000);
  const result = await page.locator('#promptResult').innerText();
  console.log(result);
  await page.waitForTimeout(5000);

});