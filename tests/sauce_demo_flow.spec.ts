import { expect, Page, test } from '@playwright/test';
import { LoginPage } from '../pages/login.page';
import { ProductsPage } from '../pages/products.page';
import { CartPage } from '../pages/cart.page';
import { CheckoutInfoPage } from '../pages/checkoutInfo.page';
import { USERS, UserType } from '../interfaces/users';
import { PRODUCTS } from '../interfaces/products'

// Declare variables here
let loginPage: LoginPage;
let productsPage: ProductsPage;
let cartPage: CartPage;
let checkoutInfoPage: CheckoutInfoPage;


test.beforeEach(async ({ page }: { page: Page }) => {
  await page.goto('https://www.saucedemo.com/');
  // Initialize the declared variables
  loginPage = new LoginPage(page);
  productsPage = new ProductsPage(page);
  cartPage = new CartPage(page);
  checkoutInfoPage = new CheckoutInfoPage(page);
});

test('test with standard user', async () => {
  const user: UserType = 'STANDARD';
  await loginPage.login(USERS[user]);
  await productsPage.assertProducts();
  await productsPage.addBackPackToCart();
  await productsPage.validateBackPackAddedToCart();
  await productsPage.goToCart();
  await cartPage.validateCartItem(PRODUCTS.BACKPACK);
  await cartPage.goToCheckout();
  await checkoutInfoPage.validateCheckoutTitle();
  await productsPage.logOut();
});

test('test with locked out user', async () => {
  const user: UserType = 'LOCKED';
  await loginPage.login(USERS[user]);
});