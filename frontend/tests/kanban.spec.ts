import { test, expect } from '@playwright/test';

test.describe('Kanban Board', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('should display initial columns and cards', async ({ page }) => {
    await expect(page.getByText('To Do', { exact: true })).toBeVisible();
    await expect(page.getByText('Done', { exact: true })).toBeVisible();
    await expect(page.getByText('Setup repository')).toBeVisible();
  });

  test('should allow adding a new card', async ({ page }) => {
    const addCardBtns = page.getByRole('button', { name: 'Add a card' });
    // Click the first one (To Do column)
    await addCardBtns.first().click();

    // Fill form
    await page.getByPlaceholder('Card title...').fill('My E2E Card');
    await page.getByPlaceholder('Details (optional)...').fill('E2E details here');
    await page.getByRole('button', { name: 'Add', exact: true }).click();

    // Verify
    await expect(page.getByText('My E2E Card')).toBeVisible();
    await expect(page.getByText('E2E details here')).toBeVisible();
  });

  test('should allow column renaming', async ({ page }) => {
    await page.getByText('In Progress').click();
    
    // Find the input that appears
    const input = page.locator('input').first();
    await input.fill('Doing');
    await input.press('Enter');

    await expect(page.getByText('Doing', { exact: true })).toBeVisible();
  });

  test('should allow deleting a card', async ({ page }) => {
    const cardTitle = 'Research competitors';
    await expect(page.getByText(cardTitle)).toBeVisible();

    // Find exactly the card header containing the title, then its adjacent delete button
    const cardHeader = page.getByRole('heading', { name: cardTitle }).locator('..');
    const deleteButton = cardHeader.locator('button[title="Delete card"]');
    
    // We might need to hover if delete button is only visible on hover due to css
    await cardHeader.hover();
    await deleteButton.click();

    await expect(page.getByText(cardTitle)).toBeHidden();
  });
});
