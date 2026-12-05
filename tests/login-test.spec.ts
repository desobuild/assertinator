import { test, expect } from "../src/fixtures/test-fixtures";

test("Login with valid credentials", async ({ loginPage, inventoryPage }) => {
  await loginPage.navigateToLoginPage();
  await loginPage.login("standard_user", "secret_sauce");
  await expect(inventoryPage.productsTitle).toBeVisible();
});
