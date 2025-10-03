# Quick Start Guide

## Prerequisites
- Node.js v16+ installed
- npm or yarn package manager

## Setup (First Time)

1. **Install Dependencies**
```bash
npm install
```

2. **Install Playwright Browsers**
```bash
npx playwright install
```

## Running Tests

### Run All Tests
```bash
npm test
```

### Run Specific Test File
```bash
# Authentication tests
npx playwright test tests/specs/authentication.spec.ts

# Products tests
npx playwright test tests/specs/products.spec.ts

# Subscription tests
npx playwright test tests/specs/subscription.spec.ts

# Contact form tests
npx playwright test tests/specs/contact.spec.ts
```

### Run Tests by Tag
```bash
# Smoke tests only
npm run test:smoke

# Regression tests
npm run test:regression
```

### Run in Headed Mode (See Browser)
```bash
npm run test:headed
```

### Run with Playwright UI (Interactive)
```bash
npm run test:ui
```

### Debug Mode
```bash
npm run test:debug
```

## View Test Reports

After running tests, view the HTML report:
```bash
npm run test:report
```

## Test Structure

```
tests/
├── fixtures/          # Test fixtures with page objects
├── pages/            # Page Object Models
├── specs/            # Test specifications
└── utils/            # Utilities and helpers
```

## Writing Your First Test

1. **Create a new page object** (if needed) in `tests/pages/`
2. **Add the page to fixtures** in `tests/fixtures/base-fixtures.ts`
3. **Write your test** in `tests/specs/`

Example:
```typescript
import { test, expect } from '../fixtures/base-fixtures';

test('My first test', async ({ homePage }) => {
  await homePage.goto();
  expect(await homePage.verifyHomePageVisible()).toBeTruthy();
});
```

## Common Commands

| Command | Description |
|---------|-------------|
| `npm test` | Run all tests |
| `npm run test:headed` | Run tests with browser visible |
| `npm run test:debug` | Debug tests step by step |
| `npm run test:ui` | Interactive test runner |
| `npm run test:chrome` | Run on Chrome only |
| `npm run test:firefox` | Run on Firefox only |
| `npm run test:report` | View HTML report |
| `npm run test:smoke` | Run smoke tests |

## Tips

- Use `test.only` to run a single test during development
- Use `test.skip` to skip flaky tests temporarily
- Check test reports in `test-results/html-report/`
- Screenshots and videos are saved on failure
- Tests run in parallel by default (4 workers)

## Need Help?

- Check the [README.md](README.md) for detailed documentation
- Check the [.cursorrules](.cursorrules) for development guidelines
- Visit [Playwright Docs](https://playwright.dev/)
- Visit [AutomationExercise Test Cases](https://automationexercise.com/test_cases)

Happy Testing! 🚀

