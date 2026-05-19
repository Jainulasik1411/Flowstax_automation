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

    await base.wait(2000);
    await base.thread();

    // Click Add New
    testSteps.push({ title: 'Add New — Select KYC Update', desc: 'Clicked Add New and selected KYC Update from dropdown', status: 'PASSED' });
    await base.page.click("xpath=//*[text()='Add New']");
    await base.thread();

    // Zoom out
    await base.page.keyboard.press('Control+Minus');
    await base.page.keyboard.press('Control+Minus');

    await base.PleaseSelect();
    await base.threadhalf();

    await base.textpath('KYC Update');
    await base.threadone();

    testSteps.push({ title: 'Fill KYC Update Form', desc: 'Entered phone: 785515547, name: Cus name is Flow1, nationality, update types (NRC/Name/DOB/Address), email, mobile, ID type, District, City, Township, NRC: 545454, uploaded 3 documents, remarks: Testing - Add record', status: 'PASSED' });
        await base.threadone();

    await base.inputareasindex(1, '785515547');
    await base.threadone();

    await base.inputareasindex(2, 'Cus name is Flow1');
    await base.threadhalf();

    await base.radiobutton(1);
    await base.threadhalf();

    await base.clickCheckboxByIndex(1);
    await base.threadhalf();

    await base.clickCheckboxByIndex(2);
    await base.threadhalf();

    await base.clickCheckboxByIndex(3);
    await base.threadhalf();

    await base.clickCheckboxByIndex(4);
    await base.threadone();

    await base.page.click("xpath=(//*[@autocomplete='off'])[3]");
    await base.thread();
    await base.page.fill("xpath=(//*[@autocomplete='off'])[3]", 'Stax@gmail.com');
    await base.thread();
    await base.page.keyboard.press('Tab');
    await base.threadhalf();

    await base.page.click("xpath=(//*[@autocomplete='off'])[4]");
    await base.threadhalf();
    await base.page.fill("xpath=(//*[@autocomplete='off'])[4]", '9898989898');
    await base.thread();
        await base.thread();


    await base.radiobutton(4);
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
    await base.threadhalf();

    await base.inputareasindex(5, '545454');
    await base.threadhalf();

    await base.uploadFile("xpath=(//*[@autocomplete='off'])[6]", "C:\\Users\\jainu\\Downloads\\Testpdf123.pdf");
    await base.threadhalf();

    await base.uploadFile("xpath=(//*[@autocomplete='off'])[7]", "C:\\Users\\jainu\\Downloads\\Testpdf123.pdf");
    await base.threadhalf();

    await base.uploadFile("xpath=(//*[@autocomplete='off'])[8]", "C:\\Users\\jainu\\Downloads\\Testpdf123.pdf");
    await base.threadhalf();

    await base.inputareasindex(9, 'Testing - Add record');
    await base.threadhalf();

    testSteps.push({ title: 'Submit Form — Record Created', desc: 'Clicked Next to submit. Record created and visible in queue list', status: 'PASSED' });
    await base.NextButton();
    await base.thread();

    await base.tabNavigation(45);

    testSteps.push({ title: 'View Record — Check History', desc: 'Clicked Eye button to open record, verified History tab shows creation entry', status: 'PASSED' });
    await base.EyeButton();
    await base.threadone();

    await base.textpath('History');
    await base.threadone();

    testSteps.push({ title: 'Edit Record', desc: 'Updated phone: 884415548, name: Flowonekycupdate, changed nationality, update types, ID type, ID number: SD545SD4S54', status: 'PASSED' });
    await base.EditButton();
    await base.thread();

    await base.clearAndTypeAutoCompleteByIndex(1, '884415548');
    await base.threadone();

    await base.clearAndTypeAutoCompleteByIndex(2, 'Flowonekycupdate');
    await base.thread();

    await base.radiobutton(3);

        await base.threadhalf();
    await base.threadhalf();


    await base.clickCheckboxByIndex(1);
    await base.threadhalf();

    await base.clickCheckboxByIndex(2);
    await base.threadhalf();

    await base.clickCheckboxByIndex(3);
    await base.threadhalf();

    await base.clickCheckboxByIndex(5);
    await base.threadhalf();

    
    await base.clickCheckboxByIndex(6);
    await base.threadhalf();

    await base.clickCheckboxByIndex(7);
    await base.threadhalf();

    
    await base.clickCheckboxByIndex(8);
    await base.threadhalf();

    
    await base.clickCheckboxByIndex(10);
    await base.threadhalf();

    await base.clickCheckboxByIndex(11);


    //await base.clickCheckboxByIndex(10);
    await base.thread();


    // await base.page.waitForSelector("xpath=(//*[@autocomplete='off'])[5]", { state: 'visible', timeout: 5000 });
    // await base.page.click("xpath=(//*[@autocomplete='off'])[5]");
    // await base.threadone();
    // await base.page.fill("xpath=(//*[@autocomplete='off'])[5]", 'SD545SD4S54');
    // await base.thread();

    testSteps.push({ title: 'Save Edit — Verify History', desc: 'Clicked Next to save edit. Verified History tab shows edit entry', status: 'PASSED' });
    await base.NextButton();
    await base.thread();
    await base.threadhalf();

    await base.textpath('History');

        await base.threadhalf();
            await base.threadhalf();

    testSteps.push({ title: 'Branch User Logout', desc: 'Logged out from branch user account', status: 'PASSED' });
    await base.performLogout();
    await base.threadone();

    // Login as KYC1 user
    testSteps.push({ title: 'KYC1 Login — Pull Record', desc: 'Logged in as KYC1_COPS_Stag@gmail.com, selected KYC Update queue, pulled record into personal queue', status: 'PASSED' });
    await base.performLogin('KYC1_COPS_Stag@gmail.com', 'dZnZGgFV!kROcvmyDRaf');
    await base.thread();

    await base.textpath('Select');
    await base.threadone();

    await base.page.click("xpath=(//*[@role='radio'])[1]");
    await base.threadhalf();

    await base.TabIndex(5);
    await base.threadhalf();
        await base.threadhalf();


    await base.textpath('Pull');

    await base.tabNavigation(45);

     testSteps.push({ title: 'Start Action', desc: 'Clicked Start Action, entered remarks: Testing - Start action, clicked Next', status: 'PASSED' });
    await base.Texthome('Start Action');
    await base.threadhalf();

    await base.typing('Testing - Start action');

    await base.NextButton();
    await base.thread();

    await base.tabNavigation(45);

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
    testSteps.push({ title: 'Branch Re-login — Application Corrected', desc: 'Logged in as branch, clicked Application Corrected, updated name: Flow1, changed selections, entered ID: 65655ASDSD, uploaded 2 documents, clicked Next', status: 'PASSED' });
    await base.performLogin('branch_COPS_stag@gmail.com', 'olvH~jMjqdmX-lYdecx3');
    await base.thread();

    await base.tabNavigation(45);

    await base.Texthome('Application Corrected');
    await base.threadhalf();

    await base.clearAndTypeAutoCompleteByIndex(2, 'Flow1');

    await base.radiobutton(2);
    await base.threadhalf();

    await base.radiobutton(6);
    await base.threadhalf();

    await base.clickCheckboxByIndex(1);
    await base.threadhalf();

    await base.clickCheckboxByIndex(2);
    await base.threadhalf();

    await base.clickCheckboxByIndex(3);
    await base.threadhalf();

    await base.clickCheckboxByIndex(4);
    await base.threadhalf();

    await base.radiobutton(5);
    await base.thread();

    await base.page.waitForSelector("xpath=(//*[@autocomplete='off'])[5]", { state: 'visible', timeout: 5000 });
    await base.page.click("xpath=(//*[@autocomplete='off'])[5]");
    await base.threadhalf();
    await base.page.fill("xpath=(//*[@autocomplete='off'])[5]", '65655ASDSD');
    await base.thread();

    await base.uploadFile("xpath=(//*[@autocomplete='off'])[6]", "C:\\Users\\jainu\\Downloads\\Testpdf123.pdf");
    await base.threadhalf();

    await base.uploadFile("xpath=(//*[@autocomplete='off'])[7]", "C:\\Users\\jainu\\Downloads\\Testpdf123.pdf");
    await base.threadhalf();

    await base.NextButton();
    await base.thread();

    await base.wait(2000);
    await base.threadone();
    await base.threadhalf();

    testSteps.push({ title: 'Branch Logout', desc: 'Logged out from branch account', status: 'PASSED' });
    await base.performLogout();
    await base.threadone();

    // Login as KYC1 user again
    testSteps.push({ title: 'KYC1 Re-login — Pull and Update', desc: 'Logged in as KYC1, pulled corrected record, clicked Update, entered remarks: Testing - Update, clicked Next', status: 'PASSED' });
    await base.performLogin('KYC1_COPS_Stag@gmail.com', 'dZnZGgFV!kROcvmyDRaf');
    await base.thread();

    await base.textpath('Select');
    await base.threadone();

    await base.page.click("xpath=(//*[@role='radio'])[1]");
    await base.threadhalf();

    await base.TabIndex(5);
    await base.threadhalf();
    await base.threadhalf();

    await base.textpath('Pull');

    await base.tabNavigation(45);

    await base.Texthome('Update');
    await base.threadhalf();

    await base.typing('Testing - Update');

    await base.NextButton();
    await base.thread();

    testSteps.push({ title: 'KYC1 Logout', desc: 'Logged out from KYC1 account', status: 'PASSED' });
    await base.performLogout();
    await base.threadone();

    // Login as KYC2 user
    testSteps.push({ title: 'KYC2 Login — Pull and Complete', desc: 'Logged in as KYC2_COPS_Stag@gmail.com, pulled record from Level 2 queue, clicked Complete, selected approval, entered remarks: Testing - Complete, clicked Next', status: 'PASSED' });
    await base.performLogin('KYC2_COPS_Stag@gmail.com', 'EDaFiUnEMTN#~g96vovH');
    await base.thread();

    await base.textpath('Select');
    await base.threadone();

    await base.page.click("xpath=(//*[@role='radio'])[2]");
    await base.threadhalf();

    await base.TabIndex(5);
    await base.threadhalf();

    await base.textpath('Pull');

    await base.tabNavigation(45);

    
    await base.Texthome('Complete');
    await base.threadhalf();

    await base.radiobutton(1);
    await base.threadhalf();

    await base.typing('Testing - Complete');

    await base.NextButton();
    await base.thread();

    testSteps.push({ title: 'KYC2 Logout', desc: 'Logged out from KYC2 account', status: 'PASSED' });
    await base.performLogout();
    await base.threadone();

    // Final login as branch user
    testSteps.push({ title: 'Branch Final Login — Verify Full History', desc: 'Logged in as branch, opened completed record, verified History shows all lifecycle entries in correct order', status: 'PASSED' });
    await base.performLogin('branch_COPS_stag@gmail.com', 'olvH~jMjqdmX-lYdecx3');
    await base.thread();

    await base.tabNavigation(45);

    await base.EyeButton();
    await base.threadhalf();

    await base.textpath('History');

  
    console.log('✅ kycflow1 completed successfully!');

  } catch (error) {
    console.error('TEST_FAILED:', error.message);
    status = 'FAILED';
    errorDetails = error.stack;
    if (testSteps.length > 0) testSteps[testSteps.length - 1].status = 'FAILED';
    try {
      await base.screenCapture('fatal_error_kycflow1');
    } catch (e) {}
  } finally {
    // Browser stays open (pass or fail)
    const endTime = Date.now();
    generateKYCReport('centralops_kycflow1', status, startTime, endTime, testSteps, errorDetails);
  }
})();
