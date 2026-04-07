import { expect, Page, test } from '@playwright/test';
import { LoginPage } from '../pages/login.page';
import { ProductsPage } from '../pages/products.page';
import { CartPage } from '../pages/cart.page';
import { CheckoutInfoPage } from '../pages/checkoutInfo.page';
import { USERS, UserType } from '../interfaces/users';
import { PRODUCTS } from '../interfaces/products'
import errorLoginMessages from '../utils/error_login_messages.json';
import { CheckoutStepTwoPage } from '../pages/checkoutStepTwo.page';
import { CheckoutCompletePage } from '../pages/checkoutComplete';

// Declare variables here
let loginPage: LoginPage;
let productsPage: ProductsPage;
let cartPage: CartPage;
let checkoutInfoPage: CheckoutInfoPage;
let checkoutStepTwoPage: CheckoutStepTwoPage;
let checkoutCompletePage: CheckoutCompletePage;


test.beforeEach(async ({ page }: { page: Page }) => {
  await page.goto('https://www.saucedemo.com/');
  // Initialize the declared variables
  loginPage = new LoginPage(page);
  productsPage = new ProductsPage(page);
  cartPage = new CartPage(page);
  checkoutInfoPage = new CheckoutInfoPage(page);
  checkoutStepTwoPage = new CheckoutStepTwoPage(page);
  checkoutCompletePage = new CheckoutCompletePage(page);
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

test('test E2E with standard user', async () => {
  const user: UserType = 'STANDARD';
  await loginPage.login(USERS[user]);
  await productsPage.assertProducts();
  await productsPage.addBackPackToCart();
  await productsPage.validateBackPackAddedToCart();
  await productsPage.goToCart();
  await cartPage.validateCartItem(PRODUCTS.BACKPACK);
  await cartPage.goToCheckout();
  await checkoutInfoPage.validateCheckoutTitle();
  await checkoutInfoPage.fillCheckoutInformation();
  await checkoutInfoPage.continueCheckout();
  await checkoutStepTwoPage.receiptValidation();
  await checkoutStepTwoPage.finishCheckout();
  await checkoutCompletePage.validateCheckoutComplete();
  await checkoutCompletePage.backToHome();
  await productsPage.assertProducts();
  await productsPage.logOut();

});

test('test with locked out user', async () => {
  const user: UserType = 'LOCKED';
  await loginPage.login(USERS[user]);
  await loginPage.validateErrorMessage(errorLoginMessages.message.locked_out_user);

});

test('Username and password does not match', async () => {
  const user: UserType = 'PROBLEM';
  await loginPage.login(USERS[user]);
  await loginPage.validateErrorMessage(errorLoginMessages.message.invalid_credentials);
});