import { expect, Page, Locator} from '@playwright/test';
import { BasePage } from './base.page';

export class CheckoutInfoPage extends BasePage {
    private readonly checkoutTitle: Locator;

    constructor(page: Page) {
        super(page);
        this.checkoutTitle = this.getLocator('[data-test="title"]');

    }

    async validateCheckoutTitle(): Promise<void> {
        await expect(this.checkoutTitle).toBeVisible();
    }

}


