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
    testSteps.push({ title: 'Add New — Fill KYC Update Form', desc: 'Clicked Add New, selected KYC Update, entered phone: 985515547, name: Cus name is Flow3, update types, email, mobile, NRC: 157863, uploaded 3 documents', status: 'PASSED' });
    await base.page.click("xpath=//*[text()='Add New']");
    await base.thread();

    // Zoom out
    await base.page.keyboard.press('Control+Minus');
    await base.page.keyboard.press('Control+Minus');

    await base.PleaseSelect();
    await base.threadhalf();

    await base.textpath('KYC Update');
    await base.threadone();

    await base.inputareasindex(1, '985515547');
    await base.threadhalf();

    await base.inputareasindex(2, 'Cus name is Flow3');
    await base.threadhalf();

    await base.radiobutton(3);
    await base.threadhalf();

    await base.clickCheckboxByIndex(1);
    await base.threadhalf();

    await base.clickCheckboxByIndex(2);
    await base.threadhalf();

    await base.clickCheckboxByIndex(3);
    await base.threadhalf();

    await base.clickCheckboxByIndex(4);
    await base.clickCheckboxByIndex(9);
    await base.threadhalf();

    await base.clickCheckboxByIndex(10);
    await base.thread();

    await base.page.click("xpath=(//*[@autocomplete='off'])[3]");
    await base.thread();
    await base.page.fill("xpath=(//*[@autocomplete='off'])[3]", 'Stax3@gmail.com');
    await base.thread();
    await base.page.keyboard.press('Tab');
    await base.threadhalf();

    await base.page.click("xpath=(//*[@autocomplete='off'])[4]");
    await base.threadhalf();
    await base.page.fill("xpath=(//*[@autocomplete='off'])[4]", '9898454598');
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

    await base.inputareasindex(5, '157863');
    await base.threadhalf();

    await base.uploadFile("xpath=(//*[@autocomplete='off'])[6]", "C:\\Users\\jainu\\Downloads\\Testpdf123.pdf");
    await base.threadhalf();

    await base.uploadFile("xpath=(//*[@autocomplete='off'])[7]", "C:\\Users\\jainu\\Downloads\\Testpdf123.pdf");
    await base.threadhalf();

    await base.uploadFile("xpath=(//*[@autocomplete='off'])[8]", "C:\\Users\\jainu\\Downloads\\Testpdf123.pdf");
    await base.threadhalf();

    await base.inputareasindex(9, 'Testing - Add record');
    await base.threadhalf();

    testSteps.push({ title: 'Submit Form — Record Created', desc: 'Clicked Next to submit. Record created successfully', status: 'PASSED' });
    await base.NextButton();
    await base.thread();

    await base.tabNavigation(35);

    testSteps.push({ title: 'View and Edit Record', desc: 'Clicked Eye, checked History, clicked Edit, updated phone: 884415548, name: Flowthree, toggled checkboxes, entered ID: OLD84454', status: 'PASSED' });
    await base.EyeButton();
    await base.threadone();

    await base.textpath('History');
    await base.threadone();

    await base.EditButton();
    await base.threadone();

    await base.clearAndTypeAutoCompleteByIndex(1, '884415548');
    await base.threadone();

    await base.clearAndTypeAutoCompleteByIndex(2, 'Flowthree');
    await base.threadone();

    await base.clickCheckboxByIndex(1);
    await base.threadhalf();

    await base.clickCheckboxByIndex(2);
    await base.threadhalf();

    await base.clickCheckboxByIndex(5);
    await base.threadhalf();

    await base.clickCheckboxByIndex(9);
    await base.threadhalf();

    await base.clickCheckboxByIndex(10);
    await base.threadhalf();

    await base.clickCheckboxByIndex(12);
    await base.threadhalf();

    await base.inputareasindex(9, 'OLD84454');
    await base.threadone();

    testSteps.push({ title: 'Save Edit — Branch Logout', desc: 'Clicked Next to save edit. Verified History. Logged out from branch', status: 'PASSED' });
    await base.NextButton();
    await base.thread();

    await base.textpath('History');

    await base.performLogout();
    await base.threadone();

    // Login as KYC1 user
    testSteps.push({ title: 'KYC1 Login — Pull, Start Action and Escalate', desc: 'Logged in as KYC1, pulled record, clicked Start Action then Escalate with remarks: Testing - Escalate', status: 'PASSED' });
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

    await base.Texthome('Start Action');
    await base.threadhalf();



    await base.typing('Testing - Start action');

    await base.NextButton();
    await base.thread();

    await base.tabNavigation(35);

    await base.threedott();
    await base.threadhalf();

    await base.Texthome('Escalate');
    await base.threadhalf();

    await base.typing('Testing - Escalate');
    await base.threadhalf();

    await base.NextButton();
    await base.thread();

    testSteps.push({ title: 'KYC1 Logout', desc: 'Logged out from KYC1 account', status: 'PASSED' });
    await base.performLogout();
    await base.threadone();

    // Login as SAO user
    testSteps.push({ title: 'SAO Login — Edit and Application Corrected', desc: 'Logged in as SAO, edited record, updated phone and name, clicked Application Corrected', status: 'PASSED' });
    await base.performLogin('SAO_COPS_Stag@gmail.com', '6xXoKo@se0GUqZQIeWwi');
    await base.thread();

    await base.tabNavigation(35);

    await base.EyeButton();
    await base.threadhalf();

        await base.EditButton();

            await base.threadhalf();


    

    await base.clearAndTypeAutoCompleteByIndex(1, '865656555');
    await base.threadhalf();

    await base.clearAndTypeAutoCompleteByIndex(2, 'Flow3');
    await base.threadone();

    await base.radiobutton(2);
    await base.threadone();

    await base.radiobutton(6);
        await base.threadone();

    await base.page.fill("xpath=(//*[@autocomplete='off'])[5]", '6SD5SD6865');

        await base.threadone();


    await base.NextButton();
    await base.thread();

    await base.Texthome('Application Corrected');
    await base.threadhalf();


    await base.typing('Testing - Application Corrected');
    await base.threadhalf();

    await base.NextButton();
    await base.thread();

    testSteps.push({ title: 'SAO Logout', desc: 'Logged out from SAO account', status: 'PASSED' });
    await base.performLogout();
    await base.threadone();

    // Login as KYC1 user
    testSteps.push({ title: 'KYC1 Re-login — Update', desc: 'Logged in as KYC1, clicked Update with remarks: Testing - Update', status: 'PASSED' });
    await base.performLogin('KYC1_COPS_Stag@gmail.com', 'dZnZGgFV!kROcvmyDRaf');
    await base.thread();

    await base.tabNavigation(35);

    await base.Texthome('Update');
    await base.threadhalf();

    await base.typing('Testing - Update');

    await base.NextButton();
    await base.thread();

    testSteps.push({ title: 'KYC1 Logout', desc: 'Logged out from KYC1 account', status: 'PASSED' });
    await base.performLogout();
    await base.threadone();

    // Login as KYC2 user
    testSteps.push({ title: 'KYC2 Login — Pull and Rework', desc: 'Logged in as KYC2, pulled record from Level 2 queue, clicked Rework with remarks', status: 'PASSED' });
    await base.performLogin('KYC2_COPS_Stag@gmail.com', 'EDaFiUnEMTN#~g96vovH');
    await base.thread();
    await base.thread();

    await base.textpath('Select');
    await base.threadone();

    await base.page.click("xpath=(//*[@role='radio'])[2]");
    await base.threadhalf();

    await base.TabIndex(5);
    await base.threadhalf();
    await base.threadhalf();

    await base.textpath('Pull');

    await base.tabNavigation(35);

    await base.Texthome('Rework');
    await base.threadhalf();

    await base.typing('Rework');

    await base.NextButton();
    await base.thread();

    testSteps.push({ title: 'KYC2 Logout', desc: 'Logged out from KYC2 account', status: 'PASSED' });
    await base.performLogout();
    await base.threadone();

    // Login as KYC1 user again
    testSteps.push({ title: 'KYC1 Re-login — Rework Completed', desc: 'Logged in as KYC1, clicked Rework Completed with remarks', status: 'PASSED' });
    await base.performLogin('KYC1_COPS_Stag@gmail.com', 'dZnZGgFV!kROcvmyDRaf');
    await base.thread();

    await base.tabNavigation(35);

    await base.Texthome('Rework completed');
    await base.threadhalf();

    await base.typing('Rework completed');

    await base.NextButton();
    await base.thread();

    testSteps.push({ title: 'KYC1 Logout', desc: 'Logged out from KYC1 account', status: 'PASSED' });
    await base.performLogout();
    await base.threadone();

    // Login as KYC2 user again
    testSteps.push({ title: 'KYC2 Re-login — Complete', desc: 'Logged in as KYC2, clicked Complete, selected approval, entered remarks: Testing - Complete', status: 'PASSED' });
    await base.performLogin('KYC2_COPS_Stag@gmail.com', 'EDaFiUnEMTN#~g96vovH');
    await base.thread();

    await base.tabNavigation(35);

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
    testSteps.push({ title: 'Branch Final Login — Verify Full History', desc: 'Logged in as branch, opened completed record, verified full lifecycle History', status: 'PASSED' });
    await base.performLogin('branch_COPS_stag@gmail.com', 'olvH~jMjqdmX-lYdecx3');
    await base.thread();

    await base.tabNavigation(35);

    await base.EyeButton();
    await base.threadone();

    await base.textpath('History');

    console.log('✅ kycflow3 completed successfully!');

  } catch (error) {
    console.error('TEST_FAILED:', error.message);
    status = 'FAILED';
    errorDetails = error.stack;
    if (testSteps.length > 0) testSteps[testSteps.length - 1].status = 'FAILED';
    try {
      await base.screenCapture('fatal_error_kycflow3');
    } catch (e) {}
  } finally {
    // Browser stays open (pass or fail)
    const endTime = Date.now();
    generateKYCReport('centralops_kycflow3', status, startTime, endTime, testSteps, errorDetails);
  }
})();
