import { expect, test } from '@playwright/test';
test('restores a saved draft after reload', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('textbox', { name: 'Full name' }).fill('Saved User');
  await page.getByRole('textbox', { name: 'Contact number' }).fill('5551234567');
  await page.getByRole('textbox', { name: 'Email address' }).fill('saved@example.com');
  await page.getByRole('button', { name: 'Continue' }).click();
  await page.reload();
  await expect(page.getByRole('textbox', { name: 'Full name' })).toHaveValue('Saved User');
});
