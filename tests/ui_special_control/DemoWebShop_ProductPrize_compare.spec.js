import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://demowebshop.tricentis.com/');
  await page.getByRole('link', { name: 'Log in' }).click();
  await page.getByRole('textbox', { name: 'Email:' }).fill('sxyzz@gmail..com');
  await page.getByRole('textbox', { name: 'Password:' }).fill('Apple@2026')
  await page.getByRole('button', { name: 'Log in' }).click();

  //adding to cart and capture price
  await page.getByRole('listitem').filter({ hasText: 'Computers' }).nth(1).click();
  await page.getByRole('link', { name: 'Computers' }).nth(1).click();
  await page.getByRole('heading', { name: 'Desktops' }).click();
  

})