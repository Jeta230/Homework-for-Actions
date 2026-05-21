import { test } from '@playwright/test';

test('Confirm - ACCEPT', async ({ page }) => {
  await page.goto('https://demoqa.com/');
  await page.waitForTimeout(1500);

  await page.getByText('Alerts, Frame & Windows').click();
  await page.waitForTimeout(1000);

  await page.getByText('Alerts').click();
  await page.waitForTimeout(1000);

  page.once('dialog', async dialog => {
    console.log('Alert:', dialog.message());
    await dialog.accept();
  });

  await page.click('#confirmButton');
  await page.waitForTimeout(2000);

  console.log('Result:', await page.textContent('#confirmResult'));
});


test.only('Confirm - CANCEL', async ({ page }) => {
  await page.goto('https://demoqa.com/');
  await page.waitForTimeout(1500);

  await page.getByText('Alerts, Frame & Windows').click();
  await page.waitForTimeout(1000);

  await page.getByText('Alerts').click();
  await page.waitForTimeout(1000);

  page.once('dialog', async dialog => {
    console.log('Alert:', dialog.message());
    await dialog.dismiss(); // cancel
  });

  await page.click('#confirmButton');
  await page.waitForTimeout(2000);

  console.log('Result:', await page.textContent('#confirmResult'));
});