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
    await base.thread();

    testSteps.push({ title: 'Login - BranchTeam_KBZPay', desc: 'Logged in as BranchTeam_KBZPay@gmail.com, navigated to KBZPay Service Operations', status: 'PASSED' });
    await base.page.click("xpath=//*[@aria-label='Enter registered email']");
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
    await base.page.click("xpath=//*[text()='KBZPay Service Operations']");
    await base.thread();
    await base.page.waitForTimeout(2000);

    testSteps.push({ title: 'Add New - Device Management Red App', desc: 'Clicked Add New, selected Device Management Red App, filled phone: 9455665111, date, name, docs, Branch 2/LAKANA/T, NRC, IMEI, phone numbers', status: 'PASSED' });
    await base.clickAddNew();
    await base.threadhalf();
    await base.page.keyboard.press('Control+Minus');
    await base.page.keyboard.press('Control+Minus');
    await base.threadhalf();
    await base.PleaseSelect();
    await base.page.waitForTimeout(1000);
    await base.page.evaluate(() => {
      const element = Array.from(document.querySelectorAll('flt-semantics')).find(el => el.textContent.trim() === 'Device Management (Device Change) Red App');
      if (element) { element.scrollIntoView({ block: 'center' }); element.click(); }
    });
    await base.page.waitForTimeout(1000);
    await base.inputareasindex(1, '9455665111');
    await base.threadhalf();
    await base.page.click("xpath=(//*[@aria-label='YYYY-MM-DD'])[1]");
    await base.threadhalf();
    await base.DateclickOk(19);
    await base.threadhalf();
    await base.inputareasindex(2, 'Cus name is Devicemgtname');
    await base.threadhalf();
    await base.uploadFile("xpath=(//*[@autocomplete='off'])[4]", "C:\\Users\\jainu\\Downloads\\Testpdf123.pdf");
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
    const uniqueValue = String(Date.now()).substring(7);
    await base.inputareasindex(5, uniqueValue);
    await base.threadone();
    await base.page.waitForTimeout(1000);
    await base.uploadFile("xpath=(//*[@autocomplete='off'])[6]", "C:\\Users\\jainu\\Downloads\\Testpdf123.pdf");
    await base.threadone();
    await base.page.waitForTimeout(1000);
    await base.uploadFile("xpath=(//*[@autocomplete='off'])[7]", "C:\\Users\\jainu\\Downloads\\Testpdf123.pdf");
    await base.threadhalf();
    await base.uploadFile("xpath=(//*[@autocomplete='off'])[9]", "C:\\Users\\jainu\\Downloads\\Testpdf123.pdf");
    await base.threadhalf();
    await base.inputareasindex(10, 'SD4SD45');
    await base.threadhalf();
    await base.inputareasindex(11, '95656565');
    await base.threadhalf();
    await base.inputareasindex(12, '95656588');
    await base.threadhalf();
    await base.NextButton();
    await base.thread();

    testSteps.push({ title: 'Eye Icon - History - Edit - Escalate', desc: 'Tab navigation, Eye, History, Edit: updated name/phone/IMEI, Next, Details, Back, Escalate with remarks, Next', status: 'PASSED' });
    await base.tabNavigation(30);
    await base.tabNavigation(30);
    await base.EyeButton();
    await base.threadone();
    await base.textpath('History');
    await base.threadhalf();
    await base.EditButton();  
    await base.threadone();  
    await base.clearAndTypeAutoCompleteByIndex(2, 'Flow 8 - Kbz ');
    await base.threadhalf();
    await base.clearAndTypeAutoCompleteByIndex(1, '95656565');
    await base.threadhalf();
    await base.clickAutoCompleteByIndex(9);
    await base.threadone();
    await base.uploadFile("xpath=(//*[@autocomplete='off'])[9]", "C:\\Users\\jainu\\Downloads\\Testpdf123.pdf");
    await base.threadone();
    await base.clearAndTypeAutoCompleteByIndex(10, 'VB5D54');
    await base.threadhalf();
    await base.clearAndTypeAutoCompleteByIndex(11, '95699999');
    await base.NextButton();
    await base.threadone();
    await base.textpath('History');
    await base.threadhalf();
    await base.textpath('Details');
    await base.threadone();
    await base.backbutton();
    await base.thread();
    await base.tabNavigation(30);
    await base.tabNavigation(30);
    await base.Texthome('Escalate');
    await base.threadhalf();
    await base.typing('Testing - Escalate');
    await base.threadhalf();
    await base.NextButton();
    await base.thread();

    testSteps.push({ title: 'Logout - BranchTeam', desc: 'Logged out from BranchTeam account', status: 'PASSED' });
    await base.performLogout();
    await base.threadone();

    testSteps.push({ title: 'Login - closeloopteam - Close', desc: 'Logged in as closeloopteam, tab navigation, Close with remarks, Next', status: 'PASSED' });
    await base.performLogin('closeloopteam@gmail.com', 'Nw5ZQMJNx9uN85AJb0n0');
    await base.thread();
    await base.thread();
    await base.tabNavigation(30);
    await base.tabNavigation(30);
    await base.Texthome('Close');
    await base.threadhalf();
    await base.typing('Testing - Close');
    await base.threadhalf();
    await base.NextButton();
    await base.thread();
    await base.thread();

    testSteps.push({ title: 'Logout - closeloopteam', desc: 'Logged out from closeloopteam account', status: 'PASSED' });
    await base.performLogout();
    await base.threadone();

    testSteps.push({ title: 'Login - BranchTeam - Final Check', desc: 'Logged in as BranchTeam, tab navigation to verify final state', status: 'PASSED' });
    await base.performLogin('BranchTeam_KBZPay@gmail.com', '98DjpLo4WVsdI5HILPVI');
    await base.thread();
    await base.tabNavigation(30);
    await base.tabNavigation(30);

    console.log('✅ DeviceManagementRedApp-flow completed successfully!');

  } catch (error) {
    console.error('TEST_FAILED:', error.message);
    status = 'FAILED';
    errorDetails = error.stack;
    if (testSteps.length > 0) testSteps[testSteps.length - 1].status = 'FAILED';
    try { await base.screenCapture('fatal_error_device_management_red_app_flow'); } catch (e) {}
  } finally {
    // Browser stays open (pass or fail)
    const endTime = Date.now();
    generateKYCReport('kbz_DeviceManagementRedApp-flow', status, startTime, endTime, testSteps, errorDetails);
  }
})();
