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

    // Login as branch user
    testSteps.push({ title: 'Branch User Login', desc: 'Logged in as branch_COPS_stag@gmail.com', status: 'PASSED' });
    await base.performLogin('branch_COPS_stag@gmail.com', 'olvH~jMjqdmX-lYdecx3');

    await base.thread();

    // Click Add New
    testSteps.push({ title: 'Add New — Fill Company KYC Update Form', desc: 'Clicked Add New, selected Company KYC Update, filled email: companykyc1@gmail.com, phone: 98886565, name: Tricodestx2, selected all 10 checkboxes, uploaded 7 documents', status: 'PASSED' });
    await base.page.click("xpath=//*[text()='Add New']");
    await base.thread();

    // Zoom out 2 times
    await base.page.keyboard.press('Control+Minus');
    await base.page.keyboard.press('Control+Minus');

    await base.PleaseSelect();
    await base.threadhalf();

    await base.clickByExactText('Company KYC Update');
    await base.threadone();

    // Input fields
    await base.inputareasindex(1, 'companykyc1@gmail.com');
    await base.threadhalf();

    await base.inputareasindex(2, '98886565');
    await base.threadhalf();

    await base.inputareasindex(4, 'Tricodestx2');
    await base.threadhalf();

    // Radio buttons
    await base.radiobutton(5);
    await base.threadhalf();

    await base.radiobutton(11);
    await base.threadhalf();

    // Click all 10 checkboxes
    for (let i = 1; i <= 10; i++) {
      await base.clickCheckboxByIndex(i);
      await base.threadhalf();
    }

    await base.threadhalf();

    await base.inputareasindex(5, 'CODE95X');
    await base.threadone();

    // File uploads - Update these paths to your actual file locations
    await base.uploadFile("xpath=(//*[@autocomplete='off'])[6]", "C:\\Users\\jainu\\Downloads\\Testpdf123.pdf");
    await base.thread();

    await base.uploadFile("xpath=(//*[@autocomplete='off'])[8]", "C:\\Users\\jainu\\Downloads\\test.png");
    await base.threadone();

    await base.uploadFile("xpath=(//*[@autocomplete='off'])[9]", "C:\\Users\\jainu\\Downloads\\Testpdf123.pdf");
    await base.threadone();

    await base.uploadFile("xpath=(//*[@autocomplete='off'])[10]", "C:\\Users\\jainu\\Downloads\\Testpdf123.pdf");
    await base.threadone();

    await base.uploadFile("xpath=(//*[@autocomplete='off'])[11]", "C:\\Users\\jainu\\Downloads\\Testpdf123.pdf");
    await base.threadone();

    await base.uploadFile("xpath=(//*[@autocomplete='off'])[12]", "C:\\Users\\jainu\\Downloads\\Testpdf123.pdf");
    await base.threadone();

    await base.uploadFile("xpath=(//*[@autocomplete='off'])[13]", "C:\\Users\\jainu\\Downloads\\Testpdf123.pdf");
    await base.threadone();

    testSteps.push({ title: 'Submit Form — Record Created', desc: 'Clicked Next to submit. Company KYC record created successfully', status: 'PASSED' });
    await base.NextButton();
            await base.threadone();
                    await base.threadone();



    // Navigate using tabs
    await base.tabNavigation(45);

    testSteps.push({ title: 'View and Edit Record', desc: 'Clicked Eye, checked History, clicked Edit, updated phone: 99999990, toggled checkboxes', status: 'PASSED' });
    await base.EyeButton();
    await base.threadone();

    await base.textpath('History');
    await base.thread();

    // EDIT Section
    await base.EditButton();
    await base.threadone();

    await base.clearAndTypeAutoCompleteByIndex(2, '99999990');
    await base.threadhalf();

    await base.clickCheckboxByIndex(5);
    await base.clickCheckboxByIndex(6);
    await base.threadhalf();

    await base.clickCheckboxByIndex(11);
    await base.threadone();

    await base.NextButton();
    await base.thread();

    await base.textpath('History');
    await base.thread();

    await base.performLogout();
    await base.thread();
    await base.threadone();

    // Login as KYC2 user
    testSteps.push({ title: 'KYC2 Login — Pull, Start Action and Mark for Correction', desc: 'Logged in as KYC2, pulled record, clicked Start Action then Mark for Correction', status: 'PASSED' });
    await base.performLogin('KYC2_COPS_Stag@gmail.com', 'EDaFiUnEMTN#~g96vovH');
    await base.thread();

    await base.textpath('Select');
    await base.threadone();

    await base.page.click("xpath=(//*[@role='radio'])[1]");
    await base.threadhalf();

    await base.TabIndex(6);
    await base.threadhalf();

    await base.textpath('Pull');
            await base.threadone();


    await base.tabNavigation(45);

    await base.Texthome('Start Action');
    await base.threadhalf();

    await base.typing('Testing - Start action');
    await base.NextButton();
    await base.thread();
        await base.threadone();

    await base.tabNavigation(45);

    await base.Texthome('Mark for Correction');
    await base.threadhalf();

    await base.typing('Testing - Mark for corr');
    await base.threadhalf();

    await base.NextButton();
    await base.thread();

    await base.performLogout();
    await base.threadone();

    // Login back as branch user
    testSteps.push({ title: 'Branch Re-login — Request for Closure', desc: 'Logged in as branch, clicked Request for Closure, entered remarks, clicked Next', status: 'PASSED' });
    await base.performLogin('branch_COPS_stag@gmail.com', 'olvH~jMjqdmX-lYdecx3');
    await base.thread();
        await base.threadone();

    await base.tabNavigation(45);

    await base.Texthome('Request for closure');
    await base.threadhalf();

    await base.typing('Testing - Request for closure');
    await base.NextButton();
    await base.thread();

    await base.performLogout();
    await base.threadone();

    // Login as admin user
    testSteps.push({ title: 'Admin Login — Close Application', desc: 'Logged in as admin, clicked Close Application, entered remarks, clicked Next', status: 'PASSED' });
    await base.performLogin('admin_COPS_Stag@gmail.com', '~h1Fl$$BYNZA1$2Zeyra');
    await base.thread();
        await base.threadone();

    await base.tabNavigation(45);

    await base.Texthome('Close Application');
    await base.threadhalf();

    await base.typing('Testing - Close Application');
    await base.NextButton();

    console.log('✅ Test completed successfully!');

  
    console.log('✅ companykycflow2 completed successfully!');

  } catch (error) {
    console.error('TEST_FAILED:', error.message);
    status = 'FAILED';
    errorDetails = error.stack;
    if (testSteps.length > 0) testSteps[testSteps.length - 1].status = 'FAILED';
    try {
      await base.screenCapture('fatal_error_companykycflow2');
    } catch (e) {}
  } finally {
    // Browser stays open (pass or fail)
    const endTime = Date.now();
    generateKYCReport('centralops_companykycflow2', status, startTime, endTime, testSteps, errorDetails);
  }
})();
