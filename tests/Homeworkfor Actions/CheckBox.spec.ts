import { test, expect } from '@playwright/test';

test('Checkboxes', async ({ page }) => {

  await page.goto('https://demoqa.com/checkbox');

  await page.waitForTimeout(3000);

  // Scroll down
  await page.mouse.wheel(0, 500);

  // Expand Home
  await page.locator('.rc-tree-switcher').nth(0).click();

  // Expand Documents
  await page.locator('.rc-tree-switcher').nth(2).click();

  // Expand Office
  await page.locator('.rc-tree-switcher').nth(4).click();

  // Click Public
  await page.locator('text=Public').click();

  // Click Private
  await page.locator('text=Private').click();

  // Expand Downloads
  await page.locator('.rc-tree-switcher').nth(1).click();

  // Click Word File.doc
  await page.locator('text=Word File.doc').click();

  // Keep browser open
  await page.waitForTimeout(5000);

});