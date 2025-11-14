import { test, expect } from '@playwright/test';
import { AuthHelper } from './helpers/auth';

test.describe('Authentication', () => {
  let authHelper: AuthHelper;

  test.beforeEach(async ({ page }) => {
    authHelper = new AuthHelper(page);
  });

  test('user can sign up', async ({ page }) => {
    const email = `test-${Date.now()}@example.com`;
    await authHelper.signup(email, 'password123');

    // Verify redirect to dashboard
    expect(page.url()).toContain('/dashboard');
    
    // Verify user is logged in
    expect(await authHelper.isLoggedIn()).toBe(true);
  });

  test('user can log in', async ({ page }) => {
    await authHelper.login();

    // Verify redirect to dashboard
    expect(page.url()).toContain('/dashboard');
    
    // Verify user is logged in
    expect(await authHelper.isLoggedIn()).toBe(true);
  });

  test('user can log out', async ({ page }) => {
    // First login
    await authHelper.login();

    // Log out
    await authHelper.logout();

    // Verify redirect to login
    expect(page.url()).toContain('/login');
    
    // Verify user is logged out
    expect(await authHelper.isLoggedIn()).toBe(false);
  });

  test('user cannot login with invalid credentials', async ({ page }) => {
    await page.goto('/login');
    await page.fill('input[name="email"]', 'invalid@example.com');
    await page.fill('input[name="password"]', 'wrongpassword');
    await page.click('button[type="submit"]');

    // Should show error message
    await expect(page.locator('text=/invalid|error|incorrect/i')).toBeVisible({ timeout: 5000 });
    
    // Should stay on login page
    expect(page.url()).toContain('/login');
  });

  test('user cannot sign up with mismatched passwords', async ({ page }) => {
    await page.goto('/signup');
    await page.fill('input[name="email"]', 'test@example.com');
    await page.fill('input[name="password"]', 'password123');
    await page.fill('input[name="confirmPassword"]', 'password456');
    await page.click('button[type="submit"]');

    // Should show validation error
    await expect(page.locator('text=/password|match/i')).toBeVisible({ timeout: 5000 });
    
    // Should stay on signup page
    expect(page.url()).toContain('/signup');
  });

  test('protected routes redirect to login when not authenticated', async ({ page }) => {
    // Try to access dashboard without login
    await page.goto('/dashboard');

    // Should redirect to login
    await page.waitForURL('/login', { timeout: 5000 });
    expect(page.url()).toContain('/login');
  });
});

