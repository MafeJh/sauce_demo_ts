import { expect, Page, Locator} from '@playwright/test';
import { BasePage } from './base.page';

export class CheckoutInfoPage extends BasePage {
    private readonly checkoutTitle: Locator;
    private readonly firstNameInput: Locator;
    private readonly lastNameInput: Locator;
    private readonly postalCodeInput: Locator;
    private readonly continueBtn: Locator;

    constructor(page: Page) {
        super(page);
        this.checkoutTitle = this.getLocator('[data-test="title"]');
        this.firstNameInput = this.getLocator('[data-test="firstName"]');
        this.lastNameInput = this.getLocator('[data-test="lastName"]');
        this.postalCodeInput = this.getLocator('[data-test="postalCode"]');
        this.continueBtn = this.getLocator('[data-test="continue"]');
        }

    

    async validateCheckoutTitle(): Promise<void> {
        await expect(this.checkoutTitle).toBeVisible();
    }

    async fillCheckoutInformation(): Promise<void> {

        await this.firstNameInput.fill('John');
        await this.lastNameInput.fill('Doe');
        await this.postalCodeInput.fill('12345');
    }

    async continueCheckout(): Promise<void> {
        const continueBtn = this.getLocator('[data-test="continue"]');
        await continueBtn.click();  
    }

}


