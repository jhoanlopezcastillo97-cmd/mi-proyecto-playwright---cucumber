import { Given, When, Then } from "@cucumber/cucumber";
import { Browser, Page, chromium, expect } from "@playwright/test";

let browser: Browser;
let page: Page;

// --- USER LOGGED IN AND ON PRODUCTS PAGE ---
Given(
  'A logged in user is on the products page',
  { timeout: 20000 },
  async function () {
    browser = await chromium.launch({ headless: false });
    page = await browser.newPage();

    await page.goto('https://www.saucedemo.com/');

    await page.locator('[data-test="username"]').fill("standard_user");
    await page.locator('[data-test="password"]').fill("secret_sauce");
    await page.locator('[data-test="login-button"]').click();

    await page.waitForURL('**/inventory.html');
  }
);

// --- ADD PRODUCT ---
When(
  'The user adds the product {string} to the cart',
  { timeout: 5000000 },
  async function (productName: string) {
    const productLocator = page
      .locator('//*[@id="add-to-cart-sauce-labs-backpack"]')
      .filter({ hasText: productName });

    await productLocator.locator('button').click();
  }
);

Then('The cart icon should show 1 item', async function () {
  // Espera explícita por si el badge demora en aparecer
  const cartBadge = page.locator('.shopping_cart_badge');
  await cartBadge.waitFor({ state: 'visible', timeout: 20000 });

  await expect(cartBadge).toHaveText('1');

  await browser.close();
});


// --- VIEW CART ---
Given(
  'A logged in user has added the product {string} to the cart',
  { timeout: 20000 },
  async function (productName: string) {
    browser = await chromium.launch({ headless: false });
    page = await browser.newPage();

    await page.goto('https://www.saucedemo.com/');

    await page.locator('[data-test="username"]').fill("standard_user");
    await page.locator('[data-test="password"]').fill("secret_sauce");
    await page.locator('[data-test="login-button"]').click();

    await page.waitForURL('**/inventory.html');

    const product = page
      .locator('.inventory_item')
      .filter({ hasText: productName });

    await product.locator('button').click();
  }
);

When('The user navigates to the shopping cart', async function () {
  await page.locator('.shopping_cart_link').click();
});

Then(
  'The product {string} must appear in the cart page',
  async function (productName: string) {

    const cartItem = page
      .locator('.cart_item')
      .filter({ hasText: productName });

    // Esperar a que el item del carrito aparezca
    await cartItem.waitFor({ state: 'visible', timeout: 20000 });

    await expect(cartItem).toBeVisible();
    await page.pause();

    await browser.close();
  }
);

