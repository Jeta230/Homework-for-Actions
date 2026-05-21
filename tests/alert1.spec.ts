import { test, Locator } from '@playwright/test';
import { setTimeout } from 'timers/promises';

test("Dropdown - menu ", async ({ page }) => {
    await page.goto("http://testing.qaautomationlabs.com/javaScript-alert.php");
    await setTimeout(2000);
    await page.on('dialog', async (dialog) => { 
        await setTimeout(2000);
        console.log("Allert type: " + dialog.type());
        console.log("Allert message: " + dialog.message());
        await dialog.accept();


    })
   
    await page.getByText("Show Confirm").click();
    await setTimeout(5000);

})

