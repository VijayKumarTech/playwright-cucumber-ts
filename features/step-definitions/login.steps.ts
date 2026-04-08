import { Given, When } from '@cucumber/cucumber';
import { CustomWorld } from '../../src/support/world';
import { LoginPage } from '../../src/pages/LoginPage';
import { config } from '../../src/support/config';
import logger from "../../src/utils/logger";

let loginPage: LoginPage;


Given('the user navigates to BBC shop login page', async function (this: CustomWorld) {
    loginPage = new LoginPage(this.page);
    await loginPage.navigate(`${config.baseUrl}/account/login`);

    await loginPage.handleConsentPopup();
});


Given('the user logs into BBC Shop', async function (this: CustomWorld) {
    loginPage = new LoginPage(this.page);
    await loginPage.navigate(`${config.baseUrl}/account/login`);

    await loginPage.handleConsentPopup();

    await loginPage.login(config.username, config.password);
});


When('the user logs in with valid BBC credentials', async function (this: CustomWorld) {
    logger.info('User is attempting login');
    await loginPage.login(config.username, config.password);
});



