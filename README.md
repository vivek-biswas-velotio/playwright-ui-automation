# Playwright UI Automation Framework

A comprehensive Playwright-TypeScript UI automation framework following the Page Object Model (POM) pattern for testing [AutomationExercise.com](https://automationexercise.com/) - a full-fledged practice website for automation engineers.

## 🚀 Features

- **Page Object Model (POM)** - Clean separation of page logic and test logic
- **TypeScript** - Full type safety and IntelliSense support
- **Parallel Execution** - Run tests in parallel for faster execution
- **Multiple Browsers** - Support for Chrome, Firefox, Safari, and mobile browsers
- **Rich Reporting** - HTML, JSON, and JUnit XML reports
- **Cross-platform** - Works on Windows, macOS, and Linux
- **Screenshot & Video** - Automatic capture on test failure
- **Reusable Components** - Base page class with common utilities
- **Test Data Generation** - Dynamic test data generation utilities
- **CI/CD Ready** - Easy integration with CI/CD pipelines

## 📁 Project Structure

```
playwright-ui-automation/
├── tests/
│   ├── fixtures/
│   │   └── base-fixtures.ts          # Extended test fixtures with page objects
│   ├── pages/                         # Page Object Models
│   │   ├── home.page.ts               # Home page object
│   │   ├── login.page.ts              # Login/Signup page object
│   │   ├── signup.page.ts             # Account creation page object
│   │   ├── products.page.ts           # Products listing page object
│   │   ├── contact.page.ts            # Contact form page object
│   │   └── cart.page.ts               # Shopping cart page object
│   ├── specs/                         # Test specifications
│   │   ├── authentication.spec.ts     # Registration, login, logout tests
│   │   ├── products.spec.ts           # Product listing, search tests
│   │   ├── subscription.spec.ts       # Newsletter subscription tests
│   │   └── contact.spec.ts            # Contact form tests
│   └── utils/                         # Utility classes
│       ├── base-page.ts               # Base page class with common methods
│       └── test-data-generator.ts     # Test data generation utilities
├── playwright.config.ts               # Playwright configuration
├── tsconfig.json                      # TypeScript configuration
├── package.json                       # Dependencies and scripts
└── README.md                          # This file
```

## 🛠️ Setup & Installation

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation Steps

1. Clone the repository or navigate to the project directory:
```bash
cd playwright-ui-automation
```

2. Install dependencies:
```bash
npm install
```

3. Install Playwright browsers:
```bash
npx playwright install
```

4. Create environment file (optional):
```bash
cp .env.example .env
```

## 🧪 Running Tests

### Run all tests
```bash
npm test
```

### Run tests in headed mode (with browser UI)
```bash
npm run test:headed
```

### Run tests in debug mode
```bash
npm run test:debug
```

### Run tests with Playwright UI
```bash
npm run test:ui
```

### Run tests on specific browser
```bash
npm run test:chrome
npm run test:firefox
npm run test:safari
```

### Run tests in parallel
```bash
npm run test:parallel
```

### Run tests by tag
```bash
# Run smoke tests only
npm run test:smoke

# Run regression tests
npm run test:regression
```

### Run specific test file
```bash
npx playwright test tests/specs/authentication.spec.ts
```

### Run specific test by name
```bash
npx playwright test -g "Login User with correct email"
```

## 📊 Test Reports

### View HTML report
```bash
npm run test:report
```

Reports are generated in the following locations:
- **HTML Report**: `test-results/html-report/`
- **JSON Report**: `test-results/json-report/`
- **JUnit XML**: `test-results/junit-report/`

## 🎯 Test Coverage

### Authentication Tests (`authentication.spec.ts`)
- ✅ Test Case 1: Register User
- ✅ Test Case 2: Login User with correct email and password
- ✅ Test Case 3: Login User with incorrect email and password
- ✅ Test Case 4: Logout User
- ✅ Test Case 5: Register User with existing email

### Products Tests (`products.spec.ts`)
- ✅ Test Case 8: Verify All Products and product detail page
- ✅ Test Case 9: Search Product
- ✅ Search Product with different keywords
- ✅ View Product Details for multiple products

### Subscription Tests (`subscription.spec.ts`)
- ✅ Test Case 10: Verify Subscription in home page
- ✅ Test Case 25: Verify Scroll Up using Arrow button
- ✅ Test Case 26: Verify Scroll Up without Arrow button
- ✅ Verify Subscription with multiple emails

### Contact Form Tests (`contact.spec.ts`)
- ✅ Test Case 6: Contact Us Form
- ✅ Contact Us Form with different data
- ✅ Verify all contact form fields are present

## 📝 Page Object Model (POM) Pattern

### Base Page Class

All page objects extend `BasePage` which provides common utilities:
- Navigation methods
- Click, fill, type operations
- Element visibility checks
- Dropdown selection
- Scrolling operations
- Screenshot capture
- Wait utilities
- Assertion helpers

### Creating a New Page Object

```typescript
import { Page, Locator } from '@playwright/test';
import { BasePage } from '../utils/base-page';

export class NewPage extends BasePage {
  readonly someElement: Locator;

  constructor(page: Page) {
    super(page);
    this.someElement = page.locator('#element-id');
  }

  async performAction(): Promise<void> {
    await this.click(this.someElement);
  }
}
```

### Using Page Objects in Tests

```typescript
import { test, expect } from '../fixtures/base-fixtures';

test('Example test', async ({ homePage, loginPage }) => {
  await homePage.goto();
  await homePage.clickSignupLogin();
  await loginPage.login('email@example.com', 'password');
});
```

## 🔧 Configuration

### Environment Variables

Create a `.env` file in the root directory:

```env
BASE_URL=https://automationexercise.com
TEST_TIMEOUT=60000
HEADLESS=false
WORKERS=4
```

### Playwright Configuration

Edit `playwright.config.ts` to customize:
- Test timeout
- Number of workers (parallel execution)
- Browser configurations
- Screenshot/video settings
- Report formats

## 🎨 Best Practices

1. **Test Independence**: Each test should be able to run independently
2. **Page Object Model**: Keep page logic separate from test logic
3. **Descriptive Names**: Use clear, descriptive names for tests and methods
4. **Wait Strategies**: Use proper waits instead of hard timeouts
5. **Dynamic Data**: Use test data generators to avoid conflicts
6. **Cleanup**: Clean up test data after test execution
7. **Assertions**: Use meaningful assertions with clear error messages
8. **Comments**: Add comments for complex test scenarios

## 🐛 Debugging

### Debug a specific test
```bash
npx playwright test --debug authentication.spec.ts
```

### View test traces
After a test failure, view the trace:
```bash
npx playwright show-trace test-results/trace.zip
```

### Verbose logging
```bash
DEBUG=pw:api npx playwright test
```

## 📚 Utility Functions

### Test Data Generator

Generate random test data:

```typescript
import { TestDataGenerator } from '../utils/test-data-generator';

// Generate email
const email = TestDataGenerator.generateEmail();

// Generate complete user data
const userData = TestDataGenerator.generateUserData();

// Generate contact form data
const contactData = TestDataGenerator.generateContactFormData();
```

## 🔄 CI/CD Integration

### GitHub Actions Example

```yaml
name: Playwright Tests
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: 18
      - run: npm ci
      - run: npx playwright install --with-deps
      - run: npm test
      - uses: actions/upload-artifact@v3
        if: always()
        with:
          name: playwright-report
          path: test-results/
```

## 🤝 Contributing

1. Create tests that are independent and can run in any order
2. Follow the existing Page Object Model pattern
3. Add proper TypeScript types
4. Include meaningful assertions
5. Update README for new features

## 📖 Resources

- [Playwright Documentation](https://playwright.dev/)
- [TypeScript Documentation](https://www.typescriptlang.org/)
- [AutomationExercise Test Cases](https://automationexercise.com/test_cases)
- [Page Object Model Pattern](https://playwright.dev/docs/pom)

## 📄 License

MIT

## 👥 Author

Automation Testing Framework

---

**Happy Testing! 🎉**

