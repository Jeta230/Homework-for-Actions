import { test, expect } from '@playwright/test';

test('Multiple pages', async ({ browser }) => {
  test.setTimeout(60000);
  const page1 = await browser.newPage();
  await page1.goto('https://www.setec.mk/');
  await page1.waitForTimeout(2000);
  const title1 = await page1.title();
  console.log('Setec title:', title1);
  const page2 = await browser.newPage();
  await page2.goto('https://www.anhoch.com/');
  await page2.waitForTimeout(2000);
  const title2 = await page2.title();
  console.log('Anhoch title:', title2);
  const page3 = await browser.newPage();
  await page3.goto('https://www.neptun.mk/');
  await page3.waitForTimeout(2000);
  const title3 = await page3.title();
  console.log('Neptun title:', title3);
  await page3.waitForTimeout(3000);

});