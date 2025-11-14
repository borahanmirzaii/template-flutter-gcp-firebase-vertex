import { test, expect } from '@playwright/test';

test.describe('App Generation Flow', () => {
  test.beforeEach(async ({ page }) => {
    // Login before each test
    await page.goto('/login');
    await page.fill('input[name="email"]', 'test@example.com');
    await page.fill('input[name="password"]', 'password123');
    await page.click('button[type="submit"]');
    await page.waitForURL('/dashboard');
  });

  test('user can generate a new app', async ({ page }) => {
    // Navigate to new project page
    await page.goto('/projects/new');

    // Describe the app
    await page.fill('textarea[placeholder*="Describe your app"]', 'Create a todo app with Firebase backend');

    // Submit generation request
    await page.click('button:has-text("Generate")');

    // Wait for generation to start
    await expect(page.locator('text=Generating')).toBeVisible({ timeout: 5000 });

    // Wait for generation to complete (adjust timeout as needed)
    await expect(page.locator('text=Generation Complete')).toBeVisible({ timeout: 60000 });
  });

  test('user can view generation progress', async ({ page }) => {
    await page.goto('/projects/test-project-123');

    // Check for progress indicators
    const progressBar = page.locator('[data-testid="generation-progress"]');
    await expect(progressBar).toBeVisible();
  });
});

