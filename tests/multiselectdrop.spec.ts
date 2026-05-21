import { test, Locator } from "@playwright/test";
import { setTimeout } from "timers/promises";

test("Dropdown menu", async ({ page }) => {
    await setTimeout(3000);
    await page.goto("https://testing.qaautomationlabs.com/dropdown.php");
    await setTimeout(2000);
    await page.locator("#countryDropdown").selectOption("India")
    await setTimeout(3000);
    await page.locator("#countryDropdown").selectOption("UK")
    await setTimeout(3000);

})