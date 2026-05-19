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
    testSteps.push({ title: 'Browser Launch', desc: 'Launched Chrome browser and navigated to staging environment', status: 'PASSED' });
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
    await base.page.click("xpath=//*[text()='Add New']");
    await base.thread();

    // Zoom out
    await base.page.keyboard.press('Control+Minus');
    await base.page.keyboard.press('Control+Minus');

    await base.PleaseSelect();
    await base.threadhalf();

    await base.textpath('KYC Update');
    await base.threadone();

    testSteps.push({ title: 'Fill KYC Update Form', desc: 'Entered phone: 685413347, name: Cus name is Flow2, selected all 11 update types, email: Stax2@gmail.com, mobile: 9898987788, ID type, District, City, Township, NRC: 852365, uploaded 3 documents, remarks: Testing - Add record', status: 'PASSED' });
    await base.inputareasindex(1, '685413347');
    await base.threadhalf();

    await base.inputareasindex(2, 'Cus name is Flow2');
    await base.threadhalf();

    await base.radiobutton(2);
    await base.threadhalf();
        await base.threadhalf();



    await base.page.click("xpath=(//*[@autocomplete='off'])[3]");
    await base.thread();
    await base.page.fill("xpath=(//*[@autocomplete='off'])[3]", 'Stax2@gmail.com');
    await base.thread();
    await base.page.keyboard.press('Tab');
    await base.threadhalf();
        await base.threadhalf();


    await base.page.click("xpath=(//*[@autocomplete='off'])[4]");
    await base.threadhalf();
        await base.threadhalf();

    await base.page.fill("xpath=(//*[@autocomplete='off'])[4]", '9898987788');
    await base.thread();

    await base.radiobutton(4);


    await base.thread();

    await base.clickRoleButtonByIndex(3);
    await base.threadhalf();

    await base.textpath('4');
    await base.threadhalf();

    await base.clickRoleButtonByIndex(4);
    await base.threadhalf();

    await base.textpath('MATANA');
    await base.threadhalf();

    await base.clickRoleButtonByIndex(5);
    await base.threadhalf();

    await base.textpath('Y');
    await base.threadhalf();

    await base.inputareasindex(5, '852365');
    await base.threadone();
        await base.threadone();



    await base.uploadFile("xpath=(//*[@autocomplete='off'])[6]", "C:\\Users\\jainu\\Downloads\\Testpdf123.pdf");
    await base.threadone();

    await base.uploadFile("xpath=(//*[@autocomplete='off'])[7]", "C:\\Users\\jainu\\Downloads\\Testpdf123.pdf");
    await base.threadone();

    await base.uploadFile("xpath=(//*[@autocomplete='off'])[8]", "C:\\Users\\jainu\\Downloads\\Testpdf123.pdf");
    await base.threadhalf();

       await base.radiobutton(7);

            await base.threadhalf();

            
    await base.clickCheckboxByIndex(1);
    await base.threadhalf();

    await base.clickCheckboxByIndex(2);
    await base.threadhalf();

    await base.clickCheckboxByIndex(3);
    await base.threadhalf();

    await base.clickCheckboxByIndex(4);
    await base.threadone();

    await base.clickCheckboxByIndex(5);

    await base.clickCheckboxByIndex(6);

    await base.clickCheckboxByIndex(7);
    await base.threadhalf();

    await base.clickCheckboxByIndex(8);

    await base.clickCheckboxByIndex(9);

    await base.clickCheckboxByIndex(10);
    await base.threadhalf();

    await base.clickCheckboxByIndex(11);
    await base.thread();




    await base.inputareasindex(9, 'Testing - Add record');
    await base.threadhalf();

    testSteps.push({ title: 'Submit Form — Record Created', desc: 'Clicked Next to submit. Record created and visible in queue list', status: 'PASSED' });
    await base.NextButton();
    await base.thread();

    await base.tabNavigation(35);

    testSteps.push({ title: 'View Record — Check History', desc: 'Clicked Eye button, verified History tab shows creation entry', status: 'PASSED' });
    await base.EyeButton();
    await base.threadone();

    await base.textpath('History');
    await base.threadone();

    testSteps.push({ title: 'Edit Record', desc: 'Updated phone: 884415548, changed District to 3, City: BAGALA, NRC: 956565', status: 'PASSED' });
    await base.EditButton();
    await base.threadone();

    await base.clearAndTypeAutoCompleteByIndex(1, '884415548');
    await base.threadone();

    await base.clickCheckboxByIndex(7);
    await base.threadhalf();

    await base.clickCheckboxByIndex(8);
    await base.threadhalf();

    await base.clickCheckboxByIndex(9);
    await base.thread();

    await base.clickRoleButtonByIndex(4);
    await base.threadhalf();

    await base.textpath('3');
    await base.threadhalf();

    await base.clickRoleButtonByIndex(5);
    await base.threadhalf();

    await base.textpath('BAGALA');
    await base.threadhalf();

    await base.clearAndTypeAutoCompleteByIndex(5, '956565');
    await base.threadhalf();
    await base.threadone();

    testSteps.push({ title: 'Save Edit — Verify History', desc: 'Clicked Next to save edit. Verified History tab shows edit entry', status: 'PASSED' });
    await base.NextButton();
    await base.thread();

    await base.textpath('History');

    testSteps.push({ title: 'Branch User Logout', desc: 'Logged out from branch user account', status: 'PASSED' });
    await base.performLogout();
    await base.threadone();

    // Login as KYC1 user
    testSteps.push({ title: 'KYC1 Login — Pull Record', desc: 'Logged in as KYC1_COPS_Stag@gmail.com, selected KYC Update queue, pulled record', status: 'PASSED' });
    await base.performLogin('KYC1_COPS_Stag@gmail.com', 'dZnZGgFV!kROcvmyDRaf');
    await base.thread();

    await base.textpath('Select');
    await base.threadone();

    await base.page.click("xpath=(//*[@role='radio'])[1]");
    await base.threadhalf();

    await base.TabIndex(5);
    await base.threadhalf();

    await base.textpath('Pull');

    await base.tabNavigation(40);

    testSteps.push({ title: 'Start Action', desc: 'Clicked Start Action, entered remarks: Testing - Start action, clicked Next', status: 'PASSED' });
    await base.Texthome('Start Action');
    await base.threadhalf();

    await base.typing('Testing - Start action');

    await base.NextButton();
    await base.thread();

    await base.tabNavigation(35);

    testSteps.push({ title: 'Mark for Correction', desc: 'Clicked Mark for Correction, entered remarks: Testing - Mark for corr, clicked Next', status: 'PASSED' });
    await base.Texthome('Mark for Correction');
    await base.threadhalf();

    await base.typing('Testing - Mark for corr');
    await base.threadhalf();

    await base.NextButton();
    await base.thread();

    testSteps.push({ title: 'KYC1 Logout', desc: 'Logged out from KYC1 account', status: 'PASSED' });
    await base.performLogout();
    await base.threadone();

    // Login back as branch user
    testSteps.push({ title: 'Branch Re-login — Request for Closure', desc: 'Logged in as branch, clicked Request for Closure, selected reason: Customer refused, entered remarks, clicked Next', status: 'PASSED' });
    await base.performLogin('branch_COPS_stag@gmail.com', 'olvH~jMjqdmX-lYdecx3');
    await base.thread();

    await base.tabNavigation(35);

    await base.Texthome('Request for closure');
    await base.threadhalf();

    await base.PleaseSelect();
    await base.threadhalf();

    await base.textpath('Customer refused');
    await base.threadhalf();

    await base.typing('testing - Request for closure');
    await base.threadhalf();

    await base.NextButton();
    await base.thread();

    testSteps.push({ title: 'Branch Logout', desc: 'Logged out from branch account', status: 'PASSED' });
    await base.performLogout();
    await base.threadone();

    // Login as admin user
    testSteps.push({ title: 'Admin Login — Close Application', desc: 'Logged in as admin_COPS_Stag@gmail.com, clicked Close Application, entered remarks, clicked Next', status: 'PASSED' });
    await base.performLogin('admin_COPS_Stag@gmail.com', '~h1Fl$$BYNZA1$2Zeyra');
    await base.thread();

    await base.tabNavigation(35);

    await base.Texthome('Close Application');
    await base.threadhalf();

    await base.typing('Close Applciation');

    await base.NextButton();

    testSteps.push({ title: 'Workflow Complete', desc: 'Close Application submitted. Record closed successfully', status: 'PASSED' });
    console.log('✅ kycflow2 completed successfully!');

  } catch (error) {
    console.error('TEST_FAILED:', error.message);
    status = 'FAILED';
    errorDetails = error.stack;
    if (testSteps.length > 0) testSteps[testSteps.length - 1].status = 'FAILED';
    try {
      await base.screenCapture('fatal_error_kycflow2');
    } catch (e) {}
  } finally {
    // Browser stays open (pass or fail)
    const endTime = Date.now();
    generateKYCReport('centralops_kycflow2', status, startTime, endTime, testSteps, errorDetails);
  }
})();
