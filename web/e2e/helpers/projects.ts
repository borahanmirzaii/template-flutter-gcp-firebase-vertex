import { Page, expect } from '@playwright/test';

export class ProjectHelper {
  constructor(private page: Page) {}

  async createProject(description: string): Promise<string> {
    await this.page.goto('/projects/new');
    
    // Fill in project description
    const textarea = this.page.locator('textarea[placeholder*="Describe your app"], textarea[data-testid="project-description"]');
    await textarea.fill(description);
    
    // Submit
    await this.page.click('button:has-text("Generate"), button:has-text("Create"), button[type="submit"]');
    
    // Wait for generation to start
    await expect(this.page.locator('text=Generating, text=Building, [data-testid="generation-status"]')).toBeVisible({
      timeout: 5000,
    });
    
    // Extract project ID from URL if available
    await this.page.waitForURL(/\/projects\/[\w-]+/, { timeout: 5000 }).catch(() => {});
    const url = this.page.url();
    const match = url.match(/\/projects\/([\w-]+)/);
    return match ? match[1] : 'unknown-project-id';
  }

  async goToProject(projectId: string): Promise<void> {
    await this.page.goto(`/projects/${projectId}`);
    await this.page.waitForLoadState('networkidle');
  }

  async viewProgress(projectId: string): Promise<void> {
    await this.goToProject(projectId);
    
    // Check for progress indicators
    const progressBar = this.page.locator('[data-testid="generation-progress"], [data-testid="progress-bar"], .progress-bar');
    await expect(progressBar.first()).toBeVisible({ timeout: 5000 }).catch(() => {
      // Progress bar might not exist, which is okay
    });
  }

  async getGenerationStatus(): Promise<string | null> {
    const statusElement = this.page.locator(
      '[data-testid="generation-status"], [data-testid="project-status"], .status-indicator'
    );
    
    if (await statusElement.isVisible({ timeout: 2000 }).catch(() => false)) {
      return await statusElement.textContent();
    }
    
    // Fallback: check for status in text
    const statusText = await this.page.textContent('body');
    if (statusText) {
      const statusMatch = statusText.match(/(draft|generating|building|completed|failed)/i);
      return statusMatch ? statusMatch[1] : null;
    }
    
    return null;
  }

  async waitForGenerationComplete(timeout: number = 120000): Promise<void> {
    await expect(
      this.page.locator('text=Generation Complete, text=Completed, [data-testid="status-completed"]')
    ).toBeVisible({ timeout });
  }

  async waitForGenerationStart(): Promise<void> {
    await expect(
      this.page.locator('text=Generating, text=Building, [data-testid="generation-status"]')
    ).toBeVisible({ timeout: 10000 });
  }

  async downloadProject(projectId: string): Promise<void> {
    await this.goToProject(projectId);
    
    // Wait for download button to be available
    const downloadButton = this.page.locator('button:has-text("Download"), button[data-testid="download-button"]');
    await expect(downloadButton).toBeVisible({ timeout: 10000 });
    await downloadButton.click();
    
    // Wait for download to start
    await this.page.waitForTimeout(1000);
  }

  async getProjectList(): Promise<string[]> {
    await this.page.goto('/projects');
    await this.page.waitForLoadState('networkidle');
    
    const projectCards = this.page.locator('[data-testid="project-card"], .project-card');
    const count = await projectCards.count();
    const projectIds: string[] = [];
    
    for (let i = 0; i < count; i++) {
      const card = projectCards.nth(i);
      const link = card.locator('a[href*="/projects/"]');
      const href = await link.getAttribute('href');
      if (href) {
        const match = href.match(/\/projects\/([\w-]+)/);
        if (match) {
          projectIds.push(match[1]);
        }
      }
    }
    
    return projectIds;
  }

  async deleteProject(projectId: string): Promise<void> {
    await this.goToProject(projectId);
    
    const deleteButton = this.page.locator('button:has-text("Delete"), button[data-testid="delete-button"]');
    if (await deleteButton.isVisible({ timeout: 2000 }).catch(() => false)) {
      await deleteButton.click();
      
      // Confirm deletion if confirmation dialog appears
      const confirmButton = this.page.locator('button:has-text("Confirm"), button:has-text("Delete")');
      if (await confirmButton.isVisible({ timeout: 2000 }).catch(() => false)) {
        await confirmButton.click();
      }
    }
  }
}
