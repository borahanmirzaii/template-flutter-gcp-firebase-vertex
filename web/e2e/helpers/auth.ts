import { Page, expect } from '@playwright/test';

export class AuthHelper {
  constructor(private page: Page) {}

  async login(email: string = 'test@example.com', password: string = 'password123'): Promise<void> {
    await this.page.goto('/login');
    await this.page.fill('input[name="email"]', email);
    await this.page.fill('input[name="password"]', password);
    await this.page.click('button[type="submit"]');
    await this.page.waitForURL('/dashboard', { timeout: 10000 });
  }

  async signup(email: string, password: string, confirmPassword?: string): Promise<void> {
    await this.page.goto('/signup');
    await this.page.fill('input[name="email"]', email);
    await this.page.fill('input[name="password"]', password);
    if (confirmPassword !== undefined) {
      await this.page.fill('input[name="confirmPassword"]', confirmPassword);
    } else {
      await this.page.fill('input[name="confirmPassword"]', password);
    }
    await this.page.click('button[type="submit"]');
    await this.page.waitForURL('/dashboard', { timeout: 10000 });
  }

  async logout(): Promise<void> {
    await this.page.click('button:has-text("Logout"), button:has-text("Sign Out")');
    await this.page.waitForURL('/login', { timeout: 5000 });
  }

  async isLoggedIn(): Promise<boolean> {
    try {
      // Check for user-specific elements that indicate logged-in state
      const userIndicator = this.page.locator('[data-testid="user-menu"], [data-testid="user-avatar"], button:has-text("Logout")');
      return await userIndicator.isVisible({ timeout: 2000 }).catch(() => false);
    } catch {
      return false;
    }
  }

  async waitForAuthState(): Promise<void> {
    // Wait for auth state to settle
    await this.page.waitForTimeout(1000);
  }
}
