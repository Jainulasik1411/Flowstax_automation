// FlowStax Record Creation Automation - Central Operations i/m Banking
// Using XPath with autocomplete and type attributes (ignoring semantics)

const { chromium } = require('playwright');

async function createIMBankingRecord() {
  const browser = await chromium.launch({ headless: false });
  const context = await browser.newContext();
  const page = await context.newPage();

  try {
    console.log('Starting FlowStax automation...');

    // Navigate to login page
    await page.goto('https://staging.flow.stax.run/#/login');
    await page.waitForTimeout(2000);
    console.log('Navigated to login page');

        await page.waitForTimeout(2000);

  // Login
 await page.waitForTimeout(2000);

// Fill email
const user = await page.locator("xpath=//*[@aria-label='Enter registered email']");
await page.waitForTimeout(10);

await user.click();
await page.waitForTimeout(1000);
await user.fill("branch_COPS_stag@gmail.com");

await page.waitForTimeout(50);

// Press Tab key
await page.keyboard.press('Tab');
await page.waitForTimeout(200);

// Type password directly (don't locate the field, just type)
await page.keyboard.type("olvH~jMjqdmX-lYdecx3");
await page.waitForTimeout(500);

// Click login button
const loginbutn = await page.locator("xpath=//*[text()='Login']");
await page.waitForTimeout(10);
await loginbutn.click();

// await page.locator('xpath=//button[@type="submit"]').click();

    // Wait for dashboard to load (assuming auto-login or manual login)
    await page.waitForLoadState('networkidle');
    console.log('Dashboard loaded');

    // Click Add New button
    await page.getByRole('button', { name: 'Add New' }).click();
    await page.waitForTimeout(1000);
    console.log('Clicked Add New');

    // Select Category - i/m Banking (CIF)
    await page.locator('text=Please select').first().click();
    await page.waitForTimeout(500);
    await page.getByText('i/m Banking (CIF)', { exact: true }).first().click();
    await page.waitForTimeout(500);
    console.log('Selected i/m Banking (CIF) category');

    // Fill Customer ID using autocomplete XPath
    await page.locator('xpath=(//input[@autocomplete="off"])[1]').fill('986598549');
    await page.waitForTimeout(300);
    console.log('Filled Customer ID: 986598549');

    // Fill Customer Name using autocomplete XPath
    await page.locator('xpath=(//input[@autocomplete="off"])[2]').fill('Testaddrecord');
    await page.waitForTimeout(300);
    console.log('Filled Customer Name: Testaddrecord');


await page.locator('xpath=(//input[@type="radio"])[3]').evaluate(el => el.click());
await page.waitForTimeout(300);
console.log('Selected Normal customer type');

    // Fill Email using autocomplete XPath
    await page.locator('xpath=(//input[@autocomplete="off"])[3]').fill('test12@gmail.com');
    await page.waitForTimeout(300);
    console.log('Filled Email: test12@gmail.com');

    // Fill Contact Number using autocomplete XPath
    await page.locator('xpath=(//input[@autocomplete="off"])[4]').fill('98656565');
    await page.waitForTimeout(300);
    console.log('Filled Contact Number: 98656565');

    // Select NRC ID Type using type XPath
    await page.locator('xpath=(//input[@type="radio"])[4]').click({ force: true });
    await page.waitForTimeout(500);
    console.log('Selected NRC ID Type');

    // Select NRC District - 1
    const districtButton = await page.locator('button').filter({ hasText: 'Districts' }).first();
    if (await districtButton.isVisible()) {
      await districtButton.click();
      await page.waitForTimeout(500);
      await page.getByText('1', { exact: true }).first().click();
      await page.waitForTimeout(300);
      console.log('Selected District: 1');
    }``

    // Select NRC Township - AHGAYA
    const townshipButton = await page.locator('button').filter({ hasText: 'Townships' }).first();
    if (await townshipButton.isVisible()) {
      await townshipButton.click();
      await page.waitForTimeout(500);
      await page.getByText('AHGAYA', { exact: true }).first().click();
      await page.waitForTimeout(300);
      console.log('Selected Township: AHGAYA');
    }

    // Select NRC Type - T
    const typeButton = await page.locator('button').filter({ hasText: /^(E|P|T|Y|S|N)$/ }).first();
    if (await typeButton.isVisible()) {
      await typeButton.click();
      await page.waitForTimeout(500);
      await page.getByText('T', { exact: true }).first().click();
      await page.waitForTimeout(300);
      console.log('Selected NRC Type: T');
    }

    // Fill NRC Number using autocomplete XPath
    await page.getByRole('textbox', { name: 'Number' }).fill('123456');
    await page.waitForTimeout(300);
    console.log('Filled NRC Number: 123456');

    // Upload NRC Front Page
    console.log('Uploading NRC Front Page...');
    const nrcFrontField = await page.locator('xpath=(//input[@autocomplete="off"])[5]');
    await nrcFrontField.click();
    await page.waitForTimeout(500);
    
    // Handle file chooser for NRC Front Page
    const [fileChooser1] = await Promise.all([
      page.waitForEvent('filechooser'),
      nrcFrontField.click()
    ]);
    await fileChooser1.setFiles('C:\\TestClaudeFile\\Testpdf123 (6).pdf');
    await page.waitForTimeout(500);
    console.log('Uploaded NRC Front Page');

    // Upload NRC Back Page
    console.log('Uploading NRC Back Page...');
    const nrcBackField = await page.locator('xpath=(//input[@autocomplete="off"])[6]');
    
    const [fileChooser2] = await Promise.all([
      page.waitForEvent('filechooser'),
      nrcBackField.click()
    ]);
    await fileChooser2.setFiles('C:\\TestClaudeFile\\Testpdf123 (6).pdf');
    await page.waitForTimeout(500);
    console.log('Uploaded NRC Back Page');

    // Upload Request Form
    console.log('Uploading Request Form...');
    const requestFormField = await page.locator('xpath=(//input[@autocomplete="off"])[7]');
    
    const [fileChooser3] = await Promise.all([
      page.waitForEvent('filechooser'),
      requestFormField.click()
    ]);
    await fileChooser3.setFiles('C:\\TestClaudeFile\\Testpdf123 (6).pdf');
    await page.waitForTimeout(500);
    console.log('Uploaded Request Form');

    // Select Yes for CIF Verified using type XPath
    await page.locator('xpath=(//input[@type="radio"])[7]').click({ force: true });
    await page.waitForTimeout(300);
    console.log('CIF Verified: Yes');

    // Select Yes for NRC Verified using type XPath
    await page.locator('xpath=(//input[@type="radio"])[9]').click({ force: true });
    await page.waitForTimeout(300);
    console.log('NRC Verified: Yes');

    // Select Yes for Mobile Verified using type XPath
    await page.locator('xpath=(//input[@type="radio"])[11]').click({ force: true });
    await page.waitForTimeout(300);
    console.log('Mobile Verified: Yes');

    // Select Yes for Signature Verified using type XPath
    await page.locator('xpath=(//input[@type="radio"])[13]').click({ force: true });
    await page.waitForTimeout(300);
    console.log('Signature Verified: Yes');

    // Select Yes for Maker Checker using type XPath
    await page.locator('xpath=(//input[@type="radio"])[15]').click({ force: true });
    await page.waitForTimeout(300);
    console.log('Maker Checker: Yes');

    // Select NEW A/C checkbox using type XPath
    await page.locator('xpath=(//input[@type="checkbox"])[1]').click({ force: true });
    await page.waitForTimeout(300);
    console.log('Checked: NEW A/C');

    // Select Reset Password checkbox using type XPath
    await page.locator('xpath=(//input[@type="checkbox"])[2]').click({ force: true });
    await page.waitForTimeout(300);
    console.log('Checked: Reset Password');

    // Select Unlock Account checkbox using type XPath
    await page.locator('xpath=(//input[@type="checkbox"])[3]').click({ force: true });
    await page.waitForTimeout(300);
    console.log('Checked: Unlock Account');

    // Click Next button to submit
    await page.getByRole('button', { name: 'Next' }).click();
    await page.waitForTimeout(2000);
    console.log('Clicked Next button - Form submitted');

    // Wait to verify submission
    await page.waitForTimeout(3000);
    
    console.log('✅ Record creation completed successfully!');

  } catch (error) {
    console.error('❌ Error during automation:', error.message);
    throw error;
  } finally {
    // Keep browser open for verification
    console.log('Browser will remain open for verification...');
    await page.waitForTimeout(5000);
    // await browser.close();
  }
}

// Run the automation
createIMBankingRecord().catch(console.error);
