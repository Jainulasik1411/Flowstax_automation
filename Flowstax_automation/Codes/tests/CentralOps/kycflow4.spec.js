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

    testSteps.push({ title: 'Branch User Login', desc: 'Logged in as branch_COPS_stag@gmail.com', status: 'PASSED' });
    await base.performLogin('branch_COPS_stag@gmail.com', 'olvH~jMjqdmX-lYdecx3');
    await base.thread();

    testSteps.push({ title: 'Add New — Fill KYC Update Form', desc: 'Clicked Add New, selected KYC Update, entered phone: 785515547, name: Cus name is Flow4, Passport ID: FIJDS54554, uploaded 3 documents', status: 'PASSED' });
    await base.page.click("xpath=//*[text()='Add New']");
    await base.thread();
    await base.page.keyboard.press('Control+Minus');
    await base.page.keyboard.press('Control+Minus');
    await base.PleaseSelect();
    await base.threadhalf();
    await base.textpath('KYC Update');
    await base.threadone();
    await base.inputareasindex(1, '785515547');
    await base.threadhalf();
    await base.inputareasindex(2, 'Cus name is Flow4');
    await base.threadhalf();
            await base.tabNavigation(4);
    await base.threadhalf();

    await base.radiobutton(3);
    await base.threadhalf();
    await base.radiobutton(5);
    await base.threadone();
    await base.threadone();
    await base.page.click("xpath=(//*[@autocomplete='off'])[3]");
    await base.thread();
    await base.page.fill("xpath=(//*[@autocomplete='off'])[3]", 'Stax4@gmail.com');
    await base.thread();
    await base.page.keyboard.press('Tab');
    await base.threadhalf();
    await base.page.click("xpath=(//*[@autocomplete='off'])[4]");
    await base.threadhalf();
    await base.page.fill("xpath=(//*[@autocomplete='off'])[4]", '9878789898');
    await base.thread();
    await base.radiobutton(8);
    await base.threadone();
    await base.page.waitForSelector("xpath=(//*[@autocomplete='off'])[5]", { state: 'visible', timeout: 5000 });
    await base.page.click("xpath=(//*[@autocomplete='off'])[5]");
    await base.threadhalf();
    await base.page.fill("xpath=(//*[@autocomplete='off'])[5]", 'FIJDS54554');
    await base.threadone();
    await base.uploadFile("xpath=(//*[@autocomplete='off'])[6]", "C:\\Users\\jainu\\Downloads\\Testpdf123.pdf");
    await base.threadone();
    await base.uploadFile("xpath=(//*[@autocomplete='off'])[7]", "C:\\Users\\jainu\\Downloads\\Testpdf123.pdf");
    await base.threadhalf();
    await base.uploadFile("xpath=(//*[@autocomplete='off'])[8]", "C:\\Users\\jainu\\Downloads\\Testpdf123.pdf");
    await base.threadhalf();
    await base.clickCheckboxByIndex(1);
    await base.threadhalf();
    await base.clickCheckboxByIndex(2);
    await base.clickCheckboxByIndex(3);
    await base.clickCheckboxByIndex(4);
    await base.threadhalf();
    await base.inputareasindex(9, 'Testing - Add record');
    await base.threadhalf();

    testSteps.push({ title: 'Submit Form — Record Created', desc: 'Clicked Next to submit. Record created successfully', status: 'PASSED' });
    await base.NextButton();
    await base.thread();
    await base.tabNavigation1();

    testSteps.push({ title: 'View and Edit Record', desc: 'Clicked Eye, checked History, clicked Edit, updated phone, NRC: 557863', status: 'PASSED' });
    await base.EyeButton();
    await base.threadone();
    await base.textpath('History');
    await base.threadone();
    await base.EditButton();
    await base.threadone();
    await base.clearAndTypeAutoCompleteByIndex(1, '884415548');
    await base.threadone();
        await base.tabNavigation(4);

    await base.radiobutton(1);
    await base.threadone();
    await base.radiobutton(4);
    await base.thread();
        await base.tabNavigation(4);

    await base.clickRoleButtonByIndex(4);
    await base.threadhalf();
    await base.textpath('1');
    await base.threadhalf();
    await base.clickRoleButtonByIndex(5);
    await base.threadhalf();
    await base.textpath('BAMANA');
    await base.threadhalf();
    await base.clickRoleButtonByIndex(6);
    await base.threadhalf();
    await base.textpath('S');
    await base.threadhalf();
        await base.threadhalf();

    await base.inputareasindex(5, '557863');
    await base.threadhalf();
        await base.threadhalf();


    await base.tabNavigation(4);

        await base.threadhalf();

    await base.uploadFile("xpath=(//*[@autocomplete='off'])[6]", "C:\\Users\\jainu\\Downloads\\Testpdf123.pdf");
    await base.threadone();
    await base.uploadFile("xpath=(//*[@autocomplete='off'])[7]", "C:\\Users\\jainu\\Downloads\\Testpdf123.pdf");
    await base.threadone();
    await base.threadhalf();
    await base.NextButton();
    await base.thread();
    //await base.backbutton();
    await base.thread();
        await base.thread();

    await base.performLogout();
    await base.threadone();
    await base.threadhalf();

    testSteps.push({ title: 'KYC1 Login — Pull, Start Action and Mark for Correction', desc: 'Logged in as KYC1, pulled record, clicked Start Action then Mark for Correction', status: 'PASSED' });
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
    await base.tabNavigation1();
    await base.Texthome('Start Action');
    await base.threadhalf();
    await base.typing('Testing - Start action');
    await base.NextButton();
    await base.thread();
    await base.tabNavigation1();
    await base.Texthome('Mark for Correction');
    await base.threadhalf();
    await base.typing('Testing - Mark for corr');
    await base.threadhalf();
    await base.NextButton();
    await base.thread();
    await base.performLogout();
    await base.threadone();
    await base.threadone();

    testSteps.push({ title: 'Admin Login — Reject', desc: 'Logged in as admin, clicked Reject, entered remarks: Testing - Reject, clicked Next', status: 'PASSED' });
    await base.performLogin('admin_COPS_Stag@gmail.com', '~h1Fl$$BYNZA1$2Zeyra');
    await base.thread();
    await base.tabNavigation1();
    await base.Texthome('Reject');
    await base.threadhalf();
    await base.typing('Testing - Reject ');
    await base.threadhalf();
    await base.NextButton();
    await base.thread();

    console.log('✅ kycflow4 completed successfully!');

  } catch (error) {
    console.error('TEST_FAILED:', error.message);
    status = 'FAILED';
    errorDetails = error.stack;
    if (testSteps.length > 0) testSteps[testSteps.length - 1].status = 'FAILED';
    try { await base.screenCapture('fatal_error_kycflow4'); } catch (e) {}
  } finally {
    const endTime = Date.now();
    generateKYCReport('centralops_kycflow4', status, startTime, endTime, testSteps, errorDetails);
  }
})();
