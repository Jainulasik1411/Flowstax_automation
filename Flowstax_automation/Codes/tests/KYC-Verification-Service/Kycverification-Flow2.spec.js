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
  let recordId = null;

  const testSteps = [];

  try {
    testSteps.push({ title: 'Browser Launch', desc: 'Launched Chrome browser and navigated to staging environment', status: 'PASSED' });
    await base.browserLaunch('chrome');

    // Diagnostic listeners
    base.page.on('console', (msg) => console.log('PAGE_CONSOLE:', msg.type(), msg.text()));
    base.page.on('pageerror', (err) => console.error('PAGE_ERROR:', err.message));
    base.page.on('crash', () => console.error('PAGE_CRASH: page crashed'));
    base.page.on('close', () => console.error('PAGE_CLOSED: page closed unexpectedly'));

    // Try primary URL first; fallback if login input not found
    const primaryUrl = 'https://staging.flow.stax.run/#/login';
    const fallbackUrl = 'https://staging-flutter.blujapp.com/#/login';

    await base.urlLaunch(primaryUrl);
    await base.maximize();

    // Wait for login input to appear and capture a screenshot for diagnostics
    const loginLocator = "xpath=(//*[@autocomplete='off'])[1]";
    let loaded = false;
    try {
      await base.page.waitForSelector(loginLocator, { state: 'visible', timeout: 15000 });
      await base.screenCapture('after_urlLaunch_ok');
      loaded = true;
    } catch (err) {
      console.error('Login input not found after primary navigation:', err.message);
      try { await base.screenCapture('after_primary_error'); } catch (e) {}
      try {
        console.log('Attempting fallback URL:', fallbackUrl);
        await base.urlLaunch(fallbackUrl);
        await base.maximize();
        await base.page.waitForSelector(loginLocator, { state: 'visible', timeout: 15000 });
        await base.screenCapture('after_fallback_ok');
        loaded = true;
      } catch (err2) {
        console.error('Fallback navigation failed:', err2.message);
        try { await base.screenCapture('after_fallback_error'); } catch (e) {}
      }
      if (!loaded) throw new Error('Both primary and fallback login pages failed to load');
    }

    testSteps.push({ title: 'VB Login', desc: 'Logged in as vb_sr@gmail.com', status: 'PASSED' });
    await base.page.waitForTimeout(2000);
    await base.thread();
    await base.wait(2);
    await base.thread();
    await base.performLogin('vb_sr@gmail.com', '4Tovd~U6G18Af4OWYQ6P');

    await base.thread();
    await base.wait(2);
        await base.thread();


    testSteps.push({ title: 'Click Add New', desc: 'Clicked Add New button to create new KYC request', status: 'PASSED' });
    await base.page.click("xpath=//*[text()='Add New']");
    await base.thread();

    await base.page.keyboard.press('Control+Minus');
    await base.page.keyboard.press('Control+Minus');

    testSteps.push({ title: 'Fill KYC Form', desc: 'Selected priority, date, EA Onboarding type, filled customer details (phone: 95646512)', status: 'PASSED' });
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

    testSteps.push({ title: 'Select Service Request', desc: 'Selected "Approval Delay (New obd customer only)" and filled remarks', status: 'PASSED' });
    await base.page.click("xpath=//*[text()='Please select']");
    await base.threadhalf();
    await base.textpath('Approval Delay (New obd customer only)');
    await base.threadhalf();

    await base.inputareasindex(4, 'As of now - no need service request');

    testSteps.push({ title: 'Select Branch Details', desc: 'Selected Branch (5), DAHANA, Township (T)', status: 'PASSED' });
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
    await base.threadone();

    testSteps.push({ title: 'Fill Additional Details', desc: 'Entered house number (65655)', status: 'PASSED' });
    await base.page.fill("xpath=(//*[@autocomplete='off'])[5]", '65655');
    await base.threadhalf();

    testSteps.push({ title: 'Upload Documents', desc: 'Uploaded NRC PDF, photos (test.png), and additional documents', status: 'PASSED' });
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

    testSteps.push({ title: 'Submit Form', desc: 'Clicked Next button to submit the KYC form', status: 'PASSED' });
    await base.NextButton();
    await base.thread();

    // CAPTURE RECORD ID
    try {
      await base.page.waitForTimeout(2000);
      recordId = await base.page.evaluate(() => {
        const recordIdCell = document.evaluate(
          "//flt-semantics[contains(text(), '-RSSD-') or contains(text(), '-')]",
          document,
          null,
          XPathResult.FIRST_ORDERED_NODE_TYPE,
          null
        ).singleNodeValue;
        return recordIdCell ? recordIdCell.textContent.trim() : null;
      });
      if (recordId) {
        testSteps.push({ title: 'Record ID Captured', desc: `Successfully captured Record ID: ${recordId}`, status: 'PASSED' });
        console.log(`📋 Record ID captured: ${recordId}`);
      }
    } catch (e) {
      console.log('⚠️ Could not capture Record ID automatically');
    }

    testSteps.push({ title: 'View & Verify', desc: 'Clicked Eye button to view submission, checked History tab', status: 'PASSED' });
    await base.tabNavigation(35);
    await base.EyeButton();
    await base.thread();
    await base.textpath('History');
    await base.threadone();
    await base.backbutton();
    await base.threadone();

    testSteps.push({ title: 'VB Logout', desc: 'Logged out from VB account', status: 'PASSED' });
    await base.performLogout();
    await base.threadone();

    testSteps.push({ title: 'KYC Officer Login', desc: 'Logged in as kycofficer_sr@gmail.com', status: 'PASSED' });
    await base.performLogin('kycofficer_sr@gmail.com', 'DD5GK7Ki6W18NgYoQPA8');
    await base.thread();

    testSteps.push({ title: 'Mark for Correction', desc: 'KYC Officer clicked "Mark for Correction" action', status: 'PASSED' });
    await base.TabIndex(10);
    await base.tabNavigation(35);
    await base.Texthome('Mark for Correction');
    await base.threadhalf();

    await base.inputareasindex(2, 'Testing - Remark');
    await base.threadone();

    await base.inputareasindex(3, 'Testing - Mark for Correction');
    await base.threadhalf();

    await base.NextButton();
    await base.thread();

    testSteps.push({ title: 'KYC Officer Logout', desc: 'Logged out from KYC Officer account', status: 'PASSED' });
    await base.performLogout();
    await base.threadone();

    testSteps.push({ title: 'VB Re-login', desc: 'VB user logged back in to make corrections', status: 'PASSED' });
    await base.performLogin('vb_sr@gmail.com', '4Tovd~U6G18Af4OWYQ6P');
    await base.thread();

    testSteps.push({ title: 'Open Edit Mode', desc: 'Clicked Eye button, viewed History, then clicked Edit button', status: 'PASSED' });
    await base.tabNavigation(35);
    await base.EyeButton();
    await base.textpath('History');
    await base.threadone();

    await base.EditButton();
    await base.threadone();

    testSteps.push({ title: 'Update Corrections', desc: 'Updated customer name to "FLowone", phone to 98989898, changed radio selection, updated house number', status: 'PASSED' });
    await base.clearAndTypeAutoCompleteByIndex(2, 'FLowone');
    await base.threadhalf();

    await base.clearAndTypeAutoCompleteByIndex(3, '98989898');
    await base.thread();
    await base.thread();

    await base.radiobutton(5);

    await base.inputareasindex(5, 'AS-565656');
    await base.threadone();

    testSteps.push({ title: 'Re-upload Documents', desc: 'Uploaded corrected NRC and photo documents', status: 'PASSED' });
    await base.clickAutoCompleteByIndex(6);
    await base.threadhalf();
    await base.uploadFile("xpath=(//*[@autocomplete='off'])[6]", "C:\\Users\\jainu\\Downloads\\test.png");
    await base.threadone();

    await base.clickAutoCompleteByIndex(7);
    await base.threadhalf();
    await base.uploadFile("xpath=(//*[@autocomplete='off'])[7]", "C:\\Users\\jainu\\Downloads\\test.png");
    await base.threadone();

    testSteps.push({ title: 'Save Corrections', desc: 'Clicked Next to save corrections, verified in History', status: 'PASSED' });
    await base.NextButton();
    await base.thread();

    await base.textpath('History');
    await base.thread();

    await base.backbutton();
    await base.thread();

    testSteps.push({ title: 'Resubmit Application', desc: 'Clicked "Resubmit" action and added resubmit remarks', status: 'PASSED' });
    await base.tabNavigation(35);
    await base.Texthome('Resubmit');
    await base.threadhalf();

    await base.typing('Resubmit');
    await base.threadhalf();

    await base.NextButton();
    await base.thread();

    testSteps.push({ title: 'VB Final Logout', desc: 'Logged out from VB account', status: 'PASSED' });
    await base.performLogout();
    await base.threadone();

    testSteps.push({ title: 'KYC Officer Final Login', desc: 'KYC Officer logged back in for Denied action', status: 'PASSED' });
    await base.performLogin('kycofficer_sr@gmail.com', 'DD5GK7Ki6W18NgYoQPA8');
    await base.thread();

    testSteps.push({ title: 'Denied', desc: 'KYC Officer clicked "Denied" action', status: 'PASSED' });
    await base.TabIndex(10);
    await base.tabNavigation(35);
    await base.thread();

    await base.threedot2();
    await base.threadhalf();

    await base.Texthome('Denied');
    await base.threadone();

    await base.inputareasindex(2, 'testing - Denied');
    await base.threadhalf();

    await base.NextButton();
    await base.thread();
    await base.performLogout();

    await base.thread();

        await base.performLogin('vb_sr@gmail.com', '4Tovd~U6G18Af4OWYQ6P');





    console.log('✅ KYC Flow 2 completed successfully!');

  } catch (error) {
    console.error('TEST_FAILED:', error.message);
    status = 'FAILED';
    errorDetails = error.stack;

    if (testSteps.length > 0) {
      testSteps[testSteps.length - 1].status = 'FAILED';
    }

    try {
      await base.screenCapture('fatal_error_flow2');
    } catch (e) {}
  } finally {
    const endTime = Date.now();
    generateKYCReport('kyc_Flow-2', status, startTime, endTime, testSteps, errorDetails, recordId);
  }
})();
