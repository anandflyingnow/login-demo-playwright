import { test, expect } from '@playwright/test';

test('Login Demo Test', async ({ page }) => {
  await page.goto('http://localhost:8080');

  await page.locator('input[name="username"], input[type="text"]').fill('admin');
  await page.locator('input[name="password"], input[type="password"]').fill('password123');

  await page.locator('button, input[type="submit"]').click();

  await expect(page).toHaveURL(/dashboard/);
  await expect(page.getByText('Welcome Admin')).toBeVisible();
  await expect(page.getByText('Login Successful')).toBeVisible();
});
