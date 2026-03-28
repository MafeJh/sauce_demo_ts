import { expect, Locator, Page } from '@playwright/test';
import { BasePage } from './base.page';
import { Product } from '../interfaces/products';

export class CartPage extends BasePage {
    private readonly cartItemTitle: Locator;
    private readonly cartItemDescription: Locator;
    private readonly cartItemPrice: Locator;
    private readonly cartItemQuantity: Locator;
    private readonly checkoutBtn: Locator;

    constructor(page: Page) {
        super(page);
        this.cartItemTitle = this.getLocator('[data-test="item-4-title-link"]');
        this.cartItemDescription = this.getLocator('[data-test="inventory-item-desc"]');
        this.cartItemPrice = this.getLocator('[data-test="inventory-item-price"]');
        this.cartItemQuantity = this.getLocator('[data-test="item-quantity"]');
        this.checkoutBtn = this.getLocator('[data-test="checkout"]');

    }

    async validateCartItem(product: Product): Promise<void> {
        await expect(this.cartItemTitle).toBeVisible();
        await expect(this.cartItemDescription).toBeVisible();
        await expect(this.cartItemPrice).toBeVisible();
        await expect(this.cartItemQuantity).toBeVisible();

        await expect(this.cartItemTitle).toHaveText(product.title);
        await expect(this.cartItemDescription).toHaveText(product.description);
        await expect(this.cartItemPrice).toHaveText(product.price);
        console.log(this.cartItemQuantity)
        //await expect(this.cartItemQuantity).toHaveText('product.quantity');

    }

    async goToCheckout(): Promise<void> {
        await this.checkoutBtn.click();
    }

}




