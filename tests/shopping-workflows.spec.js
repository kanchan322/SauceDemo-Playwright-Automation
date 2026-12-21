
const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { ProductsPage } = require('../pages/ProductsPage');
const { CartPage } = require('../pages/CartPage');
const { users } = require('../test-data/users');

test.describe('SauceDemo Shopping Workflows', () => {

  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.open();
    await loginPage.login(
      users.validUser.username,
      users.validUser.password
    );
    await expect(page).toHaveURL(/inventory.html/);
  });

  test('TC04 - Add product and verify cart', async ({ page }) => {
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);

    await productsPage.addBackpackToCart();
    await expect(productsPage.cartBadge).toHaveText('1');

    await productsPage.openCart();
    await expect(cartPage.cartItems).toHaveCount(1);
    await expect(cartPage.cartItems).toContainText('Sauce Labs Backpack');
  });

  test('TC05 - Remove product from cart', async ({ page }) => {
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);

    await productsPage.addBackpackToCart();
    await productsPage.openCart();

    await page.locator('[data-test="remove-sauce-labs-backpack"]').click();

    await expect(cartPage.cartItems).toHaveCount(0);
    await expect(page.locator('.shopping_cart_badge')).toHaveCount(0);
  });

});
