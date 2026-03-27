import { expect, Page, Locator } from '@playwright/test';
import { BasePage } from './base.page';

export class ProductsPage extends BasePage {
    private readonly title: Locator;
    private readonly openMenuBtn: Locator;
    private readonly closeMenuBtn: Locator;
    private readonly addBackPackToCartBtn: Locator;
    private readonly removeBackPackBtn: Locator;
    private readonly shoppingCartBtn: Locator;
    private readonly logOutBtn: Locator;

    constructor(page: Page) {
        super(page);
        this.title = this.getLocator('div').filter({ hasText: 'Swag Labs' }).nth(5);
        this.openMenuBtn = this.getByRole('button', { name: 'Open Menu' });
        this.closeMenuBtn = this.getByRole('button', { name: 'Close Menu' });
        this.addBackPackToCartBtn = this.getLocator('[data-test="add-to-cart-sauce-labs-backpack"]');
        this.removeBackPackBtn = this.getLocator('[data-test="remove-sauce-labs-backpack"]');
        this.shoppingCartBtn = this.getLocator('[data-test="shopping-cart-link"]');
        this.logOutBtn = this.getLocator('[data-test="logout-sidebar-link"]');
    }


    async assertProducts(): Promise<void> {
        await expect(this.title).toBeVisible();
        await expect(this.openMenuBtn).toBeVisible();
        await expect(this.addBackPackToCartBtn).toBeVisible();
    }

    async addBackPackToCart(): Promise<void> {
        await this.addBackPackToCartBtn.click();
    }

    async validateBackPackAddedToCart(): Promise<void> {
        await expect(this.removeBackPackBtn).toBeVisible();
        await expect(this.shoppingCartBtn).toBeVisible();
        await expect(this.addBackPackToCartBtn).not.toBeVisible();
    }

    async goToCart(): Promise<void> {
        await this.shoppingCartBtn.click();
    }

    async logOut(): Promise<void> {
        await this.openMenuBtn.click();
        await expect(this.logOutBtn).toBeVisible();
        await this.logOutBtn.click();
    }

}



