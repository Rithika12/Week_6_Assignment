import {test,expect} from '@playwright/test'
import login from "../../../../sf-storage.json"
test.describe.serial('running serial mode',()=>{
test('Navigate to page',{tag:"@stest"},async({page})=>{
    test.slow()
    await page.goto('https://login.salesforce.com/')
    await expect(page).toHaveURL('https://login.salesforce.com/');
    console.log('Navigation successfully');
})
test.fail('Invalid Session',async({page})=>{
    await page.goto('https://login.salesforce.com/')
    console.log('Invalid Session');
    throw new Error('Failure due to Assertion')
})
for(let value of login){
test('Invalid login',async({page})=>{
    test.fail();
    await page.goto('http://leaftaps.com/opentaps/')
    console.log('Invalid login');
    throw new Error('Failure due to Assertion')
    await page.locator('//input[@id="username"]').fill(value.UserName1)
    await page.locator('//input[contains(@name,"PASS")]').fill(value.Password1)
})
}
test.fixme('Incomplete flow',async({page})=>{
     await page.goto('http://leaftaps.com/opentaps/')
     console.log('Incomplete flow');
})
test.skip('Optional',async({page})=>{
    await page.goto('http://leaftaps.com/opentaps/')
    console.log('Skipped Successfully');
})
})