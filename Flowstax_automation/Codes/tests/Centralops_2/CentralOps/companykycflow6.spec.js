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
    await base.wait(2000);
    await base.thread();

    testSteps.push({ title: 'Login - branch_COPS', desc: 'Logged in as branch_COPS_stag@gmail.com', status: 'PASSED' });
    await base.performLogin('branch_COPS_stag@gmail.com', 'olvH~jMjqdmX-lYdecx3');
    await base.thread();

    testSteps.push({ title: 'Add New - Company KYC Update', desc: 'Clicked Add New, selected Company KYC Update, email: companykyc@gmail.com, phone: 98986565, remarks: Testing remark, name: Tricodestx, 10 checkboxes, code: CODE95X, 5 file uploads', status: 'PASSED' });
    await base.page.click("xpath=//*[text()='Add New']");
    await base.thread();
    await base.page.keyboard.press('Control+Minus');
    await base.page.keyboard.press('Control+Minus');
    await base.PleaseSelect();
    await base.threadhalf();
    await base.clickByExactText('Company KYC Update');
    await base.threadone();
    await base.inputareasindex(1, 'companykyc@gmail.com');
    await base.threadhalf();
    await base.inputareasindex(2, '98986565');
    await base.threadhalf();
    await base.inputareasindex(3, 'Testing remark');
    await base.threadhalf();
    await base.inputareasindex(4, 'Tricodestx');
    await base.threadhalf();
    await base.radiobutton(5);
    await base.threadhalf();
    await base.radiobutton(11);
    await base.threadhalf();
    for (let i = 1; i <= 10; i++) { await base.clickCheckboxByIndex(i); await base.threadhalf(); }
    await base.threadhalf();
    await base.inputareasindex(5, 'CODE95X');
    await base.threadone();
    await base.uploadFile("xpath=(//*[@autocomplete='off'])[6]", "C:\\Users\\jainu\\Downloads\\Testpdf123.pdf");
    await base.thread();
    await base.uploadFile("xpath=(//*[@autocomplete='off'])[7]", "C:\\Users\\jainu\\Downloads\\Testpdf123.pdf");
    await base.threadone();
    await base.uploadFile("xpath=(//*[@autocomplete='off'])[8]", "C:\\Users\\jainu\\Downloads\\test.png");
    await base.threadone();
    await base.uploadFile("xpath=(//*[@autocomplete='off'])[9]", "C:\\Users\\jainu\\Downloads\\Testpdf123.pdf");
    await base.threadone();
    await base.uploadFile("xpath=(//*[@autocomplete='off'])[10]", "C:\\Users\\jainu\\Downloads\\Testpdf123.pdf");
    await base.threadone();

    testSteps.push({ title: 'Submit - View - Edit', desc: 'Clicked Next, tab nav (45)+1 Tab, Eye, History, Edit: phone 99999999, toggle checkboxes 1,2,11, Next, History', status: 'PASSED' });
    await base.NextButton();
    await base.tabNavigation(45);
    await base.page.keyboard.press('Tab');
    await base.EyeButton();
    await base.threadone();
    await base.textpath('History');
    await base.thread();
    await base.EditButton();
    await base.threadone();
    await base.clearAndTypeAutoCompleteByIndex(2, '99999999');
    await base.threadhalf();
    await base.clickCheckboxByIndex(1);
    await base.clickCheckboxByIndex(2);
    await base.threadhalf();
    await base.clickCheckboxByIndex(11);
    await base.threadone();
    await base.NextButton();
    await base.thread();
    await base.textpath('History');
    await base.thread();

    testSteps.push({ title: 'Logout - branch_COPS', desc: 'Logged out from branch account', status: 'PASSED' });
    await base.performLogout();
    await base.thread();
    await base.threadone();

    testSteps.push({ title: 'KYC2 Login - Pull, Start Action, Mark for Correction', desc: 'Logged in as KYC2, radio[1], TabIndex(6), Pull, Start Action, Mark for Correction', status: 'PASSED' });
    await base.performLogin('KYC2_COPS_Stag@gmail.com', 'EDaFiUnEMTN#~g96vovH');
    await base.thread();
    await base.textpath('Select');
    await base.threadone();
    await base.page.click("xpath=(//*[@role='radio'])[1]");
    await base.threadhalf();
    await base.TabIndex(6);
    await base.threadhalf();
    await base.textpath('Pull');
    await base.tabNavigation(45);
    await base.Texthome('Start Action');
    await base.threadhalf();
    await base.typing('Testing - Start action');
    await base.NextButton();
    await base.thread();
    await base.tabNavigation(45);
    await base.Texthome('Mark for Correction');
    await base.threadhalf();
    await base.typing('Testing - Mark for corr');
    await base.threadhalf();
    await base.NextButton();
    await base.thread();

    testSteps.push({ title: 'Logout - KYC2', desc: 'Logged out from KYC2 account', status: 'PASSED' });
    await base.performLogout();
    await base.threadone();

    testSteps.push({ title: 'Admin Login - Reject', desc: 'Logged in as admin, tab nav (45), Reject, Next', status: 'PASSED' });
    await base.performLogin('admin_COPS_Stag@gmail.com', '~h1Fl$$BYNZA1$2Zeyra');
    await base.thread();
    await base.tabNavigation(45);
    await base.Texthome('Reject');
    await base.threadhalf();
    await base.typing('Testing - Reject');
    await base.threadhalf();
    await base.NextButton();
    await base.thread();

    console.log('✅ companykycflow6 completed successfully!');

  } catch (error) {
    console.error('TEST_FAILED:', error.message);
    status = 'FAILED';
    errorDetails = error.stack;
    if (testSteps.length > 0) testSteps[testSteps.length - 1].status = 'FAILED';
    try { await base.screenCapture('fatal_error_companykycflow6'); } catch (e) {}
  } finally {
    // Browser stays open (pass or fail)
    const endTime = Date.now();
    generateKYCReport('centralops_companykycflow6', status, startTime, endTime, testSteps, errorDetails);
  }
})();
