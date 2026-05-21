import { chromium, test, Page, Browser } from '@playwright/test';
import { setTimeout } from "timers/promises";

//let browser: Browser;
//let page: Page;

test('My first test', async ({page}) => {
 // browser = await chromium.launch()
//  page = await browser.newPage()
  await setTimeout(5000)
  await page.goto('https://www.google.com')
  await setTimeout(5000)
  // await browser.close()


})
  test('My second test', async ({page}) => {
 // browser = await chromium.launch()
//  page = await browser.newPage()
  await setTimeout(5000)
  await page.goto('https://www.yahoo.com')
  await setTimeout(5000)
  // await browser.close()

})