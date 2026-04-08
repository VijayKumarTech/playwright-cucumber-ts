import { Page, Locator, expect } from '@playwright/test';
import logger from "../utils/logger";

export class LandingPage {

    // Locators
    private heading: Locator;
    private message: Locator;

    private searchButton: Locator;
    private searchInput: Locator;
    private addToBasketButton: Locator;
    private checkoutButton: Locator;

    // Expected values
    private landingPageUrl = /\/account(\?|$)/;
    private landingPageTitle = /Account.*BBC Shop/;

    private expectedHeading = 'Order history';
    private expectedMessage = "You haven't placed any orders yet.";

    constructor(private page: Page) {
        this.heading = this.page.getByRole('heading', { name: this.expectedHeading });
        this.message = this.page.getByText(this.expectedMessage);

        this.searchButton = this.page.locator('#header-section').getByRole('button', { name: 'Search' });
        this.searchInput = this.page.locator('input[type="search"]');
        this.addToBasketButton = this.page.getByRole('button', { name: 'Add to Basket' });
        this.checkoutButton = this.page.getByRole('button', { name: /check out/i });
    }

    async verifyLandingPageUrl(): Promise<void> {
        await expect(this.page).toHaveURL(this.landingPageUrl);
    }

    async verifyLandingPageTitle(): Promise<void> {
        await expect(this.page).toHaveTitle(this.landingPageTitle);
    }

    async verifyAccountPage(): Promise<void> {
        await this.page.waitForLoadState('load');
        await this.verifyLandingPageUrl();
        await this.verifyLandingPageTitle();
    }


    async verifyLandingPageContent(): Promise<void> {
        await expect(this.heading).toBeVisible();
        await expect(this.heading).toHaveText(this.expectedHeading);

        await expect(this.message).toBeVisible();
        await expect(this.message).toHaveText(this.expectedMessage);
    }


    async verifyHeaderMenuItem(menuItem: string): Promise<void> {
        const formatted = menuItem.toLowerCase().replace(/\s+/g, '-');

        const locator = this.page.locator(`#HeaderMenu-${formatted} span`);

        await expect(locator).toBeVisible();
        await expect(locator).toHaveText(menuItem);
    }

    async verifyAllHeaderMenuItems(expectedItems: string[]): Promise<void> {
        for (const item of expectedItems) {
            await this.verifyHeaderMenuItem(item);
        }
    }


    async searchProduct(productName: string): Promise<void> {
        await expect(this.searchButton).toBeVisible();
        await this.searchButton.click();

        await expect(this.searchInput).toBeVisible();

        logger.info(`Searching for product: ${productName}`);
        await this.searchInput.fill(productName);
        await this.searchInput.press('Enter');

        await this.page.waitForLoadState('domcontentloaded');
        await expect(this.page.locator('.card-wrapper.product-card-wrapper').first()).toBeVisible({ timeout: 20000 });
    }


    async handleConsentIfPresent(): Promise<void> {
        const rejectAll = this.page.getByRole('button', { name: /reject all/i });
        const confirm = this.page.getByRole('button', { name: /confirm/i });

        if (await rejectAll.isVisible().catch(() => false)) {
            await rejectAll.click();
            await confirm.click();
        }
    }

    async safeClick(locator: Locator): Promise<void> {
        await this.handleConsentIfPresent();
        await locator.click();
    }


    async openProduct(productName: string): Promise<void> {
        logger.info(`Opening product: ${productName}`);
        const productCard = this.page
            .locator('.card-wrapper.product-card-wrapper')
            .filter({ hasText: productName })
            .first();

        const productLink = productCard
            .locator('.card__info-content a.full-unstyled-link')
            .filter({ hasText: productName });

        await this.handleConsentIfPresent();
        await expect(productLink).toBeVisible({ timeout: 15000 });
        await productLink.click();
    }



    async clickAddToBasket(): Promise<void> {
        await expect(this.addToBasketButton).toBeVisible();
        logger.info('Clicking Add to Basket');
        await this.addToBasketButton.click();
    }


    async closeBasketPopup(): Promise<void> {
        const closeButton = this.page.getByRole('button', { name: /close/i });

        await expect(closeButton).toBeVisible({ timeout: 10000 });

        logger.info('Closing basket popup');
        await closeButton.click();
    }


    async clickCheckout(): Promise<void> {
        await expect(this.checkoutButton).toBeVisible({ timeout: 10000 });
        await this.checkoutButton.click();
    }

}