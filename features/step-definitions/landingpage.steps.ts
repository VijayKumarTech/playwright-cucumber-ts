import { Then, DataTable } from '@cucumber/cucumber';
import { CustomWorld } from '../../src/support/world';
import { LandingPage } from '../../src/pages/LandingPage';

let landingPage: LandingPage;


Then('the user should land on account page successfully', async function (this: CustomWorld) {
    landingPage = new LandingPage(this.page);
    await landingPage.verifyAccountPage();
});


Then(/^the user should see the correct page content$/, async function () {
    await landingPage.verifyLandingPageContent();
});


Then('the user should see the following header menu items', async function (this: CustomWorld, dataTable: DataTable) {
    const expectedItems = dataTable.hashes().map(row => row.menuItem);

    await landingPage.verifyAllHeaderMenuItems(expectedItems);
});