import { test, expect } from '@playwright/test';

test('#PW_SL_001 + Verify Elements UI on Sauce-Demo Website', async ({ page }) => {
  //1. Go to https://www.saucedemo.com/
  await page.goto('https://www.saucedemo.com/');
  //2. Verify the page title contains "Swag Labs"
  expect(page).toHaveTitle(/Swag Labs/);
  //3. Verify the page logo is visible and contains the text "Swag Labs"
  const logo = page.locator('.login_logo');
  await expect(logo).toBeVisible();
  await expect(logo).toHaveText('Swag Labs');
  //4. Verify the page has a login form with username and password fields
  const usernameField = page.locator('#user-name');
  const passwordField = page.locator('#password');
  await expect(usernameField).toBeVisible();
  await expect(passwordField).toBeVisible();
  //5. Verify the page has a login button
  const loginButton = page.locator('#login-button');
  await expect(loginButton).toBeVisible();
  //6. Verify the login button is enabled
  await expect(loginButton).toBeEnabled();
});

test('#PW_SL_002 + Verify Login Functionality on Sauce-Demo Website', async ({ page }) => {
  //1. Go to https://www.saucedemo.com/
  await page.goto('https://www.saucedemo.com/');
  //2. Enter valid username and password
  await page.fill('#user-name', 'standard_user');
  await page.fill('#password', 'secret_sauce');
  //3. Click the login button
  await page.click('#login-button');
  //4. Verify that the user is redirected to the inventory page
  await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
  //5. Verify that the inventory page contains a list of products
  await expect(page.locator('.inventory_item')).toHaveCount(6);
});
