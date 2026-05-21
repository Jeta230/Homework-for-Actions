import { test, Locator } from "@playwright/test";
import { setTimeout } from "timers/promises";

test("Dropdown menu", async ({ page }) => {
    await setTimeout(3000);
    await page.goto("https://demoqa.com/select-menu");
    await setTimeout(2000);
    await page.locator("#selectOne").click()
    await setTimeout(2000);
    let options: Locator = await page.locator("div[role='option']")
    let count: number =await options.count()
    for (let i = 0; i < count; i++) {
        let optionText: string | null = await options.nth(i).textContent()
        if (optionText === "Mrs.") {
        await options.nth(i).click()
        break


        }
    
    }
    await setTimeout(2000);

})