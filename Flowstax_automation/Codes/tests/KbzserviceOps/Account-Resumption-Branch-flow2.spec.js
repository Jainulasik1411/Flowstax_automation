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
    await base.page.waitForTimeout(2000);
    await base.page.click("xpath=//*[text()='KBZPay Service Operations']");
    await base.thread();
    await base.page.waitForTimeout(2000);

    testSteps.push({ title: 'Add New - Account Resumption Fraud Related', desc: 'Clicked Add New, selected Account Resumption_Fraud Related, filled phone: 95656555, date, name: flow3, docs, Branch 2/LAKANA/T, address, guarantor, reason', status: 'PASSED' });
    await base.clickAddNew();
    await base.threadhalf();
    await base.page.keyboard.press('Control+Minus');
    await base.page.keyboard.press('Control+Minus');
    await base.threadhalf();
    await base.PleaseSelect();
    await base.threadhalf();
    await base.page.evaluate(() => {
      const element = Array.from(document.querySelectorAll('flt-semantics')).find(el => el.textContent.trim() === 'Account Resumption_Fraud Related');
      if (element) { element.scrollIntoView({ block: 'center' }); element.click(); }
    });
    await base.threadone();
    await base.inputareasindex(1, '95656555');
    await base.threadhalf();
    await base.page.click("xpath=(//*[@aria-label='YYYY-MM-DD'])[1]");
    await base.threadhalf();
    await base.DateclickOk(9);
    await base.threadhalf();
    await base.inputareasindex(2, 'Cus name is flow3');
    await base.threadhalf();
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
await base.inputareasindex(3, Date.now().toString().slice(-6));   
 await base.threadone();
    await base.uploadFile("xpath=(//*[@autocomplete='off'])[4]", "C:\\Users\\jainu\\Downloads\\Testpdf123.pdf");
    await base.thread();
    await base.uploadFile("xpath=(//*[@autocomplete='off'])[5]", "C:\\Users\\jainu\\Downloads\\Testpdf123.pdf");
    await base.threadone();
    await base.inputareasindex(7, '8/96,North America');
    await base.threadone();
    await base.inputareasindex(9, 'Danny');
    await base.threadone();
        await base.uploadFile("xpath=(//*[@autocomplete='off'])[8]", "C:\\Users\\jainu\\Downloads\\Testpdf123.pdf");
    await base.threadone();

    await base.inputareasindex(10, '95656560');
    await base.threadhalf();

    await base.inputareasindex(12, '95656565');
    await base.threadhalf();

        await base.uploadFile("xpath=(//*[@autocomplete='off'])[11]", "C:\\Users\\jainu\\Downloads\\Testpdf123.pdf");

    await base.inputareasindex(13, 'Personal issue');
    await base.thread();

    
    await base.NextButton();
    await base.thread();

    testSteps.push({ title: 'Eye Icon - History - Edit - Escalate', desc: 'Tab navigation, Eye, History, Edit: updated date and phone, Next, Escalate with remarks', status: 'PASSED' });
    await base.tabNavigation1();
    await base.EyeButton();
    await base.threadone();
    await base.textpath('History');
    await base.threadhalf();
    await base.EditButton();
    await base.threadone();
    await base.threadhalf();
    await base.clickAutoCompleteByIndex(6);
    await base.threadhalf();
    await base.DateclickOk(3);
    await base.threadone();
    await base.clearAndTypeAutoCompleteByIndex(12, '95656565');
    await base.threadone();
    await base.NextButton();
    await base.threadone();
    await base.textpath('History');
    await base.threadhalf();
    await base.textpath('Details');
    await base.threadone();
    await base.textpath('Escalate');
    await base.threadhalf();
    await base.typing('Testing - Escalte');
    await base.NextButton();
    await base.thread();

    testSteps.push({ title: 'Logout - BranchTeam', desc: 'Logged out from BranchTeam account', status: 'PASSED' });
    await base.performLogout();
    await base.threadone();

    testSteps.push({ title: 'Login - closeloopteam - Mark for Correction', desc: 'Logged in, tab navigation, Mark for Correction with remarks, Next', status: 'PASSED' });
    await base.performLogin('closeloopteam@gmail.com', 'Nw5ZQMJNx9uN85AJb0n0');
    await base.thread();
    await base.tabNavigation1();
    await base.Texthome('Mark for Correction');
    await base.threadone();
    await base.typing('Testing - mark for correction');
    await base.NextButton();
    await base.thread();

    testSteps.push({ title: 'Logout - closeloopteam', desc: 'Logged out from closeloopteam account', status: 'PASSED' });
    await base.performLogout();
    await base.threadone();

    testSteps.push({ title: 'Login - BranchTeam - Application Corrected', desc: 'Logged in, tab navigation, Application Corrected: updated phone/name/guarantor, remarks, Next', status: 'PASSED' });
    await base.performLogin('BranchTeam_KBZPay@gmail.com', '98DjpLo4WVsdI5HILPVI');
    await base.thread();
    await base.tabNavigation1();
    await base.Texthome('Application Corrected');
    await base.threadhalf();
    await base.clearAndTypeAutoCompleteByIndex(1, '98785566');
    await base.threadhalf();
    await base.clearAndTypeAutoCompleteByIndex(2, 'Flow3');
    await base.threadhalf();
    await base.clearAndTypeAutoCompleteByIndex(9, 'Henry');
    await base.threadhalf();
    await base.inputareasindex(14, 'Testing - App corrected');
    await base.threadhalf();
    await base.NextButton();
    await base.thread();
    await base.threadone();

    testSteps.push({ title: 'Logout - BranchTeam', desc: 'Logged out from BranchTeam account', status: 'PASSED' });
    await base.performLogout();
    await base.threadone();

    testSteps.push({ title: 'Login - closeloopteam - Reopen', desc: 'Logged in, tab navigation, three dot, Reopen with remarks, Next', status: 'PASSED' });
    await base.performLogin('closeloopteam@gmail.com', 'Nw5ZQMJNx9uN85AJb0n0');
    await base.thread();
    await base.tabNavigation1();
    await base.threedot2();
    await base.threadhalf();
    await base.Texthome('Reopen');
    await base.threadhalf();
    await base.typing('Testing - Reopen');
    await base.NextButton();
    await base.thread();

    testSteps.push({ title: 'Logout - closeloopteam', desc: 'Logged out from closeloopteam account', status: 'PASSED' });
    await base.performLogout();
    await base.threadone();

    testSteps.push({ title: 'Login - BranchTeam - Escalate', desc: 'Logged in, tab navigation, Escalate with remarks, Next', status: 'PASSED' });
    await base.performLogin('BranchTeam_KBZPay@gmail.com', '98DjpLo4WVsdI5HILPVI');
    await base.thread();
    await base.tabNavigation1();
    await base.Texthome('Escalate');
    await base.threadhalf();
    await base.typing('Testing - Escalate');
    await base.NextButton();
    await base.thread();

    testSteps.push({ title: 'Logout - BranchTeam', desc: 'Logged out from BranchTeam account', status: 'PASSED' });
    await base.performLogout();
    await base.threadone();
    await base.threadone();

    testSteps.push({ title: 'Login - closeloopteam - Close', desc: 'Logged in, tab navigation, Close with remarks, Next', status: 'PASSED' });
    await base.performLogin('closeloopteam@gmail.com', 'Nw5ZQMJNx9uN85AJb0n0');
    await base.thread();
    await base.tabNavigation(50);
    await base.tabNavigation(50);
    await base.Texthome('Close');
    await base.threadhalf();
    await base.typing('Testing - close');
    await base.NextButton();
    await base.thread();

    console.log('✅ Account-Resumption-Branch-flow2 completed successfully!');

  } catch (error) {
    console.error('TEST_FAILED:', error.message);
    status = 'FAILED';
    errorDetails = error.stack;
    if (testSteps.length > 0) testSteps[testSteps.length - 1].status = 'FAILED';
    try { await base.screenCapture('fatal_error_account_resumption_branch_flow2'); } catch (e) {}
  } finally {
    // Browser stays open (pass or fail)
    const endTime = Date.now();
    generateKYCReport('kbz_Account-Resumption-Branch-flow2', status, startTime, endTime, testSteps, errorDetails);
  }
    
})();
