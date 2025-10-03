import { test, expect } from '../fixtures/base-fixtures';
import { TestDataGenerator } from '../utils/test-data-generator';

test.describe('Products Tests', () => {
  test('Test Case 8: Verify All Products and product detail page @smoke @regression', async ({ 
    homePage, 
    productsPage 
  }) => {
    // 1. Launch browser and navigate
    await homePage.goto();

    // 2. Verify that home page is visible successfully
    expect(await homePage.verifyHomePageVisible()).toBeTruthy();

    // 3. Click on 'Products' button
    await homePage.clickProducts();

    // 4. Verify user is navigated to ALL PRODUCTS page successfully
    await productsPage.verifyProductsPageVisible();

    // 5. The products list is visible
    await productsPage.verifyProductsListVisible();

    // 6. Click on 'View Product' of first product
    await productsPage.clickFirstViewProduct();

    // 7. User is landed to product detail page
    await productsPage.verifyUrlContains('/product_details');

    // 8. Verify that detail is visible: product name, category, price, availability, condition, brand
    await productsPage.verifyProductDetailVisible();
  });

  test('Test Case 9: Search Product @smoke @regression', async ({ 
    homePage, 
    productsPage 
  }) => {
    const searchTerm = 'top'; // Searching for 'top' products

    // 1. Launch browser and navigate
    await homePage.goto();

    // 2. Verify that home page is visible successfully
    expect(await homePage.verifyHomePageVisible()).toBeTruthy();

    // 3. Click on 'Products' button
    await homePage.clickProducts();

    // 4. Verify user is navigated to ALL PRODUCTS page successfully
    await productsPage.verifyProductsPageVisible();

    // 5. Enter product name in search input and click search button
    await productsPage.searchProduct(searchTerm);

    // 6. Verify 'SEARCHED PRODUCTS' is visible
    await productsPage.verifySearchedProductsVisible();

    // 7. Verify all the products related to search are visible
    const containsKeyword = await productsPage.verifySearchedProductsContainKeyword(searchTerm);
    expect(containsKeyword).toBeTruthy();
  });

  test('Test Case: Search Product with different keywords @regression', async ({ 
    homePage, 
    productsPage 
  }) => {
    const searchTerms = ['dress', 'jeans', 'shirt'];

    await homePage.goto();
    expect(await homePage.verifyHomePageVisible()).toBeTruthy();
    await homePage.clickProducts();

    for (const searchTerm of searchTerms) {
      await productsPage.searchProduct(searchTerm);
      await productsPage.verifySearchedProductsVisible();
      
      // Verify results contain search term
      const containsKeyword = await productsPage.verifySearchedProductsContainKeyword(searchTerm);
      expect(containsKeyword).toBeTruthy();
    }
  });

  test('Test Case: View Product Details for multiple products @regression', async ({ 
    homePage, 
    productsPage,
    page 
  }) => {
    await homePage.goto();
    await homePage.clickProducts();
    await productsPage.verifyProductsPageVisible();

    // Get count of products
    const productsCount = await productsPage.getAllProductsCount();
    expect(productsCount).toBeGreaterThan(0);

    // View details of first 3 products
    const viewLimit = Math.min(3, productsCount);
    
    for (let i = 0; i < viewLimit; i++) {
      await productsPage.goto(); // Go back to products page
      await productsPage.clickFirstViewProduct();
      await productsPage.verifyProductDetailVisible();
      
      // Verify URL contains product_details
      await productsPage.verifyUrlContains('/product_details');
    }
  });
});

