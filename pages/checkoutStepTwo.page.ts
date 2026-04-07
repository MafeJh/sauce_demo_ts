import { expect, Page, Locator } from '@playwright/test';
import { BasePage } from './base.page';

export class CheckoutStepTwoPage extends BasePage {
    private readonly cartItemTitle: Locator;
    private readonly cartItemDescription: Locator;
    private readonly cartItemPrice: Locator;
    private readonly cartItemQuantity: Locator;
    private readonly paymentInformationTitle: Locator;
    private readonly paymentInformationValue: Locator;
    private readonly shippingInformationTitle: Locator;
    private readonly shippingInformationValue: Locator;
    private readonly totalPriceTitle: Locator;
    private readonly subtotalPriceValue: Locator;
    private readonly taxPriceValue: Locator;
    private readonly totalPriceValue: Locator;
    private readonly finishCheckoutBtn: Locator;


    constructor(page: Page) {
        super(page);
        this.cartItemTitle = this.getLocator('[data-test="item-4-title-link"]');
        this.cartItemDescription = this.getLocator('[data-test="inventory-item-desc"]');
        this.cartItemPrice = this.getLocator('[data-test="inventory-item-price"]');
        this.cartItemQuantity = this.getLocator('[data-test="item-quantity"]');
        this.finishCheckoutBtn = this.getLocator('[data-test="finish"]');
        this.paymentInformationTitle = this.getLocator('[data-test="payment-info-label"]');
        this.paymentInformationValue = this.getLocator('[data-test="payment-info-value"]');
        this.shippingInformationTitle = this.getLocator('[data-test="shipping-info-label"]');
        this.shippingInformationValue = this.getLocator('[data-test="shipping-info-value"]');
        this.totalPriceTitle = this.getLocator('[data-test="total-info-label"]');
        this.subtotalPriceValue = this.getLocator('[data-test="subtotal-label"]');
        this.taxPriceValue = this.getLocator('[data-test="tax-label"]');
        this.totalPriceValue = this.getLocator('[data-test="total-label"]');
    }

    async receiptValidation(): Promise<void> {
        await expect(this.cartItemTitle).toBeVisible();
        await expect(this.cartItemDescription).toBeVisible();
        await expect(this.cartItemPrice).toBeVisible();
        await expect(this.cartItemQuantity).toBeVisible();
        await expect(this.paymentInformationTitle).toBeVisible();
        await expect(this.paymentInformationValue).toBeVisible();
        await expect(this.shippingInformationTitle).toBeVisible();
        await expect(this.shippingInformationValue).toBeVisible();
        await expect(this.totalPriceTitle).toBeVisible();
        await expect(this.subtotalPriceValue).toBeVisible();
        await expect(this.taxPriceValue).toBeVisible();
        await expect(this.totalPriceValue).toBeVisible();
    }

    async finishCheckout(): Promise<void> {
        await this.finishCheckoutBtn.click();
    }







}