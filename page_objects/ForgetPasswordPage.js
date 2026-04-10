//import { expect, Locator, Page } from '@playwright/test'
import { expect, Locator, Page } from '@playwright/test';
import { AbstractPage } from './AbstractPage';

export class ForgetPasswordPage {
//exports.LoginPage = class LoginPage {
  // Define selectors
  // readonly page: Page
  emailInput = Locator
  sendPasswordButton = Locator
  // Init selectors using constructor
  constructor(page = Page) {
    // this.page = page
    super(page)
    this.emailInput = page.getByRole('textbox', { name: /Email/i }) //page.locator('#user_login')
    this.sendPasswordButton = page.getByRole('button')
    this.forgottenPasswordText =page.getByText('Forgotten Password', { exact: true })
  }

  // Define ForgetPassword page methods
  async Forgetpassword(username, password) {
    await this.emailInputt.type(email) 
    await this.sendPasswordButton.click()
    
        
  }


  async assertforgottenPasswordText() {
    await expect(this.forgottenPasswordText).toHaveText('Forgotten Password')
  }
  //async assertsubmitPasswordButton() {
    //await expect(this.Message).toContainText('Your password will be sent to the following email:')
  //}


  
}


  
  