import { test, expect } from '@playwright/test';

test('OrangeHRM Buzz Post Verification', async ({ page }) => {
  // Step 1: Navigate to the login page
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

  // Step 2: Enter username as 'Admin'
  await page.fill('input[name="username"]', 'Admin');

  // Step 3: Enter password as 'admin123'
  await page.fill('input[name="password"]', 'admin123');

  // Step 4: Click on login button
  await page.click('button[type="submit"]');

  // Wait for dashboard to load
  await page.waitForURL('**/dashboard**');

  // Step 5: Click on "buzz" which is present on left panel in the last
  await page.click('a:has-text("Buzz")');
  
  // Wait for page to load completely
  await page.waitForTimeout(2000);

  // Step 6: Click on "what's on your mind?" and type the text
  await page.click('textarea[placeholder="What\'s on your mind?"]');
  await page.fill('textarea[placeholder="What\'s on your mind?"]', 'congratulation to me.I am learning zero code AI tests');

  // Step 7: Click on "post" and wait for few seconds
  await page.click('button:has-text("Post")');
  await page.waitForTimeout(2000);

  // Step 8: Click on "Most Recent Posts" and verify the text is visible
  await page.click('text=Most Recent');
  await page.waitForTimeout(1000);

  // Verify the posted text is visible on the top (target the first occurrence)
  await expect(page.locator('text=congratulation to me.I am learning zero code AI tests').first()).toBeVisible();

  // Step 9: Close the browser (handled by Playwright automatically)
  await page.close();
});
