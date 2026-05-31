import { test, expect } from '@playwright/test';

test('Select menu dropdown', async ({ page }) => {

  await page.goto('https://demoqa.com/');
  await page.getByText('Widgets').click();
  await page.waitForTimeout(2000);
  await page.getByText('Select Menu').click();
  await page.waitForTimeout(2000);
  await page.locator('#withOptGroup').click();
  await page.waitForTimeout(2000);
  await page.getByText('Group 2, option 2').click();
  await page.waitForTimeout(2000);
  await page.locator('#withOptGroup').click();
  await page.waitForTimeout(2000);
  const options = await page.locator('[id*="react-select-2-option"]').count();
  console.log('Number of clickable elements:', options);
  await page.waitForTimeout(5000);

});