import { Page, Locator } from '@playwright/test';
import { BasePage } from '../utils/base-page';

/**
 * Cart Page Object
 * Represents the shopping cart page
 */
export class CartPage extends BasePage {
  // Locators
  readonly cartItems: Locator;
  readonly cartProductNames: Locator;
  readonly cartProductPrices: Locator;
  readonly cartProductQuantities: Locator;
  readonly cartProductTotals: Locator;
  readonly removeProductButtons: Locator;
  readonly proceedToCheckoutButton: Locator;
  readonly emptyCartMessage: Locator;

  constructor(page: Page) {
    super(page);
    
    // Initialize locators
    this.cartItems = page.locator('#cart_info_table tbody tr');
    this.cartProductNames = page.locator('.cart_description h4 a');
    this.cartProductPrices = page.locator('.cart_price p');
    this.cartProductQuantities = page.locator('.cart_quantity button');
    this.cartProductTotals = page.locator('.cart_total_price');
    this.removeProductButtons = page.locator('.cart_quantity_delete');
    this.proceedToCheckoutButton = page.locator('a.btn.btn-default.check_out');
    this.emptyCartMessage = page.locator('#empty_cart');
  }

  /**
   * Navigate to cart page
   */
  async goto(): Promise<void> {
    await this.navigate('/view_cart');
  }

  /**
   * Get cart items count
   */
  async getCartItemsCount(): Promise<number> {
    try {
      return await this.getElementCount(this.cartItems);
    } catch {
      return 0;
    }
  }

  /**
   * Verify cart is not empty
   */
  async verifyCartNotEmpty(): Promise<void> {
    const count = await this.getCartItemsCount();
    if (count === 0) {
      throw new Error('Cart is empty');
    }
  }

  /**
   * Verify cart page is displayed
   */
  async verifyCartPageDisplayed(): Promise<void> {
    await this.verifyUrlContains('/view_cart');
  }

  /**
   * Get product names in cart
   */
  async getProductNamesInCart(): Promise<string[]> {
    const names = await this.cartProductNames.allTextContents();
    return names;
  }

  /**
   * Remove first product from cart
   */
  async removeFirstProduct(): Promise<void> {
    await this.click(this.removeProductButtons.first());
  }

  /**
   * Click proceed to checkout
   */
  async clickProceedToCheckout(): Promise<void> {
    await this.click(this.proceedToCheckoutButton);
  }

  /**
   * Verify cart is empty
   */
  async verifyCartEmpty(): Promise<boolean> {
    const count = await this.getCartItemsCount();
    return count === 0;
  }
}

