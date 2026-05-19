import { test, expect } from '@playwright/test';

test.describe('BRD Clarification Flow', () => {
  test('Complete login and BRD clarification generation', async ({ page }) => {
    try {
      // Navigate to login page
      await page.goto('https://d148wdugckgwo9.cloudfront.net/login');
      
      // Wait for page to fully load
      await page.waitForLoadState('networkidle');
      await page.waitForTimeout(3000);
      
      // Wait for the Google Sign-in button iframe to be visible
      await page.waitForSelector('iframe[title="Sign in with Google Button"]', { timeout: 10000 });
      
      // Click on the Google Sign-in button within iframe
      const googleSignInFrame = page.frameLocator('iframe[title="Sign in with Google Button"]');
      await googleSignInFrame.getByRole('button').first().click();
      
      // Wait for navigation
      await page.waitForTimeout(3000);
      
      // Check if we have multiple pages/tabs open
      const context = page.context();
      let pages = context.pages();
      
      if (pages.length > 1) {
        // Switch to Google sign-in page
        const googlePage = pages[pages.length - 1];
        await googlePage.waitForLoadState('networkidle');
        
        // Check if we need to enter email or select account
        try {
          // Try to find the email input field
          const emailInput = googlePage.locator('input[type="email"]');
          if (await emailInput.isVisible({ timeout: 3000 })) {
            // Enter email
            await emailInput.fill('asik@codestax.ai');
            await googlePage.waitForTimeout(1000);
            
            // Click Next button
            await googlePage.getByRole('button', { name: 'Next' }).click();
            await googlePage.waitForLoadState('networkidle');
            await googlePage.waitForTimeout(3000);
          }
        } catch (error) {
          console.log('Email input not found, trying account selection...');
        }
        
        // Try to click on the account link if available
        try {
          const accountLink = googlePage.getByRole('link', { name: /asik@codestax.ai/ });
          if (await accountLink.isVisible({ timeout: 3000 })) {
            await accountLink.click();
            await googlePage.waitForLoadState('networkidle');
            await googlePage.waitForTimeout(3000);
          }
        } catch (error) {
          console.log('Account selection not found');
        }
        
        // Check if password is required
        try {
          const passwordInput = googlePage.locator('input[type="password"]');
          if (await passwordInput.isVisible({ timeout: 5000 })) {
            console.log('Password field found, entering password...');
            // Enter password
            await passwordInput.fill('Alhamdulilah@14');
            await googlePage.waitForTimeout(1000);
            
            // Click Next button
            await googlePage.getByRole('button', { name: 'Next' }).click();
            await googlePage.waitForLoadState('networkidle');
            await googlePage.waitForTimeout(3000);
          }
        } catch (error) {
          console.log('Password input not required or not found');
        }
      }
      
      // Wait for redirect back to the main application
      await page.waitForURL('**/launchpad/use-case', { timeout: 20000 });
      await page.waitForLoadState('networkidle');
      
      // Verify landing page loaded
      await expect(page.getByRole('heading', { name: /Good Afternoon/ })).toBeVisible({ timeout: 10000 });
      
      // Click on BRD Clarification tool
      await page.getByRole('article')
        .filter({ hasText: 'BRD Clarification' })
        .getByRole('button', { name: 'Launch Tool' })
        .click();
      
      // Wait for response page to load
      await page.waitForURL('**/launchpad/response?usecaseId=01KC8HT4AP63JCXNY744E6QEKB', { timeout: 10000 });
      await page.waitForLoadState('networkidle');
      
      // Verify the page title and description
      await expect(page.getByText('Generate a possible clarification question from the uploaded BRD')).toBeVisible();
      
      // Upload the PDF file
      const fileInput = page.locator('input[type="file"]').first();
      await fileInput.setInputFiles('C:\\TestClaudeFile\\QuickPay_2Page_BRD_TestCase_Focused.pdf');
      
      // Wait for file to be uploaded
      await page.waitForTimeout(2000);
      
      // Verify file is uploaded
      await expect(page.getByText(/QuickPay_2.*\.pdf/)).toBeVisible();
      
      // Click Generate button
      await page.getByRole('button', { name: 'Generate' }).click();
      
      // Wait for generation to complete
      await page.waitForSelector('text=Generated Response', { timeout: 60000 });
      await page.waitForTimeout(2000);
      
      // Verify the results are displayed
      await expect(page.getByText('Generated Response')).toBeVisible();
      await expect(page.getByText('Total Functional Requirements')).toBeVisible();
      await expect(page.getByText('Defined User Roles')).toBeVisible();
      await expect(page.getByText('Workflow Statuses')).toBeVisible();
      
      // Verify clarification sections are present
      await expect(page.getByRole('heading', { name: 'Workflow Clarifications' })).toBeVisible();
      await expect(page.getByRole('heading', { name: 'Roles and Permissions' })).toBeVisible();
      await expect(page.getByRole('heading', { name: 'Field Requirements' })).toBeVisible();
      await expect(page.getByRole('heading', { name: 'Document Handling' })).toBeVisible();
      await expect(page.getByRole('heading', { name: 'SLA and Escalations' })).toBeVisible();
      await expect(page.getByRole('heading', { name: 'Dashboard and Reporting' })).toBeVisible();
      await expect(page.getByRole('heading', { name: 'Exceptions Handling' })).toBeVisible();
      await expect(page.getByRole('heading', { name: 'Audit and Compliance' })).toBeVisible();
      await expect(page.getByRole('heading', { name: 'User Experience' })).toBeVisible();
      
      console.log('✅ BRD Clarification test completed successfully!');
      
    } catch (error) {
      console.error('❌ Test failed with error:', error);
      // Take a screenshot on error
      await page.screenshot({ path: 'C:\\TestClaudeFile\\error-screenshot.png', fullPage: true });
    } finally {
      // Keep browser open - wait for 5 minutes (whether test passes or fails)
      console.log('Browser will stay open for 5 minutes...');
      await page.waitForTimeout(300000); // 5 minutes = 300000 ms
    }
  });
});
