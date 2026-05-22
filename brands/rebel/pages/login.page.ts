import { Page } from '@playwright/test';
import { loginLocators } from '../locators/login.locator';
import { waitForLocator } from '../../../core/utils/wait.util';

export class LoginPage {

  constructor(private page: Page) {}

  async clickLoginOrJoinButton() {
    const loginOrJoinButton = this.page.getByText(loginLocators.loginOrJoinButton);
    await waitForLocator(loginOrJoinButton);
    await loginOrJoinButton.click();

    const userLoginButton = this.page.locator(loginLocators.userLoginButton);
    await waitForLocator(userLoginButton);
    await userLoginButton.click();
  }

  async enterUsername(username: string) {
    const usernameLocator = this.page.locator(loginLocators.username);
    await waitForLocator(usernameLocator);
    await usernameLocator.fill(username);
  }

  async enterPassword(password: string) {
  const passwordLocator = this.page.locator(loginLocators.password);
    await waitForLocator(passwordLocator);
    await passwordLocator.fill(password);
  }

    async clickLoginButton() {
    const loginButton = this.page.locator(loginLocators.loginButton);
    await waitForLocator(loginButton);
    await loginButton.click();
    }
}