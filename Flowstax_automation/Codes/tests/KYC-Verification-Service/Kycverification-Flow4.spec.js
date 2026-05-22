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
    const primaryUrl = 'https://staging.flow.stax.run/#/login';
    const fallbackUrl = 'https://staging-flutter.blujapp.com/#/login';
    await base.urlLaunch(primaryUrl);
    await base.maximize();
    const loginLocator = "xpath=(//*[@autocomplete='off'])[1]";
    let loaded = false;
    try {
      await base.page.waitForSelector(loginLocator, { state: 'visible', timeout: 15000 });
      loaded = true;
    } catch (err) {
      try { await base.urlLaunch(fallbackUrl); await base.maximize(); await base.page.waitForSelector(loginLocator, { state: 'visible', timeout: 15000 }); loaded = true; } catch (e) {}
      if (!loaded) throw new Error('Both primary and fallback login pages failed');
    }

    testSteps.push({ title: 'Login - kbzpaycenter_sr (Maker)', desc: 'Logged in as kbzpaycenter_sr@gmail.com', status: 'PASSED' });
    await base.performLogin('kbzpaycenter_sr@gmail.com', '4vI$kVgf6hFwdyG2qnXR');
    await base.thread();
    await base.wait(2);
        await base.thread();


    testSteps.push({ title: 'Add New - Fill KYC Form', desc: 'Clicked Add New, EA Onboarding, phone: 95646512, Approval Delay, Branch 5/DAHANA/T, house: 65655, uploaded all 9 docs, Non HNI selected', status: 'PASSED' });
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
    await base.threadhalf();
      await base.threadhalf();

    await base.inputareasindex(3, '95646512');
    await base.threadone();
    await base.page.click("xpath=//*[text()='Please select']");
    await base.threadhalf();
    await base.textpath('Customer Urgent Request (New obd related and KYC change case only)');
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
    await base.threadone();

    testSteps.push({ title: 'Submit Form', desc: 'Clicked Next to submit KYC form', status: 'PASSED' });
    await base.textpath('Next');
    await base.thread();

    testSteps.push({ title: 'Eye Icon - History - Send to Checker', desc: 'Tab navigation (35), Eye, History, back, tab navigation, Send to Checker with remarks, Next', status: 'PASSED' });
    await base.tabNavigation(35);
    await base.EyeButton();
    await base.thread();
    await base.History();
    await base.threadone();
    await base.backbutton();
    await base.threadone();
    await base.tabNavigation(35);
    await base.Texthome('Send to Checker');
    await base.threadone();
    await base.radiobutton(1);
    await base.threadhalf();
    await base.typing('Testing - Send to checker');
    await base.threadhalf();
    await base.NextButton();
    await base.thread();

    testSteps.push({ title: 'Logout - kbzpaycenter_sr', desc: 'Logged out from maker account', status: 'PASSED' });
    await base.performLogout();
    await base.threadone();

    testSteps.push({ title: 'Login - KBZPayCenter_checker1 - Send to KYC Officer', desc: 'Logged in as checker, tab navigation (35), Send to KYC Officer with remarks, Next', status: 'PASSED' });
    await base.performLogin('KBZPayCenter_checker1@gmail.com', 'w8O$cz~CI6hV7L-tc4SG');
    await base.thread();
    await base.tabNavigation(35);
    await base.Texthome('Send to KYC Officer');
    await base.threadhalf();
    await base.inputareasindex(1, 'Testing - Send to Kyc officer');
    await base.threadhalf();
    await base.NextButton();
    await base.thread();

    testSteps.push({ title: 'Logout - checker', desc: 'Logged out from checker account', status: 'PASSED' });
    await base.performLogout();
    await base.threadone();

    testSteps.push({ title: 'Login - kycofficer_sr - Resolved (Resubmitted)', desc: 'Logged in as KYC Officer, TabIndex(10), tab navigation (35), Resolved action, selected Resubmitted, entered remarks, Next', status: 'PASSED' });
    await base.performLogin('kycofficer_sr@gmail.com', 'DD5GK7Ki6W18NgYoQPA8');
    await base.thread();
        await base.thread();


    await base.TabIndex(10);
    await base.tabNavigation(35);
    await base.Texthome('Resolved');
    await base.threadone();
    await base.PleaseSelect();
    await base.threadone();
    await base.textpath('Resubmitted');
    await base.threadone();
    await base.inputareasindex(2, 'testing - Resolved');
    await base.threadhalf();
    await base.NextButton();
    await base.thread();

    testSteps.push({ title: 'Logout - kycofficer_sr', desc: 'Logged out from KYC Officer account', status: 'PASSED' });
    await base.performLogout();
    await base.threadone();



    testSteps.push({ title: 'Login - KBZPayCenter_checker1 - Send to KYC Officer', desc: 'Logged in as checker, tab navigation (35), Send to KYC Officer with remarks, Next', status: 'PASSED' });
    await base.performLogin('KBZPayCenter_checker1@gmail.com', 'w8O$cz~CI6hV7L-tc4SG');

    console.log('✅ KYC Flow 4 completed successfully!');

  } catch (error) {
    console.error('TEST_FAILED:', error.message);
    status = 'FAILED';
    errorDetails = error.stack;
    if (testSteps.length > 0) testSteps[testSteps.length - 1].status = 'FAILED';
    try { await base.screenCapture('fatal_error'); } catch (e) {}
  } finally {
    try { await base.browserClose(); } catch (e) {}
    const endTime = Date.now();
    generateKYCReport('kyc_Flow-4', status, startTime, endTime, testSteps, errorDetails);
  }
})();
