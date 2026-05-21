import { test, Locator } from "@playwright/test";
import { setTimeout } from "timers/promises";

test("Dropdown menu", async ({ page }) => {
    await setTimeout(3000);
    await page.goto("https://testing.qaautomationlabs.com/dropdown.php");
    await setTimeout(2000);
    await page.locator('#fruitDropdown').selectOption("Banana")
    await setTimeout(3000);
    await page.locator('#fruitDropdown').selectOption({ label: "Apple"})
    await setTimeout(3000);
    await page.locator('#fruitDropdown').selectOption({ index: 4})
    await setTimeout(3000);

})