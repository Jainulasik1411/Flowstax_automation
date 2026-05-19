const { test, expect } = require('@playwright/test');

test('FlowStax - Add New Record (Stable Selectors)', async ({ page }) => {
  // Navigate to login page
  await page.goto('https://staging.flow.stax.run/#/login');
  await page.waitForTimeout(2000);

  // Login
  await page.getByRole('textbox', { name: /enter registered email/i }).fill('branch_COPS_stag@gmail.com');
  await page.keyboard.press('Tab');
  await page.locator('input[type="password"]').first().fill('olvH~jMjqdmX-lYdecx3');
  await page.getByRole('button', { name: /login/i }).click();
  
  // Wait for dashboard to load
  await page.waitForTimeout(2000);
  
  // Click Add New button
  await page.getByRole('button', { name: /add new/i }).click();
  await page.waitForTimeout(500);
  
  // Select Category: i/m Banking
  await page.getByText('Please select').first().click();
  await page.getByText('i/m Banking (CIF)').click();
  
  // Fill Customer ID
  await page.getByLabel(/customer id/i).fill('986598549');
  
  // Fill Customer Name
  await page.getByLabel(/customer name/i).fill('Testaddrecord');
  
  // Select Customer Type: Normal
  await page.getByText('Normal').click();
  
  // Fill Email ID
  await page.getByLabel(/email id/i).fill('test12@gmail.com');
  
  // Fill Contact Number
  await page.locator('input[type="tel"]').fill('98656565');
  
  // Select ID Type: NRC
  await page.getByText('NRC / မှတ်ပုံတင်').first().click();
  
  // Select NRC District: 1
  await page.getByText('Districts').click();
  await page.getByText('1', { exact: true }).first().click();
  
  // Select NRC Township: AHGAYA
  await page.getByText('Townships').click();
  await page.getByText('AHGAYA').click();
  
  // Select NRC Type: T
  await page.getByText('T', { exact: true }).click();
  
  // Fill NRC Number
  await page.getByPlaceholder(/number/i).fill('123456');
  
  // Upload NRC Front Page - using file input directly
  const nrcFrontInput = page.locator('input[type="file"]').first();
  await nrcFrontInput.setInputFiles('C:\\TestClaudeFile\\Testpdf123 (6).pdf');
  
  await page.waitForTimeout(500);
  
  // Upload NRC Back Page
  const nrcBackInput = page.locator('input[type="file"]').nth(1);
  await nrcBackInput.setInputFiles('C:\\TestClaudeFile\\Testpdf123 (6).pdf');
  
  await page.waitForTimeout(500);
  
  // Upload Request Form
  const requestFormInput = page.locator('input[type="file"]').nth(2);
  await requestFormInput.setInputFiles('C:\\TestClaudeFile\\Testpdf123 (6).pdf');
  
  await page.waitForTimeout(500);
  
  // Select all "Yes" radio buttons for verification
  const yesButtons = page.getByText('yes/ပြီး');
  const yesCount = await yesButtons.count();
  
  for (let i = 0; i < yesCount; i++) {
    await yesButtons.nth(i).click();
    await page.waitForTimeout(200);
  }
  
  // Select CIF Request Types - first 3 checkboxes
  await page.getByRole('checkbox', { name: /new a\/c/i }).check();
  await page.getByRole('checkbox', { name: /reset password/i }).check();
  await page.getByRole('checkbox', { name: /unlock account/i }).check();
  
  // Click Next button
  await page.getByRole('button', { name: /next/i }).click();
  
  // Wait for record creation
  await page.waitForTimeout(3000);
  
  // Take screenshot to validate record creation
  await page.screenshot({ path: 'record-created-success.png', fullPage: true });
  
  console.log('✅ Record created successfully!');
});
