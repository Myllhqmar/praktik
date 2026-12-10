import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  const header = page.getByRole('heading', { name: 'Mobil telefoner' });
  
  await page.goto('https://nethandil.nema.fo/');
  await expect(page).toHaveURL('https://nethandil.nema.fo/')
  await page.getByRole('button', { name: 'Einstaklingur' }).click();
  await page.getByText('Danish').first().click();
  await expect(header).toBeVisible();
});