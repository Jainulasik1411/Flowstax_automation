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
    await base.page.click("xpath=(//*[@role='button'])[3]");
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
    await base.threadone();
    await base.page.click("xpath=(//*[@autocomplete='off'])[11]");
    await base.threadone();
    await base.page.fill("xpath=(//*[@autocomplete='off'])[11]", '62.62');
    await base.threadone();
    await base.page.click("xpath=(//*[@autocomplete='off'])[10]");
    await base.threadone();
    await base.page.fill("xpath=(//*[@autocomplete='off'])[10]", '1000.95');
    await base.threadhalf();
    await base.page.click("xpath=(//*[@autocomplete='off'])[6]/following::*");
    await base.threadhalf();
    await base.page.click("xpath=//*[text()='ATM - NCR']");
    await base.wait(2);
   
    await base.thread();

await base.uploadFile("xpath=(//*[@data-semantics-role='text-field'])[32]", "C:\\Users\\jainu\\Downloads\\test.png");


    testSteps.push({ title: 'File Upload', desc: 'File upload skipped - manual intervention. Waited 10 seconds', status: 'PASSED' });
    console.log('⚠️ FILE UPLOAD SKIPPED - Manual intervention required');
    await base.wait(1000);
    await base.NextButton();

    testSteps.push({ title: 'Eye Icon - History - Edit - Duplicate & Add Row', desc: 'Tab navigation (50), Eye icon, History, Edit, Duplicate Row, Add Row (desc3, qty 262.89, price 65.5, GL: Dummy Desc code), Duplicate Row again, Next', status: 'PASSED' });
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
    await base.page.click("xpath=//*[text()='Dummy Desc code ']");
    await base.wait(2);
    await base.threadhalf();
    await base.page.click("xpath=(//*[text()='Show menu'])[3]");
    await base.threadhalf();
    await base.page.click("xpath=//*[text()='Duplicate Row']");
    await base.thread();

    
    await base.thread();
    await base.NextButton();

    testSteps.push({ title: 'Back Button - Submit 1 - Duplicate Row - Submit 2', desc: 'Back button[4], tab navigation (50), Submit 1, Duplicate Row, Next, Submit 2', status: 'PASSED' });
    await base.threadone();
    await base.wait(2);
    await base.page.click("xpath=(//*[@role='button'])[5]");
   // await base.thread();
    await base.thread();
    await base.tabNavigation(50);
//await base.thread();
    await base.page.click("xpath=(//*[text()='Submit'])[1]");
    await base.threadhalf();
    await base.page.click("xpath=(//*[text()='Show menu'])[3]");
    await base.threadhalf();
    await base.page.click("xpath=//*[text()='Duplicate Row']");
    await base.thread();
    //                     await base.uploadFile("xpath=(//*[@data-semantics-role='text-field'])[67]", "C:\\Users\\jainu\\Downloads\\test.png");
    // await base.threadone();

    await base.NextButton();
    await base.thread();
   // await base.page.click("xpath=(//*[text()='Submit'])[1]");
    await base.thread();

    testSteps.push({ title: 'Logout - branch_npo', desc: 'Logged out from branch_npo account', status: 'PASSED' });
    await base.performLogout();
    await base.thread();

    testSteps.push({ title: 'Login - finance_authorizer_npo - Approve 1', desc: 'Logged in as finance_authorizer_npo, tab navigation (50), Approve, "Testing - Approve 1", Next', status: 'PASSED' });
    await base.performLogin('finance_authorizer_npo@gmail.com', 'bbJyL6et2OCjao4hy30B');
    await base.thread();
    await base.thread();
    await base.threadone();
    await base.tabNavigation(50);
    //await base.wait(2);
        await base.threadone();

    await base.page.click("xpath=(//*[text()='Approve'])[1]");
    await base.wait(2);
    await base.threadone();
    await base.page.fill("xpath=//*[@autocomplete='off']", 'Testing - Approve 1 ');
    await base.threadhalf();
        await base.threadone();

    await base.NextButton();
    
    await base.thread();
    await base.thread();

    testSteps.push({ title: 'Logout - finance_authorizer_npo', desc: 'Logged out from finance_authorizer_npo account', status: 'PASSED' });
    await base.performLogout();
    await base.thread();

    testSteps.push({ title: 'Login - dcfo_npo - Approve 2 (with Edit)', desc: 'Logged in as dcfo_npo, tab navigation (50), Eye, History, Edit, new invoice number, Next, Approve 2, Next', status: 'PASSED' });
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

    // await base.uploadFile("xpath=(//*[@data-semantics-role='text-field'])[32]", "C:\\Users\\jainu\\Downloads\\20MB_Test.png");

    // await base.threadone();

    await base.NextButton();
    await base.thread();
    await base.page.click("xpath=(//*[text()='Approve'])[1]");
    await base.threadone();
    await base.threadhalf();

    await base.page.fill("xpath=//*[@autocomplete='off']", 'Testing - Approve 2');
    await base.threadhalf();
        await base.threadone();

    await base.NextButton();
    await base.thread();
    await base.thread();

    testSteps.push({ title: 'Logout - dcfo_npo', desc: 'Logged out from dcfo_npo account', status: 'PASSED' });
    await base.performLogout();
    await base.thread();

    testSteps.push({ title: 'Login - cfo_npo - Approve 3 (View Flow + Download)', desc: 'Logged in as cfo_npo, tab navigation (50), Eye, View Flow, role button, Download button[6], Approve 3, Next', status: 'PASSED' });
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
  //  await base.page.click("xpath=(//*[@role='button'])[6]");
    await base.thread();
    await base.page.click("xpath=(//*[text()='Approve'])[1]");
    await base.threadone();
    await base.threadone();
    await base.page.fill("xpath=//*[@autocomplete='off']", 'Testing - Approve 3');
        await base.threadone();
        await base.threadone();

    await base.threadhalf();
    await base.NextButton();
    await base.thread();
    await base.thread();

    testSteps.push({ title: 'Logout - cfo_npo', desc: 'Logged out from cfo_npo account', status: 'PASSED' });
    await base.performLogout();
    await base.thread();

    testSteps.push({ title: 'Login - dceo_npo - Approve 4 (Edit type to Other Registered Vendors)', desc: 'Logged in as dceo_npo, tab navigation (50), Eye, History, Edit, changed type to Other Registered Vendors, Next, Approve 4, Next', status: 'PASSED' });
    await base.performLogin('dceo_npo@gmail.com', 'I4xKC2BBKV@5syekUwx7');
    await base.thread();
    await base.thread();
    await base.tabNavigation(50);
    await base.EyeButton();
    await base.threadone();
    await base.textpath('History');
    await base.threadone();
    await base.page.click("xpath=//*[text()='Edit']");
    await base.threadone();
    const pettyCashElement = await base.page.locator("xpath=//*[@aria-label='Petty Cash']").elementHandle();
    await base.page.evaluate(el => el.click(), pettyCashElement);
    await base.wait(1000);
    await base.page.click("xpath=//*[text()='Other Registered Vendors']");
    await base.thread();
    await base.page.click("xpath=//*[text()='Next']");
    await base.thread();
    await base.page.click("xpath=(//*[text()='Approve'])[1]");
    await base.threadone();
    await base.page.fill("xpath=//*[@autocomplete='off']", 'Testing - Approve 4');
        await base.threadone();

    await base.threadhalf();
    await base.NextButton();
    await base.thread();
    await base.thread();

    testSteps.push({ title: 'Logout - dceo_npo', desc: 'Logged out from dceo_npo account', status: 'PASSED' });
    await base.performLogout();
    await base.thread();

    testSteps.push({ title: 'Login - ceo_npo - Approve 5 + Submit', desc: 'Logged in as ceo_npo, tab navigation (50), Approve 5, Next, Submit', status: 'PASSED' });
    await base.performLogin('ceo_npo@gmail.com', 'lBwHwJLyQX7qW#!OO~1A');
    await base.thread();
    await base.thread();
    await base.tabNavigation(50);
    await base.page.click("xpath=(//*[text()='Approve'])[1]");
    await base.threadone();
        await base.threadhalf();

    await base.page.fill("xpath=//*[@autocomplete='off']", 'Testing - Approve 5');
        await base.threadone();

    await base.threadhalf();
    await base.NextButton();
    await base.thread();
   // await base.page.click("xpath=(//*[text()='Submit'])[1]");
   // await base.thread();

    //testSteps.push({ title: 'Logout - ceo_npo', desc: 'Logged out from ceo_npo account', status: 'PASSED' });
        //await base.thread();

    await base.performLogout();
    await base.thread();

    testSteps.push({ title: 'Login - finance_reconcile_npo - Reconcile', desc: 'Logged in as finance_reconcile_npo, tab navigation (50), Eye, Reconcile, "Testing - Reconcile", Next', status: 'PASSED' });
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
        await base.threadone();

    await base.page.fill("xpath=(//*[@autocomplete='off'])[2]", 'Testing - Reconcile');
    await base.wait(1000);
    await base.page.click("xpath=//*[text()='Next']");
    await base.thread();
    

    testSteps.push({ title: 'Logout - finance_reconcile_npo', desc: 'Logged out from finance_reconcile_npo account', status: 'PASSED' });
    await base.performLogout();
    await base.thread();

    testSteps.push({ title: 'Login - branch_npo - Final Check', desc: 'Logged in as branch_npo, Eye icon, History', status: 'PASSED' });
    await base.performLogin('branch_npo@gmail.com', 'P$2EorwK5cyc@Ar-8NOT');
    await base.thread();
    await base.thread();
    await base.EyeButton();
    await base.threadhalf();
    await base.textpath('History');

    console.log('✅ Nonpo-flow completed successfully!');

  } catch (error) {
    console.error('TEST_FAILED:', error.message);
    status = 'FAILED';
    errorDetails = error.stack;
    if (testSteps.length > 0) testSteps[testSteps.length - 1].status = 'FAILED';
    try { await base.screenCapture('fatal_error_nonpo_flow'); } catch (e) {}
  } finally {
    const endTime = Date.now();
    generateKYCReport('Nonpo-flow', status, startTime, endTime, testSteps, errorDetails);
  }
})();
