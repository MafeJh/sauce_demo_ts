import { expect, Locator, Page } from '@playwright/test';
import { BasePage } from './base.page';
import { User } from '../interfaces/login';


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

    async login(user: User): Promise<void> {
        await expect(this.usernameInput).toBeVisible();
        await expect(this.passwordInput).toBeVisible();

        await this.usernameInput.fill(user.username);//'standard_user'
        await this.passwordInput.fill(user.password);//'secret_sauce'
        await this.logInBtn.click();
    }

    async validateErrorMessage(expectedMessage: string): Promise<void> {
        const errorMessage = this.getLocator('h3[data-test="error"]');
        await expect(errorMessage).toBeVisible();
        await expect(errorMessage).toHaveText(expectedMessage);
    }

}

