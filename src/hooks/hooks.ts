import { Before, After, Status, setDefaultTimeout } from '@cucumber/cucumber';
import { chromium, firefox, webkit } from 'playwright';
import { CustomWorld } from '../support/world';
import { config } from '../support/config';
import {LoginPage} from "../pages/LoginPage";
import * as fs from 'fs';
import * as path from 'path';
import logger from '../utils/logger';


setDefaultTimeout(config.timeout);

Before(async function (this: CustomWorld, scenario) {
    logger.info(`========== STARTING SCENARIO: ${scenario.pickle.name} ==========`);

    const browserType =
        config.browserName === 'firefox'
            ? firefox
            : config.browserName === 'webkit'
                ? webkit
                : chromium;

    logger.info(`Launching browser: ${config.browserName}`);

    this.browser = await browserType.launch({
        headless: config.headless
    });

    this.context = await this.browser.newContext();
    this.page = await this.context.newPage();

    logger.info(`Navigating to URL: ${config.baseUrl}`);
    //opens the page for the first time
    await this.page.goto(config.baseUrl);

    const loginPage = new LoginPage(this.page);

    logger.info('Handling consent popup if present');
    await loginPage.handleConsentPopup();

});


After(async function (this: CustomWorld, scenario) {
    try {
        logger.info(`Scenario Status: ${scenario.result?.status}`);

        if (scenario.result?.status === Status.FAILED && this.page) {
            logger.error(`Scenario FAILED: ${scenario.pickle.name}`);

            const screenshotsDir = path.join(process.cwd(), 'reports', 'screenshots');
            fs.mkdirSync(screenshotsDir, { recursive: true });

            const safeScenarioName = scenario.pickle.name
                .replace(/[^a-zA-Z0-9-_ ]/g, '')
                .replace(/\s+/g, '_');

            const screenshotPath = path.join(screenshotsDir, `${safeScenarioName}.png`);

            logger.info(`Capturing screenshot: ${screenshotPath}`);

            const image = await this.page.screenshot({
                path: screenshotPath,
                fullPage: true
            });

            await this.attach(image, 'image/png');
        } else {
            logger.info(`Scenario PASSED: ${scenario.pickle.name}`);
        }
    } catch (error) {
        logger.error(`Error in After hook: ${error}`);
    } finally {
        logger.info('Closing browser and cleaning up resources');

        await this.page?.close().catch(() => {});
        await this.context?.close().catch(() => {});
        await this.browser?.close().catch(() => {});

        logger.info(`========== END SCENARIO ==========\n`);
    }
});

