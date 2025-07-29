import { test, expect } from '@playwright/test';

test.describe('Redo Wrong Cards Tests', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.click('text=Study Mode');
    await page.click('text=🐾 Animals');
  });

  test('should start redo session with wrong cards', async ({ page }) => {
    // Mark some cards as wrong to create wrong cards list
    await page.click('div[class*="cursor-pointer"]');
    await page.click('text=❌ I got it wrong');
    
    await page.click('div[class*="cursor-pointer"]');
    await page.click('text=❌ I got it wrong');
    
    // Complete the session (1 more card)
    await page.click('div[class*="cursor-pointer"]');
    await page.click('text=✅ I got it right');
    await page.waitForTimeout(500);
    
    // Click redo wrong cards button
    await page.click('text=🔄 Redo Wrong Cards');
    
    // Should be in redo session
    await expect(page.locator('h1')).toContainText('Study Cards');
    await expect(page.locator('text=Redo Session')).toBeVisible();
  });

  test('should only show previously wrong cards in redo session', async ({ page }) => {
    // Mark specific cards as wrong
    const wrongCards: string[] = [];
    
    // Mark first card as wrong
    await page.click('div[class*="cursor-pointer"]');
    const firstCard = await page.locator('h2').textContent();
    if (firstCard) wrongCards.push(firstCard);
    await page.click('text=❌ I got it wrong');
    
    // Mark second card as wrong
    await page.click('div[class*="cursor-pointer"]');
    const secondCard = await page.locator('h2').textContent();
    if (secondCard) wrongCards.push(secondCard);
    await page.click('text=❌ I got it wrong');
    
    // Complete the session (1 more card)
    await page.click('div[class*="cursor-pointer"]');
    await page.click('text=✅ I got it right');
    await page.waitForTimeout(500);
    
    // Start redo session
    await page.click('text=🔄 Redo Wrong Cards');
    
    // Check that we see one of the wrong cards
    const redoCard = await page.locator('h2').textContent();
    expect(wrongCards).toContain(redoCard);
  });

  test('should complete redo session and return to home', async ({ page }) => {
    // Create wrong cards
    await page.click('div[class*="cursor-pointer"]');
    await page.click('text=❌ I got it wrong');
    
    await page.click('div[class*="cursor-pointer"]');
    await page.click('text=❌ I got it wrong');
    
    // Complete original session (1 more card)
    await page.click('div[class*="cursor-pointer"]');
    await page.click('text=✅ I got it right');
    await page.waitForTimeout(500);
    
    // Start redo session
    await page.click('text=🔄 Redo Wrong Cards');
    
    // Complete redo session (2 wrong cards)
    for (let i = 0; i < 2; i++) {
      await page.click('div[class*="cursor-pointer"]');
      await page.click('text=✅ I got it right');
      await page.waitForTimeout(500);
    }
    
    // Should show completion message
    await expect(page.locator('text=Study Complete!')).toBeVisible();
    
    // Navigate back to home
    await page.click('text=← Back to Home');
    await expect(page).toHaveURL('/');
  });

  test('should clear wrong cards list from home page', async ({ page }) => {
    // Create wrong cards in a session
    await page.click('div[class*="cursor-pointer"]');
    await page.click('text=❌ I got it wrong');
    
    // Complete session (2 more cards)
    for (let i = 0; i < 2; i++) {
      await page.click('div[class*="cursor-pointer"]');
      await page.click('text=✅ I got it right');
      await page.waitForTimeout(500);
    }
    
    // Go back to home
    await page.click('text=← Back to Home');
    
    // Check that clear wrong cards button is visible
    await expect(page.locator('text=Clear Wrong Cards List')).toBeVisible();
    
    // Click clear button
    await page.click('text=Clear Wrong Cards List');
    
    // Button should no longer be visible
    await expect(page.locator('text=Clear Wrong Cards List')).not.toBeVisible();
  });

  test('should not show clear button when no wrong cards', async ({ page }) => {
    // Complete session with all correct answers (3 cards)
    for (let i = 0; i < 3; i++) {
      await page.click('div[class*="cursor-pointer"]');
      await page.click('text=✅ I got it right');
      await page.waitForTimeout(500);
    }
    
    // Go back to home
    await page.click('text=← Back to Home');
    
    // Clear button should not be visible
    await expect(page.locator('text=Clear Wrong Cards List')).not.toBeVisible();
  });
}); 