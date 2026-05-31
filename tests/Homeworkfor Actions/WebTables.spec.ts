import { test } from '@playwright/test';

test('Web Tables Test', async ({ page }) => {

await page.goto('https://demoqa.com/webtables');
await page.waitForTimeout(3000);

await page.locator('#addNewRecordButton').click();
await page.waitForTimeout(2000);

  
await page.locator('#firstName').fill('Arjeta');
await page.waitForTimeout(2000);

await page.locator('#lastName').fill('Rechi');
await page.waitForTimeout(2000);

await page.locator('#userEmail').fill('arjeta@tt.com');
await page.waitForTimeout(2000);

await page.locator('#age').fill('43');
await page.waitForTimeout(2000);

await page.locator('#salary').fill('1000');
await page.waitForTimeout(2000);

await page.locator('#department').fill('QA');
await page.waitForTimeout(2000);

  
await page.locator('#submit').click();
await page.waitForTimeout(5000);

});