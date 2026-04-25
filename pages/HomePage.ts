import { Page, expect} from '@playwright/test';

export class HomePage {
    page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    // locators 

    SignupButton = 'text= Signup / Login';
    nameInput = "input[data-qa='signup-name']";
    emailInput = "input[data-qa='signup-email']";
    signupSubmitButton = "button[data-qa='signup-button']";

    //Actions

    async openSignUp() {
        await this.page.click(this.SignupButton);
    }

    async enterUserdetails(name: string, email: string) {
        await this.page.fill(this.nameInput, 'Test User');
        await this.page.fill(this.emailInput, 'testdat@gmail.com');
    }

async submitSignup() {
    await this.page.click(this.signupSubmitButton);
}

}