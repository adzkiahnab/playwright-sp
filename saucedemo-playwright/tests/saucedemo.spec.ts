import { test, expect } from '../fixtures/base.fixture';
import { USERS, NAVIGATION } from '../utils/test-data';

test.describe('SauceDemo Authentication login', () => {
	test('TCP-SLOG-001 + allow valid user to log in', async ({ page, loginPage, inventoryPage }) => {
		await loginPage.navigateToLoginPage();
    await expect(page).toHaveTitle('Swag Labs');
    await loginPage.login(
			USERS.STANDARD_USER.username,
			USERS.STANDARD_USER.password,
		);
    await expect(page).toHaveURL(NAVIGATION.inventory);
    await expect(page).toHaveTitle('Swag Labs');
    await expect(inventoryPage.shoppingCartLink).toBeVisible();
    await expect(inventoryPage.inventoryList).toBeVisible();
    await expect(inventoryPage.inventoryItems.first()).toBeVisible();
	});

  test('TCP-SLOG-002 - shows an error when user is invalid', async ({ loginPage }) => {
		await loginPage.navigateToLoginPage();
		await loginPage.login(
			USERS.ERROR_USER.username,
			USERS.ERROR_USER.password,
		);
		await expect(loginPage.errorMessage).toBeVisible();
	});

	test('TCP-SLOG-003 - shows an error when credentials are missing', async ({ loginPage }) => {
		await loginPage.navigateToLoginPage();
		await loginPage.login('','',);

		await expect(loginPage.errorMessage).toBeVisible();
	});
});
