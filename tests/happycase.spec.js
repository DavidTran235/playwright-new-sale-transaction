import { test, expect } from '@playwright/test';

test('Submit New Sale Transaction with valid data', async ({ page }) => {
  await page.goto('http://localhost:3000/index.html');

  await page.fill('#buyerName', 'David Tran');
  await page.fill('#buyerEmail', 'david.tran@gmail.com');
  await page.fill('#buyerPhone', '91234567');
  await page.fill('#propertyAddress', '123 Orchard Road, Singapore');
  await page.fill('#postalCode', '238888');
  await page.fill('#salePrice', '2000');

  await page.setInputFiles('#ownershipDocument', 'test-data/ownership.pdf');

  await page.click('button[type="submit"]');

  await expect(page).toHaveURL(/\/summary$/);
});
