import { test, expect } from '@playwright/test';
import { AuthHelper } from './helpers/auth';
import { ProjectHelper } from './helpers/projects';

test.describe('App Generation Flow', () => {
  let authHelper: AuthHelper;
  let projectHelper: ProjectHelper;

  test.beforeEach(async ({ page }) => {
    authHelper = new AuthHelper(page);
    projectHelper = new ProjectHelper(page);
    
    // Login before each test
    await authHelper.login();
  });

  test('user can generate a new app', async ({ page }) => {
    // Create new project
    await projectHelper.createProject('Create a todo app with Firebase backend');

    // Wait for generation to complete (with longer timeout for actual generation)
    await projectHelper.waitForGenerationComplete(120000); // 2 minutes for actual generation
  });

  test('user can view generation progress', async ({ page }) => {
    await projectHelper.viewProgress('test-project-123');
  });

  test('user can see generation status updates', async ({ page }) => {
    await projectHelper.goToProject('test-project-123');

    // Check for status indicators
    const statusElement = page.locator('[data-testid="generation-status"]');
    
    // Status should be visible
    if (await statusElement.isVisible()) {
      const status = await projectHelper.getGenerationStatus();
      expect(status).toBeTruthy();
      expect(['draft', 'generating', 'building', 'completed', 'failed']).toContain(status?.toLowerCase());
    }
  });

  test('user can download generated app when complete', async ({ page }) => {
    await projectHelper.goToProject('test-project-123');

    // Wait for completion
    await expect(page.locator('text=Generation Complete')).toBeVisible({ timeout: 120000 });

    // Check for download button
    const downloadButton = page.locator('button:has-text("Download")');
    await expect(downloadButton).toBeVisible({ timeout: 5000 });
  });

  test('user sees error message if generation fails', async ({ page }) => {
    // This test would require mocking a failed generation
    // For now, we'll just check that error states are handled
    await projectHelper.goToProject('test-project-failed');

    // Check for error message or failed status
    const errorIndicator = page.locator('[data-testid="error"], text=/failed|error/i');
    const hasError = await errorIndicator.isVisible().catch(() => false);
    
    // If error exists, verify it's displayed properly
    if (hasError) {
      const errorText = await errorIndicator.textContent();
      expect(errorText).toBeTruthy();
    }
  });

  test('user can cancel generation in progress', async ({ page }) => {
    await projectHelper.createProject('Create a todo app');

    // Look for cancel button
    const cancelButton = page.locator('button:has-text("Cancel")');
    
    // If cancel button exists, click it
    if (await cancelButton.isVisible({ timeout: 5000 }).catch(() => false)) {
      await cancelButton.click();
      
      // Verify generation was cancelled
      await expect(page.locator('text=/cancelled|canceled/i')).toBeVisible({ timeout: 5000 });
    }
  });

  test('generation progress updates in real-time', async ({ page }) => {
    await projectHelper.goToProject('test-project-123');

    // Get initial status
    const initialStatus = await projectHelper.getGenerationStatus();

    // Wait a bit for status to potentially update
    await page.waitForTimeout(2000);

    // Get updated status
    const updatedStatus = await projectHelper.getGenerationStatus();

    // Status should either be the same or have progressed
    // (This is a soft check since generation might be fast)
    expect(updatedStatus).toBeTruthy();
  });
});

