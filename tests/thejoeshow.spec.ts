import { test, expect } from '@playwright/test';

test('has four headings', async ({ page }) => {
  await page.goto('https://thejoeshow.net/');
  await expect(page.getByRole("heading")).toHaveCount(4);
});

test('has two images', async ({ page }) => {
  await page.goto('https://thejoeshow.net/');
  await expect(page.getByRole('img')).toHaveCount(2);
});

test('has six links', async ({ page }) => {
  await page.goto('https://thejoeshow.net/');
  await expect(page.getByRole('link')).toHaveCount(6);
});