import { test, expect } from '@playwright/test';

test('Select One dropdown', async ({ page }) => {

  await page.goto('https://demoqa.com/');
  await page.waitForTimeout(2000);
  await page.getByText('Widgets').click();
  await page.waitForTimeout(2000);
  await page.getByText('Select Menu').click();
  await page.waitForTimeout(2000);
  await page.locator('#selectOne').click();
  await page.waitForTimeout(2000);
  const options = page.locator('[id*="react-select-3-option"]');
  const texts = await options.allTextContents();
  for (const text of texts) {
    console.log(text);
    if (text === 'Prof.') {

      await page.getByText(text).click();

    }
  }

  await page.waitForTimeout(5000);
  await page.locator('#selectOne').click();
  await options.nth(0).click();
  await page.waitForTimeout(5000);

});

