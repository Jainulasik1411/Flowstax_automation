// Test Login Only
const { chromium } = require('playwright');

async function testLogin() {
  const browser = await chromium.launch({ headless: false });
  const context = await browser.newContext();
  const page = await context.newPage();

  try {
    console.log('1. Starting...');
    
    await page.goto('https://staging.flow.stax.run/#/login');
    await page.waitForTimeout(2000);
    console.log('2. Login page loaded');

    // Fill username using different method
    await page.getByRole('textbox', { name: 'Enter registered email' }).fill('branch_COPS_stag@gmail.com');
    await page.waitForTimeout(500);
    console.log('3. Username filled');

    // Tab to password
    await page.keyboard.press('Tab');
    await page.waitForTimeout(500);
    console.log('4. Tabbed to password');

    // Type password
    await page.keyboard.type('olvH~jMjqdmX-lYdecx3');
    await page.waitForTimeout(500);
    console.log('5. Password typed');

    // Press Enter
    await page.keyboard.press('Enter');
    await page.waitForTimeout(5000);
    console.log('6. Pressed Enter');

    console.log('Current URL:', page.url());
    
    await page.waitForTimeout(5000);

  } catch (error) {
    console.error('ERROR:', error.message);
  } finally {
    await page.waitForTimeout(10000);
    // await browser.close();
  }
}

testLogin();
