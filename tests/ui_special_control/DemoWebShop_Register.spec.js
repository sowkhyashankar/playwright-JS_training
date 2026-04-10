

import { readFileSync } from 'fs';
import { test, expect } from '@playwright/test';
// Reads the JSON file and saves it  
let objects = readFileSync('./tests/Test Data/DemoWebShop_Register.json')
const users = JSON.parse(objects);

for (const [index, record] of users.entries()) {
  test(`DemoWebShop Register ${index}: ${record.uname} - ${record.Password}`, async ({ page }) => {
    await page.goto("https://demowebshop.tricentis.com/");

    await page.getByRole('link', { name: 'Register' }).click();
    
    await page.getByRole('radio', { name: 'Female' }).check(record.Gender);
  
  await page.getByRole('textbox', { name: 'First name:' }).fill(record.Fname);
  
  await page.getByRole('textbox', { name: 'Last name:' }).fill(record.Lname);
  
  await page.getByRole('textbox', { name: 'Email:' }).fill(record.email);
 
  await page.getByRole('textbox', { name: 'Password:', exact: true }).fill(record.password);
  
  await page.getByRole('textbox', { name: 'Confirm password:' }).fill(record.cpassword);
  await page.getByRole('button', { name: 'Register' }).click();

    await page.getByRole('button', { name: 'Login' }).click();

    if(record.exp_result == "Your registration completed")
        await expect(await page.locator("//div[@class='result']")).toBeVisible();
     
   
});
}
  
