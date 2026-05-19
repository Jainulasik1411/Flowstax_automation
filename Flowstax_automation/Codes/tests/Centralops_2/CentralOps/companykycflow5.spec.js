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

    testSteps.push({ title: 'Add New - Company KYC Update', desc: 'Clicked Add New, selected Company KYC Update, email: companykyc@gmail.com, phone: 98986565, name: Tricodestx, 10 checkboxes, code: CODE98X, 1 file upload', status: 'PASSED' });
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
    for (let i = 1; i <= 10; i++) { await base.clickCheckboxByIndex(i); await base.threadhalf(); }
    await base.threadhalf();
    await base.inputareasindex(5, 'CODE98X');
    await base.threadone();
        await base.threadhalf();

    await base.uploadFile("xpath=(//*[@autocomplete='off'])[8]", "C:\\Users\\jainu\\Downloads\\Testpdf123.pdf");
    await base.threadhalf();
    await base.uploadFile("xpath=(//*[@autocomplete='off'])[9]", "C:\\Users\\jainu\\Downloads\\Testpdf123.pdf");

    await base.threadone();

    testSteps.push({ title: 'Submit - View - Edit', desc: 'Clicked Next, tab navigation (55), Eye, History, Edit: phone 99999999, toggle checkboxes 1,5,11, 4 file uploads, Next, History', status: 'PASSED' });
    await base.NextButton();
    await base.threadone();
    await base.tabNavigation(45);

        await base.EyeButton();
await base.threadone();

    await base.textpath('History');
await base.threadone();

    // EDIT
    await base.EditButton();
    await base.threadone();
    await base.threadhalf();
    await base.clickCheckboxByIndex(1);
        await base.threadhalf();

    await base.clickCheckboxByIndex(5);
    await base.threadhalf();
    await base.clickCheckboxByIndex(11);
    await base.thread();
    // await base.uploadFile("xpath=(//*[@autocomplete='off'])[7]", "C:\\Users\\jainu\\Downloads\\Testpdf123.pdf");
    // await base.threadhalf();
    // await base.threadone();
    // await base.uploadFile("xpath=(//*[@autocomplete='off'])[8]", "C:\\Users\\jainu\\Downloads\\Testpdf123.pdf");
    // await base.threadhalf();
    // await base.threadone();
    // await base.uploadFile("xpath=(//*[@autocomplete='off'])[10]", "C:\\Users\\jainu\\Downloads\\Testpdf123.pdf");
    // await base.threadhalf();
    // await base.threadone();
    // await base.uploadFile("xpath=(//*[@autocomplete='off'])[11]", "C:\\Users\\jainu\\Downloads\\Testpdf123.pdf");
    // await base.threadhalf();
    //     await base.uploadFile("xpath=(//*[@autocomplete='off'])[12]", "C:\\Users\\jainu\\Downloads\\Testpdf123.pdf");

    await base.threadone();
    await base.NextButton();
    await base.thread();
    await base.textpath('History');
    await base.thread();

    testSteps.push({ title: 'Logout - branch_COPS', desc: 'Logged out from branch account', status: 'PASSED' });
    await base.performLogout();
    await base.thread();
    await base.threadone();

    testSteps.push({ title: 'KYC2 Login - Pull, Start Action, Escalate', desc: 'Logged in as KYC2, radio[1], TabIndex(6), Pull, Start Action, Escalate', status: 'PASSED' });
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
    await base.tabNavigation(45);
    await base.Texthome('Start Action');
    await base.threadhalf();
    await base.typing('Testing - Start action');
    await base.NextButton();
    await base.thread();
    await base.tabNavigation(45);
    await base.threedott();
    await base.threadhalf();
    await base.Texthome('Escalate');
    await base.threadhalf();
    await base.typing('Testing - Escalte');
    await base.threadhalf();
    await base.NextButton();
    await base.thread();

    testSteps.push({ title: 'Logout - KYC2', desc: 'Logged out from KYC2 account', status: 'PASSED' });
    await base.performLogout();
    await base.threadone();

    testSteps.push({ title: 'SAO Login - Edit - Application Corrected', desc: 'Logged in as SAO, Eye, Edit: email Test@gmail.com, phone 99988899, Next, Application Corrected', status: 'PASSED' });
    await base.performLogin('SAO_COPS_Stag@gmail.com', '6xXoKo@se0GUqZQIeWwi');
    await base.thread();
    await base.tabNavigation(45);
    await base.EyeButton();
    await base.threadhalf();
    await base.EditButton();
    await base.clearAndTypeAutoCompleteByIndex(1, 'Test@gmail.com');
    await base.threadhalf();
    await base.clearAndTypeAutoCompleteByIndex(2, '99988899');
    await base.threadone();
    await base.NextButton();
    await base.thread();
    await base.Texthome('Application Corrected');
    await base.threadhalf();
    await base.typing('Testing - Application Corrected');
    await base.threadhalf();
    await base.NextButton();
    await base.thread();

    testSteps.push({ title: 'Logout - SAO', desc: 'Logged out from SAO account', status: 'PASSED' });
    await base.performLogout();
    await base.threadone();

    testSteps.push({ title: 'KYC2 Re-login - Mark for Correction', desc: 'Logged in as KYC2, tab navigation (45), Mark for Correction', status: 'PASSED' });
    await base.performLogin('KYC2_COPS_Stag@gmail.com', 'EDaFiUnEMTN#~g96vovH');
    await base.thread();
    await base.tabNavigation(45);
    await base.Texthome('Mark for Correction');
    await base.threadhalf();
    await base.typing('Testing - Mark for corr');
    await base.threadhalf();
    await base.NextButton();
    await base.thread();

    testSteps.push({ title: 'Logout - KYC2', desc: 'Logged out', status: 'PASSED' });
    await base.performLogout();
    await base.threadone();

    testSteps.push({ title: 'Branch Re-login - Application Corrected', desc: 'Logged in as branch, tab navigation (45), Application Corrected: company Flow5, radiobutton(2), Next', status: 'PASSED' });
    await base.performLogin('branch_COPS_stag@gmail.com', 'olvH~jMjqdmX-lYdecx3');
    await base.thread();
    await base.tabNavigation(45);
    await base.Texthome('Application Corrected');
    await base.threadhalf();
    await base.clearAndTypeAutoCompleteByIndex(3, 'Flow5');
    await base.threadhalf();
    await base.radiobutton(2);
    await base.threadone();
    await base.NextButton();
    await base.thread();
    await base.thread();

    testSteps.push({ title: 'Logout - branch_COPS', desc: 'Logged out', status: 'PASSED' });
    await base.performLogout();
    await base.threadone();

    testSteps.push({ title: 'KYC2 Re-login - Pull, Update', desc: 'Logged in as KYC2, radio[1], TabIndex(6), Pull, Update', status: 'PASSED' });
    await base.performLogin('KYC2_COPS_Stag@gmail.com', 'EDaFiUnEMTN#~g96vovH');
    await base.thread();
    await base.thread();
    await base.textpath('Select');
    await base.threadone();
    await base.page.click("xpath=(//*[@role='radio'])[1]");
    await base.threadhalf();
    await base.TabIndex(6);
    await base.threadhalf();
    await base.threadhalf();
    await base.textpath('Pull');
    await base.tabNavigation(45);
    await base.Texthome('Update');
    await base.threadhalf();
    await base.typing('Testing - Update');
    await base.NextButton();
    await base.thread();

    testSteps.push({ title: 'Logout - KYC2', desc: 'Logged out', status: 'PASSED' });
    await base.performLogout();
    await base.threadone();

    testSteps.push({ title: 'KYC1 Login - Pull (radio[2]), Complete', desc: 'Logged in as KYC1, radio[2], TabIndex(6), Pull, Complete', status: 'PASSED' });
    await base.performLogin('KYC1_COPS_Stag@gmail.com', 'dZnZGgFV!kROcvmyDRaf');
    await base.thread();
    await base.thread();
    await base.textpath('Select');
    await base.threadone();
    await base.page.click("xpath=(//*[@role='radio'])[2]");
    await base.threadhalf();
    await base.TabIndex(6);
    await base.threadhalf();
    await base.textpath('Pull');
    await base.tabNavigation(45);
    await base.Texthome('Complete');
    await base.threadhalf();
    await base.typing('Testing - Complete');
    await base.NextButton();
    await base.thread();
    await base.thread();

    testSteps.push({ title: 'Logout - KYC1', desc: 'Logged out', status: 'PASSED' });
    await base.performLogout();
    await base.threadone();

    testSteps.push({ title: 'Branch Final Login', desc: 'Logged in as branch for final verification, tab navigation (45)', status: 'PASSED' });
    await base.performLogin('branch_COPS_stag@gmail.com', 'olvH~jMjqdmX-lYdecx3');
    await base.thread();
    await base.tabNavigation(45);

    console.log('✅ companykycflow5 completed successfully!');

  } catch (error) {
    console.error('TEST_FAILED:', error.message);
    status = 'FAILED';
    errorDetails = error.stack;
    if (testSteps.length > 0) testSteps[testSteps.length - 1].status = 'FAILED';
    try { await base.screenCapture('fatal_error_companykycflow5'); } catch (e) {}
  } finally {
    // Browser stays open (pass or fail)
    const endTime = Date.now();
    generateKYCReport('centralops_companykycflow5', status, startTime, endTime, testSteps, errorDetails);
  }
})();
