import { Page, expect } from '@playwright/test';

/**
 * Helper functions for project operations in E2E tests
 */
export class ProjectHelper {
  constructor(private page: Page) {}

  /**
   * Create a new project
   */
  async createProject(description: string) {
    await this.page.goto('/projects/new');
    await this.page.fill('textarea[placeholder*="Describe your app"]', description);
    await this.page.click('button:has-text("Generate")');
    await expect(this.page.locator('text=Generating')).toBeVisible({ timeout: 5000 });
  }

  /**
   * Navigate to project page
   */
  async goToProject(projectId: string) {
    await this.page.goto(`/projects/${projectId}`);
  }

  /**
   * Wait for generation to complete
   */
  async waitForGenerationComplete(timeout: number = 60000) {
    await expect(this.page.locator('text=Generation Complete')).toBeVisible({ timeout });
  }

  /**
   * Check generation status
   */
  async getGenerationStatus(): Promise<string | null> {
    const statusElement = this.page.locator('[data-testid="generation-status"]');
    if (await statusElement.isVisible()) {
      return await statusElement.textContent();
    }
    return null;
  }

  /**
   * View project progress
   */
  async viewProgress(projectId: string) {
    await this.goToProject(projectId);
    const progressBar = this.page.locator('[data-testid="generation-progress"]');
    await expect(progressBar).toBeVisible();
  }
}

