
const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { ProductsPage } = require('../pages/ProductsPage');
const { users } = require('../test-data/users');

test.describe('SauceDemo Login Workflows', () => {

  test('TC01 - Login with valid credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const productsPage = new ProductsPage(page);

    await loginPage.open();
    await loginPage.login(users.validUser.username, users.validUser.password);

    await expect(page).toHaveURL(/inventory.html/);
    await expect(productsPage.pageTitle).toHaveText('Products');
    await expect(productsPage.inventoryItems).toHaveCount(6);
  });

  test('TC02 - Login with invalid credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.open();
    await loginPage.login(users.invalidUser.username, users.invalidUser.password);

    await expect(loginPage.errorMessage).toContainText(
      'Username and password do not match'
    );
  });

  test('TC03 - Login with locked user', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.open();
    await loginPage.login(users.lockedUser.username, users.lockedUser.password);

    await expect(loginPage.errorMessage).toContainText(
      'Sorry, this user has been locked out'
    );
  });

});
