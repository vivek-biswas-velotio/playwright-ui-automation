import { test, expect } from '../fixtures/base-fixtures';
import { TestDataGenerator } from '../utils/test-data-generator';

test.describe('Subscription Tests', () => {
  test('Test Case 10: Verify Subscription in home page @smoke @regression', async ({ 
    homePage 
  }) => {
    const email = TestDataGenerator.generateEmail();

    // 1. Launch browser and navigate
    await homePage.goto();

    // 2. Verify that home page is visible successfully
    expect(await homePage.verifyHomePageVisible()).toBeTruthy();

    // 3. Scroll down to footer
    await homePage.scrollToBottom();

    // 4. Verify text 'SUBSCRIPTION'
    await homePage.verifySubscriptionSectionVisible();

    // 5. Enter email address in input and click arrow button
    await homePage.subscribeToNewsletter(email);

    // 6. Verify success message 'You have been successfully subscribed!' is visible
    await homePage.verifySubscriptionSuccess();
  });

  test('Test Case: Verify Subscription with multiple emails @regression', async ({ 
    homePage 
  }) => {
    await homePage.goto();
    expect(await homePage.verifyHomePageVisible()).toBeTruthy();

    // Test subscription with multiple email formats
    const emails = [
      TestDataGenerator.generateEmail('user1'),
      TestDataGenerator.generateEmail('user2'),
      TestDataGenerator.generateEmail('user3')
    ];

    for (const email of emails) {
      await homePage.goto(); // Refresh page for each subscription
      await homePage.scrollToBottom();
      await homePage.verifySubscriptionSectionVisible();
      await homePage.subscribeToNewsletter(email);
      await homePage.verifySubscriptionSuccess();
    }
  });

  test('Test Case 25: Verify Scroll Up using Arrow button and Scroll Down @regression', async ({ 
    homePage,
    page 
  }) => {
    // 1. Launch browser and navigate
    await homePage.goto();

    // 2. Verify that home page is visible successfully
    expect(await homePage.verifyHomePageVisible()).toBeTruthy();

    // 3. Scroll down page to bottom
    await homePage.scrollToBottom();

    // 4. Verify 'SUBSCRIPTION' is visible
    await homePage.verifySubscriptionSectionVisible();

    // 5. Scroll up page to top
    await homePage.scrollToTop();

    // 6. Verify that page is scrolled up and text is visible on screen
    const isAtTop = await page.evaluate(() => window.scrollY === 0);
    expect(isAtTop).toBeTruthy();
  });

  test('Test Case 26: Verify Scroll Up without Arrow button @regression', async ({ 
    homePage,
    page 
  }) => {
    // 1. Launch browser and navigate
    await homePage.goto();
    await homePage.waitForPageLoad();

    // 2. Verify that home page is visible successfully
    expect(await homePage.verifyHomePageVisible()).toBeTruthy();

    // 3. Scroll down page to bottom
    await homePage.scrollToBottom();
    await page.waitForTimeout(500);

    // 4. Verify 'SUBSCRIPTION' is visible
    await homePage.verifySubscriptionSectionVisible();

    // 5. Scroll up page to top
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'smooth' }));
    await page.waitForTimeout(1500); // Wait for smooth scroll to complete

    // 6. Verify that page is scrolled up
    const scrollPosition = await page.evaluate(() => window.scrollY);
    expect(scrollPosition).toBeLessThan(200);
  });
});

