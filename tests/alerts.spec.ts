import { test, expect } from '@playwright/test';

test('Handle simple alert and print its text', async ({ page }) => {
  
  await page.goto('https://demoqa.com/');

  
  await page.getByText('Alerts, Frame & Windows').click();

  
  await page.getByText('Alerts').click();

  
  const [dialog] = await Promise.all([
    page.waitForEvent('dialog'),
    page.click('#alertButton')
  ]);

  
  console.log('Alert text:', dialog.message());

  
  await dialog.accept();
});