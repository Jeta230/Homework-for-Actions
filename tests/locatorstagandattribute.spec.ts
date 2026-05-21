import { test } from "@playwright/test";
import { setTimeout } from "timers/promises";

test("GetByRole locator", async ({ page }) => {
    await setTimeout(2000);
    await page.goto("https://testing.qaautomationlabs.com/form.php");
    await setTimeout(2000);
    await page.locator ("css=input#firstname").fill("Arjeta");
    await page.locator ("css=label[for='lastname']").fill("Rechi")
    
    await setTimeout(5000);
    

})