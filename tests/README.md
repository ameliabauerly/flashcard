# E2E Tests for Spanish Flashcards App

This directory contains comprehensive end-to-end tests using Playwright for the Spanish Flashcards application.

## Test Structure

### Test Files

1. **`navigation.spec.ts`** - Tests navigation between pages
   - Home page navigation
   - Back button functionality
   - Page routing

2. **`category-selection.spec.ts`** - Tests category selection functionality
   - Display of all categories
   - Category selection
   - Study mode indication

3. **`flashcard-study.spec.ts`** - Tests core flashcard study functionality
   - Card display and flipping
   - Answer marking (correct/incorrect)
   - Session completion
   - Wrong card tracking

4. **`redo-wrong-cards.spec.ts`** - Tests redo functionality
   - Starting redo sessions
   - Wrong card filtering
   - Clearing wrong cards list

5. **`stats-page.spec.ts`** - Tests statistics page
   - Stats display
   - Placeholder content
   - Navigation

6. **`complete-user-journey.spec.ts`** - Comprehensive user journey tests
   - Full study session flow
   - Redo session flow
   - Wrong cards clearing
   - Complete navigation flow

## Running Tests

### Prerequisites
- Node.js and npm installed
- Playwright browsers installed (`npx playwright install`)

### Commands

```bash
# Run all tests
npm test

# Run tests with UI (interactive)
npm run test:ui

# Run tests in headed mode (see browser)
npm run test:headed

# Run tests in debug mode
npm run test:debug

# Run specific test file
npx playwright test navigation.spec.ts

# Run tests on specific browser
npx playwright test --project=chromium
```

## Test Coverage

### ✅ Implemented Features Tested

**Phase 1: Project Setup and Static Pages**
- ✅ Home page navigation
- ✅ Category selection
- ✅ Stats page display

**Phase 2: Flashcard Study Mode**
- ✅ Card display and flipping
- ✅ Answer marking (correct/incorrect)
- ✅ Wrong card tracking
- ✅ Session completion

**Phase 3: Redo Mode**
- ✅ Redo wrong cards functionality
- ✅ Wrong card filtering
- ✅ Clear wrong cards list

### 🔄 Test Scenarios Covered

1. **Navigation Flow**
   - Home → Study Mode → Category Selection → Study Session
   - Home → Quiz Mode → Category Selection
   - Home → Stats → Back to Home
   - Back button navigation from all pages

2. **Study Session Flow**
   - Card display (Spanish side)
   - Card flipping (Spanish → English)
   - Answer marking (✅ Right / ❌ Wrong)
   - Progress through all cards
   - Session completion

3. **Wrong Card Management**
   - Tracking wrong answers
   - Redo session with wrong cards only
   - Clearing wrong cards list
   - Conditional display of redo button

4. **User Experience**
   - Button visibility and interactions
   - Page transitions
   - Content display
   - Error handling

## Test Data

Tests use the static flashcard data from `src/data/flashcards.ts`:
- **Animals category**: 3 cards
- **Food category**: 3 cards  
- **Verbs category**: 3 cards

## Browser Support

Tests run on multiple browsers:
- **Chromium** (Chrome-like)
- **Firefox**
- **WebKit** (Safari-like)
- **Mobile Chrome** (Pixel 5)
- **Mobile Safari** (iPhone 12)

## Continuous Integration

The test configuration supports CI environments:
- Automatic retries on failure
- Parallel test execution
- HTML report generation
- Trace collection for debugging

## Debugging

If tests fail:
1. Run with `--headed` to see browser actions
2. Run with `--debug` for step-by-step debugging
3. Check generated HTML reports in `playwright-report/`
4. Use `--trace on` for detailed execution traces 