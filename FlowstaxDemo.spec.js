const { test, expect } = require('@playwright/test');

test.describe('FlowstaxDemo', () => {
  test('Login and Add New Record with Petty Cash', async ({ page }) => {
    // Navigate to the login page
    await page.goto('https://staging.flow.stax.run/#/login');
    
    // Wait for page to load
    await page.waitForTimeout(3000);
    
    // Fill in email - using direct locator for Flutter app
    const emailField = page.locator('input[type="text"]').first();
    await emailField.click();
    await emailField.fill('branch_npo@gmail.com');
    
    // Wait a bit before password
    await page.waitForTimeout(1000);
    
    // Fill in password - Flutter password field
    const passwordField = page.locator('input[type="password"]').first();
    await passwordField.click();
    await passwordField.fill('P$2EorwK5cyc@Ar-8NOT');
    
    // Wait before clicking login
    await page.waitForTimeout(1000);
    
    // Click Login button
    await page.getByRole('button', { name: 'Login' }).click();
    
    // Wait for navigation to dashboard
    await page.waitForTimeout(5000);
    
    // Click Add New button
    await page.getByRole('button', { name: 'Add New' }).click();
    
    // Wait for the Add Record dialog to appear
    await page.waitForTimeout(2000);
    
    // Select Category - Petty Cash
    await page.locator('#flt-semantic-node-222').getByText('Please select').click();
    await page.waitForTimeout(500);
    await page.getByLabel('Alert').getByText('Petty Cash').click();
    
    // Wait after category selection
    await page.waitForTimeout(1000);
    
    // Enter Invoice Number
    const invoiceField = page.locator('#flt-semantic-node-226').getByRole('textbox');
    await invoiceField.click();
    await invoiceField.fill('INV5D54S');
    
    // Wait before date selection
    await page.waitForTimeout(1000);
    
    // Click on Invoice Created Date field
    await page.getByRole('textbox', { name: 'DD-MM-YYYY' }).click();
    
    // Wait for date picker to open
    await page.waitForTimeout(1000);
    
    // Select today's date (December 18, 2025)
    await page.getByRole('button', { name: /18.*Thursday.*December 18/i }).click();
    
    // Click OK to confirm date selection
    await page.getByRole('button', { name: 'OK' }).click();
    
    // Wait for date picker to close
    await page.waitForTimeout(1000);
    
    // Select Currency - MMK
    await page.locator('#flt-semantic-node-237').getByText('Please select').click();
    await page.waitForTimeout(500);
    await page.locator('#flt-semantic-node-383').getByText('MMK').click({ force: true });
    
    // Wait to see the result
    await page.waitForTimeout(3000);
    
    console.log('FlowstaxDemo test completed successfully!');
    
    // Optional: Take a screenshot at the end
    await page.screenshot({ path: 'test-result.png', fullPage: true });
  });
});
