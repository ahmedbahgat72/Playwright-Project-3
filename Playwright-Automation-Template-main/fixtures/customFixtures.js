import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/auth/LoginPage.js';
import users from '../data/users.json' assert { type: 'json' };

export const test = base.extend({
  loggedInPage: async ({ page }, use) => {
    const login = new LoginPage(page);
    await login.navigate('/login');
    await login.login(users.valid.email, users.valid.password);
    await use(page);
  },
});