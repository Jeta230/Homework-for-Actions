import { test, expect } from '@playwright/test';

test('Frames text', async ({ page }) => {

  await page.goto('https://demoqa.com/');
  await page.waitForTimeout(2000);
  await page.getByText('Alerts, Frame & Windows').click();
  await page.waitForTimeout(2000);
  await page.mouse.wheel(0, 500);
  await page.waitForTimeout(2000);
  await page.getByRole('link', { name: 'Frames', exact: true }).click();
  await page.waitForTimeout(3000);
  const frame1 = page.frameLocator('#frame1');
  const text1 = await frame1.locator('#sampleHeading').innerText();
  console.log('Frame 1 text:', text1);
  await page.waitForTimeout(3000);
  const frame2 = page.frameLocator('#frame2');
  const text2 = await frame2.locator('#sampleHeading').innerText();
  console.log('Frame 2 text:', text2);
  await page.waitForTimeout(3000);

});