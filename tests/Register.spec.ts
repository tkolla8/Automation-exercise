import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';

test('Register User flow', async ({ page}) => {
  const signUp = new HomePage(page);

  await page.goto('http://automationexercise.com');

  await expect(page).toHaveTitle('Automation Exercise');

  await page.click(signUp.SignupButton);

  await expect(page.locator('text=New User Signup!')).toBeVisible();

  await signUp.enterUserdetails('Testdata', 'testdata@gmail.com');

  await signUp.submitSignup();

  await expect(page.locator('text=Enter Account Information')).toBeVisible();

  await page.locator('[name = "password"]').fill('test');
  
  await page.locator('[name = "newsletter"]').check();
  await page.locator('[name = "first_name"]').fill('Test');

  await page.locator('[name = "last_name"]').fill('User');

  await page.locator('[name = "company"]').fill('Test Company');

  await page.locator('[name = "address1"]').fill('Test Address');
  await page.locator('[name = "address2"]').fill('Test Address 2');

  await page.getByLabel('country').selectOption('India');

  await page.locator('[name = "state"]').fill('Test State');
  
  await page.locator('[name = "city"]').fill('Test City');
  await page.locator('[name = "zipcode"]').fill('12345');
  await page.locator('[name = "mobile_number"]').fill('1234567890');
  await page.locator('button[data-qa="create-account"]').click();


  await expect(page.locator('text=ACCOUNT CREATED!')).toBeVisible();

  await page.click('text=Continue');

  await expect(page.locator('text=Logged in as')).toBeVisible();

  await page.click('text=Delete Account');

  await expect(page.locator('text=ACCOUNT DELETED!')).toBeVisible();

  await page.click('text=Continue');

});
