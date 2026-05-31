import { test, expect } from '@playwright/test';

test('Browser Windows', async ({ page, context }) => {

  await page.goto('https://demoqa.com/');
  await page.waitForTimeout(3000);
  await page.getByText('Alerts, Frame & Windows').click();
  await page.waitForTimeout(3000);
  const browserWindows = page.getByRole('link', {
    name: 'Browser Windows',
    exact: true
  });

  await browserWindows.scrollIntoViewIfNeeded();
  await page.waitForTimeout(2000);
  await browserWindows.click();
  await page.waitForTimeout(3000);
  const pagePromise = context.waitForEvent('page');
  await page.getByRole('button', {
    name: 'New Tab'
  }).click();

  await page.waitForTimeout(3000);
  const newPage = await pagePromise;
  await newPage.waitForLoadState();
  await page.waitForTimeout(3000);
  const text = await newPage.locator('//h1').textContent();
  console.log(text);
  await page.waitForTimeout(3000);

});