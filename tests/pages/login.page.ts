import { Page, Locator } from '@playwright/test';
import { BasePage } from '../utils/base-page';

/**
 * Login Page Object
 * Represents the login/signup page of AutomationExercise
 */
export class LoginPage extends BasePage {
  // Locators for Login Section
  readonly loginHeading: Locator;
  readonly loginEmailInput: Locator;
  readonly loginPasswordInput: Locator;
  readonly loginButton: Locator;
  readonly loginErrorMessage: Locator;

  // Locators for Signup Section
  readonly signupHeading: Locator;
  readonly signupNameInput: Locator;
  readonly signupEmailInput: Locator;
  readonly signupButton: Locator;
  readonly signupErrorMessage: Locator;

  constructor(page: Page) {
    super(page);
    
    // Initialize login locators
    this.loginHeading = page.locator('h2:has-text("Login to your account")');
    this.loginEmailInput = page.locator('[data-qa="login-email"]');
    this.loginPasswordInput = page.locator('[data-qa="login-password"]');
    this.loginButton = page.locator('[data-qa="login-button"]');
    this.loginErrorMessage = page.locator('form[action="/login"] p');

    // Initialize signup locators
    this.signupHeading = page.locator('h2:has-text("New User Signup!")');
    this.signupNameInput = page.locator('[data-qa="signup-name"]');
    this.signupEmailInput = page.locator('[data-qa="signup-email"]');
    this.signupButton = page.locator('[data-qa="signup-button"]');
    this.signupErrorMessage = page.locator('form[action="/signup"] p');
  }

  /**
   * Navigate to login page
   */
  async goto(): Promise<void> {
    await this.navigate('/login');
  }

  /**
   * Verify login section is visible
   */
  async verifyLoginSectionVisible(): Promise<void> {
    await this.verifyElementVisible(this.loginHeading);
  }

  /**
   * Verify signup section is visible
   */
  async verifySignupSectionVisible(): Promise<void> {
    await this.verifyElementVisible(this.signupHeading);
  }

  /**
   * Login with email and password
   */
  async login(email: string, password: string): Promise<void> {
    await this.fill(this.loginEmailInput, email);
    await this.fill(this.loginPasswordInput, password);
    await this.click(this.loginButton);
  }

  /**
   * Verify login error message
   */
  async verifyLoginError(expectedError: string): Promise<void> {
    await this.verifyElementVisible(this.loginErrorMessage);
    await this.verifyElementText(this.loginErrorMessage, expectedError);
  }

  /**
   * Fill signup form
   */
  async fillSignupForm(name: string, email: string): Promise<void> {
    await this.fill(this.signupNameInput, name);
    await this.fill(this.signupEmailInput, email);
  }

  /**
   * Click signup button
   */
  async clickSignup(): Promise<void> {
    await this.click(this.signupButton);
  }

  /**
   * Signup with name and email
   */
  async signup(name: string, email: string): Promise<void> {
    await this.fillSignupForm(name, email);
    await this.clickSignup();
  }

  /**
   * Verify signup error message
   */
  async verifySignupError(expectedError: string): Promise<void> {
    await this.verifyElementVisible(this.signupErrorMessage);
    await this.verifyElementText(this.signupErrorMessage, expectedError);
  }
}

