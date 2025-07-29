import { test, expect } from '@playwright/test';

test.describe('Flashcard Study Tests', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.click('text=Study Mode');
    await page.click('text=Animals');
  });

  test('should display flashcard with Spanish word initially', async ({ page }) => {
    // Check that a Spanish word is displayed
    const cardText = await page.locator('h2').textContent();
    expect(cardText).toBeTruthy();
    
    // Check that "Click to flip" instruction is visible
    await expect(page.locator('text=Click to flip')).toBeVisible();
  });

  test('should flip card to show English translation', async ({ page }) => {
    // Get initial Spanish text
    const spanishText = await page.locator('h2').textContent();
    
    // Click the card to flip it
    await page.click('div[class*="cursor-pointer"]');
    
    // Check that the text has changed (now showing English)
    const englishText = await page.locator('h2').textContent();
    expect(englishText).not.toBe(spanishText);
    
    // Check that "Click to flip" is no longer visible
    await expect(page.locator('text=Click to flip')).not.toBeVisible();
  });

  test('should show answer buttons after flipping', async ({ page }) => {
    // Flip the card
    await page.click('div[class*="cursor-pointer"]');
    
    // Check that answer buttons appear
    await expect(page.locator('text=✅ I got it right')).toBeVisible();
    await expect(page.locator('text=❌ I got it wrong')).toBeVisible();
  });

  test('should mark answer as correct and move to next card', async ({ page }) => {
    // Flip the card
    await page.click('div[class*="cursor-pointer"]');
    
    // Get current card text
    const currentText = await page.locator('h2').textContent();
    
    // Click "I got it right"
    await page.click('text=✅ I got it right');
    
    // Check that we're on a new card (text should be different)
    const newText = await page.locator('h2').textContent();
    expect(newText).not.toBe(currentText);
    
    // Check that we're back to Spanish side
    await expect(page.locator('text=Click to flip')).toBeVisible();
  });

  test('should mark answer as wrong and move to next card', async ({ page }) => {
    // Flip the card
    await page.click('div[class*="cursor-pointer"]');
    
    // Get current card text
    const currentText = await page.locator('h2').textContent();
    
    // Click "I got it wrong"
    await page.click('text=❌ I got it wrong');
    
    // Check that we're on a new card (text should be different)
    const newText = await page.locator('h2').textContent();
    expect(newText).not.toBe(currentText);
    
    // Check that we're back to Spanish side
    await expect(page.locator('text=Click to flip')).toBeVisible();
  });

  test('should complete study session and show completion message', async ({ page }) => {
    // Complete all cards in the category
    for (let i = 0; i < 10; i++) { // Assuming max 10 cards per category
      try {
        // Flip card
        await page.click('div[class*="cursor-pointer"]');
        
        // Mark as correct
        await page.click('text=✅ I got it right');
        
        // Wait a moment for transition
        await page.waitForTimeout(500);
      } catch (e) {
        // Session completed
        break;
      }
    }
    
    // Check completion message
    await expect(page.locator('text=Study session complete!')).toBeVisible();
  });

  test('should show redo wrong cards button when there are wrong cards', async ({ page }) => {
    // Mark first card as wrong
    await page.click('div[class*="cursor-pointer"]');
    await page.click('text=❌ I got it wrong');
    
    // Mark second card as wrong
    await page.click('div[class*="cursor-pointer"]');
    await page.click('text=❌ I got it wrong');
    
    // Complete the session
    for (let i = 0; i < 8; i++) { // Complete remaining cards
      try {
        await page.click('div[class*="cursor-pointer"]');
        await page.click('text=✅ I got it right');
        await page.waitForTimeout(500);
      } catch (e) {
        break;
      }
    }
    
    // Check that redo button appears
    await expect(page.locator('text=🔄 Redo Wrong Cards')).toBeVisible();
  });

  test('should not show redo button when no wrong cards', async ({ page }) => {
    // Complete session with all correct answers
    for (let i = 0; i < 10; i++) {
      try {
        await page.click('div[class*="cursor-pointer"]');
        await page.click('text=✅ I got it right');
        await page.waitForTimeout(500);
      } catch (e) {
        break;
      }
    }
    
    // Check that redo button does not appear
    await expect(page.locator('text=🔄 Redo Wrong Cards')).not.toBeVisible();
  });

  test('should navigate back to home from study session', async ({ page }) => {
    // Click back button
    await page.click('text=← Back to Home');
    
    // Should be back on home page
    await expect(page).toHaveURL('/');
    await expect(page.locator('h1')).toContainText('Spanish Flashcards');
  });
}); 