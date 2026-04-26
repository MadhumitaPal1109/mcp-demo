const { test, expect } = require('@playwright/test');
const path = require('path');

const fileUrl = 'file://' + path.resolve(__dirname, '../index.html');

test.describe('Login Scenarios', () => {
  test('Valid login with test_user/password123 shows products', async ({ page }) => {
    await page.goto(fileUrl);
    await page.fill('#username', 'test_user');
    await page.fill('#password', 'password123');
    await page.click('#login-btn');
    await expect(page.locator('#products-section')).toBeVisible();
  });

  test('Invalid login shows error message', async ({ page }) => {
    await page.goto(fileUrl);
    await page.fill('#username', 'wronguser');
    await page.fill('#password', 'wrongpass');
    await page.click('#login-btn');
    await expect(page.locator('#login-error')).toBeVisible();
  });

  test('Admin login with any password shows products (intentional bug)', async ({ page }) => {
    await page.goto(fileUrl);
    await page.fill('#username', 'admin');
    await page.fill('#password', 'anything');
    await page.click('#login-btn');
    await expect(page.locator('#products-section')).toBeVisible();
  });
});
