import { test, expect } from '../fixtures/base-fixtures';
import { TestDataGenerator } from '../utils/test-data-generator';

test.describe('Authentication Tests', () => {
  test.describe('User Registration', () => {
    test('Test Case 1: Register User @smoke @regression', async ({ 
      page, 
      homePage, 
      loginPage, 
      signupPage 
    }) => {
      // Generate test data
      const userData = TestDataGenerator.generateUserData();

      // 1. Launch browser and navigate to url
      await homePage.goto();

      // 2. Verify that home page is visible successfully
      expect(await homePage.verifyHomePageVisible()).toBeTruthy();

      // 3. Click on 'Signup / Login' button
      await homePage.clickSignupLogin();

      // 4. Verify 'New User Signup!' is visible
      await loginPage.verifySignupSectionVisible();

      // 5. Enter name and email address
      // 6. Click 'Signup' button
      await loginPage.signup(userData.name, userData.email);

      // 7. Verify that 'ENTER ACCOUNT INFORMATION' is visible
      await signupPage.verifyPageHeadingVisible();

      // 8. Fill details: Title, Name, Email, Password, Date of birth
      // 9. Select checkbox 'Sign up for our newsletter!'
      // 10. Select checkbox 'Receive special offers from our partners!'
      // 11. Fill details: First name, Last name, Company, Address, etc.
      await signupPage.completeSignup({
        title: 'Mr',
        password: userData.password,
        day: userData.day,
        month: userData.month,
        year: userData.year,
        firstName: userData.firstName,
        lastName: userData.lastName,
        company: userData.company,
        address: userData.address,
        address2: userData.address2,
        country: userData.country,
        state: userData.state,
        city: userData.city,
        zipcode: userData.zipcode,
        mobileNumber: userData.mobileNumber,
      });

      // 12. Verify that 'ACCOUNT CREATED!' is visible
      await signupPage.verifyAccountCreated();

      // 13. Click 'Continue' button
      await signupPage.clickContinue();

      // 14. Verify that 'Logged in as username' is visible
      await homePage.verifyLoggedInAs(userData.firstName);

      // 15. Click 'Delete Account' button
      await homePage.clickDeleteAccount();

      // 16. Verify that 'ACCOUNT DELETED!' is visible and click 'Continue' button
      await signupPage.verifyAccountDeleted();
      await signupPage.clickContinue();
    });

    test('Test Case 5: Register User with existing email @regression', async ({ 
      homePage, 
      loginPage 
    }) => {
      // Use a known existing email (this will fail on first run, but is expected behavior)
      const existingEmail = 'existing@example.com';
      const name = TestDataGenerator.generateName();

      // 1. Launch browser and navigate
      await homePage.goto();

      // 2. Verify that home page is visible successfully
      expect(await homePage.verifyHomePageVisible()).toBeTruthy();

      // 3. Click on 'Signup / Login' button
      await homePage.clickSignupLogin();

      // 4. Verify 'New User Signup!' is visible
      await loginPage.verifySignupSectionVisible();

      // 5. Enter name and already registered email address
      await loginPage.fillSignupForm(name, existingEmail);

      // 6. Click 'Signup' button
      await loginPage.clickSignup();

      // 7. Verify error 'Email Address already exist!' is visible
      await loginPage.verifySignupError('Email Address already exist!');
    });
  });

  test.describe('User Login', () => {
    let testUser: any;

    test.beforeEach(async ({ page, homePage, loginPage, signupPage }) => {
      // Create a test user for login tests
      testUser = TestDataGenerator.generateUserData();
      
      await homePage.goto();
      await homePage.clickSignupLogin();
      await loginPage.signup(testUser.name, testUser.email);
      await signupPage.completeSignup({
        title: 'Mr',
        password: testUser.password,
        day: testUser.day,
        month: testUser.month,
        year: testUser.year,
        firstName: testUser.firstName,
        lastName: testUser.lastName,
        company: testUser.company,
        address: testUser.address,
        address2: testUser.address2,
        country: testUser.country,
        state: testUser.state,
        city: testUser.city,
        zipcode: testUser.zipcode,
        mobileNumber: testUser.mobileNumber,
      });
      await signupPage.clickContinue();
      // Logout after creating account
      await homePage.clickLogout();
    });

    test('Test Case 2: Login User with correct email and password @smoke @regression', async ({ 
      homePage, 
      loginPage,
      signupPage 
    }) => {
      // 1. Launch browser and navigate
      await homePage.goto();

      // 2. Verify that home page is visible successfully
      expect(await homePage.verifyHomePageVisible()).toBeTruthy();

      // 3. Click on 'Signup / Login' button
      await homePage.clickSignupLogin();

      // 4. Verify 'Login to your account' is visible
      await loginPage.verifyLoginSectionVisible();

      // 5. Enter correct email address and password
      // 6. Click 'login' button
      await loginPage.login(testUser.email, testUser.password);

      // 7. Verify that 'Logged in as username' is visible
      await homePage.verifyLoggedInAs(testUser.firstName);

      // Cleanup: Delete Account
      await homePage.clickDeleteAccount();
      await signupPage.verifyAccountDeleted();
    });

    test('Test Case 3: Login User with incorrect email and password @regression', async ({ 
      homePage, 
      loginPage 
    }) => {
      // 1. Launch browser and navigate
      await homePage.goto();

      // 2. Verify that home page is visible successfully
      expect(await homePage.verifyHomePageVisible()).toBeTruthy();

      // 3. Click on 'Signup / Login' button
      await homePage.clickSignupLogin();

      // 4. Verify 'Login to your account' is visible
      await loginPage.verifyLoginSectionVisible();

      // 5. Enter incorrect email address and password
      await loginPage.login('wrong@example.com', 'wrongpassword');

      // 6. Verify error 'Your email or password is incorrect!' is visible
      await loginPage.verifyLoginError('Your email or password is incorrect!');
    });

    test('Test Case 4: Logout User @smoke @regression', async ({ 
      homePage, 
      loginPage 
    }) => {
      // 1. Launch browser and navigate
      await homePage.goto();

      // 2. Verify that home page is visible successfully
      expect(await homePage.verifyHomePageVisible()).toBeTruthy();

      // 3. Click on 'Signup / Login' button
      await homePage.clickSignupLogin();

      // 4. Verify 'Login to your account' is visible
      await loginPage.verifyLoginSectionVisible();

      // 5. Enter correct email address and password
      // 6. Click 'login' button
      await loginPage.login(testUser.email, testUser.password);

      // 7. Verify that 'Logged in as username' is visible
      await homePage.verifyLoggedInAs(testUser.firstName);

      // 8. Click 'Logout' button
      await homePage.clickLogout();

      // 9. Verify that user is navigated to login page
      await loginPage.verifyLoginSectionVisible();
    });
  });
});

