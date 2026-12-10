const { test, expect } = require('@playwright/test');
const { HomePage } = require('../pages/HomePage');
const { LoginPage } = require('../pages/LoginPage');
const { AffiliatePage } = require('../pages/AffiliatePage');
const { AccountPage } = require('../pages/AccountPage');

test('@regression TC06_AddAffiliate', async ({ page }) => {
  const home = new HomePage(page);
  const login = new LoginPage(page);
  const affiliate = new AffiliatePage(page);
  const account = new AccountPage(page);

  await home.goto();
  await home.openMyAccount();
  await home.clickLogin();

  await login.login('uzmashxikh@hotmail.com', 'uzmauzma');
  await expect(account.myAccountHeading).toBeVisible();
  await home.goto();

  await affiliate.openFromFooter();
  await affiliate.fillAffiliateForm({
    company: 'CloudBerry',
    website: 'cloudberry.services',
    taxId: '12345',
    payeeName: 'Uzma',
  });
  await affiliate.submit();

  await affiliate.expectSuccessContains(expect, 'Success');
});
