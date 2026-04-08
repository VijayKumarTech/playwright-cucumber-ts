import {Page, Locator} from '@playwright/test';
import logger from "../utils/logger";

export class LoginPage {

    private rejectAllButton: Locator;
    private confirmButton: Locator;

    constructor(private page: Page) {
        this.rejectAllButton = this.page.getByRole('button', { name: /reject all/i });
        this.confirmButton = this.page.getByRole('button', { name: /confirm/i });
    }

    private usernameInput = '#CustomerEmail';
    private passwordInput = '#CustomerPassword';


    async navigate(url: string): Promise<void> {
        logger.info('Navigating to BBC Shop login page');
        await this.page.goto(url);
    }


    // cookie popup
    async handleConsentPopup(): Promise<void> {
        try {
            await this.rejectAllButton.waitFor({ state: 'visible', timeout: 5000 });
            await this.rejectAllButton.click();
            await this.confirmButton.click();
        } catch {
            console.log('Consent popup not displayed');
        }
    }


    async enterUsername(username: string): Promise<void> {
        logger.info(`Entering username: ${username}`);
        await this.page.fill(this.usernameInput, username);
    }

    async enterPassword(password: string): Promise<void> {
        logger.info('Entering password');
        await this.page.fill(this.passwordInput, password);
    }


    private get signInButton(): Locator {
        return this.page.getByRole('button', { name: 'Sign in' });
    }
    async clickSignIn(): Promise<void> {
        logger.info('Clicking Sign in button');
        await this.signInButton.click();
    }


    async login(username: string, password: string): Promise<void> {
        await this.enterUsername(username);
        await this.enterPassword(password);
        await this.clickSignIn();
    }


}

