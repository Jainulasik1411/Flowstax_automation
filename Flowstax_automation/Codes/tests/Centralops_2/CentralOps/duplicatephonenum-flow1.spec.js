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

    testSteps.push({ title: 'Add New - Duplicate Phone Number: Online Banking', desc: 'Clicked Add New, selected Duplicate Phone Number: Online Banking, phone: 565466565, name: Cus name is Flow5, NRC: E8W9E8W6, 2 file uploads, remarks, Tricode, 4 radio buttons', status: 'PASSED' });
    await base.page.click("xpath=//*[text()='Add New']");
    await base.thread();
    await base.page.keyboard.press('Control+Minus');
    await base.page.keyboard.press('Control+Minus');
    await base.PleaseSelect();
    await base.threadhalf();
    await base.clickByExactText('Duplicate Phone Number: Online Banking');
    await base.threadone();
    await base.inputareasindex(1, '565466565');
    await base.threadhalf();
    await base.inputareasindex(2, 'Cus name is Flow5');
    await base.threadhalf();
    await base.radiobutton(3);
    await base.threadone();
    await base.inputareasindex(3, 'Stax5@gmail.com');
    await base.threadhalf();
    await base.inputareasindex(4, '9898989898');
    await base.threadhalf();
    await base.radiobutton(5);
    await base.threadhalf();
        await base.threadhalf();

    await base.inputareasindex(5, 'E8W9E8W6');
    await base.wait(10);
    await base.threadhalf();
    await base.uploadFile("xpath=(//*[@autocomplete='off'])[6]", "C:\\Users\\jainu\\Downloads\\test.png");
    await base.threadone();
    await base.threadone();
    await base.uploadFile("xpath=(//*[@autocomplete='off'])[8]", "C:\\Users\\jainu\\Downloads\\Testpdf123.pdf");
    await base.threadone();
    await base.radiobutton(7);
    await base.thread();
    await base.uploadFile("xpath=(//*[@autocomplete='off'])[9]", "C:\\Users\\jainu\\Downloads\\Testpdf123.pdf");
    await base.threadone();

                await base.inputareasindex(10, 'Rmark');

        await base.threadone();


            await base.inputareasindex(11, 'Tricode');
                await base.threadone();


            await base.radiobutton(7);
        await base.threadone();
                   // await base.uploadFile("xpath=(//*[@autocomplete='off'])[11]", "C:\\Users\\jainu\\Downloads\\Testpdf123.pdf");
       // await base.threadone();


    await base.radiobutton(9);
        await base.threadone();

    await base.radiobutton(11);
        await base.threadone();

    await base.radiobutton(13);
    await base.threadone();

    
    await base.radiobutton(15);
    await base.threadone();

    testSteps.push({ title: 'Submit - View - Edit', desc: 'Clicked Next, tab nav (45), Eye, History, Edit: phone 678656565, phone4 95656565, 1 upload, Next, History', status: 'PASSED' });
    await base.NextButton();
    await base.thread();
    await base.tabNavigation(45);
    await base.EyeButton();
    await base.threadone();
    await base.textpath('History');
    await base.threadone();
    await base.EditButton();
    await base.threadone();
    await base.clearAndTypeAutoCompleteByIndex(1, '678656565');
    await base.threadone();
    await base.clearAndTypeAutoCompleteByIndex(4, '95656565');
    await base.threadhalf();
    await base.uploadFile("xpath=(//*[@autocomplete='off'])[7]", "C:\\Users\\jainu\\Downloads\\Testpdf123.pdf");
    await base.threadone();
    await base.NextButton();
    await base.thread();
    await base.textpath('History');
    await base.threadone();

    testSteps.push({ title: 'Logout - branch_COPS', desc: 'Logged out from branch account', status: 'PASSED' });
    await base.performLogout();
    await base.threadone();

    testSteps.push({ title: 'CIF1 Login - Pull, Start Action, Mark for Correction', desc: 'Logged in as CIF1, Select queue, TabIndex(3), Pull, Start Action, Mark for Correction', status: 'PASSED' });
    await base.performLogin('CIF1_COPS_Stagi@gmail.com', 'kPI!~KsWwyh62TZD$ehN');
    await base.threadone();
    await base.thread();
    await base.textpath('Select');
    await base.threadone();
    await base.TabIndex(3);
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

    testSteps.push({ title: 'Logout - CIF1', desc: 'Logged out from CIF1 account', status: 'PASSED' });
    await base.performLogout();
    await base.threadone();

    testSteps.push({ title: 'Branch Re-login - Application Corrected', desc: 'Logged in as branch, tab nav (45), Application Corrected: name Flow5, email tricode@gmail.com, Next', status: 'PASSED' });
    await base.performLogin('branch_COPS_stag@gmail.com', 'olvH~jMjqdmX-lYdecx3');
    await base.thread();
    await base.tabNavigation(45);
    await base.Texthome('Application Corrected');
    await base.threadhalf();
    await base.clearAndTypeAutoCompleteByIndex(2, 'Flow5');
    await base.threadhalf();
    await base.clearAndTypeAutoCompleteByIndex(3, 'tricode@gmail.com');
    await base.threadhalf();
    await base.NextButton();
    await base.thread();

    testSteps.push({ title: 'Logout - branch_COPS', desc: 'Logged out', status: 'PASSED' });
    await base.performLogout();
    await base.threadone();

    testSteps.push({ title: 'CIF1 Re-login - Pull, Start Action, Verify and Activate, Authorize', desc: 'Logged in as CIF1, Pull, Start Action 2, Verify and Activate, Authorize', status: 'PASSED' });
    await base.performLogin('CIF1_COPS_Stagi@gmail.com', 'kPI!~KsWwyh62TZD$ehN');
    await base.thread();
    await base.threadone();
    await base.thread();
    await base.textpath('Select');
    await base.threadone();
    await base.TabIndex(3);
    await base.threadhalf();
    await base.textpath('Pull');
    await base.threadone();
    await base.tabNavigation(45);
    await base.Texthome('Start Action');
    await base.threadhalf();
    await base.typing('Testing - Start action 2');
    await base.NextButton();
    await base.thread();
    await base.tabNavigation(45);
    await base.Texthome('Verify and Activate');
    await base.threadone();
        await base.radiobutton(1);

    await base.threadone();
    await base.typing('Testing - Verify and activate');
    await base.NextButton();
    await base.thread();
    await base.tabNavigation(45);
    await base.Texthome('Authorize');
    await base.threadhalf();
    await base.typing('Testing - Authorize');
    await base.threadhalf();
    await base.NextButton();
    await base.thread();

    testSteps.push({ title: 'Logout - CIF1', desc: 'Logged out from CIF1 account', status: 'PASSED' });
    await base.performLogout();
    await base.threadone();

    testSteps.push({ title: 'Branch Final Login', desc: 'Logged in as branch for final verification, tab navigation (45)', status: 'PASSED' });
    await base.performLogin('branch_COPS_stag@gmail.com', 'olvH~jMjqdmX-lYdecx3');
    await base.thread();
    await base.tabNavigation(45);

    console.log('✅ duplicatephonenum-flow1 completed successfully!');

  } catch (error) {
    console.error('TEST_FAILED:', error.message);
    status = 'FAILED';
    errorDetails = error.stack;
    if (testSteps.length > 0) testSteps[testSteps.length - 1].status = 'FAILED';
    try { await base.screenCapture('fatal_error_duplicatephonenum_flow1'); } catch (e) {}
  } finally {
    // Browser stays open (pass or fail)
    const endTime = Date.now();
    generateKYCReport('centralops_duplicatephonenum-flow1', status, startTime, endTime, testSteps, errorDetails);
  }
})();
