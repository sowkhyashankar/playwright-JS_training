import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
  await page.getByRole('textbox', { name: 'Username' }).click();
  await page.getByRole('textbox', { name: 'Username' }).fill('Admin');
  await page.getByRole('textbox', { name: 'Password' }).click();
  await page.getByRole('textbox', { name: 'Password' }).fill('admin123');
  await page.getByRole('button', { name: 'Login' }).click();
  await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
  await page.getByRole('link', { name: 'Admin' }).click();
  await page.getByRole('button', { name: ' Add' }).click();
  await page.getByText('-- Select --').first().click();
  await page.getByRole('listbox').getByText('Admin').click();
  await page.getByText('-- Select --').click();
  await page.getByText('Enabled').click();
  await page.getByRole('textbox').nth(3).click();
  await page.getByRole('textbox', { name: 'Type for hints...' }).click();
  await page.getByRole('textbox', { name: 'Type for hints...' }).fill('a');
  await page.waitForTimeout(5000);
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('Enter');
  //await page.getByText('Richard akhilUMName1').click();
  await page.getByRole('textbox').nth(2).click();
  let ExpUsername = "richard"+Math.random();
  await page.getByRole('textbox').nth(2).fill(ExpUsername);
  await page.getByRole('textbox').nth(3).click();
  await page.getByRole('textbox').nth(3).fill('pencil@2026');
  await page.getByRole('textbox').nth(4).click();
  await page.getByRole('textbox').nth(4).fill('pencil@2026');
  await page.getByRole('button', { name: 'Save' }).click();
  await expect(page.getByRole('table')).toContainText(ExpUsername);
   await page.getByRole('img', { name: 'profile picture' }).click();
  
  await page.getByRole('menuitem', { name: 'Logout' }).click();
});