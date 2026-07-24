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
    await base.page.waitForTimeout(2000);
    await base.thread();

    testSteps.push({ title: 'Login - BranchTeam_KBZPay', desc: 'Logged in as BranchTeam_KBZPay@gmail.com', status: 'PASSED' });
    await base.page.click("xpath=//*[@aria-label='Enter registered email']");
    await base.wait(10);
    await base.page.waitForTimeout(1000);
    await base.page.fill("xpath=//*[@aria-label='Enter registered email']", 'BranchTeam_KBZPay@gmail.com');
    await base.wait(50);
    await base.page.keyboard.press('Tab');
    await base.page.waitForTimeout(200);
    await base.wait(50);
    await base.page.fill("xpath=//flt-semantics[@aria-label='Enter Password']//input[@data-semantics-role='text-field']", '98DjpLo4WVsdI5HILPVI');
    await base.wait(100);
    await base.page.click("xpath=//*[text()='Login']");
    await base.page.waitForTimeout(2000);
    await base.thread();
    await base.page.click("xpath=//*[text()='KBZPay Service Operations']");
    await base.thread();
    await base.page.waitForTimeout(2000);

    //await base.performLogout();

    testSteps.push({ title: 'Add New - Account Close', desc: 'Clicked Add New, selected Account Close, filled phone: 9455665111, date, name, uploaded docs, branch 2/LAKANA/T, address, guarantor, salary, NRC, reason', status: 'PASSED' });
    await base.clickAddNew();
    await base.threadhalf();
    await base.page.keyboard.press('Control+Minus');
    await base.page.keyboard.press('Control+Minus');
    await base.threadhalf();
    await base.PleaseSelect();
    await base.page.waitForTimeout(1000);
    await base.page.evaluate(() => {
      const el = document.evaluate("//*[text()='Account Close']", document, null, XPathResult.FIRST_ORDERED_NODE_TYPE, null).singleNodeValue;
      if (el) { el.scrollIntoView({ block: 'center' }); el.click(); }
    });
    await base.threadhalf();
    await base.threadone();
    await base.inputareasindex(1, '9455665111');
   
    await base.threadhalf();
    //await base.DateclickOk(8);
    await base.threadhalf();
    await base.inputareasindex(2, 'Cus name is Accountclose');
    await base.threadhalf();
    await base.page.click("xpath=(//*[@aria-label='YYYY-MM-DD'])[1]");
     await base.threadhalf();
    await base.DateclickOk(9);
     //await base.threadhalf();

        //await base.textpath('OK');

            await base.threadone();


   //await base.uploadFile("xpath=(//*[@autocomplete='off'])[4]", "C:\\Users\\jainu\\Downloads\\Testpdf123.pdf");
    await base.threadone();
    await base.radiobutton(1);
    await base.threadone();
    await base.thread();
    await base.clickRoleButtonByIndex(3);
    await base.threadhalf();
    await base.textpath('2');
    await base.threadhalf();
    await base.clickRoleButtonByIndex(4);
    await base.threadhalf();
    await base.textpath('LAKANA');
    await base.threadhalf();
    await base.clickRoleButtonByIndex(5);
    await base.threadhalf();
    await base.textpath('T');
    await base.threadone();
const timestamp = Date.now().toString().slice(-6);
await base.inputareasindex(3, timestamp);
// e.g., 493099
    await base.page.waitForTimeout(1000);
        await base.threadone();

    await base.uploadFile("xpath=(//*[@autocomplete='off'])[4]", "C:\\Users\\jainu\\Downloads\\Testpdf123.pdf");
    await base.threadone();
    await base.page.waitForTimeout(1000);
    await base.uploadFile("xpath=(//*[@autocomplete='off'])[5]", "C:\\Users\\jainu\\Downloads\\Testpdf123.pdf");
    await base.threadone();

        await base.inputareasindex(6, '95656565');
    await base.threadhalf();
        await base.inputareasindex(7, 'No reason as of now');
    await base.threadhalf();

    await base.threadhalf();

    await base.inputareasindex(9, '8/96,North America');
    await base.threadone();
    await base.inputareasindex(12, 'Danny');
    await base.threadone();
    await base.inputareasindex(11, '85000');
    await base.threadhalf();
    await base.threadhalf();
    await base.threadone();
    await base.uploadFile("xpath=(//*[@autocomplete='off'])[10]", "C:\\Users\\jainu\\Downloads\\test.png");
    await base.threadhalf();
    await base.uploadFile("xpath=(//*[@autocomplete='off'])[13]", "C:\\Users\\jainu\\Downloads\\test.png");
    await base.threadhalf();
        await base.uploadFile("xpath=(//*[@autocomplete='off'])[14]", "C:\\Users\\jainu\\Downloads\\test.png");

    await base.inputareasindex(16, 'COMPSD4SD554');
    await base.threadhalf();
    await base.inputareasindex(15, 'NRCD9874');
    await base.threadhalf();
    await base.clickAutoCompleteByIndex(17);
    await base.threadhalf();
    await base.textpath('OK');
    await base.threadhalf();
    await base.textpath('OK');
    await base.threadhalf();
    await base.threadhalf();
    await base.NextButton();
    await base.thread();

    testSteps.push({ title: 'Eye Icon - History - Edit', desc: 'Tab navigation, Eye, History, Edit: updated name, date, salary, phone', status: 'PASSED' });
    await base.tabNavigation1();
    await base.EyeButton();
    await base.threadone();
    await base.textpath('History');
    await base.threadhalf();
    await base.EditButton();
    await base.threadone();
    await base.clearAndTypeAutoCompleteByIndex(2, 'Flow 7 - Kbz ');
    await base.threadhalf();
        await base.clearAndTypeAutoCompleteByIndex(6, '9786546556');
    await base.threadhalf();

     await base.clickAutoCompleteByIndex(8);
    await base.threadhalf();
    
    await base.DateclickOk(25);
    await base.threadone();
    await base.clearAndTypeAutoCompleteByIndex(11, '50000');
    await base.threadhalf();
    await base.threadhalf();
    await base.inputareasindex(19, '9956565555');
        await base.threadhalf();

    await base.NextButton();
    await base.threadone();
    await base.textpath('History');
    await base.threadhalf();
    await base.textpath('Details');
   // await base.threadone();
   // await base.backbutton();
    await base.thread();
  //  await base.tabNavigation1();
    // await base.threadhalf();
    // await base.threadhalf();

    testSteps.push({ title: 'Assign to TSO', desc: 'Clicked Assign to TSO, selected radio buttons 1/3/5, clicked Next', status: 'PASSED' });
    await base.Texthome('Assign to TSO');
    await base.threadhalf();
    await base.radiobutton(1);
    await base.threadhalf();
    await base.radiobutton(3);
    await base.threadhalf();
    await base.radiobutton(5);
    await base.threadhalf();
    await base.NextButton();
    await base.thread();

    testSteps.push({ title: 'Logout - BranchTeam', desc: 'Logged out from BranchTeam account', status: 'PASSED' });
        await base.page.waitForTimeout(2000);

    await base.performLogout();
    await base.threadone();

    testSteps.push({ title: 'Login - TSO_KBZPay - Deny', desc: 'Logged in as TSO, selected queue, pulled record, clicked Deny with remarks, clicked Next', status: 'PASSED' });
    await base.performLogin('TSO_KBZPay@gmail.com', 'i00TLMvg~OWa3wW@xCE7');
    await base.thread();
    await base.thread();
    await base.textpath('Select');
    await base.threadone();
    await base.TabIndex(7);
    await base.threadhalf();
    await base.textpath('Pull');
    await base.threadone();
    await base.tabNavigation1();
    await base.threedott2();
    await base.threadhalf();
    await base.Texthome('Deny');
    await base.threadone();
    await base.typing('Testing - Deny');
    await base.NextButton();
    await base.thread();

    testSteps.push({ title: 'Logout - TSO', desc: 'Logged out from TSO account', status: 'PASSED' });
    await base.performLogout();
    await base.threadone();

    testSteps.push({ title: 'Login - BranchTeam - Final Check', desc: 'Logged in as BranchTeam, tab navigation to verify final state', status: 'PASSED' });
    await base.performLogin('BranchTeam_KBZPay@gmail.com', '98DjpLo4WVsdI5HILPVI');
    await base.thread();
    await base.tabNavigation1();

    

    console.log('✅ Account-Close-flow completed successfully!');

  } catch (error) {
    console.error('TEST_FAILED:', error.message);
    status = 'FAILED';
    errorDetails = error.stack;
    if (testSteps.length > 0) testSteps[testSteps.length - 1].status = 'FAILED';
    try { await base.screenCapture('fatal_error_account_close_flow'); } catch (e) {}
  } finally {
    // Browser stays open (pass or fail)
    const endTime = Date.now();
    generateKYCReport('kbz_Account-Close-flow', status, startTime, endTime, testSteps, errorDetails);
  }

  
})();
