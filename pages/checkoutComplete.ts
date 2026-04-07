import { expect, Locator, Page } from '@playwright/test';
import { BasePage } from './base.page';

export class CheckoutCompletePage extends BasePage {
private readonly checkoutCompleteTitle: Locator;   
private readonly checkIcon: Locator;     
private readonly completeText: Locator; 
private readonly backHomeBtn: Locator;

    constructor(page: Page) {
        super(page);
        this.checkoutCompleteTitle = this.getLocator('[data-test="complete-header"]');
        this.checkIcon = this.getLocator('[data-test="pony-express"]');
        this.completeText = this.getLocator('[data-test="complete-text"]');
        this.backHomeBtn = this.getLocator('[data-test="back-to-products"]');
    }

    async validateCheckoutComplete(){
        await expect(this.checkoutCompleteTitle).toBeVisible();
        await expect(this.checkoutCompleteTitle).toHaveText('Thank you for your order!');
        await expect(this.checkIcon).toBeVisible();
        await expect(this.completeText).toBeVisible();
        await expect(this.completeText).toHaveText('Your order has been dispatched, and will arrive just as fast as the pony can get there!');
    }

    async backToHome(){
        await expect(this.backHomeBtn).toBeVisible();
        await this.backHomeBtn.click();
    }
}