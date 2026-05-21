import {expect, test} from '@playwright/test';

test('Visible and State Assertions', async({page})=>{
    await page.goto('https://demoqa.com/webtables')


await expect(page.getByRole('button', {name:'Add', exact: true})).toBeVisible()
const searchInput = page.getByRole('textbox', {name:'Type to search', exact: true})
await expect(searchInput).toBeEnabled()
await page.waitForTimeout(2000);

})

test ('Test and values assertions', async({page})=>{
await page.goto('https://demoqa.com/links')
await page.getByRole('link', {name: 'Created', exact: true}).click()
await expect(page.locator("#linkResponse")).toHaveText("Link has responded with staus 201 and status text Created")

const createdButton = await page.getByRole('link', {name: 'Created', exact: true})
await expect(createdButton).toHaveAttribute('id', 'created')
await page.waitForTimeout(2000);



})

test ('Page level assertions', async({page})=>{
await page.goto('https://demoqa.com/links')
await expect(page).toHaveURL('https://demoqa.com/links')
await page.waitForTimeout(2000);
await expect(page).toHaveTitle('demosite')




})

test ('The not modifier', async({page})=>{
await page.goto('https://demoqa.com/webtables')
const firstButton = page.getByRole('button', {name:'First', exact: true})
await expect(firstButton).toBeDisabled()
await expect(firstButton).not.toBeEnabled()

await expect(page.getByRole('cell',{name:'Cieerra', exact: true})).not.toHaveText('ADAM')
})

test ('Soft assertions', async({page})=>{
await page.goto('https://demoqa.com/webtables')
const firstButton = page.getByRole('button', {name:'First', exact: true})
await expect.soft(firstButton).toBeEnabled()
await expect.soft(firstButton).toBeHidden()

await expect.soft(page.getByRole('cell',{name:'Cieerra', exact: true})).not.toHaveText('ADAM')
})