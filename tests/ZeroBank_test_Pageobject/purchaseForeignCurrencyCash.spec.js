import { test, expect } from '@playwright/test';
import fs from 'fs';
import { AbstractPage } from '../../page_objects/AbstractPage';
import { LoginPage } from '../../page_objects/LoginPage';
import { HomePage } from '../../page_objects/HomePage';
import { Navbar } from '../../page_objects/components/Navbar';
import { PurchaseForeignCurrencyCash } from '../../page_objects/PurchaseForeignCurrency';
import { PayBillsPage } from '../../page_objects/PayBillsPage';

const users = JSON.parse(fs.readFileSync('./tests/ZeroBank_test_Pageobject/TestData/purchaseForeignCurrencyCash.json', 'utf-8'));
console.log("TEST DATA"+users)
test.describe('Transfer Funds and Make Payment', () => {
    let page;
    let context;
    let homePage;
    let loginPage;
    let navbar;
    let purchaseCurrency;
    let PayBills;
    let abstractPage;

    test.beforeAll(async ({ browser }) => {
        context = await browser.newContext();
        page = await context.newPage();

        // Initialize page objects
        abstractPage = new AbstractPage(page);
        homePage = new HomePage(page);
        loginPage = new LoginPage(page);
        navbar = new Navbar(page);
        purchaseCurrency = new PurchaseForeignCurrencyCash(page);
        PayBills = new PayBillsPage(page);
        // Test data is loaded at module initialization (synchronously) into `users`
        // users = await abstractPage.readDataFromJSONFile('./tests/ZeroBank_Test_PageObject/TestData/Purchase_Foreign_Currency.json');

        // Login flow
        await homePage.visit();
        await homePage.clickOnSignIn();
        await loginPage.login('username', 'password');
        await page.waitForLoadState('networkidle');
        await page.goto('http://zero.webappsecurity.com/bank/transfer-funds.html');
        await loginPage.wait();
    });

    for (const record of users) {
        // test(`Purchase Foreign Currency Cash - Data Driven - record`, async () => {
        test(`WebOrder App - Login Test -Excel - ${record.TestCaseID}`, async () => {
        

            await navbar.clickOnTab('Pay Bills');
            await PayBills.clickOnPayBillsTab("Purchase Foreign Currency");
            await PayBills.purchaseForeignCurrencyTitle();

            await purchaseCurrency.selectCurrency(record.selectCurrency);
            await purchaseCurrency.assertTodaysSellRate();
            await purchaseCurrency.enterAmount(record.enterAmount);
            await purchaseCurrency.selectRadioButton(record.selectRadioButton);
            await purchaseCurrency.clickCalculateCostsButton();
            await purchaseCurrency.assertConversionAmount();
            await purchaseCurrency.clickPurchaseButton();
            await purchaseCurrency.assertSuccessMessage(record.Result);
        });
    }
});
