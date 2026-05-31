import { test, expect } from "@playwright/test";

test("iFrame buttons", async ({ page }) => {

    await page.goto("https://testing.qaautomationlabs.com/index.php");
    await page.waitForTimeout(3000);
    await page.getByRole('link', {
        name: 'iFrame',
        exact: true
    }).click();

    await page.waitForTimeout(3000);
    const frame1 = page.frame("iframe1");

    if (frame1) {
        await frame1.locator("button").click();
        await page.waitForTimeout(2000);
        const text1 = await frame1.locator("body").innerText();
        console.log("First iframe text:");
        console.log(text1);
    }

    await page.waitForTimeout(3000);
    const frame2 = page.frame("iframe2");

    if (frame2) {
        await frame2.locator("button").click();
        await page.waitForTimeout(2000);
        const text2 = await frame2.locator("body").innerText();
        console.log("Second iframe text:");
        console.log(text2);
    }
    await page.waitForTimeout(5000);
});