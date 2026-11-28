import { test, expect } from '@playwright/test';

test('P_TI_LOG_001 verify Login Page Elements', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/login');
  //1. Verify the page title
  await expect(page).toHaveTitle(/The Internet/i);
  //2. Verify the paragraph text
  const paragraphText = await page.locator('div.example h2').textContent();
  expect(paragraphText).toContain('Login Page');
});
