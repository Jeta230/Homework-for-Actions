import { test, Locator } from "@playwright/test";
import { setTimeout } from "timers/promises";

test("Dropdown menu", async ({ page }) => {
    await setTimeout(3000);
    await page.goto("https://testing.qaautomationlabs.com/dropdown.php");
    await setTimeout(2000);
    const options: Locator = page.locator("#fruitDropdown option")
    const optionsCount: number = await options.count()
    console.log('Total options: ${optionsCount}')
    for (let i = 0; i < optionsCount; i++) {
        const optionsText: string | null = await options.nth(i).textContent()
        console.log('Option ${i + 1}: ${optionText?.trim()}')
    }
    await setTimeout(3000);
    

})