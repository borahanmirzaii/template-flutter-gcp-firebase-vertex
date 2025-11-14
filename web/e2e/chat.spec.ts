import { test, expect } from '@playwright/test';

test.describe('Chat Flow', () => {
  test.beforeEach(async ({ page }) => {
    // Login before each test
    await page.goto('/login');
    // Adjust selectors based on actual login form
    await page.fill('input[name="email"]', 'test@example.com');
    await page.fill('input[name="password"]', 'password123');
    await page.click('button[type="submit"]');
    await page.waitForURL('/dashboard');
  });

  test('user can send message and receive AI response', async ({ page }) => {
    await page.goto('/chat/test-project');

    // Type message
    await page.fill('textarea[placeholder*="Describe your app"]', 'Create a todo app');

    // Send message
    await page.click('button:has-text("Send")');

    // Wait for AI response to appear
    await page.waitForSelector('[data-role="assistant"]', { timeout: 10000 });

    // Verify response exists
    const response = await page.locator('[data-role="assistant"]').textContent();
    expect(response).toBeTruthy();
    expect(response!.length).toBeGreaterThan(0);
  });

  test('user can start app generation', async ({ page }) => {
    await page.goto('/chat/test-project');

    // Send generation request
    await page.fill('textarea', 'Create a todo app with Firebase backend');
    await page.click('button:has-text("Send")');

    // Wait for AI response
    await page.waitForSelector('[data-role="assistant"]');

    // Click generate button
    await page.click('button:has-text("Generate App")');

    // Verify generation started
    await expect(page.locator('text=Generating')).toBeVisible({ timeout: 5000 });
  });
});

