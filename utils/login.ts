// utils/login.ts
import { Page ,expect} from '@playwright/test';

export async function login(page: Page) {

  await page.goto('https://animated-gingersnap-8cf7f2.netlify.app/');
  await page.locator('//input[@id="username"]').fill('admin');
  await page.locator('#password').fill('password123');
  await page.getByRole('button', { name: 'Sign in' }).click();
   await expect(page.locator('h1', { hasText: 'Projects' })).toBeVisible();



}