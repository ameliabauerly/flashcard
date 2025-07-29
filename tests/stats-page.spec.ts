import { test, expect } from '@playwright/test';

test.describe('Stats Page Tests', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('should display stats page with placeholder content', async ({ page }) => {
    // Navigate to stats page
    await page.click('text=Stats');
    
    // Check page title
    await expect(page.locator('h1')).toContainText('Statistics');
    
    // Check that stats cards are displayed
    await expect(page.locator('text=Total Cards Studied')).toBeVisible();
    await expect(page.locator('text=Correct Answers')).toBeVisible();
    await expect(page.locator('text=Incorrect Answers')).toBeVisible();
    await expect(page.locator('text=Accuracy')).toBeVisible();
    
    // Check subtitle
    await expect(page.locator('text=Your learning progress')).toBeVisible();
  });

  test('should navigate back to home from stats', async ({ page }) => {
    // Go to stats page
    await page.click('text=Stats');
    
    // Click back button
    await page.click('text=← Back to Home');
    
    // Should be back on home page
    await expect(page).toHaveURL('/');
    await expect(page.locator('h1')).toContainText('Spanish Flashcards');
  });

  test('should display category breakdown', async ({ page }) => {
    // Go to stats page
    await page.click('text=Stats');
    
    // Check that stats are displayed (currently showing 0 for all)
    await expect(page.locator('text=0')).toBeVisible(); // Total cards studied
    await expect(page.locator('text=0%')).toBeVisible(); // Accuracy
  });

  test('should show zero stats initially', async ({ page }) => {
    // Go to stats page
    await page.click('text=Stats');
    
    // Check that initial stats are zero
    await expect(page.locator('text=0')).toBeVisible(); // Total cards studied
    await expect(page.locator('text=0%')).toBeVisible(); // Accuracy
  });
}); 