import { test, expect } from "../../fixtures";
import { LoginPage } from "../../pages/LoginPage";
import { lockedOutUser } from "../../testData";

test.describe("login verification", () => {
  test.use({ storageState: undefined });

  test("standard user can log in", { tag: ["@smoke", "@regression"] }, async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();
    await login.login("standard_user", "secret_sauce");
    // await expect(page).toHaveURL(/\/inventory\.html/);
    await expect(page).toHaveURL(/\/wrongpage\.html/);
  });

  test("locked out user cannot log in", { tag: ["@regression"] }, async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();
    await login.login(lockedOutUser.username, lockedOutUser.password);
    await expect(page.getByText("Epic sadface: Sorry, this user has been locked out.")).toBeVisible();
  });
});

test.describe("authenticated tests", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/inventory.html");
  });

  test("logged in user sees inventory", { tag: ["@smoke", "@regression"] }, async ({ page }) => {
    // console.log("COOKIES:", await page.context().cookies());
    await expect(page).toHaveURL(/inventory\.html/);
  });

  test("logged in user sees product list", { tag: ["@regression"] }, async ({ page }) => {
    // console.log("COOKIES:", await page.context().cookies());
    await expect(page.getByText("Products")).toBeVisible();
  });
});
