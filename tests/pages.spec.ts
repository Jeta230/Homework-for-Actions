import { test, Locator } from "@playwright/test";
import { setTimeout } from "timers/promises";

test("New Tab", async ({ page, context }) => {
    await setTimeout(4000);
    await page.goto("https://demoqa.com/browser-windows");
    const pagePromise = context.waitForEvent("page");
    await page.locator("#tabButton").click();
    const newPage = await pagePromise;
    await newPage.waitForLoadState();
    console.log(await newPage.locator("//h1").textContent());
     console.log(await page.locator("//h1").textContent());
    await setTimeout(2000);
    await setTimeout(5000);
    

})