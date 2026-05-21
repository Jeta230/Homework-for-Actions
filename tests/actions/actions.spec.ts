import { test, expect } from '@playwright/test';

test('reading values from attributes', async ({ page }) => {
    await page.goto("https://demoqa.com/text-box");

    const fullNameInputIdAttribute = await page.getByPlaceholder("Full Name").getAttribute('id');

    console.log(fullNameInputIdAttribute);
    await page.pause()
});

test("Sending text", async ({ page }) => {
    await page.goto("https://demoqa.com/text-box");

    
    await page.getByPlaceholder("Full Name").fill("Test User");

    await page.locator("#userEmail").pressSequentially("test@mail.com",{delay:1000})
});

test("Click", async ({ page }) => {
     await page.goto("https://demoqa.com/buttons");
     await page.getByRole('button', {name:'Click me',exact:true}).click();
     await page.getByRole('button', {name:'Right Click me',exact:true}).click({button: 'right'});
     await page.getByRole('button', {name:'Double Click me',exact:true}).dblclick();

     });

     test("Check and Uncheck", async ({ page }) => {

        await page.goto("https://the-internet.herokuapp.com/checkboxes")
        await page.getByRole('checkbox').first().check()
        await page.getByRole('checkbox').nth(1).uncheck()
        await page.waitForTimeout(5000)

        });

        test("Mouse Movement", async ({ page }) => {
          await page.goto("https://demoqa.com/menu")
          await page.getByText("Main Item 2").hover()
          await page.pause()


        })

      test("Scrolling", async ({ page }) => {  
        await page.goto("https://demoqa.com/text-box")
        await page.waitForTimeout(3000)
        await page.getByText("Book Store Application").scrollIntoViewIfNeeded()
        await page.waitForTimeout(3000)
        


         });

          test("Drag And Drop", async ({ page }) => {  
            await page.goto("https://the-internet.herokuapp.com/drag_and_drop")
            await page.waitForTimeout(3000)
            await page.locator("#column-a").dragTo(page.locator("#column-b"))
            await page.waitForTimeout(3000)

            await page.locator("#column-a").hover()
            await page.mouse.down()
            await page.locator("#column-b").hover()
            await page.mouse.up()

            });

