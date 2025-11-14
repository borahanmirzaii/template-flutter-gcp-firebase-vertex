import { Page, expect } from '@playwright/test';

/**
 * Helper functions for chat operations in E2E tests
 */
export class ChatHelper {
  constructor(private page: Page) {}

  /**
   * Navigate to chat for a project
   */
  async goToChat(projectId: string) {
    await this.page.goto(`/chat/${projectId}`);
  }

  /**
   * Send a message in chat
   */
  async sendMessage(message: string) {
    await this.page.fill('textarea[placeholder*="Describe your app"]', message);
    await this.page.click('button:has-text("Send")');
  }

  /**
   * Wait for AI response
   */
  async waitForResponse(timeout: number = 10000) {
    await this.page.waitForSelector('[data-role="assistant"]', { timeout });
  }

  /**
   * Get AI response text
   */
  async getResponseText(): Promise<string | null> {
    const response = this.page.locator('[data-role="assistant"]');
    if (await response.isVisible()) {
      return await response.textContent();
    }
    return null;
  }

  /**
   * Start app generation from chat
   */
  async startGeneration(message: string) {
    await this.sendMessage(message);
    await this.waitForResponse();
    await this.page.click('button:has-text("Generate App")');
    await expect(this.page.locator('text=Generating')).toBeVisible({ timeout: 5000 });
  }

  /**
   * Verify message appears in chat
   */
  async verifyMessageExists(message: string) {
    const messageElement = this.page.locator(`text=${message}`);
    await expect(messageElement).toBeVisible();
  }
}

