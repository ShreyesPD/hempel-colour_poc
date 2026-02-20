import { test, expect } from '@playwright/test';

test('homepage displays heading', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
});

test('navigating to unknown route shows 404', async ({ page }) => {
  await page.goto('/unknown-page');
  await expect(page.getByText(/not found/i)).toBeVisible();
});
