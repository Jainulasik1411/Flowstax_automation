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

    testSteps.push({ title: 'Login - fuction_npo', desc: 'Logged in as fuction_npo@gmail.com', status: 'PASSED' });
    await base.performLogin('fuction_npo@gmail.com', 'JS2!fjq#v~$RiHb1OcV~');
    await base.thread();
    await base.textpath('Non PO Process');
    await base.thread();

    testSteps.push({ title: 'Add New - Reimbursement or Other Claims', desc: 'Clicked Add New, selected Reimbursement or Other Claims, filled invoice, date (button[8]), vendor Brillar Pte Ltd (100123), currency USD, description, quantity 98.25, price 58965.95, GL: Mobile phone and Tablets, cost centre 1B00300003', status: 'PASSED' });
    await base.page.click("xpath=//*[text()='Add New']");
    await base.thread();
    await base.page.keyboard.press('Control+Minus');
    await base.page.keyboard.press('Control+Minus');
    await base.page.click("xpath=//*[text()='Please select']");
    await base.wait(500);
    await base.textpath('Reimbursement or Other Claims');
    await base.wait(1000);
    const timestamp = new Date().toISOString().replace(/[-:T.]/g, '').slice(4, 14);
    const invoiceNumber = 'INV' + timestamp;
    await base.page.click("xpath=(//*[@autocomplete='off'])[1]");
    await base.wait(1000);
    await base.page.fill("xpath=(//*[@autocomplete='off'])[1]", invoiceNumber);
    await base.thread();
    await base.page.click("xpath=(//*[@autocomplete='off'])[2]");
    await base.threadhalf();
    await base.page.click("xpath=(//*[@role='button'])[5]");
    await base.threadhalf();
    await base.page.click("xpath=//*[text()='OK']");
    await base.threadhalf();
    await base.page.click("xpath=(//*[@role='button'])[1]");
    await base.threadhalf();
    await base.page.click("xpath=//*[text()='Vendor Id']");
    await base.threadhalf();
    await base.page.fill("xpath=//*[@aria-label='Search for Vendor Id']", '1');
    await base.thread();
    await base.page.click("xpath=//span[contains(text(), '100123') and contains(text(), 'Brillar Pte Ltd')]");
    await base.thread();
    await base.page.click("xpath=//*[text()='Please select']");
    await base.threadhalf();
    await base.threadone();
    await base.textpath('USD');
    await base.threadone();
    await base.page.fill("xpath=(//*[@autocomplete='off'])[6]", 'Testing - Description');
    await base.threadhalf();
    await base.page.click("xpath=(//*[@autocomplete='off'])[11]");
    await base.threadone();
        await base.threadone();

    await base.page.fill("xpath=(//*[@autocomplete='off'])[11]", '98.25');
    await base.threadone();
    await base.page.click("xpath=(//*[@autocomplete='off'])[10]");
    await base.threadone();
        await base.threadone();

    await base.page.fill("xpath=(//*[@autocomplete='off'])[10]", '58965.95');
    await base.thread();
    await base.page.click("xpath=(//*[@autocomplete='off'])[6]/following::*");
    await base.threadhalf();
    await base.page.fill("xpath=//*[@aria-label='Search']", 'MOB');
    await base.threadhalf();
    await base.page.click("xpath=//*[text()='Mobile phone and Tablets']");
    await base.wait(2);
    
    await base.thread();
            await base.uploadFile("xpath=(//*[@data-semantics-role='text-field'])[32]", "C:\\Users\\jainu\\Downloads\\test.png");


    await base.wait(1500);
    await base.NextButton();

    testSteps.push({ title: 'Eye Icon - History - Edit - Duplicate & Add Row', desc: 'Tab navigation (50), Eye, History, Edit, Duplicate Row, Add Row (desc3, qty 262.89, price 65.5, GL: ATM House cost), Duplicate Row, Next', status: 'PASSED' });
    await base.thread();
    await base.thread();
    await base.tabNavigation(50);
    await base.thread();
    await base.EyeButton();
    await base.wait(2);
    await base.textpath('History');
    await base.threadone();
    await base.page.click("xpath=//*[text()='Edit']");
    await base.threadone();
    await base.page.click("xpath=(//*[text()='Show menu'])[1]");
    await base.threadhalf();
    await base.page.click("xpath=//*[text()='Duplicate Row']");
    await base.thread();
    await base.page.click("xpath=//*[text()='Add Row']");
    await base.thread();
    await base.page.fill("xpath=(//*[@autocomplete='off'])[24]", 'Testing - Description 3');
    await base.threadone();
    await base.threadone();
    await base.page.click("xpath=(//*[@autocomplete='off'])[28]");
    await base.wait(2);
    await base.page.fill("xpath=(//*[@autocomplete='off'])[28]", '262.89');
    await base.threadone();
    await base.page.click("xpath=(//*[@autocomplete='off'])[29]");
    await base.wait(2);
    await base.page.fill("xpath=(//*[@autocomplete='off'])[29]", '65.5');
    await base.thread();
    await base.page.click("xpath=(//*[@autocomplete='off'])[6]/following::*[85]");
    await base.threadhalf();
    await base.threadhalf();
    await base.page.click("xpath=//*[text()='ATM House cost']");
    await base.wait(2);
    await base.threadhalf();
    await base.page.click("xpath=(//*[text()='Show menu'])[3]");
    await base.threadhalf();
    await base.page.click("xpath=//*[text()='Duplicate Row']");
    await base.thread();
    await base.thread();
    await base.NextButton();

    testSteps.push({ title: 'Back Button - Submit 1 - Update Desc & Qty - Duplicate Row - Submit 2', desc: 'Back button[4], tab navigation (50), Submit 1, update desc and qty 96.11, Duplicate Row, Next, Submit 2', status: 'PASSED' });
    await base.threadone();
    await base.wait(2);
    await base.page.click("xpath=(//*[@role='button'])[4]");
    await base.thread();
    await base.thread();
    await base.tabNavigation(50);
    await base.thread();
    await base.page.click("xpath=(//*[text()='Submit'])[1]");
    await base.threadhalf();
    await base.clearAndTypeAutoCompleteByIndex(6, 'Testing Des input areas');
    await base.threadone();
    await base.clearAndTypeAutoCompleteByIndex(11, '96.11');
    await base.threadhalf();
    await base.page.click("xpath=(//*[text()='Show menu'])[3]");
    await base.threadhalf();
    await base.page.click("xpath=//*[text()='Duplicate Row']");
    await base.thread();
    await base.NextButton();
    await base.thread();
    //await base.page.click("xpath=(//*[text()='Submit'])[1]");
    await base.thread();

    testSteps.push({ title: 'Logout - fuction_npo', desc: 'Logged out from fuction_npo account', status: 'PASSED' });
    await base.performLogout();
    await base.thread();

    testSteps.push({ title: 'Login - finance_authorizer_npo - Approve 1', desc: 'Logged in, tab navigation (50), Approve, "Testing - Approve 1", Next', status: 'PASSED' });
    await base.performLogin('finance_authorizer_npo@gmail.com', 'bbJyL6et2OCjao4hy30B');
    await base.thread();
    await base.thread();
    await base.threadone();
    await base.tabNavigation(50);
    await base.wait(2);
    await base.page.click("xpath=(//*[text()='Approve'])[1]");
    await base.wait(2);
    await base.threadone();
    await base.page.fill("xpath=//*[@autocomplete='off']", 'Testing - Approve 1 ');
    await base.threadhalf();
        await base.threadone();

    await base.NextButton();
    await base.thread();
    await base.thread();

    testSteps.push({ title: 'Logout - finance_authorizer_npo', desc: 'Logged out', status: 'PASSED' });
    await base.performLogout();
    await base.thread();

    testSteps.push({ title: 'Login - dcfo_npo - Approve 2 (with Edit)', desc: 'Logged in, tab navigation (50), Eye, History, Edit, new invoice number, Next, Approve 2, Next', status: 'PASSED' });
    await base.performLogin('dcfo_npo@gmail.com', 'Pn!NskTNlvfJa8k~TRb$');
    await base.thread();
    await base.thread();
    await base.tabNavigation(50);
    await base.EyeButton();
    await base.threadone();
    await base.textpath('History');
    await base.threadone();
    await base.page.click("xpath=//*[text()='Edit']");
    await base.threadone();
    const editInvoiceNumber = 'INV' + Date.now().toString().slice(-7);
    await base.page.fill("xpath=(//*[@autocomplete='off'])[1]", editInvoiceNumber);
    await base.thread();
    await base.NextButton();
    await base.thread();
    await base.page.click("xpath=(//*[text()='Approve'])[1]");
    await base.threadone();
        await base.threadone();

    await base.page.fill("xpath=//*[@autocomplete='off']", 'Testing - Approve 2');
    await base.threadhalf();
    await base.NextButton();
    await base.thread();
    await base.thread();

    testSteps.push({ title: 'Logout - dcfo_npo', desc: 'Logged out', status: 'PASSED' });
    await base.performLogout();
    await base.thread();

    testSteps.push({ title: 'Login - cfo_npo - Approve 3 (View Flow + Download)', desc: 'Logged in, tab navigation (50), Eye, View Flow, role button, Download button[6], Approve 3, Next', status: 'PASSED' });
    await base.performLogin('cfo_npo@gmail.com', '9JnmmenusfeIqPebx~m~');
    await base.thread();
    await base.thread();
    await base.tabNavigation(50);
    await base.EyeButton();
    await base.threadone();
    await base.textpath('View Flow');
    await base.thread();
    await base.thread();
    await base.page.click("xpath=//*[@role='button']");
    await base.threadone();
    await base.page.click("xpath=(//*[@role='button'])[6]");
    await base.thread();
    await base.page.click("xpath=(//*[text()='Approve'])[1]");
    await base.threadone();
    await base.threadone();
    await base.page.fill("xpath=//*[@autocomplete='off']", 'Testing - Approve 3');
    await base.threadhalf();
    await base.NextButton();
    await base.thread();
    await base.thread();

    testSteps.push({ title: 'Logout - cfo_npo', desc: 'Logged out', status: 'PASSED' });
    await base.performLogout();
    await base.thread();

    testSteps.push({ title: 'Login - dceo_npo2 - Approve 4 (Edit type to Petty Cash)', desc: 'Logged in as dceo_npo2, tab navigation (50), Eye, History, Edit, changed type to Petty Cash, Next, Approve 4, Next', status: 'PASSED' });
    await base.performLogin('dceo_npo2@gmail.com', 'hz~9N8$OxOUhUpRyrNkq');
    await base.thread();
    await base.thread();
    await base.tabNavigation(50);
    await base.EyeButton();
    await base.threadone();
    await base.textpath('History');
    await base.threadone();
    await base.page.click("xpath=//*[text()='Edit']");
    await base.threadone();
    await base.page.evaluate(() => {
      const el = document.evaluate("//*[@aria-label='Reimbursement or Other Claims']", document, null, XPathResult.FIRST_ORDERED_NODE_TYPE, null).singleNodeValue;
      if (el) { el.scrollIntoView({ block: 'center' }); el.click(); }
    });
    await base.wait(1200);
    await base.page.evaluate(() => {
      const el = document.evaluate("//*[text()='Petty Cash']", document, null, XPathResult.FIRST_ORDERED_NODE_TYPE, null).singleNodeValue;
      if (el) { el.scrollIntoView({ block: 'center' }); el.click(); }
    });
    await base.thread();
    await base.NextButton();
    await base.thread();
    await base.page.click("xpath=(//*[text()='Approve'])[1]");
    await base.threadone();
        await base.threadone();

    await base.page.fill("xpath=//*[@autocomplete='off']", 'Testing - Approve 4');
    await base.threadhalf();
    await base.NextButton();
    await base.thread();
    await base.thread();

    testSteps.push({ title: 'Logout - dceo_npo2', desc: 'Logged out', status: 'PASSED' });
    await base.performLogout();
    await base.thread();

    testSteps.push({ title: 'Login - ceo_npo - Approve 5 + Submit', desc: 'Logged in, tab navigation (50), Approve 5, Next, Submit', status: 'PASSED' });
    await base.performLogin('ceo_npo@gmail.com', 'lBwHwJLyQX7qW#!OO~1A');
    await base.thread();
    await base.thread();
    await base.tabNavigation(50);
    await base.page.click("xpath=(//*[text()='Approve'])[1]");
    await base.threadone();
    await base.page.fill("xpath=//*[@autocomplete='off']", 'Testing - Approve 5');
        await base.threadone();

    await base.threadhalf();
    await base.NextButton();
    await base.thread();
    // await base.page.click("xpath=(//*[text()='Submit'])[1]");
    // await base.thread();

    testSteps.push({ title: 'Logout - ceo_npo', desc: 'Logged out', status: 'PASSED' });
    await base.performLogout();
    await base.thread();

    testSteps.push({ title: 'Login - finance_reconcile_npo - Reconcile', desc: 'Logged in, tab navigation (50), Eye, Reconcile, "Testing - Reconcile", Next', status: 'PASSED' });
    await base.performLogin('finance_reconcile_npo@gmail.com', 'I9y0qsXlTx2u37ygJwis');
    await base.thread();
    await base.tabNavigation(50);
    await base.EyeButton();
    await base.wait(2);
    await base.thread();
    const reconcileBtn = await base.page.locator("xpath=(//*[text()='Reconcile'])[1]").elementHandle();
    await base.page.evaluate(el => el.scrollIntoView(true), reconcileBtn);
    await base.page.locator("xpath=(//*[text()='Reconcile'])[1]").click();
    await base.wait(2000);
    await base.page.fill("xpath=(//*[@autocomplete='off'])[2]", 'Testing - Reconcile');
    await base.wait(1000);
    await base.page.click("xpath=//*[text()='Next']");
    await base.thread();
    await base.thread();

    testSteps.push({ title: 'Logout - finance_reconcile_npo', desc: 'Logged out', status: 'PASSED' });
    await base.performLogout();
    await base.thread();

    testSteps.push({ title: 'Login - fuction_npo - Final Check', desc: 'Logged in, tab navigation (50), Eye, History', status: 'PASSED' });
    await base.performLogin('fuction_npo@gmail.com', 'JS2!fjq#v~$RiHb1OcV~');
    await base.thread();
    await base.thread();
    await base.tabNavigation(50);
    await base.EyeButton();
    await base.threadhalf();
    await base.textpath('History');

    console.log('✅ Nonpoflow3 completed successfully!');

  } catch (error) {
    console.error('TEST_FAILED:', error.message);
    status = 'FAILED';
    errorDetails = error.stack;
    if (testSteps.length > 0) testSteps[testSteps.length - 1].status = 'FAILED';
    try { await base.screenCapture('fatal_error_nonpo_flow3'); } catch (e) {}
  } finally {
    // Browser stays open (pass or fail)
    const endTime = Date.now();
    generateKYCReport('Nonpoflow3', status, startTime, endTime, testSteps, errorDetails);
  }
})();
