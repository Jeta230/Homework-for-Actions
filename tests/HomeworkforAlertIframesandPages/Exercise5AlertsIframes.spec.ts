import { test, expect } from '@playwright/test';

test('Nested Frames text', async ({ page }) => {
  await page.goto('https://demoqa.com/nestedframes');
  await page.waitForTimeout(3000);
  const parentFrame = page.frameLocator('#frame1');
  const parentText = await parentFrame.locator('body').innerText();
  console.log('Parent frame text:', parentText);
  await page.waitForTimeout(3000);
  const childFrame = parentFrame.frameLocator('iframe');
  const childText = await childFrame.locator('p').innerText();
  console.log('Child frame text:', childText);
  await page.waitForTimeout(5000);

});