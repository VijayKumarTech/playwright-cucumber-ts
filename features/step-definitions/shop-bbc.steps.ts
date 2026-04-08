import { Given, When, Then, DataTable } from '@cucumber/cucumber';
import { CustomWorld } from '../../src/support/world';
import { config } from '../../src/support/config';
import { LoginPage } from '../../src/pages/LoginPage';
import { LandingPage } from '../../src/pages/LandingPage';
import { CheckoutPage } from '../../src/pages/CheckoutPage';

let loginPage: LoginPage;
let landingPage: LandingPage;
let checkoutPage: CheckoutPage;


Given('the user is logged into BBC Shop', async function (this: CustomWorld) {
    loginPage = new LoginPage(this.page);
    landingPage = new LandingPage(this.page);
    checkoutPage = new CheckoutPage(this.page);

    await loginPage.navigate(`${config.baseUrl}/account/login`);
    await loginPage.handleConsentPopup();
    await loginPage.login(config.username, config.password);

    await landingPage.verifyLandingPageContent();
});


When('the user searches and adds the following products to the basket', async function (this: CustomWorld, dataTable: DataTable) {
    const products = dataTable.hashes();
    const lastIndex = products.length - 1;

    for (const [index, product] of products.entries()) {
        await landingPage.searchProduct(product.productName);
        await landingPage.openProduct(product.productName);
        await landingPage.clickAddToBasket();

        const isNotLastProduct = index < lastIndex;

        if (isNotLastProduct) {
            await landingPage.closeBasketPopup();
        }
    }
});


Then('the user should proceed to checkout', async function (this: CustomWorld) {
    await landingPage.clickCheckout();
});


Then('the user should land on checkout page', async function (this: CustomWorld) {
    await checkoutPage.verifyCheckoutPageTitle();
    await checkoutPage.verifyCheckoutPageUrl();
});


Then('the user should see the following products on the checkout page', async function (this: CustomWorld, dataTable: DataTable) {
    const products = dataTable.hashes();

    for (const row of products) {
        await checkoutPage.verifyProductOnCheckoutPage(row.productName);
    }
});


Then('the user should see {int} items on the checkout page', async function (this: CustomWorld, expectedCount: number) {
    await checkoutPage.verifyCheckoutItemCount(expectedCount);
});
