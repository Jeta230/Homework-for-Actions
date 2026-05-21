import { test, Locator } from "@playwright/test";
import { setTimeout } from "timers/promises";

test("GetByRole locator", async ({ page }) => {
    await setTimeout(4000);
    await page.goto("https://testing.qaautomationlabs.com/iframe.php");
    await setTimeout(2000);
    const frame = page.frame("iframe1")
    if (frame) {
    await frame.locator("xpath=//h4[text()='I am iFrame 1']/../button").click();
    
    }
    await setTimeout(5000)
    
    

})