import { expect, test } from '@playwright/test';

test('completes the three-step flow', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('textbox', { name: 'Full name' }).fill('Alex Morgan');
  await page.getByRole('textbox', { name: 'Contact number' }).fill('5551234567');
  await page.getByRole('textbox', { name: 'Email address' }).fill('alex@example.com');
  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(page.getByRole('heading', { name: 'Configure your request' })).toBeVisible();
  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(page.getByRole('heading', { name: 'Review your request' })).toBeVisible();
});
