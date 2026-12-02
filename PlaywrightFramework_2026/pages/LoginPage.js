import { BasePage } from "./BasePage"

export class LoginPage extends BasePage
{

    constructor(page)
    {
        super(page)
        this.emailField=this.locator("#email1")
        this.passwordField=this.locator("#password1")
        this.loginButton=this.locator(".submit-btn")
    }

   
    async loginToApplication(email,password)
    {
        await this.fill(this.emailField,email)
        await this.fill(this.passwordField,password)
        await this.click(this.loginButton);

        await this.waitForPageLoad();
    }


}