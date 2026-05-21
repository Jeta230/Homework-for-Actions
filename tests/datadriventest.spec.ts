import {test,expect} from '@playwright/test'
import testData from '../Data/textBoxData.json'

for(const data of testData){

    test(`Textbox input data driven test - ${data.description}`, async ({page})=>{
        await page.goto('https://demoqa.com/text-box')
        await page.locator('#userName').fill(data.fullName)
        await page.locator('#userEmail').fill(data.userEmail)
        await page.locator('#currentAdress').fill(data.currentAdress)
        await page.locator('#permanentAdress').fill(data.permanentAdress)
        await page.getByRole('button', { name: 'Submit', exact: true }).click()
        
})

}