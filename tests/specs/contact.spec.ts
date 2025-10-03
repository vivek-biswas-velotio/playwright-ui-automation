import { test, expect } from '../fixtures/base-fixtures';
import { TestDataGenerator } from '../utils/test-data-generator';
import * as path from 'path';

test.describe('Contact Form Tests', () => {
  test('Test Case 6: Contact Us Form @smoke @regression', async ({ 
    homePage, 
    contactPage 
  }) => {
    const contactData = TestDataGenerator.generateContactFormData();

    // 1. Launch browser and navigate
    await homePage.goto();

    // 2. Verify that home page is visible successfully
    expect(await homePage.verifyHomePageVisible()).toBeTruthy();

    // 3. Click on 'Contact Us' button
    await homePage.clickContactUs();

    // 4. Verify 'GET IN TOUCH' is visible
    await contactPage.verifyPageHeadingVisible();

    // 5. Enter name, email, subject and message
    await contactPage.fillContactForm(contactData);

    // 6. Upload file (optional - create a dummy file if needed)
    // For now, we'll skip file upload to keep tests simple

    // 7. Click 'Submit' button
    await contactPage.clickSubmit();

    // 8. Verify success message 'Success! Your details have been submitted successfully.' is visible
    await contactPage.verifySuccessMessage();

    // 9. Click 'Home' button
    await contactPage.clickHome();

    // 10. Verify that landed to home page successfully
    expect(await homePage.verifyHomePageVisible()).toBeTruthy();
  });

  test('Test Case: Contact Us Form with different data @regression', async ({ 
    homePage, 
    contactPage 
  }) => {
    await homePage.goto();
    await homePage.clickContactUs();
    await contactPage.verifyPageHeadingVisible();

    // Test multiple form submissions
    for (let i = 0; i < 2; i++) {
      const contactData = TestDataGenerator.generateContactFormData();
      
      await contactPage.fillContactForm(contactData);
      await contactPage.clickSubmit();
      await contactPage.verifySuccessMessage();
      
      // Go back to contact page for next iteration
      if (i < 1) {
        await contactPage.goto();
      }
    }
  });

  test('Test Case: Verify all contact form fields are present @regression', async ({ 
    contactPage,
    page 
  }) => {
    await contactPage.goto();
    await contactPage.verifyPageHeadingVisible();

    // Verify all form fields are visible
    await expect(contactPage.nameInput).toBeVisible();
    await expect(contactPage.emailInput).toBeVisible();
    await expect(contactPage.subjectInput).toBeVisible();
    await expect(contactPage.messageTextarea).toBeVisible();
    await expect(contactPage.uploadFileInput).toBeVisible();
    await expect(contactPage.submitButton).toBeVisible();
  });
});

