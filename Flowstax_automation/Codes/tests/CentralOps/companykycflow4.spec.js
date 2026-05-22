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

    testSteps.push({ title: 'Add New - Company KYC Update', desc: 'Clicked Add New, selected Company KYC Update, email: companykyc@gmail.com, phone: 98986565, name: Tricodestx, 10 checkboxes, code: CODE95X, 5 file uploads', status: 'PASSED' });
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
    await base.inputareasindex(4, 'Tricodestx');
    await base.threadhalf();
    await base.radiobutton(5);
    await base.threadhalf();
    await base.radiobutton(11);
    await base.threadhalf();
    for (let i = 1; i <= 9; i++) { await base.clickCheckboxByIndex(i); await base.threadhalf(); }
    await base.threadhalf();
     await base.tabNavigation(5);

    //await base.inputareasindex(5, 'CODE95X');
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
    await base.uploadFile("xpath=(//*[@autocomplete='off'])[11]", "C:\\Users\\jainu\\Downloads\\Testpdf123.pdf");
    await base.threadhalf();
    await base.uploadFile("xpath=(//*[@autocomplete='off'])[12]", "C:\\Users\\jainu\\Downloads\\Testpdf123.pdf");
    await base.threadhalf();
    await base.uploadFile("xpath=(//*[@autocomplete='off'])[13]", "C:\\Users\\jainu\\Downloads\\Testpdf123.pdf");
        await base.threadone();

    testSteps.push({ title: 'Submit Form - View and Edit', desc: 'Clicked Next, tab navigation (50), Eye, History, Edit: phone 99999999, toggle checkboxes 5,8,9, 3 more uploads, Next', status: 'PASSED' });
    await base.NextButton();
    await base.tabNavigation(50);
    await base.EyeButton();
    await base.threadone();
    await base.textpath('History');
    await base.thread();
    await base.EditButton();
    await base.threadone();
    await base.clearAndTypeAutoCompleteByIndex(2, '99999999');
    await base.threadhalf();
    await base.clickCheckboxByIndex(5);
    await base.threadhalf();
    await base.clickCheckboxByIndex(8);
    await base.threadhalf();
    await base.clickCheckboxByIndex(9);
    await base.threadone();
        await base.threadone();
    await base.threadhalf();
    await base.threadhalf();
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

    testSteps.push({ title: 'Branch Re-login - Application Corrected', desc: 'Logged in as branch, tab navigation (50), Application Corrected, company: Flow1, radiobutton(2), Next', status: 'PASSED' });
    await base.performLogin('branch_COPS_stag@gmail.com', 'olvH~jMjqdmX-lYdecx3');
    await base.thread();
    await base.tabNavigation(50);
    await base.Texthome('Application Corrected');
    await base.threadhalf();
    await base.clearAndTypeAutoCompleteByIndex(3, 'Flow1');
    await base.threadhalf();
    await base.radiobutton(2);
    await base.threadone();
    await base.NextButton();
    await base.thread();

    testSteps.push({ title: 'Logout - branch_COPS', desc: 'Logged out', status: 'PASSED' });
    await base.performLogout();
    await base.thread();
    await base.threadone();

    testSteps.push({ title: 'KYC2 Re-login - Pull, Update', desc: 'Logged in as KYC2, radio[1], TabIndex(6), Pull, Update, Next', status: 'PASSED' });
    await base.performLogin('KYC2_COPS_Stag@gmail.com', 'EDaFiUnEMTN#~g96vovH');
    await base.thread();
    await base.textpath('Select');
    await base.threadone();
    await base.page.click("xpath=(//*[@role='radio'])[1]");
    await base.threadhalf();
    await base.TabIndex(6);
    await base.threadhalf();
    await base.threadhalf();
    await base.textpath('Pull');
    await base.tabNavigation(50);
    await base.Texthome('Update');
    await base.threadhalf();
    await base.typing('Testing - Update');
    await base.NextButton();
    await base.thread();

    testSteps.push({ title: 'Logout - KYC2', desc: 'Logged out', status: 'PASSED' });
    await base.performLogout();
    await base.threadone();

    testSteps.push({ title: 'KYC1 Login - Pull (radio[2]), Rework', desc: 'Logged in as KYC1, radio[2], TabIndex(6), Pull, Rework, Next', status: 'PASSED' });
    await base.performLogin('KYC1_COPS_Stag@gmail.com', 'dZnZGgFV!kROcvmyDRaf');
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
    await base.tabNavigation(50);
    await base.Texthome('Rework');
    await base.threadhalf();
    await base.typing('Testing - Rework');
    await base.NextButton();
    await base.thread();

    testSteps.push({ title: 'Logout - KYC1', desc: 'Logged out', status: 'PASSED' });
    await base.performLogout();
    await base.threadone();
    await base.wait(2000);

    testSteps.push({ title: 'KYC2 Re-login - Rework Completed', desc: 'Logged in as KYC2, tab navigation (50), Rework Completed, Next', status: 'PASSED' });
    await base.performLogin('KYC2_COPS_Stag@gmail.com', 'EDaFiUnEMTN#~g96vovH');
    await base.thread();
    await base.tabNavigation(50);
    await base.Texthome('Rework Completed');
    await base.threadhalf();
    await base.typing('Testing - Rework Completed');
    await base.NextButton();
    await base.thread();

    testSteps.push({ title: 'Logout - KYC2', desc: 'Logged out', status: 'PASSED' });
    await base.performLogout();
    await base.threadone();

    testSteps.push({ title: 'KYC1 Re-login - Complete', desc: 'Logged in as KYC1, tab navigation (50), Complete, Next', status: 'PASSED' });
    await base.performLogin('KYC1_COPS_Stag@gmail.com', 'dZnZGgFV!kROcvmyDRaf');
    await base.thread();
    await base.tabNavigation(50);
    await base.Texthome('Complete');
    await base.threadhalf();
    await base.typing('Testing - Complete');
    await base.NextButton();
    await base.thread();

    testSteps.push({ title: 'Logout - KYC1', desc: 'Logged out', status: 'PASSED' });
    await base.performLogout();
    await base.threadone();

    testSteps.push({ title: 'Branch Final Login', desc: 'Logged in as branch for final verification', status: 'PASSED' });
    await base.performLogin('branch_COPS_stag@gmail.com', 'olvH~jMjqdmX-lYdecx3');

    console.log('✅ companykycflow4 completed successfully!');

  } catch (error) {
    console.error('TEST_FAILED:', error.message);
    status = 'FAILED';
    errorDetails = error.stack;
    if (testSteps.length > 0) testSteps[testSteps.length - 1].status = 'FAILED';
    try { await base.screenCapture('fatal_error_companykycflow4'); } catch (e) {}
  } finally {
    const endTime = Date.now();
    generateKYCReport('centralops_companykycflow4', status, startTime, endTime, testSteps, errorDetails);
  }
})();
