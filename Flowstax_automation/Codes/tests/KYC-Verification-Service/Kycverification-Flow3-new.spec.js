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
    await base.wait(2);
    await base.thread();
    await base.wait(2);
    await base.thread();

    testSteps.push({ title: 'Login - branch_sr', desc: 'Logged in as branch_sr@gmail.com', status: 'PASSED' });
    await base.performLogin('branch_sr@gmail.com', 'HybjyJcjHWAYtgTvXbe!');
    await base.thread();
    await base.wait(2);
        await base.thread();

    await base.threadone();

    testSteps.push({ title: 'Add New - Fill KYC Form', desc: 'Clicked Add New, selected EA Onboarding, filled phone: 95646512, service request: Approval Delay, Branch 5/DAHANA/T, house: 65655, uploaded all docs', status: 'PASSED' });
    await base.page.click("xpath=//*[text()='Add New']");
    await base.thread();
    await base.page.keyboard.press('Control+Minus');
    await base.page.keyboard.press('Control+Minus');
    await base.radiobutton(1);
    await base.threadone();
    await base.selectdate(18);
    await base.threadone();
    await base.PleaseSelect();
    await base.threadhalf();
    await base.textpath('EA Onboarding');
    await base.threadhalf();
    await base.inputareasindex(2, 'Test flow one');
    await base.threadone();
    await base.threadhalf();
    await base.inputareasindex(3, '95646512');
    await base.threadone();
    await base.page.click("xpath=//*[text()='Please select']");
    await base.threadhalf();
    await base.textpath('Account Close Request (Due to system issue - Unverify Level Only)');
    await base.threadhalf();
    await base.inputareasindex(4, 'As of now - no need service request');
    await base.page.click("xpath=(//*[@role='button'])[3]");
    await base.threadhalf();
    await base.page.click("xpath=//*[text()='5']");
    await base.threadhalf();
    await base.page.click("xpath=(//*[@role='button'])[4]");
    await base.threadhalf();
    await base.page.click("xpath=//*[text()='DAHANA']");
    await base.threadhalf();
    await base.page.click("xpath=(//*[@role='button'])[5]");
    await base.threadhalf();
    await base.page.click("xpath=//*[text()='T']");
    await base.threadhalf();
    await base.page.fill("xpath=(//*[@autocomplete='off'])[5]", '65655');
    await base.threadhalf();

    testSteps.push({ title: 'Upload Documents', desc: 'Uploaded NRC PDF, photos (test.png), Non HNI selected, additional docs uploaded', status: 'PASSED' });
    await base.uploadFile("xpath=(//*[@autocomplete='off'])[6]", "C:\\Users\\jainu\\Downloads\\Testpdf123.pdf");
    await base.threadone();
    await base.uploadFile("xpath=(//*[@autocomplete='off'])[7]", "C:\\Users\\jainu\\Downloads\\test.png");
    await base.threadone();
    await base.uploadFile("xpath=(//*[@autocomplete='off'])[8]", "C:\\Users\\jainu\\Downloads\\test.png");
    await base.threadone();
    await base.page.click("xpath=//*[text()='Please select']");
    await base.threadhalf();
    await base.textpath('Non HNI');
    await base.threadone();
    await base.uploadFile("xpath=(//*[@autocomplete='off'])[9]", "C:\\Users\\jainu\\Downloads\\test.png");
    await base.threadone();
    await base.uploadFile("xpath=(//*[@autocomplete='off'])[10]", "C:\\Users\\jainu\\Downloads\\test.png");
    await base.threadone();
    await base.uploadFile("xpath=(//*[@autocomplete='off'])[11]", "C:\\Users\\jainu\\Downloads\\test.png");
    await base.threadone();
    await base.uploadFile("xpath=(//*[@autocomplete='off'])[12]", "C:\\Users\\jainu\\Downloads\\test.png");
    await base.threadhalf();
    await base.uploadFile("xpath=(//*[@autocomplete='off'])[13]", "C:\\Users\\jainu\\Downloads\\Testpdf123.pdf");
    await base.threadhalf();

    testSteps.push({ title: 'Submit Form', desc: 'Clicked Next to submit KYC form', status: 'PASSED' });
    await base.textpath('Next');
    await base.thread();

    testSteps.push({ title: 'Eye Icon - History - Back', desc: 'Tab navigation (35), Eye button, History tab, back button', status: 'PASSED' });
    await base.tabNavigation1();
    await base.EyeButton();
    await base.thread();
    await base.History();
    await base.threadone();
    await base.backbutton();
    await base.threadone();

    testSteps.push({ title: 'Logout - branch_sr', desc: 'Logged out from branch_sr account', status: 'PASSED' });
    await base.performLogout();
    await base.threadone();

    testSteps.push({ title: 'Login - kycofficer_sr - Denied', desc: 'Logged in as kycofficer_sr, tab navigation (35), three dot, Denied action, entered remarks, clicked Next', status: 'PASSED' });
    await base.performLogin('kycofficer_sr@gmail.com', 'DD5GK7Ki6W18NgYoQPA8');
    await base.thread();
        await base.thread();

    await base.TabIndex(10);
    await base.tabNavigation1();
    await base.threedotkycverfi();
    await base.threadhalf();
    await base.Texthome('Denied');
    await base.threadone();
    await base.inputareasindex(3, 'testing - Denied');
    await base.threadhalf();
    await base.NextButton();
    await base.thread();

    
    testSteps.push({ title: 'Logout - branch_sr', desc: 'Logged out from branch_sr account', status: 'PASSED' });
    await base.performLogout();
    await base.threadone();

        await base.performLogin('branch_sr@gmail.com', 'HybjyJcjHWAYtgTvXbe!');


    console.log('✅ KYC Flow 3 completed successfully!');

  } catch (error) {
    console.error('TEST_FAILED:', error.message);
    status = 'FAILED';
    errorDetails = error.stack;
    if (testSteps.length > 0) testSteps[testSteps.length - 1].status = 'FAILED';
    try { await base.screenCapture('fatal_error'); } catch (e) {}
  } finally {
    const endTime = Date.now();
    generateKYCReport('kyc_Flow-3', status, startTime, endTime, testSteps, errorDetails);
  }
})();
