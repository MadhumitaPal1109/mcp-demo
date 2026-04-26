const { test, expect } = require('@playwright/test');
const path = require('path');

const fileUrl = 'file://' + path.resolve(__dirname, '../index.html');

test.describe('Checkout Scenarios', () => {
  test('Login, add Laptop and Smartphone, checkout → success screen', async ({ page }) => {
    await page.goto(fileUrl);
    await page.fill('#username', 'test_user');
    await page.fill('#password', 'password123');
    await page.click('#login-btn');
    await expect(page.locator('#products-section')).toBeVisible();
    await page.click('.add-to-cart');
    await page.click('.add-to-cart-typo');
    await page.click('#view-cart-btn');
    await expect(page.locator('#cart-section')).toBeVisible();
    await page.click('#checkout-btn');
    await expect(page.locator('#success-section')).toBeVisible();
  });

  test('Login, attempt checkout with empty cart → alert dialog', async ({ page }) => {
    await page.goto(fileUrl);
    await page.fill('#username', 'test_user');
    await page.fill('#password', 'password123');
    await page.click('#login-btn');
    await expect(page.locator('#products-section')).toBeVisible();
    await page.click('#view-cart-btn');
    await expect(page.locator('#cart-section')).toBeVisible();
    // Listen for alert
    page.once('dialog', async dialog => {
      expect(dialog.message()).toContain('empty');
      await dialog.dismiss();
    });
    await page.click('#checkout-btn');
  });
});
