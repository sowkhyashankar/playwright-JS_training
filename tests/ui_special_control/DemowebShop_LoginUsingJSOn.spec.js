import { readFileSync } from 'fs';
import { test, expect } from '@playwright/test';
// Reads the JSON file and saves it  
let objects = readFileSync('./tests/Test Data/DemoWebShop_login.json');
const users = JSON.parse(objects);

for (const [index, record] of users.entries()) {
  test(`DemoWebShop Login : ${index}: ${record.name} - ${record.password}`, async ({ page }) => {
    await page.goto("https://demowebshop.tricentis.com/");
    await page.getByRole('link', { name: 'Log in' }).click();
    await page.getByRole('textbox', { name: 'Email:' }).fill(record.name);

    await page.getByRole('textbox', { name: 'Password:' }).fill(record.password);
    await page.getByRole('button', { name: 'Log in' }).click();
    
    if(record.exp_result == "Log out")
        await expect(page.getByRole('link',{name: 'Log out'})).toBeVisible();
    else {

        await expect(page.getByRole('link',{name: 'Log out'})).not.toBeVisible();
        await expect(page.locator('//div[@class="validation-summary-errors"]//li')).toHaveText(record.exp_result);
    }
      
   
});
}