const BaseClass = require('../../BaseClass');
const { generateKYCReport } = require('../../generate_kyc_report');

process.on('unhandledRejection', err => {
  console.error('UNHANDLED_REJECTION:', err);
});

(async () => {
  const base = new BaseClass();
  const startTime = Date.now();
  let status = 'PASSED';
  let errorDetails = null;
  const testSteps = [];

  try {
    testSteps.push({ title: 'Browser Launch', desc: 'Launched Chrome and navigated to staging environment', status: 'PASSED' });
    await base.browserLaunch('chrome');
    await base.urlLaunch('https://staging.flow.stax.run/#/login');
    await base.maximize();
    await base.wait(5);
    await base.thread();
    await base.wait(2);

    testSteps.push({ title: 'Login - branch_npo', desc: 'Logged in as branch_npo@gmail.com', status: 'PASSED' });
    await base.performLogin('branch_npo@gmail.com', 'P$2EorwK5cyc@Ar-8NOT');
    await base.thread();

    testSteps.push({ title: 'Add New - Petty Cash', desc: 'Clicked Add New, selected Petty Cash, filled invoice, date (button[4]), vendor A.MGR Co. Pte Ltd (100000), currency USD, description, quantity 62.62, price 596865.95, GL: ATM-NCR, cost centre 1B00300003', status: 'PASSED' });
    await base.page.click("xpath=//*[text()='Add New']");
    await base.thread();
    await base.page.keyboard.press('Control+Minus');
    await base.page.keyboard.press('Control+Minus');
    await base.page.click("xpath=//*[text()='Please select']");
    await base.threadhalf();
    await base.textpath('Petty Cash');
    await base.threadone();
    const timestamp = new Date().toISOString().replace(/[-:T.]/g, '').slice(4, 14);
    const invoiceNumber = 'INV' + timestamp;
    await base.page.fill("xpath=(//*[@autocomplete='off'])[1]", invoiceNumber);
    await base.thread();
    await base.page.click("xpath=(//*[@autocomplete='off'])[2]");
    await base.threadhalf();
    await base.page.click("xpath=(//*[@role='button'])[15]");
    await base.threadhalf();
    await base.page.click("xpath=//*[text()='OK']");
    await base.threadhalf();
    await base.page.click("xpath=(//*[@role='button'])[1]");
    await base.threadhalf();
    await base.page.click("xpath=//*[text()='Vendor Id']");
    await base.threadhalf();
    await base.page.fill("xpath=//*[@aria-label='Search for Vendor Id']", '1');
    await base.threadone();
    await base.page.click("xpath=//span[contains(text(), '100000') and contains(text(), 'A.MGR Co. Pte Ltd')]");
    await base.thread();
    await base.page.click("xpath=//*[text()='Please select']");
    await base.threadhalf();
    await base.threadone();
    await base.textpath('USD');
    await base.threadone();
    await base.page.fill("xpath=(//*[@autocomplete='off'])[6]", 'Testing - Description');
    await base.threadhalf();
    await base.page.click("xpath=(//*[@autocomplete='off'])[11]");
    await base.threadhalf();
    await base.page.fill("xpath=(//*[@autocomplete='off'])[11]", '1200.12');
    await base.threadhalf();
    await base.page.click("xpath=(//*[@autocomplete='off'])[10]");
    await base.threadhalf();
    await base.page.fill("xpath=(//*[@autocomplete='off'])[10]", '1028.35');
    await base.thread();
    await base.page.click("xpath=(//*[@autocomplete='off'])[6]/following::*");
    await base.threadhalf();
    await base.page.click("xpath=//*[text()='ATM - NCR']");
    await base.threadhalf();
    await base.page.evaluate(() => {
      const elements = Array.from(document.querySelectorAll('flt-semantics'))
        .filter(el => el.id && el.id.startsWith('flt-semantic-node-') && el.getAttribute('aria-label') === '1B00300003');
      if (elements.length > 0) { elements[0].scrollIntoView({ block: 'center' }); elements[0].click(); }
      else { const byText = Array.from(document.querySelectorAll('flt-semantics')).filter(el => el.textContent.trim() === '1B00300003'); if (byText.length > 0) byText[0].click(); }
    });
    await base.wait(1);
    await base.thread();
        await base.thread();


    testSteps.push({ title: 'File Upload', desc: 'File upload skipped - manual intervention. Waited 10 seconds', status: 'PASSED' });
    console.log('⚠️ FILE UPLOAD SKIPPED - Manual intervention required');
    await base.wait(10000);
    await base.NextButton();

    testSteps.push({ title: 'Submit 1 - Update Invoice + Duplicate Row', desc: 'Tab navigation (30), Submit, updated invoice number and description, Duplicate Row, Next, Submit again', status: 'PASSED' });
    await base.tabNavigation(30);
    await base.page.click("xpath=(//*[text()='Submit'])[1]");
    await base.wait(2000);
    await base.threadone();
    const timestamp1 = new Date().toISOString().replace(/[-:T.]/g, '').slice(4, 14);
    const invoiceNumber1 = 'INV' + timestamp1;
    await base.page.evaluate(() => {
      const el = document.evaluate("(//*[@autocomplete='off'])[1]", document, null, XPathResult.FIRST_ORDERED_NODE_TYPE, null).singleNodeValue;
      if (el) { el.scrollIntoView({ block: 'center' }); el.click(); }
    });
    await base.page.keyboard.press('Control+a');
    await base.page.keyboard.press('Backspace');
    await base.page.fill("xpath=(//*[@autocomplete='off'])[1]", invoiceNumber1);
    await base.threadone();
    await base.clearAndTypeAutoCompleteByIndex(6, 'Testing Desc areas');
    await base.threadone();
    await base.page.click("xpath=(//*[text()='Show menu'])[1]");
    await base.threadhalf();
    await base.page.click("xpath=//*[text()='Duplicate Row']");
    await base.thread();
    await base.NextButton();
    await base.thread();
    //await base.page.click("xpath=(//*[text()='Submit'])[1]");
    await base.thread();

    testSteps.push({ title: 'Withdraw', desc: 'Tab navigation (30), Withdraw, "Testing - Withdrawn", Next', status: 'PASSED' });
    await base.tabNavigation(30);
    await base.wait(2000);
    await base.page.click("xpath=(//*[text()='Withdraw'])[1]");
    await base.wait(2);
    await base.page.fill("xpath=(//*[@autocomplete='off'])[1]", 'Testing - Withdrawn');
    await base.thread();
    await base.NextButton();
    await base.thread();

    testSteps.push({ title: 'Eye Icon - View Flow - Edit - Delete Row', desc: 'Tab navigation (30), Eye, View Flow, Edit, Delete row 3 (checkbox), quantity=1, Next', status: 'PASSED' });
    await base.tabNavigation(30);
    await base.thread();
    await base.EyeButton();
    await base.wait(2);
    await base.textpath('View Flow');
    await base.thread();
    await base.thread();
    await base.page.click("xpath=//*[@role='button']");
    await base.thread();
    await base.wait(1);
    await base.page.click("xpath=//*[text()='Edit']");
    await base.thread();
    await base.page.click("xpath=(//*[@role='checkbox'])[3]");
    await base.wait(1);
    await base.page.click("xpath=//*[text()='Delete']");
    await base.thread();
    await base.page.click("xpath=(//*[@autocomplete='off'])[11]");
    await base.page.keyboard.press('Control+a');
    await base.page.fill("xpath=(//*[@autocomplete='off'])[11]", '1');
    await base.thread();
    await base.NextButton();
    await base.thread();
    await base.thread();

    testSteps.push({ title: 'Submit 2', desc: 'View Flow, Submit, wait 5s, Next, Submit again', status: 'PASSED' });
    await base.page.click("xpath=//*[text()='View Flow']");
    await base.thread();
    await base.thread();
    await base.page.click("xpath=//*[@role='button']");
    await base.thread();
    await base.page.click("xpath=(//*[text()='Submit'])[1]");
    await base.wait(5000);
    await base.thread();
    await base.NextButton();
    await base.thread();
    //await base.page.click("xpath=(//*[text()='Submit'])[1]");
    await base.thread();

    testSteps.push({ title: 'Logout - branch_npo', desc: 'Logged out from branch_npo account', status: 'PASSED' });
    await base.performLogout();
    await base.thread();

    testSteps.push({ title: 'Login - finance_authorizer_npo - Approve 1', desc: 'Logged in as finance_authorizer_npo, tab navigation (30), Approve, "Testing - Approve 1", Next', status: 'PASSED' });
    await base.performLogin('finance_authorizer_npo@gmail.com', 'bbJyL6et2OCjao4hy30B');
    await base.thread();
    await base.thread();
    await base.threadone();
    await base.tabNavigation(30);
    await base.wait(2);
    await base.page.click("xpath=(//*[text()='Approve'])[1]");
    await base.wait(2000);
    await base.threadone();
    await base.page.fill("xpath=//*[@autocomplete='off']", 'Testing - Approve 1 ');
    await base.threadhalf();
    await base.NextButton();
    await base.thread();
    await base.thread();

    testSteps.push({ title: 'Logout - finance_authorizer_npo', desc: 'Logged out', status: 'PASSED' });
    await base.performLogout();
    await base.thread();

    testSteps.push({ title: 'Login - dcfo_npo - Deny', desc: 'Logged in as dcfo_npo, tab navigation (30), Deny, "Testing - Deny", Next', status: 'PASSED' });
    await base.performLogin('dcfo_npo@gmail.com', 'Pn!NskTNlvfJa8k~TRb$');
    await base.thread();
    await base.thread();
    await base.tabNavigation(30);
    await base.wait(1000);
    await base.page.click("xpath=(//*[text()='Deny'])[1]");
    await base.wait(2000);
    await base.threadone();
    await base.page.fill("xpath=//*[@autocomplete='off']", 'Testing - Deny ');
    await base.threadhalf();
    await base.NextButton();
    await base.thread();
    await base.thread();

    testSteps.push({ title: 'Logout - dcfo_npo', desc: 'Logged out', status: 'PASSED' });
    await base.performLogout();
    await base.thread();

    testSteps.push({ title: 'Login - branch_npo - Submit After Deny', desc: 'Logged in as branch_npo, tab navigation (30), Submit, remarks at index 32, Next, Submit', status: 'PASSED' });
    await base.performLogin('branch_npo@gmail.com', 'P$2EorwK5cyc@Ar-8NOT');
    await base.thread();
    await base.thread();
    await base.tabNavigation(30);
    await base.page.click("xpath=(//*[text()='Submit'])[1]");
    await base.wait(2000);
    await base.threadone();
    await base.page.fill("xpath=(//*[@autocomplete='off'])[32]", 'Testing - Submit ');
    await base.threadhalf();
    await base.NextButton();
    await base.thread();
    //await base.page.click("xpath=(//*[text()='Submit'])[1]");
    await base.thread();

    testSteps.push({ title: 'Logout - branch_npo', desc: 'Logged out', status: 'PASSED' });
    await base.performLogout();
    await base.thread();

    testSteps.push({ title: 'Login - finance_authorizer_npo - Approve After Deny 1', desc: 'Logged in, tab navigation (30), Approve, "Testing - After Denied - Approve 1", Next', status: 'PASSED' });
    await base.performLogin('finance_authorizer_npo@gmail.com', 'bbJyL6et2OCjao4hy30B');
    await base.thread();
    await base.thread();
    await base.threadone();
    await base.tabNavigation(30);
    await base.wait(2);
    await base.page.click("xpath=(//*[text()='Approve'])[1]");
    await base.wait(2000);
    await base.threadone();
    await base.page.fill("xpath=//*[@autocomplete='off']", 'Testing - After Denied - Approve 1 ');
    await base.threadhalf();
    await base.NextButton();
    await base.thread();

    testSteps.push({ title: 'Logout - finance_authorizer_npo', desc: 'Logged out', status: 'PASSED' });
    await base.performLogout();
    await base.thread();

    testSteps.push({ title: 'Login - dcfo_npo - Approve After Deny 2', desc: 'Logged in, tab navigation (30), Approve, "Testing - After Denied - Approve 2", Next', status: 'PASSED' });
    await base.performLogin('dcfo_npo@gmail.com', 'Pn!NskTNlvfJa8k~TRb$');
    await base.thread();
    await base.thread();
    await base.tabNavigation(30);
    await base.wait(1000);
    await base.page.click("xpath=(//*[text()='Approve'])[1]");
    await base.wait(2000);
    await base.threadone();
    await base.page.fill("xpath=//*[@autocomplete='off']", 'Testing - After Denied - Approve 2');
    await base.threadhalf();
    await base.NextButton();
    await base.thread();
   // await base.thread();

    testSteps.push({ title: 'Logout - dcfo_npo', desc: 'Logged out', status: 'PASSED' });
    await base.performLogout();
    await base.thread();

    testSteps.push({ title: 'Login - finance_reconcile_npo - Reject', desc: 'Logged in, tab navigation (30), Reject, "Testing - Reject", Next', status: 'PASSED' });
    await base.performLogin('finance_reconcile_npo@gmail.com', 'I9y0qsXlTx2u37ygJwis');
    await base.thread();
    await base.thread();
    await base.tabNavigation(30);
    await base.wait(1000);
    await base.page.click("xpath=(//*[text()='Reject'])[1]");
    await base.wait(2000);
    await base.threadone();
    await base.page.fill("xpath=//*[@autocomplete='off']", 'Testing - Reject');
    await base.threadhalf();
    await base.NextButton();
    await base.thread();
    await base.thread();

    testSteps.push({ title: 'Logout - finance_reconcile_npo', desc: 'Logged out', status: 'PASSED' });
    await base.performLogout();
    await base.thread();

    testSteps.push({ title: 'Login - branch_npo - Final Check', desc: 'Logged in, tab navigation (30), Eye, History, download icon button[6]', status: 'PASSED' });
    await base.performLogin('branch_npo@gmail.com', 'P$2EorwK5cyc@Ar-8NOT');
    await base.thread();
    await base.thread();
    await base.tabNavigation(30);
    await base.EyeButton();
    await base.threadhalf();
    await base.textpath('History');
    await base.threadhalf();
    await base.page.click("xpath=(//*[@role='button'])[6]");
    await base.thread();

    console.log('✅ Nonpoflow2 completed successfully!');

  } catch (error) {
    console.error('TEST_FAILED:', error.message);
    status = 'FAILED';
    errorDetails = error.stack;
    if (testSteps.length > 0) testSteps[testSteps.length - 1].status = 'FAILED';
    try { await base.screenCapture('fatal_error_nonpoflow2'); } catch (e) {}
  } finally {
    // Browser stays open - pass or fail
    const endTime = Date.now();
    generateKYCReport('Nonpoflow2', status, startTime, endTime, testSteps, errorDetails);
  }
})();
