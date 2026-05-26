import { test, expect } from '@playwright/test';

test('OrangeHRM PIM Employee Search', async ({ page }) => {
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

  // Step 5: Click on "PIM" which is present on left panel
  await page.click('a:has-text("PIM")');
  
  // Wait for page to load completely
  await page.waitForLoadState('networkidle');

  // Step 6: Verify "Employee Information" is present along with "search" button
  await expect(page.locator('text=Employee Information')).toBeVisible();
  await expect(page.locator('button:has-text("Search")')).toBeVisible();

  // Step 7: Type "Abbie Goyette" in employee name field and wait
  await page.fill('input[placeholder="Type for hints..."]', 'Abbie Goyette');
  
  // Wait for dropdown to appear
  await page.waitForTimeout(500);

  // Step 8: Click the "Abbie Goyette" from dropdown and click on "search" button
  await page.click('div.oxd-autocomplete-dropdown >> text=Abbie Goyette');
  
  // Click the search button
  await page.click('button:has-text("Search")');

  // Wait for results to load
  await page.waitForLoadState('networkidle');

  // Verify the search was successful
  await expect(page.locator('text=Abbie Goyette')).toBeVisible();

  // Step 9: Close the browser (handled by Playwright automatically)
  await page.close();
});
