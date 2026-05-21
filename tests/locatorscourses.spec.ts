import { test } from "@playwright/test";
import { setTimeout } from "timers/promises";

test("GetByRole locator", async ({ page }) => {
    await setTimeout(4000);
    await page.goto("https://qaautomationlabs.com/courses/");
    await setTimeout(2000);
    await page.getByTitle ("course-33").click();
    await setTimeout(2000);
    

})