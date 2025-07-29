import { test, expect } from '@playwright/test';

test.describe('Navigation Tests', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('should navigate to Study Mode from home page', async ({ page }) => {
    // Click Study Mode button
    await page.click('text=Study Mode');
    
    // Should be on category selection page (URL stays the same in SPA)
    await expect(page.locator('h1')).toContainText('Study Mode');
  });

  test('should navigate to Quiz Mode from home page', async ({ page }) => {
    // Click Quiz Mode button
    await page.click('text=Quiz Mode');
    
    // Should be on category selection page (URL stays the same in SPA)
    await expect(page.locator('h1')).toContainText('Quiz Mode');
  });

  test('should navigate to Stats from home page', async ({ page }) => {
    // Click Stats button
    await page.click('text=Stats');
    
    // Should be on stats page (URL stays the same in SPA)
    await expect(page.locator('h1')).toContainText('Statistics');
  });

  test('should navigate back to home from category selection', async ({ page }) => {
    // Go to category selection
    await page.click('text=Study Mode');
    
    // Click back button
    await page.click('text=← Back to Home');
    
    // Should be back on home page (URL stays the same in SPA)
    await expect(page.locator('h1')).toContainText('Spanish Flashcards');
  });

  test('should navigate back to home from stats', async ({ page }) => {
    // Go to stats page
    await page.click('text=Stats');
    
    // Click back button
    await page.click('text=← Back to Home');
    
    // Should be back on home page (URL stays the same in SPA)
    await expect(page.locator('h1')).toContainText('Spanish Flashcards');
  });
}); 