import { test } from "@playwright/test";
import { setTimeout } from "timers/promises";

test("GetByRole locator", async ({ page }) => {
    await setTimeout(4000);
    await page.goto("https://testing.qaautomationlabs.com/web-table.php");
    await setTimeout(2000);
    await page.getByPlaceholder("Search").fill("Arjeta");
    await setTimeout(2000);
    

})