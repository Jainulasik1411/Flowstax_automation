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

    testSteps.push({ title: 'Add New - Company KYC Update', desc: 'Clicked Add New, selected Company KYC Update, email: companykyc1@gmail.com, phone: 98886565, remarks: Testing - add record, name: Tricodestx2, 10 checkboxes, code: CODE95X, 6 file uploads', status: 'PASSED' });
    await base.page.click("xpath=//*[text()='Add New']");
    await base.thread();
    await base.page.keyboard.press('Control+Minus');
    await base.page.keyboard.press('Control+Minus');
    await base.PleaseSelect();
    await base.threadhalf();
    await base.clickByExactText('Company KYC Update');
    await base.threadone();
    await base.inputareasindex(1, 'companykyc1@gmail.com');
    await base.threadhalf();
    await base.inputareasindex(2, '98886565');
    await base.threadhalf();
    await base.inputareasindex(3, 'Testing - add record');
    await base.threadhalf();
    await base.inputareasindex(4, 'Tricodestx2');
    await base.threadhalf();
    await base.radiobutton(5);
    await base.threadhalf();
    await base.radiobutton(11);
    await base.threadhalf();
    for (let i = 1; i <= 10; i++) { await base.clickCheckboxByIndex(i); await base.threadhalf(); }
    await base.threadhalf();
   // await base.inputareasindex(5, 'CODE95X');

   await base.tabNavigation(5);
    await base.threadone();
    await base.uploadFile("xpath=(//*[@autocomplete='off'])[6]", "C:\\Users\\jainu\\Downloads\\Testpdf123.pdf");
    await base.threadhalf();
        await base.uploadFile("xpath=(//*[@autocomplete='off'])[7]", "C:\\Users\\jainu\\Downloads\\test.png");
    await base.threadhalf();
    await base.uploadFile("xpath=(//*[@autocomplete='off'])[8]", "C:\\Users\\jainu\\Downloads\\test.png");
    await base.threadhalf();
    await base.uploadFile("xpath=(//*[@autocomplete='off'])[9]", "C:\\Users\\jainu\\Downloads\\Testpdf123.pdf");
    await base.threadhalf();
    await base.uploadFile("xpath=(//*[@autocomplete='off'])[10]", "C:\\Users\\jainu\\Downloads\\Testpdf123.pdf");
    await base.threadhalf();
    await base.uploadFile("xpath=(//*[@autocomplete='off'])[11]", "C:\\Users\\jainu\\Downloads\\Testpdf123.pdf");
    await base.threadhalf();
    await base.uploadFile("xpath=(//*[@autocomplete='off'])[12]", "C:\\Users\\jainu\\Downloads\\Testpdf123.pdf");
    await base.threadhalf();

    testSteps.push({ title: 'Submit Form - View and Edit', desc: 'Clicked Next, tab navigation (50), Eye, History, Edit: phone 99999990, toggle checkboxes 3,5,11, Next, History', status: 'PASSED' });
    await base.NextButton();
            await base.threadone();
                        await base.threadone();

    await base.tabNavigation(50);
    await base.EyeButton();
    await base.threadone();
    await base.textpath('History');
    await base.thread();
    await base.EditButton();
    await base.threadhalf();
    await base.clearAndTypeAutoCompleteByIndex(2, '99999990');
    await base.threadhalf();
    await base.clickCheckboxByIndex(3);
    await base.threadhalf();
    await base.clickCheckboxByIndex(5);
    await base.threadhalf();
    await base.clickCheckboxByIndex(11);
    await base.threadone();
    await base.threadhalf();
    await base.NextButton();
    await base.thread();
    await base.textpath('History');
    await base.thread();

    testSteps.push({ title: 'Logout - branch_COPS', desc: 'Logged out from branch account', status: 'PASSED' });
    await base.performLogout();
    await base.thread();
    await base.threadone();

    testSteps.push({ title: 'KYC2 Login - Pull, Start Action, Mark for Correction', desc: 'Logged in as KYC2, selected queue radio[1], TabIndex(6), Pull, Start Action, Mark for Correction', status: 'PASSED' });
    await base.performLogin('KYC2_COPS_Stag@gmail.com', 'EDaFiUnEMTN#~g96vovH');
    await base.thread();
    await base.textpath('Select');
    await base.threadone();
    await base.page.click("xpath=(//*[@role='radio'])[1]");
    await base.threadhalf();
    await base.TabIndex(6);
    await base.threadhalf();
    await base.textpath('Pull');
    await base.tabNavigation(50);
    await base.Texthome('Start Action');
    await base.threadhalf();
    await base.typing('Testing - Start action');
    await base.NextButton();
    await base.thread();
    await base.tabNavigation(50);
    await base.Texthome('Mark for Correction');
    await base.threadhalf();
    await base.typing('Testing - Mark for corr');
    await base.threadhalf();
    await base.NextButton();
    await base.thread();

    testSteps.push({ title: 'Logout - KYC2', desc: 'Logged out from KYC2 account', status: 'PASSED' });
    await base.performLogout();
    await base.threadone();

    testSteps.push({ title: 'Branch Re-login - Request for Closure', desc: 'Logged in as branch, tab navigation (50), Request for closure, typed remarks, Next', status: 'PASSED' });
    await base.performLogin('branch_COPS_stag@gmail.com', 'olvH~jMjqdmX-lYdecx3');
    await base.thread();
            await base.threadone();
    await base.tabNavigation(50);
    await base.Texthome('Request for closure');
    await base.threadhalf();
    await base.typing('Testing - Request for closure');
    await base.NextButton();
    await base.thread();

    testSteps.push({ title: 'Logout - branch_COPS', desc: 'Logged out', status: 'PASSED' });
    await base.performLogout();
    await base.threadone();

    testSteps.push({ title: 'Admin Login - Deny', desc: 'Logged in as admin, tab navigation (50), Deny, typed remarks, Next', status: 'PASSED' });
    await base.performLogin('admin_COPS_Stag@gmail.com', '~h1Fl$$BYNZA1$2Zeyra');
    await base.thread();
            await base.threadone();
    await base.tabNavigation(50);
    await base.Texthome('Deny');
    await base.threadhalf();
    await base.typing('Testing - Deny');
    await base.NextButton();
    await base.thread();

    testSteps.push({ title: 'Logout - Admin', desc: 'Logged out from admin account', status: 'PASSED' });
    await base.performLogout();
    await base.threadone();

    testSteps.push({ title: 'Branch Re-login - Reopen', desc: 'Logged in as branch, tab navigation (50), Reopen, typed remarks, Next', status: 'PASSED' });
    await base.performLogin('branch_COPS_stag@gmail.com', 'olvH~jMjqdmX-lYdecx3');
    await base.threadone();
            await base.threadone();
    await base.tabNavigation(50);
    await base.Texthome('Reopen');
    await base.threadone();
    await base.typing('Testing - Reopen');
    await base.NextButton();
    await base.thread();

    testSteps.push({ title: 'Logout - branch_COPS', desc: 'Logged out', status: 'PASSED' });
    await base.performLogout();
    await base.threadone();

    testSteps.push({ title: 'KYC1 Login - Pull, Update', desc: 'Logged in as KYC1, selected queue radio[1], TabIndex(6), Pull, Update, Next', status: 'PASSED' });
    await base.performLogin('KYC1_COPS_Stag@gmail.com', 'dZnZGgFV!kROcvmyDRaf');
    await base.thread();
    await base.textpath('Select');
    await base.threadone();
    await base.page.click("xpath=(//*[@role='radio'])[1]");
    await base.threadhalf();
    await base.TabIndex(6);
    await base.threadhalf();
    await base.textpath('Pull');
            await base.threadone();
    await base.tabNavigation(50);
    await base.Texthome('Update');
    await base.threadhalf();
    await base.typing('Testing - Update');
    await base.NextButton();
    await base.thread();

    testSteps.push({ title: 'Logout - KYC1', desc: 'Logged out', status: 'PASSED' });
    await base.performLogout();
    await base.threadone();

    testSteps.push({ title: 'KYC2 Re-login - Pull (radio[2]), Complete', desc: 'Logged in as KYC2, selected queue radio[2], TabIndex(6), Pull, Complete, Next', status: 'PASSED' });
    await base.performLogin('KYC2_COPS_Stag@gmail.com', 'EDaFiUnEMTN#~g96vovH');
    await base.thread();
    await base.thread();
    await base.textpath('Select');
    await base.threadone();
    await base.page.click("xpath=(//*[@role='radio'])[2]");
    await base.threadhalf();
    await base.TabIndex(6);
    await base.threadhalf();
    await base.threadhalf();
    await base.textpath('Pull');
            await base.threadone();
    await base.tabNavigation(50);
    await base.Texthome('Complete');
    await base.threadhalf();
    await base.typing('Testing - Complete');
    await base.NextButton();
    await base.thread();

    testSteps.push({ title: 'Logout - KYC2', desc: 'Logged out', status: 'PASSED' });
    await base.performLogout();
    await base.threadone();

    testSteps.push({ title: 'Branch Final Login', desc: 'Logged in as branch for final verification', status: 'PASSED' });
    await base.performLogin('branch_COPS_stag@gmail.com', 'olvH~jMjqdmX-lYdecx3');

    console.log('✅ companykycflow3 completed successfully!');

  } catch (error) {
    console.error('TEST_FAILED:', error.message);
    status = 'FAILED';
    errorDetails = error.stack;
    if (testSteps.length > 0) testSteps[testSteps.length - 1].status = 'FAILED';
    try { await base.screenCapture('fatal_error_companykycflow3'); } catch (e) {}
  } finally {
    const endTime = Date.now();
    generateKYCReport('centralops_companykycflow3', status, startTime, endTime, testSteps, errorDetails);
  }
})();
