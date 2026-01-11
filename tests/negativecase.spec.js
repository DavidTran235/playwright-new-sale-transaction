import { test, expect } from '@playwright/test';
test('Submit form with invalid email should show error and stay on form', async ({ page }) => {
  await page.goto('http://localhost:3000/index.html');

  await page.fill('#buyerName', 'David Tran');
  await page.fill('#buyerEmail', 'david@');
  await page.fill('#buyerPhone', '91234567');
  await page.fill('#propertyAddress', '123 Orchard Road');
  await page.fill('#postalCode', '238888');
  await page.fill('#salePrice', '2000');

  await page.setInputFiles('#ownershipDocument', 'test-data/ownership.pdf');

  await page.click('button[type="submit"]');

// Assert error message is shown
await expect(page.locator('#buyerEmailError')).toBeVisible();

// Assert user is NOT redirected to summary page
await expect(page.url()).not.toContain('/summary');
});
