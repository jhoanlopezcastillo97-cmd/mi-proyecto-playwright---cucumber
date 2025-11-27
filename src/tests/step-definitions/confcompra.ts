import { Given, When, Then } from "@cucumber/cucumber";
import { Browser, Page, chromium, expect } from "@playwright/test";

let browser: Browser;
let page: Page;

// --- USER WITH PRODUCT IN CART ---
Given(
  'A logged in user has a product in the cart',
  { timeout: 30000 },
  async function () {
    browser = await chromium.launch({ headless: false });
    page = await browser.newPage();

    // Login
    await page.goto('https://www.saucedemo.com/');
    await page.locator('[data-test="username"]').fill("standard_user");
    await page.locator('[data-test="password"]').fill("secret_sauce");
    await page.locator('[data-test="login-button"]').click();

    await page.waitForURL('**/inventory.html', { timeout: 15000 });

    // Add first product
    await page.locator('button[data-test="add-to-cart-sauce-labs-backpack"]').click();
  }
);

// --- COMPLETE CHECKOUT ---
When(
  'The user completes all the checkout steps with firstname {string}, lastname {string}, postalcode {string}',
  { timeout: 20000 },
  async function (firstname: string, lastname: string, postalcode: string) {

    await page.locator('.shopping_cart_link').click();
    await page.locator('[data-test="checkout"]').click();

    await page.locator('[data-test="firstName"]').fill(firstname);
    await page.locator('[data-test="lastName"]').fill(lastname);
    await page.locator('[data-test="postalCode"]').fill(postalcode);

    await page.locator('[data-test="continue"]').click();
    await page.locator('[data-test="finish"]').click();
  }
);

Then(
  'The checkout confirmation page should be displayed',
  { timeout: 20000 },   // ✔ Timeout correctamente agregado
  async function () {

    // Esperar explícitamente que la URL sea la página final
    await page.waitForURL('**/checkout-complete.html', { timeout: 15000 });

    // Verificar mensaje de confirmación
    const confirmationHeader = page.locator('.complete-header');
    await expect(confirmationHeader).toHaveText('Thank you for your order!', {
      timeout: 10000
    });

    await browser.close();
  }
);
