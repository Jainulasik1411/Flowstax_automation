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
    console.log('✅ Starting KBZ3 Test...');
    await base.browserLaunch('chrome');
    await base.urlLaunch('https://staging.flow.stax.run/#/login');
    await base.maximize();
    await base.page.waitForTimeout(2000);
    await base.thread();

    testSteps.push({ title: 'Login - BranchTeam11_KBZPay', desc: 'Logged in as BranchTeam11_KBZPay@gmail.com', status: 'PASSED' });
    await base.page.click("xpath=//*[@aria-label='Enter registered email']");
    await base.wait(10);
    await base.page.waitForTimeout(1000);
    await base.page.fill("xpath=//*[@aria-label='Enter registered email']", 'BranchTeam11_KBZPay@gmail.com');
    await base.wait(50);
    await base.page.keyboard.press('Tab');
    await base.page.waitForTimeout(200);
    await base.wait(50);
    await base.page.fill("xpath=//flt-semantics[@aria-label='Enter Password']//input[@data-semantics-role='text-field']", '3wY2r-NjP3MJxQ3O5qu1');
    await base.wait(100);
    await base.page.click("xpath=//*[text()='Login']");
    await base.page.waitForTimeout(2000);
    await base.thread();
    await base.page.waitForTimeout(2000);

    testSteps.push({ title: 'Add New - PIN Reset Request', desc: 'Clicked Add New, selected PIN Reset Request, filled phone: 95656565, name: Flow2, date, docs, NRC, address, salary, phone numbers, activity, photo', status: 'PASSED' });
    await base.clickAddNew();
    await base.thread();
    await base.page.keyboard.press('Control+Minus');
    await base.page.keyboard.press('Control+Minus');
    await base.PleaseSelect();
    await base.threadhalf();
    await base.page.evaluate(() => {
      const element = Array.from(document.querySelectorAll('flt-semantics')).find(el => el.textContent.trim() === 'PIN Reset Request');
      if (element) { element.scrollIntoView({ block: 'center' }); element.click(); }
    });
    await base.page.waitForTimeout(1000);
    await base.threadhalf();
    await base.inputareasindex(1, '95656565');
    await base.threadone();
    await base.inputareasindex(2, 'Customer name : Flow2');
    await base.threadone();
    await base.page.click("xpath=//*[@aria-label='YYYY-MM-DD']");
    await base.threadhalf();
    await base.DateclickOk(30);
    await base.thread();
    await base.page.waitForTimeout(1000);
    await base.uploadFile("xpath=(//*[@autocomplete='off'])[4]", "C:\\Users\\jainu\\Downloads\\Testpdf123.pdf");
    await base.threadhalf();
    await base.radiobutton(2);
    await base.threadhalf();
await base.inputareasindex(
    5,
    `S5DS${Date.now().toString().slice(-4)}`
);    await base.threadone();
    await base.page.waitForTimeout(1000);
    await base.uploadFile("xpath=(//*[@autocomplete='off'])[6]", "C:\\Users\\jainu\\Downloads\\test.png");
    await base.threadone();
    await base.page.waitForTimeout(1000);
    await base.uploadFile("xpath=(//*[@autocomplete='off'])[7]", "C:\\Users\\jainu\\Downloads\\Testpdf123.pdf");
    await base.thread();
    await base.inputareasindex(8, 'Address is 2/963,Uk- England');
    await base.threadhalf();
    await base.inputareasindex(9, 'JOHNDARY');
    await base.threadhalf();
    await base.inputareasindex(10, '12000000');
    await base.threadhalf();
    await base.inputareasindex(11, '9898989898');
    await base.threadhalf();
    await base.inputareasindex(12, '9898989888');
    await base.page.waitForTimeout(1000);
    await base.threadone();
    await base.uploadFile("xpath=(//*[@autocomplete='off'])[13]", "C:\\Users\\jainu\\Downloads\\test.png");
    await base.threadhalf();
    await base.inputareasindex(14, 'Active');
    await base.threadhalf();
    await base.page.waitForTimeout(1000);
    await base.uploadFile("xpath=(//*[@autocomplete='off'])[15]", "C:\\Users\\jainu\\Downloads\\Testpdf123.pdf");
    await base.threadone();
    await base.NextButton();
    await base.thread();

    testSteps.push({ title: 'Eye Icon - History - Edit - Assign to TSO', desc: 'Tab navigation, Eye, History, Edit: updated name/currency/phone/remarks, Next, History, Details, Assign to TSO: radio buttons 1/3/5, remarks, Next', status: 'PASSED' });
    await base.tabNavigation(30);
    await base.tabNavigation(30);
    await base.EyeButton();
    await base.threadone();
    await base.textpath('History');
    await base.threadhalf();
    await base.EditButton();
    await base.threadone();
    await base.clearAndTypeAutoCompleteByIndex(2, 'Flow 2 - Kbz ');
    await base.thread();
    await base.clickRoleButtonByIndex(3);
    await base.threadhalf();
    await base.textpath('USD');
    await base.threadone();
    await base.clearAndTypeAutoCompleteByIndex(11, '9898989877');
    await base.threadone();
    await base.inputareasindex(16, 'No reason');
    await base.threadone();
    await base.inputareasindex(17, 'No error');
    await base.clickAutoCompleteByIndex(18);
    await base.threadhalf();
    await base.DateclickOk(3);
    await base.threadhalf();
    await base.textpath('OK');
    await base.threadhalf();
    await base.NextButton();
    await base.thread();
    await base.textpath('History');
    await base.threadone();
    await base.textpath('Details');
    await base.thread();
    await base.Texthome('Assign to TSO');
    await base.threadhalf();
    await base.radiobutton(1);
    await base.threadhalf();
    await base.radiobutton(3);
    await base.threadhalf();
    await base.radiobutton(5);
    await base.threadone();
    await base.typing('Testing - Assign to TSO');
    await base.threadone();
    await base.NextButton();
    await base.thread();
    await base.thread();

    testSteps.push({ title: 'Logout - BranchTeam11', desc: 'Logged out from BranchTeam11 account', status: 'PASSED' });
    await base.performLogout();
    await base.threadone();

    testSteps.push({ title: 'Login - TSO2_KBZPay - Mark for Correction', desc: 'Logged in as TSO2, selected queue, pulled, tab navigation, Mark for Correction, Next', status: 'PASSED' });
    await base.performLogin('TSO2_KBZPay@gmail.com', 'Xg919I5E28sAJm86tV!i');
    await base.thread();
    await base.textpath('Select');
    await base.threadone();
    await base.TabIndex(4);
    await base.threadhalf();
    await base.textpath('Pull');
    await base.threadone();
    await base.tabNavigation(30);
    await base.tabNavigation(30);
    await base.Texthome('Mark for Correction');
    await base.threadone();
    await base.typing('Testing - Mark for correction');
    await base.threadhalf();
    await base.NextButton();
    await base.thread();
    await base.thread();

    testSteps.push({ title: 'Logout - TSO2', desc: 'Logged out from TSO2 account', status: 'PASSED' });
    await base.performLogout();
    await base.threadone();

    testSteps.push({ title: 'Login - BranchTeam11 - Application Corrected', desc: 'Logged in, tab navigation, Application Corrected: updated NRC/doc/remarks, Next', status: 'PASSED' });
    await base.performLogin('BranchTeam11_KBZPay@gmail.com', '3wY2r-NjP3MJxQ3O5qu1');
    await base.thread();
    await base.tabNavigation(30);
    await base.tabNavigation(30);
    await base.Texthome('Application Corrected');
    await base.threadhalf();
await base.clearAndTypeAutoCompleteByIndex(5, Date.now().toString().slice(-6));
    await base.threadone();
    await base.uploadFile("xpath=(//*[@autocomplete='off'])[14]", "C:\\Users\\jainu\\Downloads\\Testpdf123.pdf");
    await base.threadhalf();
    await base.clearAndTypeAutoCompleteByIndex(18, 'Testing - Application corr');
    await base.threadhalf();
    await base.NextButton();
    await base.thread();
    await base.thread();

    testSteps.push({ title: 'Logout - BranchTeam11', desc: 'Logged out from BranchTeam11 account', status: 'PASSED' });
    await base.performLogout();
    await base.threadone();

    testSteps.push({ title: 'Login - TSO2_KBZPay - Need more info', desc: 'Logged in as TSO2, selected queue, pulled, tab navigation, three dot, Need more info, Next', status: 'PASSED' });
    await base.performLogin('TSO2_KBZPay@gmail.com', 'Xg919I5E28sAJm86tV!i');
    await base.thread();
    await base.textpath('Select');
    await base.threadone();
    await base.TabIndex(4);
    await base.threadhalf();
    await base.textpath('Pull');
    await base.threadone();
    await base.tabNavigation(30);
    await base.tabNavigation(30);
    await base.threedott2();
    await base.threadone();
    await base.Texthome('Need more info');
    await base.threadhalf();
    await base.typing('Testing - Need more info');
    await base.threadhalf();
    await base.NextButton();
    await base.thread();
    await base.thread();

    testSteps.push({ title: 'Logout - TSO2', desc: 'Logged out from TSO2 account', status: 'PASSED' });
    await base.performLogout();
    await base.threadone();

    testSteps.push({ title: 'Login - closeloopteam2 - Update', desc: 'Logged in as closeloopteam2, tab navigation, Update: uploaded doc, remarks, Next', status: 'PASSED' });
    await base.performLogin('closeloopteam2@gmail.com', '@~MkkPi6K!Vv-nED3ABe');
    await base.thread();
    await base.tabNavigation(30);
    await base.tabNavigation(30);
    await base.Texthome('Update');
    await base.threadhalf();
    await base.uploadFile("xpath=(//*[@autocomplete='off'])[1]", "C:\\Users\\jainu\\Downloads\\Testpdf123.pdf");
    await base.inputareasindex(2, 'Testing - Update');
    await base.threadhalf();
    await base.NextButton();
    await base.thread();
    await base.thread();

    testSteps.push({ title: 'Logout - closeloopteam2', desc: 'Logged out from closeloopteam2 account', status: 'PASSED' });
    await base.performLogout();
    await base.threadone();

    testSteps.push({ title: 'Login - TSO2_KBZPay - Resolve', desc: 'Logged in as TSO2, selected queue, pulled, tab navigation, Resolve, Next', status: 'PASSED' });
    await base.performLogin('TSO2_KBZPay@gmail.com', 'Xg919I5E28sAJm86tV!i');
    await base.thread();
    await base.textpath('Select');
    await base.threadone();
    await base.TabIndex(4);
    await base.threadhalf();
    await base.textpath('Pull');
    await base.threadone();
    await base.tabNavigation(30);
    await base.tabNavigation(30);
    await base.Texthome('Resolve');
    await base.threadhalf();
    await base.typing('Testing - Resolve');
    await base.threadhalf();
    await base.NextButton();
    await base.thread();
    await base.thread();

    testSteps.push({ title: 'Logout - TSO2', desc: 'Logged out from TSO2 account', status: 'PASSED' });
    await base.performLogout();
    await base.threadone();

    testSteps.push({ title: 'Login - closeloopteam - Close', desc: 'Logged in as closeloopteam, tab navigation, Close with remarks, Next', status: 'PASSED' });
    await base.performLogin('closeloopteam@gmail.com', 'Nw5ZQMJNx9uN85AJb0n0');
    await base.thread();
    await base.tabNavigation(30);
    await base.tabNavigation(30);
    await base.Texthome('Close');
    await base.threadhalf();
    await base.typing('Testing - Close');
    await base.NextButton();
    await base.thread();

    
        await base.performLogout();
    await base.threadone();

    testSteps.push({ title: 'Login - BranchTeam11 - Application Corrected', desc: 'Logged in, tab navigation, Application Corrected: updated NRC/doc/remarks, Next', status: 'PASSED' });
    await base.performLogin('BranchTeam11_KBZPay@gmail.com', '3wY2r-NjP3MJxQ3O5qu1');
    await base.thread();
    await base.tabNavigation(30);
    await base.tabNavigation(30);
    console.log('✅ KBZ3 Test Completed Successfully!');

    await base.page.pause();

  } catch (error) {
    console.error('TEST_FAILED:', error.message);
    status = 'FAILED';
    errorDetails = error.stack;
    if (testSteps.length > 0) testSteps[testSteps.length - 1].status = 'FAILED';
    try { await base.screenCapture('fatal_error_pinreset_flow_branch11'); } catch (e) {}
  } finally {
    // Browser stays open (pass or fail)
    const endTime = Date.now();
    generateKYCReport('kbz_Pinreset-flow-Branch11', status, startTime, endTime, testSteps, errorDetails);
  }
})();
