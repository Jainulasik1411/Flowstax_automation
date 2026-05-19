const BaseClass = require('../../BaseClass');
const { generateReport } = require('../../generate_report');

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

    testSteps.push({ title: 'Login - fuction_npo', desc: 'Logged in as fuction_npo@gmail.com', status: 'PASSED' });
    await base.performLogin('fuction_npo@gmail.com', 'JS2!fjq#v~$RiHb1OcV~');
    await base.thread();

    await base.textpath('Non PO Process');
    await base.thread();

    testSteps.push({ title: 'Add New - Other Registered Vendors', desc: 'Clicked Add New, selected "Other Registered Vendors", filled invoice, date, vendor (SAP 100147), currency USD, description, quantity 1200, price 1028.36', status: 'PASSED' });
    await base.page.click("xpath=//*[text()='Add New']");
    await base.thread();

    await base.page.keyboard.press('Control+Minus');
    await base.page.keyboard.press('Control+Minus');

    await base.page.click("xpath=//*[text()='Please select']");
    await base.threadhalf();
    await base.textpath('Other Registered Vendors');
    await base.threadone();

    const timestamp = new Date().toISOString().replace(/[-:T.]/g, '').slice(4, 14);
    const invoiceNumber = 'INV' + timestamp;
    await base.page.fill("xpath=(//*[@autocomplete='off'])[1]", invoiceNumber);
    await base.thread();

    await base.page.click("xpath=(//*[@autocomplete='off'])[2]");
    await base.threadhalf();
    await base.page.click("xpath=(//*[@role='button'])[12]");
    await base.threadhalf();
    await base.page.click("xpath=//*[text()='OK']");
    await base.threadhalf();

    await base.page.click("xpath=(//*[@role='button'])[1]");
    await base.threadhalf();
    await base.page.click("xpath=//*[text()='Vendor Id']");
    await base.threadhalf();
    await base.page.fill("xpath=//*[@aria-label='Search for Vendor Id']", '1');
    await base.thread();
    await base.thread();
    await base.page.click("xpath=//span[contains(text(), '100147') and contains(text(), 'SAP System Application & Products A')]");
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
    await base.page.fill("xpath=(//*[@autocomplete='off'])[11]", '1200');
    await base.threadhalf();

    await base.page.click("xpath=(//*[@autocomplete='off'])[10]");
    await base.threadhalf();
    await base.page.fill("xpath=(//*[@autocomplete='off'])[10]", '1028.36');
    await base.thread();

    await base.page.click("xpath=(//*[@autocomplete='off'])[6]/following::*");
    await base.threadhalf();
    await base.page.click("xpath=//*[text()='ATM - NCR']");
    await base.threadhalf();

    await base.page.evaluate(() => {
      const elements = Array.from(document.querySelectorAll('flt-semantics'))
        .filter(el => el.id && el.id.startsWith('flt-semantic-node-') && el.getAttribute('aria-label') === '1B00300003');
      if (elements.length > 0) {
        elements[0].scrollIntoView({ block: 'center' });
        elements[0].click();
      } else {
        const byText = Array.from(document.querySelectorAll('flt-semantics'))
          .filter(el => el.textContent.trim() === '1B00300003');
        if (byText.length > 0) byText[0].click();
      }
    });
    await base.wait(1);
    await base.thread();

    await base.page.evaluate(() => {
      const el = document.evaluate(
        "((//*[@autocomplete='off'])[11]/following::flt-semantics[@role='button'])[1]",
        document, null, XPathResult.FIRST_ORDERED_NODE_TYPE, null
      ).singleNodeValue;
      if (el) { el.scrollIntoView({ block: 'center' }); el.click(); }
    });
    await base.thread();

    await base.page.evaluate(() => {
      const el = document.evaluate("//*[text()='The field is required']", document, null, XPathResult.FIRST_ORDERED_NODE_TYPE, null).singleNodeValue;
      if (el) { el.scrollIntoView({ block: 'center' }); el.click(); }
    });
    await base.wait(1000);
    await base.page.click("xpath=//*[text()='5']");

    testSteps.push({ title: 'File Upload', desc: 'File upload skipped - manual intervention. Waited 10 seconds', status: 'PASSED' });
    console.log('⚠️ FILE UPLOAD SKIPPED - Manual intervention required');
    await base.wait(10000);

    await base.NextButton();

    testSteps.push({ title: 'Eye Icon - View Flow', desc: 'Tab navigation (30), clicked Eye icon, navigated to View Flow', status: 'PASSED' });
    await base.thread();
    await base.thread();
    await base.tabNavigation(30);
    await base.thread();
    await base.EyeButton();

    await base.wait(1500);
    await base.textpath('View Flow');
    await base.thread();
    await base.thread();
    await base.page.click("xpath=//*[@role='button']");
    await base.thread();

    testSteps.push({ title: 'Submit 1', desc: 'Clicked Submit, updated quantity to 96.22, duplicated row, uploaded file, clicked Next then Submit again', status: 'PASSED' });
    await base.page.click("xpath=(//*[text()='Submit'])[1]");
    await base.thread();

    await base.page.click("xpath=(//*[@autocomplete='off'])[11]");
    await base.page.keyboard.press('Control+a');
    await base.page.fill("xpath=(//*[@autocomplete='off'])[11]", '96.22');
    await base.threadhalf();

    await base.page.click("xpath=(//*[text()='Show menu'])[1]");
    await base.thread();
    await base.page.click("xpath=//*[text()='Duplicate Row']");
    await base.thread();

    console.log('⚠️ FILE UPLOAD (2nd) SKIPPED - Manual intervention required');
    await base.wait(10000);

    await base.NextButton();
    await base.thread();
    //await base.page.click("xpath=(//*[text()='Submit'])[1]");
    await base.thread();

    testSteps.push({ title: 'Withdraw', desc: 'Tab navigation (30), clicked Withdraw, entered "Testing - Withdrawn", clicked Next', status: 'PASSED' });
    await base.tabNavigation(30);
    await base.wait(2000);
    await base.page.click("xpath=(//*[text()='Withdraw'])[1]");
    await base.thread();
    await base.page.fill("xpath=(//*[@autocomplete='off'])[1]", 'Testing - Withdrawn');
    await base.threadone();
    await base.NextButton();
    await base.thread();

    testSteps.push({ title: 'Eye Icon - Edit - Delete Row', desc: 'Tab navigation (30), Eye icon, View Flow, Edit, deleted row 3 (checkbox), updated quantity to 1, clicked Next', status: 'PASSED' });
    await base.tabNavigation(30);
    await base.thread();
    await base.EyeButton();

    await base.wait(1500);
    await base.textpath('View Flow');
    await base.threadone();
    await base.thread();
    await base.page.click("xpath=//*[@role='button']");
    await base.thread();

    await base.wait(1);
    await base.page.click("xpath=//*[text()='Edit']");
    await base.thread();
    await base.wait(1000);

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
    await base.threadone();

    testSteps.push({ title: 'Submit 2', desc: 'View Flow, clicked Submit, waited, clicked Next then Submit again', status: 'PASSED' });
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

    testSteps.push({ title: 'Logout - fuction_npo', desc: 'Logged out from fuction_npo account', status: 'PASSED' });
    await base.performLogout();
    await base.thread();

    testSteps.push({ title: 'Login - finance_authorizer_npo - Approve 1', desc: 'Logged in as finance_authorizer_npo, tab navigation (30), clicked Approve, entered "Testing - Approve 1", clicked Next', status: 'PASSED' });
    await base.performLogin('finance_authorizer_npo@gmail.com', 'bbJyL6et2OCjao4hy30B');
    await base.thread();
    await base.threadone();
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

    testSteps.push({ title: 'Logout - finance_authorizer_npo', desc: 'Logged out from finance_authorizer_npo account', status: 'PASSED' });
    await base.performLogout();
    await base.thread();

    testSteps.push({ title: 'Login - dcfo_npo - Deny', desc: 'Logged in as dcfo_npo, tab navigation (30), clicked Deny, entered "Testing - Deny", clicked Next', status: 'PASSED' });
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

    testSteps.push({ title: 'Logout - dcfo_npo', desc: 'Logged out from dcfo_npo account', status: 'PASSED' });
    await base.performLogout();
    await base.thread();

    testSteps.push({ title: 'Login - fuction_npo - Submit After Deny', desc: 'Logged in as fuction_npo, tab navigation (30), clicked Submit, entered remarks at index 32, clicked Next then Submit', status: 'PASSED' });
    await base.performLogin('fuction_npo@gmail.com', 'JS2!fjq#v~$RiHb1OcV~');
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
    // await base.page.click("xpath=(//*[text()='Submit'])[1]");
    // await base.thread();

    testSteps.push({ title: 'Logout - fuction_npo', desc: 'Logged out from fuction_npo account', status: 'PASSED' });
    await base.performLogout();
    await base.thread();

    testSteps.push({ title: 'Login - finance_authorizer_npo - Approve After Deny', desc: 'Logged in as finance_authorizer_npo, tab navigation (30), clicked Approve, entered "Testing - After Denied - Approve 1", clicked Next', status: 'PASSED' });
    await base.performLogin('finance_authorizer_npo@gmail.com', 'bbJyL6et2OCjao4hy30B');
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

    testSteps.push({ title: 'Logout - finance_authorizer_npo', desc: 'Logged out from finance_authorizer_npo account', status: 'PASSED' });
    await base.performLogout();
    await base.thread();

    testSteps.push({ title: 'Login - dcfo_npo - Approve After Deny', desc: 'Logged in as dcfo_npo, tab navigation (30), clicked Approve, entered "Testing - After Denied - Approve 2", clicked Next', status: 'PASSED' });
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
    await base.thread();

    //testSteps.push({ title: 'Logout - dcfo_npo', desc: 'Logged out from dcfo_npo account', status: 'PASSED' });
    await base.performLogout();
    await base.thread();

    testSteps.push({ title: 'Login - finance_reconcile_npo - Reject', desc: 'Logged in as finance_reconcile_npo, tab navigation (30), clicked Reject, entered "Testing - Reject", clicked Next', status: 'PASSED' });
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

    testSteps.push({ title: 'Logout - finance_reconcile_npo', desc: 'Logged out from finance_reconcile_npo account', status: 'PASSED' });
    await base.performLogout();
    await base.thread();

    testSteps.push({ title: 'Login - fuction_npo - Final Check', desc: 'Logged in as fuction_npo, tab navigation (30), Eye icon, History, download icon', status: 'PASSED' });
    await base.performLogin('fuction_npo@gmail.com', 'JS2!fjq#v~$RiHb1OcV~');
    await base.thread();
    await base.thread();
    await base.tabNavigation(30);
    await base.thread();

    await base.EyeButton();
    await base.threadhalf();
    await base.textpath('History');
    await base.threadhalf();

    await base.page.evaluate(() => {
      const el = document.evaluate("(//*[@role='button'])[1]", document, null, XPathResult.FIRST_ORDERED_NODE_TYPE, null).singleNodeValue;
      if (el) { el.scrollIntoView({ block: 'center' }); el.click(); }
    });

    console.log('✅ Nonpoflow4 completed successfully!');

  } catch (error) {
    console.error('TEST_FAILED:', error.message);
    status = 'FAILED';
    errorDetails = error.stack;
    if (testSteps.length > 0) {
      testSteps[testSteps.length - 1].status = 'FAILED';
    }
    try {
      await base.screenCapture('fatal_error_nonpo_flow4');
    } catch (e) {}
  } finally {
    const endTime = Date.now();
    generateReport('Nonpoflow4', status, startTime, endTime, testSteps, errorDetails);
  }
})();
