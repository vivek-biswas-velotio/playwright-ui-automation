import { Page, Locator } from '@playwright/test';
import { BasePage } from '../utils/base-page';

/**
 * Signup Page Object
 * Represents the account information/signup form page
 */
export class SignupPage extends BasePage {
  // Locators
  readonly pageHeading: Locator;
  readonly titleMrRadio: Locator;
  readonly titleMrsRadio: Locator;
  readonly nameInput: Locator;
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly daySelect: Locator;
  readonly monthSelect: Locator;
  readonly yearSelect: Locator;
  readonly newsletterCheckbox: Locator;
  readonly specialOffersCheckbox: Locator;
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly companyInput: Locator;
  readonly addressInput: Locator;
  readonly address2Input: Locator;
  readonly countrySelect: Locator;
  readonly stateInput: Locator;
  readonly cityInput: Locator;
  readonly zipcodeInput: Locator;
  readonly mobileNumberInput: Locator;
  readonly createAccountButton: Locator;

  // Success page locators
  readonly accountCreatedHeading: Locator;
  readonly continueButton: Locator;
  readonly accountDeletedHeading: Locator;

  constructor(page: Page) {
    super(page);
    
    // Initialize locators
    this.pageHeading = page.locator('h2.title:has-text("Enter Account Information"), b:has-text("Enter Account Information")').first();
    this.titleMrRadio = page.locator('#id_gender1');
    this.titleMrsRadio = page.locator('#id_gender2');
    this.nameInput = page.locator('[data-qa="name"]');
    this.emailInput = page.locator('[data-qa="email"]');
    this.passwordInput = page.locator('[data-qa="password"]');
    this.daySelect = page.locator('[data-qa="days"]');
    this.monthSelect = page.locator('[data-qa="months"]');
    this.yearSelect = page.locator('[data-qa="years"]');
    this.newsletterCheckbox = page.locator('#newsletter');
    this.specialOffersCheckbox = page.locator('#optin');
    this.firstNameInput = page.locator('[data-qa="first_name"]');
    this.lastNameInput = page.locator('[data-qa="last_name"]');
    this.companyInput = page.locator('[data-qa="company"]');
    this.addressInput = page.locator('[data-qa="address"]');
    this.address2Input = page.locator('[data-qa="address2"]');
    this.countrySelect = page.locator('[data-qa="country"]');
    this.stateInput = page.locator('[data-qa="state"]');
    this.cityInput = page.locator('[data-qa="city"]');
    this.zipcodeInput = page.locator('[data-qa="zipcode"]');
    this.mobileNumberInput = page.locator('[data-qa="mobile_number"]');
    this.createAccountButton = page.locator('[data-qa="create-account"]');

    // Success page
    this.accountCreatedHeading = page.locator('[data-qa="account-created"]');
    this.continueButton = page.locator('[data-qa="continue-button"]');
    this.accountDeletedHeading = page.locator('[data-qa="account-deleted"]');
  }

  /**
   * Verify page heading is visible
   */
  async verifyPageHeadingVisible(): Promise<void> {
    await this.verifyElementVisible(this.pageHeading);
  }

  /**
   * Select title (Mr/Mrs)
   */
  async selectTitle(title: 'Mr' | 'Mrs'): Promise<void> {
    if (title === 'Mr') {
      await this.check(this.titleMrRadio);
    } else {
      await this.check(this.titleMrsRadio);
    }
  }

  /**
   * Fill account information
   */
  async fillAccountInformation(password: string, day: string, month: string, year: string): Promise<void> {
    await this.fill(this.passwordInput, password);
    await this.selectDropdownByValue(this.daySelect, day);
    await this.selectDropdownByValue(this.monthSelect, month);
    await this.selectDropdownByValue(this.yearSelect, year);
  }

  /**
   * Check newsletter and special offers
   */
  async checkNewsletterAndOffers(): Promise<void> {
    await this.check(this.newsletterCheckbox);
    await this.check(this.specialOffersCheckbox);
  }

  /**
   * Fill address information
   */
  async fillAddressInformation(data: {
    firstName: string;
    lastName: string;
    company: string;
    address: string;
    address2: string;
    country: string;
    state: string;
    city: string;
    zipcode: string;
    mobileNumber: string;
  }): Promise<void> {
    await this.fill(this.firstNameInput, data.firstName);
    await this.fill(this.lastNameInput, data.lastName);
    await this.fill(this.companyInput, data.company);
    await this.fill(this.addressInput, data.address);
    await this.fill(this.address2Input, data.address2);
    await this.selectDropdownByLabel(this.countrySelect, data.country);
    await this.fill(this.stateInput, data.state);
    await this.fill(this.cityInput, data.city);
    await this.fill(this.zipcodeInput, data.zipcode);
    await this.fill(this.mobileNumberInput, data.mobileNumber);
  }

  /**
   * Click create account button
   */
  async clickCreateAccount(): Promise<void> {
    await this.click(this.createAccountButton);
  }

  /**
   * Complete signup with all details
   */
  async completeSignup(userData: any): Promise<void> {
    await this.verifyPageHeadingVisible();
    await this.selectTitle(userData.title || 'Mr');
    await this.fillAccountInformation(
      userData.password,
      userData.day,
      userData.month,
      userData.year
    );
    await this.checkNewsletterAndOffers();
    await this.fillAddressInformation(userData);
    await this.clickCreateAccount();
  }

  /**
   * Verify account created
   */
  async verifyAccountCreated(): Promise<void> {
    await this.verifyElementVisible(this.accountCreatedHeading);
  }

  /**
   * Click continue button
   */
  async clickContinue(): Promise<void> {
    await this.click(this.continueButton);
  }

  /**
   * Verify account deleted
   */
  async verifyAccountDeleted(): Promise<void> {
    await this.verifyElementVisible(this.accountDeletedHeading);
  }
}

