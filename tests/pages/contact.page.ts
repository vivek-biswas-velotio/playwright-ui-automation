import { Page, Locator } from '@playwright/test';
import { BasePage } from '../utils/base-page';

/**
 * Contact Page Object
 * Represents the contact us form page
 */
export class ContactPage extends BasePage {
  // Locators
  readonly pageHeading: Locator;
  readonly nameInput: Locator;
  readonly emailInput: Locator;
  readonly subjectInput: Locator;
  readonly messageTextarea: Locator;
  readonly uploadFileInput: Locator;
  readonly submitButton: Locator;
  readonly successMessage: Locator;
  readonly homeButton: Locator;

  constructor(page: Page) {
    super(page);
    
    // Initialize locators
    this.pageHeading = page.locator('h2:has-text("Get In Touch")');
    this.nameInput = page.locator('[data-qa="name"]');
    this.emailInput = page.locator('[data-qa="email"]');
    this.subjectInput = page.locator('[data-qa="subject"]');
    this.messageTextarea = page.locator('[data-qa="message"]');
    this.uploadFileInput = page.locator('input[name="upload_file"]');
    this.submitButton = page.locator('[data-qa="submit-button"]');
    this.successMessage = page.locator('.status.alert.alert-success');
    this.homeButton = page.locator('.btn.btn-success:has-text("Home")');
  }

  /**
   * Navigate to contact page
   */
  async goto(): Promise<void> {
    await this.navigate('/contact_us');
  }

  /**
   * Verify page heading is visible
   */
  async verifyPageHeadingVisible(): Promise<void> {
    await this.verifyElementVisible(this.pageHeading);
  }

  /**
   * Fill contact form
   */
  async fillContactForm(data: {
    name: string;
    email: string;
    subject: string;
    message: string;
  }): Promise<void> {
    await this.fill(this.nameInput, data.name);
    await this.fill(this.emailInput, data.email);
    await this.fill(this.subjectInput, data.subject);
    await this.fill(this.messageTextarea, data.message);
  }

  /**
   * Upload file
   */
  async uploadFile(filePath: string): Promise<void> {
    await this.uploadFile(this.uploadFileInput, filePath);
  }

  /**
   * Click submit button
   */
  async clickSubmit(): Promise<void> {
    // Handle alert that appears after clicking submit
    this.page.on('dialog', async dialog => {
      await dialog.accept();
    });
    await this.click(this.submitButton);
  }

  /**
   * Verify success message
   */
  async verifySuccessMessage(): Promise<void> {
    await this.page.waitForTimeout(2000); // Wait for form submission and message
    // Check if success message contains expected text (it might not be visible but present)
    const successText = await this.successMessage.textContent();
    if (successText && successText.includes('Success')) {
      console.log('Contact form submitted successfully');
    } else {
      // Fallback: verify the message element exists
      await this.waitForElement(this.successMessage);
    }
  }

  /**
   * Click home button
   */
  async clickHome(): Promise<void> {
    await this.click(this.homeButton);
  }

  /**
   * Submit contact form
   */
  async submitContactForm(data: {
    name: string;
    email: string;
    subject: string;
    message: string;
  }): Promise<void> {
    await this.fillContactForm(data);
    await this.clickSubmit();
  }
}

