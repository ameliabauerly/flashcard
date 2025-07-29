import { test, expect } from '@playwright/test';

test.describe('Complete User Journey Tests', () => {
  test('should complete full study session journey', async ({ page }) => {
    // Start at home page
    await page.goto('/');
    await expect(page.locator('h1')).toContainText('Spanish Flashcards');
    
    // Navigate to Study Mode
    await page.click('text=Study Mode');
    await expect(page.locator('h1')).toContainText('Choose a Category');
    
    // Select Animals category
    await page.click('text=🐾 Animals');
    await expect(page.locator('text=animals')).toBeVisible();
    await expect(page.locator('text=Click to flip')).toBeVisible();
    
    // Study first card
    const firstCard = await page.locator('h2').textContent();
    await expect(page.locator('text=Click to flip')).toBeVisible();
    
    // Flip card
    await page.click('div[class*="cursor-pointer"]');
    await expect(page.locator('text=✅ I got it right')).toBeVisible();
    await expect(page.locator('text=❌ I got it wrong')).toBeVisible();
    
    // Mark as correct
    await page.click('text=✅ I got it right');
    
    // Should be on next card
    const secondCard = await page.locator('h2').textContent();
    expect(secondCard).not.toBe(firstCard);
    await expect(page.locator('text=Click to flip')).toBeVisible();
    
    // Study second card
    await page.click('div[class*="cursor-pointer"]');
    await page.click('text=❌ I got it wrong');
    
    // Continue studying until completion (2 more cards)
    for (let i = 0; i < 2; i++) {
      await page.click('div[class*="cursor-pointer"]');
      await page.click('text=✅ I got it right');
      await page.waitForTimeout(300);
    }
    
    // Should show completion message
    await expect(page.locator('text=Study Complete!')).toBeVisible();
    
    // Should show redo button (since we marked one wrong)
    await expect(page.locator('text=🔄 Redo Wrong Cards')).toBeVisible();
    
    // Navigate back to home
    await page.click('text=← Back to Home');
    await expect(page).toHaveURL('/');
    await expect(page.locator('h1')).toContainText('Spanish Flashcards');
  });

  test('should complete redo session journey', async ({ page }) => {
    // Start study session
    await page.goto('/');
    await page.click('text=Study Mode');
    await page.click('text=🐾 Animals');
    
    // Mark some cards as wrong
    await page.click('div[class*="cursor-pointer"]');
    await page.click('text=❌ I got it wrong');
    
    await page.click('div[class*="cursor-pointer"]');
    await page.click('text=❌ I got it wrong');
    
    // Complete session (1 more card)
    await page.click('div[class*="cursor-pointer"]');
    await page.click('text=✅ I got it right');
    await page.waitForTimeout(300);
    
    // Start redo session
    await page.click('text=🔄 Redo Wrong Cards');
    await expect(page.locator('text=Redo Session')).toBeVisible();
    
    // Complete redo session (2 wrong cards)
    for (let i = 0; i < 2; i++) {
      await page.click('div[class*="cursor-pointer"]');
      await page.click('text=✅ I got it right');
      await page.waitForTimeout(300);
    }
    
    // Should show completion
    await expect(page.locator('text=Study Complete!')).toBeVisible();
    
    // Navigate back to home
    await page.click('text=← Back to Home');
    await expect(page).toHaveURL('/');
  });

  test('should clear wrong cards and verify', async ({ page }) => {
    // Create wrong cards
    await page.goto('/');
    await page.click('text=Study Mode');
    await page.click('text=🐾 Animals');
    
    await page.click('div[class*="cursor-pointer"]');
    await page.click('text=❌ I got it wrong');
    
    // Complete session (2 more cards)
    for (let i = 0; i < 2; i++) {
      await page.click('div[class*="cursor-pointer"]');
      await page.click('text=✅ I got it right');
      await page.waitForTimeout(300);
    }
    
    // Go back to home
    await page.click('text=← Back to Home');
    
    // Clear wrong cards
    await expect(page.locator('text=Clear Wrong Cards List')).toBeVisible();
    await page.click('text=Clear Wrong Cards List');
    
    // Button should disappear
    await expect(page.locator('text=Clear Wrong Cards List')).not.toBeVisible();
  });

  test('should navigate through all pages', async ({ page }) => {
    // Test navigation to all pages
    await page.goto('/');
    
    // Go to Stats
    await page.click('text=Stats');
    await expect(page.locator('h1')).toContainText('Statistics');
    await page.click('text=← Back to Home');
    
    // Go to Study Mode
    await page.click('text=Study Mode');
    await expect(page.locator('h1')).toContainText('Choose a Category');
    await page.click('text=← Back to Home');
    
    // Go to Quiz Mode
    await page.click('text=Quiz Mode');
    await expect(page.locator('h1')).toContainText('Choose a Category');
    await page.click('text=← Back to Home');
    
    // Should be back on home
    await expect(page).toHaveURL('/');
  });
}); 