import {
  Given,
  When,
  Then,
} from "@cucumber/cucumber";

import { Page, Browser, chromium, expect } from "@playwright/test";

let browser: Browser;
let page: Page;

// --- GIVEN ---
Given(
  'A web browser is at the saucelabs login page',
  { timeout: 20000 }, // ⬅⬅⬅ Solución al timeout
  async function () {

    browser = await chromium.launch({ headless: false });
    page = await browser.newPage();

    await page.goto('https://www.saucedemo.com/', {
      waitUntil: 'networkidle'
    });

    await page.waitForLoadState('domcontentloaded');
  }
);

// --- WHEN ---
When(
  'A user enters the username {string}, the password {string}, and clicks on the login button',
  async function (username: string, password: string) {

    const userInput = page.locator('input[data-test="username"]'); // mejor que tu XPath
    const passwordInput = page.locator('input[data-test="password"]');
    const loginButton = page.locator('input[data-test="login-button"]');

    await userInput.fill(username);
    await passwordInput.fill(password);
    await loginButton.click();
  }
);

// --- THEN ---
Then(
  'the url will contains the inventory subdirectory',
  { timeout: 20000 },
  async function () {
    await page.waitForURL('https://www.saucedemo.com/inventory.html', { timeout: 15000 });
    await browser.close();
  }
);
