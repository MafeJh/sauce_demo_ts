import { expect, Locator, Page } from '@playwright/test';
import { BasePage } from './base.page';

export class LoginPage extends BasePage {

    private readonly usernameInput: Locator;
    private readonly passwordInput: Locator;
    private readonly logInBtn: Locator;

    constructor(page: Page) {
        super(page);
        this.usernameInput = this.getLocator('[data-test="username"]');
        this.passwordInput = this.getLocator('[data-test="password"]');
        this.logInBtn = this.getLocator('[data-test="login-button"]');
    }

    async login(): Promise<void> {
        await expect(this.usernameInput).toBeVisible();
        await expect(this.passwordInput).toBeVisible();

        await this.usernameInput.fill('standard_user');
        await this.passwordInput.fill('secret_sauce');
        await this.logInBtn.click();
    }

}

