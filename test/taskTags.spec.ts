import { test, expect } from '@playwright/test';
import { login } from '../utils/login';
import { getTaskCard } from '../utils/taskHelpers';
import testCases from '../data/testCases.json';

test.describe('Asana Task Validation', () => {
  for (const { section, task, column, tags } of testCases) {
    test(`Validate "${task}" in "${section}" under "${column}"`, async ({ page }) => {
      await login(page);

      const taskCard = await getTaskCard(page, section, column, task);
      await expect(taskCard).toBeVisible();

      for (const tag of tags) {
        await test.step(`✅ Confirming tag "${tag}"`, async () => {
          await expect(taskCard.locator(`span:has-text("${tag}")`)).toBeVisible();
        });
      }
    });
  }
});