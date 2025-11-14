import { Page } from '@playwright/test';

/**
 * Helper functions for authentication in E2E tests
 */
export class AuthHelper {
  constructor(private page: Page) {}

  /**
   * Login with test credentials
   */
  async login(email: string = 'test@example.com', password: string = 'password123') {
    await this.page.goto('/login');
    await this.page.fill('input[name="email"]', email);
    await this.page.fill('input[name="password"]', password);
    await this.page.click('button[type="submit"]');
    await this.page.waitForURL('/dashboard', { timeout: 10000 });
  }

  /**
   * Sign up with new credentials
   */
  async signup(email: string, password: string) {
    await this.page.goto('/signup');
    await this.page.fill('input[name="email"]', email);
    await this.page.fill('input[name="password"]', password);
    await this.page.fill('input[name="confirmPassword"]', password);
    await this.page.click('button[type="submit"]');
    await this.page.waitForURL('/dashboard', { timeout: 10000 });
  }

  /**
   * Logout
   */
  async logout() {
    await this.page.click('button:has-text("Logout")');
    await this.page.waitForURL('/login', { timeout: 5000 });
  }

  /**
   * Check if user is logged in
   */
  async isLoggedIn(): Promise<boolean> {
    const url = this.page.url();
    return !url.includes('/login') && !url.includes('/signup');
  }
}

