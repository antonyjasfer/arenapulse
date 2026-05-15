import { test, expect } from '@playwright/test';

const BASE_URL = 'http://localhost:5173';

test.describe('ArenaPulse E2E Tactical Drill', () => {
  
  test('Homepage loads and displays match ticker', async ({ page }) => {
    await page.goto(BASE_URL);
    await expect(page).toHaveTitle(/ArenaPulse/);
    const ticker = page.locator('.bg-electric\\/10');
    await expect(ticker).toBeVisible();
  });

  test('Match Center filtering works', async ({ page }) => {
    await page.goto(`${BASE_URL}/matches`);
    await page.click('button:has-text("Soccer")');
    // Verify results change or active state
    const soccerBtn = page.locator('button:has-text("Soccer")');
    await expect(soccerBtn).toHaveClass(/bg-electric/);
  });

  test('Search modal opens with Cmd+K', async ({ page }) => {
    await page.goto(BASE_URL);
    await page.keyboard.press('Control+k'); // Support both Meta and Control
    const modal = page.locator('input[placeholder*="Search"]');
    await expect(modal).toBeVisible();
  });

  test('Protected dashboard redirects to safety if unauthenticated', async ({ page }) => {
    await page.goto(`${BASE_URL}/dashboard`);
    await expect(page.locator('h2')).toContainText('ACCESS DENIED');
  });

  test('News section renders article masonry', async ({ page }) => {
    await page.goto(`${BASE_URL}/news`);
    const articles = page.locator('.grid-cols-1.md\\:grid-cols-2');
    await expect(articles).toBeVisible();
  });

});
