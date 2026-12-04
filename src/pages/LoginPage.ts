import { Page, Locator} from '@playwright/test';

export class LoginPage {
    readonly page: Page;


    readonly usernameInput: Locator;
    readonly passwordInput: Locator;
    readonly loginButoon: Locator;

    constructor( page: Page) {
        this.page = page;
        this.usernameInput = page.getByLabel("Username");
        this.passwordInput = page.getByLabel("Password");
        this.loginButoon = page.getByRole('button', { name: "Login"});
    }

    async navigateToLoginPage(): Promise<void> {
        await this.page.goto("https://www.saucedemo.com/");
    }

    async login(username: string, password: string): Promise<void> {
        await this.usernameInput.fill(username);
        await this.passwordInput.fill(password);
        await this.loginButoon.click();
    }
}