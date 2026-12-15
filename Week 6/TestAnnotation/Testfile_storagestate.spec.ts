import {test,expect} from '@playwright/test'
import login from "../../../../sf-storage.json"
test.describe.serial('running serial mode',()=>{
for(let value of login){
test('Test Annotations with StorageState',async({page})=>{
    //Part 1: Storage State Setup (Salesforce)
    await page.goto('https://login.salesforce.com/')
    await page.locator('//input[@class="slds-input"]').fill(value.UserName)
    await page.locator('//button[text()="Continue"]').click()
    await page.locator('//input[@class="gid-input slds-input"]').fill(value.password)
    await page.locator('//button[text()="Log In"]').click()
    await page.pause();
    await page.waitForLoadState('domcontentloaded');
    await page.context().storageState({path:'sf-storage.json'})
    await expect(page).toHaveURL('https://login.salesforce.com/');
    console.log('login is created successfully');
})
}
})
test.use({ storageState: 'sf-storage.json' })
test.only('Verifying Homepage',async({page})=>{
    await page.goto('https://login.salesforce.com/')
    await expect(page).toHaveURL('https://login.salesforce.com/');
    console.log('Salesforce login is Verified successfully');
})
