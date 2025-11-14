import { Page, expect } from '@playwright/test';

export class ChatHelper {
  constructor(private page: Page) {}

  async goToChat(projectId: string): Promise<void> {
    await this.page.goto(`/chat/${projectId}`);
    await this.page.waitForLoadState('networkidle');
  }

  async sendMessage(message: string): Promise<void> {
    const textarea = this.page.locator('textarea[placeholder*="Describe your app"], textarea[placeholder*="message"], textarea[data-testid="chat-input"]');
    await textarea.fill(message);
    await this.page.click('button:has-text("Send"), button[type="submit"][data-testid="send-button"]');
  }

  async waitForResponse(timeout: number = 10000): Promise<void> {
    await this.page.waitForSelector('[data-role="assistant"], [data-testid="assistant-message"], .assistant-message', {
      timeout,
    });
  }

  async getResponseText(): Promise<string | null> {
    const responseElement = this.page.locator('[data-role="assistant"], [data-testid="assistant-message"], .assistant-message').first();
    return await responseElement.textContent();
  }

  async verifyMessageExists(message: string): Promise<void> {
    const messageElement = this.page.locator(`text=${message}, [data-role="user"]:has-text("${message}")`);
    await expect(messageElement).toBeVisible({ timeout: 5000 });
  }

  async startGeneration(description: string): Promise<void> {
    // Send the description
    await this.sendMessage(description);
    
    // Wait for AI response
    await this.waitForResponse();
    
    // Click generate button if it exists
    const generateButton = this.page.locator('button:has-text("Generate App"), button:has-text("Generate"), button[data-testid="generate-button"]');
    if (await generateButton.isVisible({ timeout: 5000 }).catch(() => false)) {
      await generateButton.click();
    }
  }

  async getMessageCount(): Promise<number> {
    const messages = this.page.locator('[data-role="user"], [data-role="assistant"], [data-testid="message"]');
    return await messages.count();
  }

  async clearChat(): Promise<void> {
    const clearButton = this.page.locator('button:has-text("Clear"), button[data-testid="clear-chat"]');
    if (await clearButton.isVisible({ timeout: 2000 }).catch(() => false)) {
      await clearButton.click();
      await this.page.waitForTimeout(500);
    }
  }
}
