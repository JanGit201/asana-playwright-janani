import { Page, Locator } from '@playwright/test';

export async function getTaskCard(
  page: Page,
  section: string,
  column: string,
  task: string
): Promise<Locator> {
  // Click the section heading (e.g., Web Application)
  await page.locator(`xpath=//h2[normalize-space()='${section}']`).click();

  // Locate the column by heading text
  const columnLocator = page.locator(`div.flex-col:has(h2:has-text("${column}"))`);

  // Locate the task card by its h3 heading
  const taskCard = columnLocator.locator(`div.bg-white:has(h3:has-text("${task}"))`);

  // Ensure it's visible before returning
  await taskCard.waitFor({ state: 'visible', timeout: 10000 });

  return taskCard;
}