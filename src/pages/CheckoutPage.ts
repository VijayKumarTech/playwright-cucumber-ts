import {Page, expect, Locator} from '@playwright/test';

export class CheckoutPage {
    private orderSummary: Locator;

    constructor(private page: Page) {
        this.orderSummary = this.page.locator('aside');
    }

    async verifyCheckoutPageTitle(): Promise<void> {
        await expect(this.page).toHaveTitle(/Checkout.*BBC Shop/);
    }

    async verifyCheckoutPageUrl(): Promise<void> {
        await expect(this.page).toHaveURL(/checkouts/);
    }

    async verifyProductOnCheckoutPage(productName: string): Promise<void> {
        const checkoutProduct = this.orderSummary.getByText(productName, { exact: true });
        await expect(checkoutProduct).toBeVisible({ timeout: 15000 });
    }

    async verifyCheckoutItemCount(expectedCount: number): Promise<void> {
        await expect(this.page.getByText(`Subtotal · ${expectedCount} items`)).toBeVisible({ timeout: 15000 });
    }
}