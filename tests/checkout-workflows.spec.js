
const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { ProductsPage } = require('../pages/ProductsPage');
const { CartPage } = require('../pages/CartPage');
const { CheckoutPage } = require('../pages/CheckoutPage');
const { users } = require('../test-data/users');

test.describe('SauceDemo Checkout Workflows', () => {

  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    const productsPage = new ProductsPage(page);

    await loginPage.open();
    await loginPage.login(users.validUser.username, users.validUser.password);
    await productsPage.addBackpackToCart();
    await productsPage.openCart();
  });

  test('TC06 - Complete checkout successfully', async ({ page }) => {
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    await cartPage.checkout();

    await checkoutPage.fillInformation(
      users.checkout.firstName,
      users.checkout.lastName,
      users.checkout.postalCode
    );

    await checkoutPage.continueCheckout();

    await expect(page).toHaveURL(/checkout-step-two.html/);
    await expect(page.locator('.cart_item')).toHaveCount(1);

    await checkoutPage.finishCheckout();

    await expect(checkoutPage.successMessage)
      .toHaveText('Thank you for your order!');
  });

  test('TC07 - Checkout with missing first name', async ({ page }) => {
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    await cartPage.checkout();

    await checkoutPage.fillInformation(
      '',
      users.checkout.lastName,
      users.checkout.postalCode
    );

    await checkoutPage.continueCheckout();

    await expect(checkoutPage.errorMessage)
      .toContainText('First Name is required');
  });

});
