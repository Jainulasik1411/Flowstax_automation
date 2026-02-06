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

  try {
    await base.browserLaunch('chrome');

    // Diagnostic listeners
    base.page.on('console', (msg) =>
      console.log('PAGE_CONSOLE:', msg.type(), msg.text())
    );
    base.page.on('pageerror', (err) =>
      console.error('PAGE_ERROR:', err.message)
    );
    base.page.on('crash', () =>
      console.error('PAGE_CRASH: page crashed')
    );
    base.page.on('close', () =>
      console.error('PAGE_CLOSED: page closed unexpectedly')
    );

    // URLs
    const primaryUrl = 'https://staging.flow.stax.run/#/login';
    const fallbackUrl = 'https://staging-flutter.blujapp.com/#/login';

    await base.urlLaunch(primaryUrl);
    await base.maximize();

    // Wait for login field
    const loginLocator = "xpath=(//*[@autocomplete='off'])[1]";
    let loaded = false;

    try {
      await base.page.waitForSelector(loginLocator, {
        state: 'visible',
        timeout: 15000
      });
      await base.screenCapture('after_urlLaunch_ok');
      loaded = true;
    } catch (err) {
      console.error('Primary URL failed:', err.message);
      try { await base.screenCapture('after_primary_error'); } catch (e) {}

      // Fallback
      try {
        console.log('Trying fallback URL');
        await base.urlLaunch(fallbackUrl);
        await base.maximize();
        await base.page.waitForSelector(loginLocator, {
          state: 'visible',
          timeout: 15000
        });
        await base.screenCapture('after_fallback_ok');
        loaded = true;
      } catch (err2) {
        console.error('Fallback failed:', err2.message);
        try { await base.screenCapture('after_fallback_error'); } catch (e) {}
      }

      if (!loaded) {
        throw new Error('Both primary and fallback login pages failed');
      }
    }

    // LOGIN – Maker
    await base.performLogin(
      'kbzpaycenter_sr@gmail.com',
      '4vI$kVgf6hFwdyG2qnXR'
    );

    await base.thread();
    await base.wait(2);

    // ADD NEW
    await base.page.click("xpath=//*[text()='Add New']");
    await base.thread();

    // Zoom out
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

    await base.inputareasindex(3, '95646512');
    await base.threadone();

    await base.page.click("xpath=//*[text()='Please select']");
    await base.threadhalf();
    await base.textpath('Approval Delay (New obd customer only)');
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

    await base.page.fill(
      "xpath=(//*[@autocomplete='off'])[5]",
      '65655'
    );
    await base.threadhalf();

    await base.uploadFile(
      "xpath=(//*[@autocomplete='off'])[6]",
      "C:\\Users\\jainu\\Downloads\\Testpdf123.pdf"
    );
    await base.threadone();

    await base.uploadFile(
      "xpath=(//*[@autocomplete='off'])[7]",
      "C:\\Users\\jainu\\Downloads\\test.png"
    );
    await base.threadone();

    await base.uploadFile(
      "xpath=(//*[@autocomplete='off'])[8]",
      "C:\\Users\\jainu\\Downloads\\test.png"
    );
    await base.threadone();

    await base.page.click("xpath=//*[text()='Please select']");
    await base.threadhalf();
    await base.textpath('Non HNI');
    await base.threadone();

    await base.uploadFile(
      "xpath=(//*[@autocomplete='off'])[9]",
      "C:\\Users\\jainu\\Downloads\\test.png"
    );
    await base.threadone();

    await base.uploadFile(
      "xpath=(//*[@autocomplete='off'])[10]",
      "C:\\Users\\jainu\\Downloads\\test.png"
    );
    await base.threadone();

    await base.uploadFile(
      "xpath=(//*[@autocomplete='off'])[11]",
      "C:\\Users\\jainu\\Downloads\\test.png"
    );
    await base.threadone();

    await base.uploadFile(
      "xpath=(//*[@autocomplete='off'])[12]",
      "C:\\Users\\jainu\\Downloads\\test.png"
    );
    await base.threadhalf();

    await base.uploadFile(
      "xpath=(//*[@autocomplete='off'])[13]",
      "C:\\Users\\jainu\\Downloads\\Testpdf123.pdf"
    );
    await base.threadone();

    await base.textpath('Next');
    await base.thread();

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

    await base.performLogout();
    await base.threadone();

    // LOGIN – Checker
    await base.performLogin(
      'KBZPayCenter_checker1@gmail.com',
      'w8O$cz~CI6hV7L-tc4SG'
    );
    await base.thread();

    await base.tabNavigation(35);

    await base.Texthome('Send to KYC Officer');
    await base.threadhalf();

    await base.inputareasindex(1, 'Testing - Send to Kyc officer');
    await base.threadhalf();

    await base.NextButton();
    await base.thread();

    await base.performLogout();
    await base.threadone();

    // LOGIN – KYC Officer
    await base.performLogin(
      'kycofficer_sr@gmail.com',
      'DD5GK7Ki6W18NgYoQPA8'
    );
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

    await base.performLogout();
    await base.threadone();

    

    console.log('✅ KYC Flow 4 completed successfully!');

  } catch (error) {
    console.error('TEST_FAILED:', error.message);
    status = 'FAILED';
    errorDetails = error.stack;
    try {
      await base.screenCapture('fatal_error');
    } catch (e) {}
  } finally {
    try {
      await base.browserClose();
    } catch (e) {}
    
    // Generate HTML Report
    const endTime = Date.now();
    generateKYCReport('Flow-4', status, startTime, endTime, [], errorDetails);
  }
})();
