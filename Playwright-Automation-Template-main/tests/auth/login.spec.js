import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/auth/LoginPage.js';
import users from '../../data/users.json' assert { type: 'json' };

test('User logs in', async ({ page }) => {
  const login = new LoginPage(page);
  await login.navigate('/login');
  await login.login(users.valid.email, users.valid.password);
  await expect(page).toHaveURL(/dashboard/);
});