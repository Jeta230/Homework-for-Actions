import { test, expect } from '@playwright/test';

test('Practice Form', async ({ page }) => {

  await page.goto('https://demoqa.com/automation-practice-form');

  await page.waitForTimeout(2000);

  // First Name
  await page.locator('#firstName').fill('Arjeta');
  await page.waitForTimeout(1000);

  // Last Name
  await page.locator('#lastName').fill('Rechi');
  await page.waitForTimeout(1000);

  // Email
  await page.locator('#userEmail').fill('arjeta@test.com');
  await page.waitForTimeout(1000);

  // Gender
  await page.locator('label[for="gender-radio-2"]').click();
  await page.waitForTimeout(1000);

  // Mobile Number
  await page.locator('#userNumber').fill('0701234567');


  await page.waitForTimeout(1000);

  // Subjects
  await page.locator('#subjectsInput').click();

  await page.locator('#subjectsInput').fill('History');

  await page.waitForTimeout(1000);

  await page.keyboard.press('Enter');

  await page.waitForTimeout(2000);

  // Close dropdown
  await page.keyboard.press('Escape');

  await page.waitForTimeout(1000);

  // Scroll
  await page.mouse.wheel(0, 500);

  await page.waitForTimeout(1000);

  // Hobbies
  await page.locator('label[for="hobbies-checkbox-3"]').click();

  await page.waitForTimeout(1000);

  // Address
  await page.locator('#currentAddress').fill('Skopje');

  await page.waitForTimeout(1000);

  // State
  await page.locator('#state').click();

  await page.waitForTimeout(1000);

  await page.getByText('NCR', { exact: true }).click();

  await page.waitForTimeout(1000);

  // City
  await page.locator('#city').click();

  await page.waitForTimeout(1000);

  await page.getByText('Delhi', { exact: true }).click();

  await page.waitForTimeout(1000);

  // Submit
  await page.locator('#submit').click();

  await page.waitForTimeout(3000);

  // Assertions
  await expect(
    page.getByText('Thanks for submitting the form')
  ).toBeVisible();

  await expect(
    page.getByText('Arjeta Rechi')
  ).toBeVisible();

  await expect(
    page.getByText('arjeta@test.com')
  ).toBeVisible();

  await expect(
    page.getByRole('cell', { name: 'Female' })
  ).toBeVisible();

 await expect(
  page.getByRole('cell', { name: '0701234567' })
).toBeVisible();

  await expect(
  page.getByRole('cell', { name: 'History' })
).toBeVisible();

  await expect(
  page.getByRole('cell', { name: 'Music' })
).toBeVisible();

  await expect(
    page.getByText('Skopje')
  ).toBeVisible();

  await expect(
    page.getByText('NCR Delhi')
  ).toBeVisible();

  await page.waitForTimeout(3000);

});