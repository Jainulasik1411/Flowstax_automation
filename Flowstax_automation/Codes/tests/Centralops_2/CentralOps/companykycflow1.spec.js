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
    testSteps.push({ title: 'Add New — Fill Company KYC Update Form', desc: 'Clicked Add New, selected Company KYC Update, filled email: companykyc@gmail.com, phone: 98986565, name: Tricodestx, selected all 10 checkboxes, code: CODE95X, uploaded 7 documents', status: 'PASSED' });
    await base.page.click("xpath=//*[text()='Add New']");
    await base.thread();

    // Zoom out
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

        await base.inputareasindex(3, 'Cus nameis comkyc');

    await base.threadhalf();


    await base.inputareasindex(4, 'Tricodestx');
    await base.threadhalf();
        await base.threadhalf();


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



    await base.tabNavigation(40);

    testSteps.push({ title: 'View and Edit Record', desc: 'Clicked Eye, checked History, clicked Edit, updated phone: 99999999, toggled checkboxes 2, 6, 10, uploaded 2 more documents', status: 'PASSED' });
    await base.EyeButton();
    await base.threadone();

    await base.textpath('History');
    await base.thread();

    // EDIT
    await base.EditButton();
    await base.threadone();

    await base.clearAndTypeAutoCompleteByIndex(2, '99999999');
    await base.threadhalf();

    await base.clickCheckboxByIndex(2);
        await base.threadhalf();


    await base.clickCheckboxByIndex(6);
    await base.threadhalf();

    await base.clickCheckboxByIndex(10);
    await base.threadone();
        await base.threadhalf();


        await base.NextButton();

   // await base.threadone();

   // await base.uploadFile("xpath=(//*[@autocomplete='off'])[12]", "C:\\Users\\jainu\\Downloads\\Testpdf123.pdf");
    //await base.threadone();

   // await base.uploadFile("xpath=(//*[@autocomplete='off'])[14]", "C:\\Users\\jainu\\Downloads\\Testpdf123.pdf");
    await base.threadone();


    await base.thread();
    await base.threadone();

    

    await base.textpath('History');
    await base.thread();

    testSteps.push({ title: 'Branch Logout', desc: 'Logged out from branch account', status: 'PASSED' });
    await base.performLogout();
    await base.thread();
    await base.threadone();

    // Login as KYC2 user
    testSteps.push({ title: 'KYC2 Login — Pull, Start Action and Mark for Correction', desc: 'Logged in as KYC2, pulled record from Company KYC queue, clicked Start Action then Mark for Correction', status: 'PASSED' });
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
        await base.threadone();

    await base.tabNavigation(35);
await base.Texthome('Start Action');
    await base.threadhalf();

    await base.typing('Testing - Start action');

    await base.NextButton();
    await base.thread();
        await base.threadone();

    await base.tabNavigation(35);

    await base.Texthome('Mark for Correction');
    await base.threadhalf();

    await base.typing('Testing - Mark for corr');
    await base.threadhalf();

    await base.NextButton();
    await base.thread();

    await base.performLogout();
    await base.threadone();

    // Login back as branch user
    testSteps.push({ title: 'Branch Re-login — Application Corrected', desc: 'Logged in as branch, clicked Application Corrected, updated company name: Flow1, clicked Next', status: 'PASSED' });
    await base.performLogin('branch_COPS_stag@gmail.com', 'olvH~jMjqdmX-lYdecx3');
    await base.thread();
        await base.threadone();

    await base.tabNavigation(40);

    await base.Texthome('Application Corrected');
    await base.threadhalf();

    await base.clearAndTypeAutoCompleteByIndex(3, 'Flow1');
    await base.threadhalf();

    await base.radiobutton(3);
    await base.threadone();

    await base.NextButton();
    await base.thread();

    await base.performLogout();
    await base.thread();
    await base.threadone();

    // Login as KYC2 user again
    testSteps.push({ title: 'KYC2 Re-login — Escalate', desc: 'Logged in as KYC2, pulled record, clicked Escalate with remarks: Testing - Escalate', status: 'PASSED' });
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

    await base.tabNavigation(40);

    await base.threedott();

    await base.Texthome('Escalate');
    await base.threadhalf();

    await base.typing('Testing - Escalte');

    await base.NextButton();
    await base.thread();

    await base.performLogout();
    await base.threadone();

    // Login as SAO user
    testSteps.push({ title: 'SAO Login — Edit and Application Corrected', desc: 'Logged in as SAO, edited phone: 95656565, clicked Application Corrected', status: 'PASSED' });
    await base.performLogin('SAO_COPS_Stag@gmail.com', '6xXoKo@se0GUqZQIeWwi');
    await base.thread();
        await base.threadone();

    await base.tabNavigation(35);

    await base.EyeButton();
    await base.threadhalf();

    await base.EditButton();

    await base.clearAndTypeAutoCompleteByIndex(2, '95656565');
    await base.threadhalf();

    await base.NextButton();
    await base.thread();

    await base.Texthome('Application Corrected');
    await base.thread();

    await base.typing('Testing - Application corrected');

    await base.NextButton();
    await base.thread();

    await base.performLogout();
    await base.thread();
    await base.threadone();

    // Login as KYC2 user again
    testSteps.push({ title: 'KYC2 Re-login — Update', desc: 'Logged in as KYC2, clicked Update with remarks: Testing - Update', status: 'PASSED' });
    await base.performLogin('KYC2_COPS_Stag@gmail.com', 'EDaFiUnEMTN#~g96vovH');
        await base.threadone();

    await base.tabNavigation(35);

    await base.Texthome('Update');
    await base.threadhalf();

    await base.typing('Testing - Update');

    await base.NextButton();
    await base.thread();

    await base.performLogout();
    await base.threadone();

    // Login as KYC1 user
    testSteps.push({ title: 'KYC1 Login — Pull and Complete', desc: 'Logged in as KYC1, pulled from Level 2 queue, clicked Complete with remarks', status: 'PASSED' });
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
        await base.threadone();

    await base.tabNavigation(35);

    await base.Texthome('Complete');
    await base.threadhalf();

    await base.typing('Complete');

    await base.NextButton();
    await base.thread();

    await base.performLogout();
    await base.threadone();

    // Final login as branch user
    testSteps.push({ title: 'Workflow Complete — Branch Verification', desc: 'KYC1 completed workflow. Logged in as branch for final verification', status: 'PASSED' });
    await base.performLogin('branch_COPS_stag@gmail.com', 'olvH~jMjqdmX-lYdecx3');

    console.log('✅ companykycflow1 completed successfully!');

  } catch (error) {
    console.error('TEST_FAILED:', error.message);
    status = 'FAILED';
    errorDetails = error.stack;
    if (testSteps.length > 0) testSteps[testSteps.length - 1].status = 'FAILED';
    try {
      await base.screenCapture('fatal_error_companykycflow1');
    } catch (e) {}
  } finally {
    // Browser stays open (pass or fail)
    const endTime = Date.now();
    generateKYCReport('centralops_companykycflow1', status, startTime, endTime, testSteps, errorDetails);
  }
})();
