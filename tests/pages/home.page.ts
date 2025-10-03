import { Page, Locator } from '@playwright/test';
import { BasePage } from '../utils/base-page';

/**
 * Home Page Object
 * Represents the main landing page of AutomationExercise
 */
export class HomePage extends BasePage {
  // Locators
  readonly signupLoginLink: Locator;
  readonly loggedInAsText: Locator;
  readonly deleteAccountLink: Locator;
  readonly logoutLink: Locator;
  readonly contactUsLink: Locator;
  readonly productsLink: Locator;
  readonly cartLink: Locator;
  readonly testCasesLink: Locator;
  readonly subscriptionText: Locator;
  readonly subscriptionEmailInput: Locator;
  readonly subscriptionSubmitButton: Locator;
  readonly subscriptionSuccessMessage: Locator;
  readonly pageTitle: Locator;
  readonly features: Locator;

  constructor(page: Page) {
    super(page);
    
    // Initialize locators
    this.signupLoginLink = page.locator('a[href="/login"]');
    this.loggedInAsText = page.locator('li >> text=Logged in as');
    this.deleteAccountLink = page.locator('a[href="/delete_account"]');
    this.logoutLink = page.locator('a[href="/logout"]');
    this.contactUsLink = page.locator('a[href="/contact_us"]');
    this.productsLink = page.locator('a[href="/products"]');
    this.cartLink = page.locator('a[href="/view_cart"]');
    this.testCasesLink = page.locator('a[href="/test_cases"]');
    this.subscriptionText = page.locator('h2:has-text("Subscription")');
    this.subscriptionEmailInput = page.locator('#susbscribe_email');
    this.subscriptionSubmitButton = page.locator('#subscribe');
    this.subscriptionSuccessMessage = page.locator('.alert-success.alert');
    this.pageTitle = page.locator('.page-heading');
    this.features = page.locator('.features_items');
  }

  /**
   * Navigate to home page
   */
  async goto(): Promise<void> {
    await this.navigateToHome();
  }

  /**
   * Verify home page is visible
   */
  async verifyHomePageVisible(): Promise<boolean> {
    try {
      await this.waitForPageLoad();
      return await this.isVisible(this.features) || 
             await this.isVisible(this.pageTitle);
    } catch {
      return false;
    }
  }

  /**
   * Click on Signup/Login link
   */
  async clickSignupLogin(): Promise<void> {
    await this.click(this.signupLoginLink);
  }

  /**
   * Click on Contact Us link
   */
  async clickContactUs(): Promise<void> {
    await this.click(this.contactUsLink);
  }

  /**
   * Click on Products link
   */
  async clickProducts(): Promise<void> {
    await this.click(this.productsLink);
  }

  /**
   * Click on Cart link
   */
  async clickCart(): Promise<void> {
    await this.click(this.cartLink);
  }

  /**
   * Click on Test Cases link
   */
  async clickTestCases(): Promise<void> {
    await this.click(this.testCasesLink);
  }

  /**
   * Verify user is logged in
   */
  async verifyLoggedInAs(username: string): Promise<void> {
    await this.verifyElementVisible(this.loggedInAsText);
    await this.verifyElementText(this.loggedInAsText, username);
  }

  /**
   * Click logout
   */
  async clickLogout(): Promise<void> {
    await this.click(this.logoutLink);
  }

  /**
   * Click delete account
   */
  async clickDeleteAccount(): Promise<void> {
    await this.click(this.deleteAccountLink);
  }

  /**
   * Subscribe to newsletter
   */
  async subscribeToNewsletter(email: string): Promise<void> {
    await this.scrollToElement(this.subscriptionText);
    await this.fill(this.subscriptionEmailInput, email);
    await this.click(this.subscriptionSubmitButton);
  }

  /**
   * Verify subscription success
   */
  async verifySubscriptionSuccess(): Promise<void> {
    await this.verifyElementVisible(this.subscriptionSuccessMessage);
    await this.verifyElementText(this.subscriptionSuccessMessage, 'successfully subscribed');
  }

  /**
   * Verify subscription section is visible
   */
  async verifySubscriptionSectionVisible(): Promise<void> {
    await this.scrollToElement(this.subscriptionText);
    await this.verifyElementVisible(this.subscriptionText);
  }
}

