import { test, expect } from '@playwright/test';

test.describe('Category Selection Tests', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.click('text=Study Mode');
  });

  test('should display all three categories', async ({ page }) => {
    // Check that all categories are displayed
    await expect(page.locator('text=🐾 Animals')).toBeVisible();
    await expect(page.locator('text=🍎 Food')).toBeVisible();
    await expect(page.locator('text=🏃 Verbs')).toBeVisible();
  });

  test('should select Animals category and start study session', async ({ page }) => {
    // Click on Animals category
    await page.click('text=🐾 Animals');
    
    // Should be on study page with Animals category
    await expect(page.locator('text=animals')).toBeVisible();
    // Check that we're on the study page by looking for flashcard content
    await expect(page.locator('text=Click to flip')).toBeVisible();
  });

  test('should select Food category and start study session', async ({ page }) => {
    // Click on Food category
    await page.click('text=🍎 Food');
    
    // Should be on study page with Food category
    await expect(page.locator('text=food')).toBeVisible();
    // Check that we're on the study page by looking for flashcard content
    await expect(page.locator('text=Click to flip')).toBeVisible();
  });

  test('should select Verbs category and start study session', async ({ page }) => {
    // Click on Verbs category
    await page.click('text=🏃 Verbs');
    
    // Should be on study page with Verbs category
    await expect(page.locator('text=verbs')).toBeVisible();
    // Check that we're on the study page by looking for flashcard content
    await expect(page.locator('text=Click to flip')).toBeVisible();
  });

  test('should display study mode indicator', async ({ page }) => {
    // Check that study mode is indicated
    await expect(page.locator('text=Study Mode')).toBeVisible();
    await expect(page.locator('text=Select a category to get started')).toBeVisible();
  });

  test('should navigate back to home from category selection', async ({ page }) => {
    // Click back button
    await page.click('text=← Back to Home');
    
    // Should be back on home page
    await expect(page).toHaveURL('/');
    await expect(page.locator('h1')).toContainText('Spanish Flashcards');
  });
}); 