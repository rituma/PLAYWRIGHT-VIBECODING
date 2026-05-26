import { test, expect } from '@playwright/test';

test('OrangeHRM login and verify dashboard', async ({ page }) => {
  // Navigate to the login page
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

  // Enter username as 'Admin'
  await page.fill('input[name="username"]', 'Admin');

  // Enter password as 'admin123'
  await page.fill('input[name="password"]', 'admin123');

  // Click on login button
  await page.click('button[type="submit"]');

  // Wait for navigation to complete
  await page.waitForURL('**/dashboard**');

  // Verify that URL contains "dashboard"
  expect(page.url()).toContain('dashboard');

  // Verify that page contains "Dashboard"
  await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
});
