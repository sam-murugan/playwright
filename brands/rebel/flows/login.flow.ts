import { Page } from '@playwright/test';
import { waitForPageToLoad } from '../../../core/utils/wait.util';
import { waitForLocator } from '../../../core/utils/wait.util';
import { LoginPage } from '../pages/login.page';

export class LoginFlow {

    private actions: Promise<void> = Promise.resolve();

    constructor(private page: Page) { }

    openHomePage(url: string): LoginFlow {

        this.actions = this.actions.then(async () => {
            console.log(`Opening URL: ${url}`);
            await this.page.goto(url);
            await waitForPageToLoad(this.page);
        });

        return this;
    }

    loginAsUser(username: string, password: string): LoginFlow {

        this.actions = this.actions.then(async () => {
            console.log(`Logging in: ${username}`);
            const loginPage = new LoginPage(this.page);
            await loginPage.clickLoginOrJoinButton();
            await loginPage.enterUsername(username);
            await loginPage.enterPassword(password);
            await waitForPageToLoad(this.page);
            await loginPage.clickLoginButton();
        });

        return this;
    }

    async execute() {
        await this.actions;
    }
}