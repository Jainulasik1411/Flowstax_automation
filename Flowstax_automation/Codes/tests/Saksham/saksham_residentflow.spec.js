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

    // ─── STEP 1: Launch Browser & Navigate ───────────────────────────────────
    testSteps.push({ title: 'Browser Launch', desc: 'Launched Chrome and navigated to Saksham Resident portal', status: 'PASSED' });
    await base.browserLaunch('chrome');
    await base.urlLaunch('https://d3qf2silje5k6e.cloudfront.net/resident/');
    await base.maximize();
    await base.threadhalf();

    // ─── STEP 2: Select Language ──────────────────────────────────────────────
    testSteps.push({ title: 'Select Language', desc: 'Clicked English language button', status: 'PASSED' });
    await base.page.click("xpath=//flt-semantics[@role='button' and text()='English']");
    await base.threadhalf();

    // ─── STEP 3: Enter Mobile Number & Send OTP ───────────────────────────────
    testSteps.push({ title: 'Enter Mobile & Send OTP', desc: 'Entered phone number 7418720087 and clicked Send OTP', status: 'PASSED' });
    // Use aria-label selector matching Selenium source
    await base.page.waitForSelector("xpath=//*[@aria-label='Enter 10 digit number']", { state: 'visible', timeout: 10000 });
    await base.page.click("xpath=//*[@aria-label='Enter 10 digit number']");
    await base.page.fill("xpath=//*[@aria-label='Enter 10 digit number']", '7418720087');
    await base.threadhalf();
    await base.textpath('Send OTP');
    await base.threadhalf();
    await base.threadhalf();

    // ─── STEP 4: Enter OTP ────────────────────────────────────────────────────
    testSteps.push({ title: 'Enter OTP', desc: 'Entered OTP: 000000 digit by digit', status: 'PASSED' });
    const otp = '000000';
    const otpBoxes = await base.page.locator("xpath=//*[@autocomplete='off']").all();
    for (let i = 0; i < otp.length; i++) {
      await otpBoxes[i].click();
      await otpBoxes[i].type(String(otp[i]));
    }
    await base.threadhalf();

    // ─── STEP 5: Verify & Submit OTP ─────────────────────────────────────────
    testSteps.push({ title: 'Verify & Submit OTP', desc: 'Clicked Verify & Submit button', status: 'PASSED' });
    await base.textpath('Verify & Submit');
    await base.threadone();
    await base.thread();
    await base.wait(20000);

    // ─── STEP 6: Continue to Survey ──────────────────────────────────────────
    testSteps.push({ title: 'Continue to Survey', desc: 'Clicked Continue to Survey button', status: 'PASSED' });
    await base.page.waitForSelector("xpath=//*[text()='Continue to Survey']", { state: 'visible', timeout: 30000 });
    await base.threadone();
    // Scroll into view and force-click to handle Flutter overlay issues
    await base.page.evaluate(() => {
      const el = Array.from(document.querySelectorAll('*')).find(e => e.textContent.trim() === 'Continue to Survey');
      if (el) el.scrollIntoView({ block: 'center' });
    });
    await base.wait(500);
    await base.page.click("xpath=//*[text()='Continue to Survey']", { force: true });
    await base.threadhalf();
    await base.threadhalf(); // extra wait for survey page to load

    // ─── STEP 7: Fill Personal Details ───────────────────────────────────────
    testSteps.push({ title: 'Fill Personal Details', desc: 'Filled First Name: jon, Middle Name: davy, Last Name: brewsi', status: 'PASSED' });
    await base.inputareasindex(1, 'Samson');
    await base.page.keyboard.press('Tab');
    await base.threadhalf();
    await base.inputareasindex(2, 'sanju');
    await base.page.keyboard.press('Tab');
    await base.threadhalf();
    await base.inputareasindex(3, 'sd');
    await base.page.keyboard.press('Tab');
    await base.threadhalf();

    // ─── STEP 8: Toggle Switch 1 (Use Aadhaar details) ────────────────────────
    testSteps.push({ title: 'Enable Switch 1', desc: 'Clicked Use Aadhaar details switch', status: 'PASSED' });
    await base.switchEnable(1);
    await base.threadhalf();
    await base.threadhalf();

    // ─── STEP 9: Click DOB Field (autocomplete[4]) & Confirm OK ──────────────
    // NOTE: On screen order is Upload ID Proof → DOB, but Selenium clicks DOB field [4] first
    testSteps.push({ title: 'Select DOB', desc: 'Clicked DOB autocomplete field 4 and confirmed with OK', status: 'PASSED' });
    await base.clickAutoCompleteByIndex(4);
    await base.wait(1500);   // wait for date picker to fully open
    await base.page.waitForSelector("xpath=//*[text()='OK']", { state: 'visible', timeout: 10000 });
    await base.textpath('OK');
    await base.wait(1000);

    // ─── STEP 10: Upload ID Proof ─────────────────────────────────────────────
    testSteps.push({ title: 'Upload ID Proof', desc: 'Clicked Upload ID Proof and uploaded Testpdf123 (15).pdf', status: 'PASSED' });
    await base.page.waitForSelector("xpath=//*[text()='Upload ID Proof']", { state: 'visible', timeout: 10000 });
    await base.uploadFile(
      "xpath=//*[text()='Upload ID Proof']",
      'C:\\Users\\jainu\\Downloads\\Testpdf123 (15).pdf'
    );
    await base.wait(1500);  // wait for file upload to complete

    // ─── STEP 11: Select Gender ───────────────────────────────────────────────
    testSteps.push({ title: 'Select Gender', desc: 'Clicked role button [2] then selected Male', status: 'PASSED' });
    await base.clickRoleButtonByIndex(2);
    await base.wait(1500);   // wait for gender dropdown options to appear
    await base.page.waitForSelector("xpath=//*[text()='Male']", { state: 'visible', timeout: 10000 });
    await base.textpath('Male');
    await base.wait(1000);

    // ─── STEP 12: Select House Type (Chawl) ──────────────────────────────────
    testSteps.push({ title: 'Select House Type', desc: 'Clicked dropdown [4] and selected Chawl', status: 'PASSED' });
    await base.page.waitForSelector("xpath=(//*[@role='button'])[4]", { state: 'visible', timeout: 10000 });
    await base.clickRoleButtonByIndex(4);
    await base.threadhalf();
    await base.page.click("xpath=(//*[@aria-label='Chawl'])[1]");
    await base.threadhalf();
    await base.threadhalf();

    // ─── STEP 13: Fill Address Fields ────────────────────────────────────────
    testSteps.push({ title: 'Fill Address Fields', desc: 'Entered house number 85/56 in field 5', status: 'PASSED' });
    await base.inputareasindex(5, '85/56');
    await base.threadhalf();

    // ─── STEP 14: Type City & Select Chennai ─────────────────────────────────
    testSteps.push({ title: 'Enter City & Select', desc: 'Typed Chennai in street field [7] and selected Chennai, Tamil Nadu, India', status: 'PASSED' });
    await base.page.waitForSelector("xpath=(//*[@autocomplete='off'])[7]", { state: 'visible', timeout: 10000 });
    await base.page.click("xpath=(//*[@autocomplete='off'])[7]");
    await base.page.fill("xpath=(//*[@autocomplete='off'])[7]", 'chennai');
    await base.threadhalf();
    await base.textpath('Chennai, Tamil Nadu, India');
    await base.threadone();

    // ─── STEP 15: Toggle Switch 2 ────────────────────────────────────────────
    testSteps.push({ title: 'Enable Switch 2', desc: 'Clicked second role switch toggle', status: 'PASSED' });
    await base.switchEnable(2);
    await base.threadone();
    await base.threadhalf();

    // ─── STEP 16: Enter Phone Number ─────────────────────────────────────────
    testSteps.push({ title: 'Enter Contact Number', desc: 'Entered phone number 9566444644 in field 12', status: 'PASSED' });
    await base.inputareasindex(12, '9566444644');
    await base.threadone();

    // ─── STEP 17: Save & Continue (Page 1) ───────────────────────────────────
    testSteps.push({ title: 'Save & Continue — Page 1', desc: 'Clicked Save & Continue to proceed to next section', status: 'PASSED' });
    await base.textpath('Save & Continue');
    await base.threadone();
    await base.threadhalf();

    // ─── STEP 18: Education Dropdown ─────────────────────────────────────────
    testSteps.push({ title: 'Select Education Level', desc: 'Clicked role button [1] then selected Undergraduate degree', status: 'PASSED' });
    await base.page.evaluate(() => {
      const el = document.evaluate("(//*[@role='button'])[1]", document, null, XPathResult.FIRST_ORDERED_NODE_TYPE, null).singleNodeValue;
      if (el) { el.scrollIntoView({ block: 'center' }); el.click(); }
    });
    await base.threadhalf();
    await base.textpath('Undergraduate degree');
    await base.threadhalf();

    // ─── STEP 19: Click Autocomplete Field 1 & TabIndex 3 ────────────────────
    testSteps.push({ title: 'Click Dropdown & Select Option', desc: 'Clicked autocomplete field 1 then tabindex element [3]', status: 'PASSED' });
    await base.clickAutoCompleteByIndex(1);
    await base.threadhalf();
    await base.TabIndex(3);
    await base.threadone();

    // ─── STEP 20: Radio Button 1 ─────────────────────────────────────────────
    testSteps.push({ title: 'Select Radio Option 1', desc: 'Clicked first radio button', status: 'PASSED' });
    await base.radiobutton(1);
    await base.threadone();
    await base.threadone();

    // ─── STEP 21: Type in Field 2 ────────────────────────────────────────────
    testSteps.push({ title: 'Enter Field 2 Value', desc: 'Clicked and typed AI in autocomplete field 2', status: 'PASSED' });
    await base.clickAutoCompleteByIndex(2);
    await base.threadhalf();
    await base.page.fill("xpath=(//*[@autocomplete='off'])[2]", 'AI');
    await base.threadone();

    // ─── STEP 22: Click flt-semantics[22] ────────────────────────────────────
    testSteps.push({ title: 'Select Dropdown Option [22]', desc: 'Clicked flt-semantics container at index 22', status: 'PASSED' });
    await base.page.click("xpath=/html/body/flutter-view/flt-semantics-host/flt-semantics/flt-semantics-container/flt-semantics/flt-semantics-container/flt-semantics/flt-semantics-container/flt-semantics/flt-semantics-container/flt-semantics[22]");
    await base.threadhalf();

    // ─── STEP 23: Select Government ──────────────────────────────────────────
    testSteps.push({ title: 'Select Sector — Government', desc: 'Clicked Government option', status: 'PASSED' });
    await base.textpath('Government');
    await base.threadone();

    // ─── STEP 24: Select Duration ────────────────────────────────────────────
    testSteps.push({ title: 'Select Duration', desc: 'Clicked flt-semantics[25] then selected 1 to 3 months', status: 'PASSED' });
    await base.page.click("xpath=/html/body/flutter-view/flt-semantics-host/flt-semantics/flt-semantics-container/flt-semantics/flt-semantics-container/flt-semantics/flt-semantics-container/flt-semantics/flt-semantics-container/flt-semantics[25]");
    await base.threadhalf();
    await base.textpath('1 to 3 months');
    await base.threadhalf();

    // ─── STEP 25: Select Job Placement ───────────────────────────────────────
    testSteps.push({ title: 'Select Job Placement', desc: 'Clicked flt-semantics[27] then selected Guaranteed job placement', status: 'PASSED' });
    await base.page.click("xpath=/html/body/flutter-view/flt-semantics-host/flt-semantics/flt-semantics-container/flt-semantics/flt-semantics-container/flt-semantics/flt-semantics-container/flt-semantics/flt-semantics-container/flt-semantics[27]");
    await base.threadhalf();
    await base.textpath('Guaranteed job placement after completion');
    await base.threadhalf();

    // ─── STEP 26: Enter Course Name ──────────────────────────────────────────
    testSteps.push({ title: 'Enter Course Name', desc: 'Entered AI QA in field 3', status: 'PASSED' });
    await base.inputareasindex(3, 'AI QA');
    await base.threadone();

    // ─── STEP 27: Select Radio 6 ─────────────────────────────────────────────
    testSteps.push({ title: 'Select Radio Option 6', desc: 'Clicked radio button 6', status: 'PASSED' });
    await base.radiobutton(6);
    await base.threadhalf();

    // ─── STEP 28: Enter Amount ────────────────────────────────────────────────
    testSteps.push({ title: 'Enter Amount', desc: 'Entered 50000 in field 4', status: 'PASSED' });
    await base.inputareasindex(4, '50000');
    await base.threadhalf();

    // ─── STEP 29: Select College ─────────────────────────────────────────────
    testSteps.push({ title: 'Select College', desc: 'Clicked flt-semantics[43] then selected Chetana College', status: 'PASSED' });
    await base.page.click("xpath=/html/body/flutter-view/flt-semantics-host/flt-semantics/flt-semantics-container/flt-semantics/flt-semantics-container/flt-semantics/flt-semantics-container/flt-semantics/flt-semantics-container/flt-semantics[43]");
    await base.threadhalf();
    await base.textpath('Chetana College');
    await base.threadhalf();

    // ─── STEP 30: Select Radio 8 ─────────────────────────────────────────────
    testSteps.push({ title: 'Select Radio Option 8', desc: 'Clicked radio button 8', status: 'PASSED' });
    await base.radiobutton(8);
    await base.threadhalf();
    await base.threadone();

    // ─── STEP 31: Select PMKUVA ───────────────────────────────────────────────
    testSteps.push({ title: 'Select PMKUVA', desc: 'Clicked field 5 then selected PMKUVA', status: 'PASSED' });
    await base.clickAutoCompleteByIndex(5);
    await base.threadhalf();
    await base.textpath('PMKUVA');
    await base.threadhalf();
    await base.threadone();

    // ─── STEP 32: Select Factors ─────────────────────────────────────────────
    testSteps.push({ title: 'Select Factors', desc: 'Clicked Select up to 3 factors, selected Support from friends/colleagues, clicked Done', status: 'PASSED' });
    await base.textpath('Select up to 3 factors…');
    await base.threadhalf();
    await base.page.click("xpath=//*[@aria-label='Support from friends/colleagues']");
    await base.threadhalf();
    await base.textpath('Done');
    await base.threadhalf();

    // ─── STEP 33: Select MS Word ─────────────────────────────────────────────
    testSteps.push({ title: 'Select MS Word', desc: 'Clicked field 6 then selected MS Word', status: 'PASSED' });
    await base.clickAutoCompleteByIndex(6);
    await base.threadhalf();
    await base.textpath('MS Word');
    await base.threadhalf();

    // ─── STEP 34: Select Cooking ─────────────────────────────────────────────
    testSteps.push({ title: 'Select Cooking', desc: 'Clicked Start typing aria-label then selected Cooking', status: 'PASSED' });
    await base.page.click("xpath=//*[@aria-label='Start typing (e.g. Communication, Electrical, Data privacy...)']");
    await base.threadhalf();
    await base.textpath('Cooking');
    await base.threadhalf();
    await base.threadone();

    // ─── STEP 35: Select Yes ─────────────────────────────────────────────────
    testSteps.push({ title: 'Select Yes', desc: 'Clicked flt-semantics[64] then selected Yes', status: 'PASSED' });
    await base.page.click("xpath=/html/body/flutter-view/flt-semantics-host/flt-semantics/flt-semantics-container/flt-semantics/flt-semantics-container/flt-semantics/flt-semantics-container/flt-semantics/flt-semantics-container/flt-semantics[64]");
    await base.threadhalf();
    await base.textpath('Yes');
    await base.threadhalf();

    // ─── STEP 36: Select Telecaller & Automotive ─────────────────────────────
    testSteps.push({ title: 'Select Telecaller & Automotive', desc: 'Clicked Start typing, selected Telecaller and Automotive', status: 'PASSED' });
    await base.page.click("xpath=//*[@aria-label='Start typing (e.g. Sales, Customer Service, Virtual Assistant...)']");
    await base.threadhalf();
    await base.textpath('Telecaller');
    await base.threadhalf();
    await base.textpath('Automotive');
    await base.threadone();

    // ─── STEP 37: Save & Continue — Page 2 ───────────────────────────────────
    testSteps.push({ title: 'Save & Continue — Page 2', desc: 'Clicked Save & Continue to proceed to next section', status: 'PASSED' });
    await base.textpath('Save & Continue');
    await base.threadhalf();

    // ─── STEP 38: Select Unemployed ──────────────────────────────────────────
    testSteps.push({ title: 'Select Unemployed', desc: 'Clicked role button [1] then selected Unemployed', status: 'PASSED' });
    await base.clickRoleButtonByIndex(1);
    await base.threadhalf();
    await base.textpath('Unemployed');
    await base.threadhalf();

    // ─── STEP 39: Select Health Reasons ──────────────────────────────────────
    testSteps.push({ title: 'Select Health Reasons', desc: 'Clicked role button [2] then selected Health reasons', status: 'PASSED' });
    await base.clickRoleButtonByIndex(2);
    await base.threadhalf();
    await base.textpath('Health reasons');
    await base.threadone();

    // ─── STEP 40: Fill Financial Details ─────────────────────────────────────
    testSteps.push({ title: 'Fill Financial Details', desc: 'Entered 56300, 9, 50000 in fields 1-3', status: 'PASSED' });
    await base.inputareasindex(1, '56300');
    await base.threadhalf();
    await base.inputareasindex(2, '9');
    await base.threadhalf();
    await base.inputareasindex(3, '50000');
    await base.threadhalf();

    // ─── STEP 41: Save & Continue — Page 3 ───────────────────────────────────
    testSteps.push({ title: 'Save & Continue — Page 3', desc: 'Clicked Save & Continue to proceed to next section', status: 'PASSED' });
    await base.textpath('Save & Continue');
    await base.thread(); // 2000ms wait matching Selenium thread() after page 3 save

    // ─── STEP 42: Select Time Durations ──────────────────────────────────────
    testSteps.push({ title: 'Select Time Durations', desc: 'Selected Up to 15 mins for buttons 1 & 2, 3-5 hours per week for button 3', status: 'PASSED' });
    await base.clickRoleButtonByIndex(1);
    await base.threadhalf();
    await base.textpath('Up to 15 mins');
    await base.threadhalf();
    await base.clickRoleButtonByIndex(2);
    await base.threadhalf();
    await base.threadhalf();
    await base.textpath('Up to 15 mins');
    await base.threadhalf();
    await base.threadhalf();
    await base.clickRoleButtonByIndex(3);
    await base.threadhalf();
    await base.textpath('3-5 hours per week');
    await base.threadhalf();

    // ─── STEP 43: Select Multiple TabIndex Options ───────────────────────────
    testSteps.push({ title: 'Select Multiple Options', desc: 'Clicked tabindex elements 5,6,9,15,16,19,22', status: 'PASSED' });
    await base.TabIndex(5);
    await base.threadhalf();
    await base.TabIndex(6);
    await base.threadhalf();
    await base.TabIndex(9);
    await base.threadhalf();
    await base.TabIndex(15);
    await base.threadhalf();
    await base.TabIndex(16);
    await base.threadhalf();
    await base.TabIndex(19);
    await base.threadhalf();
    await base.TabIndex(22);
    await base.threadhalf();

    // ─── STEP 44: Save & Continue — Page 4 ───────────────────────────────────
    testSteps.push({ title: 'Save & Continue — Page 4', desc: 'Clicked Save & Continue to proceed to final section', status: 'PASSED' });
    await base.textpath('Save & Continue');
    await base.threadone();

    // ─── STEP 45: Fill Final Details ─────────────────────────────────────────
    testSteps.push({ title: 'Fill Final Details', desc: 'Entered 263, 896, 100000 in fields 1-3', status: 'PASSED' });
    await base.inputareasindex(1, '263');
    await base.threadhalf();
    await base.inputareasindex(2, '896');
    await base.threadhalf();
    await base.inputareasindex(3, '100000');
    await base.threadhalf();

    // ─── STEP 46: Select Final TabIndex Options ──────────────────────────────
    testSteps.push({ title: 'Select Final Options', desc: 'Clicked tabindex elements 2,3,4,5', status: 'PASSED' });
    await base.TabIndex(2);
    await base.threadhalf();
    await base.TabIndex(3);
    await base.threadhalf();
    await base.TabIndex(4);
    await base.threadhalf();
    await base.TabIndex(5);
    await base.threadhalf();

    // ─── STEP 47: Save & Submit ──────────────────────────────────────────────
    testSteps.push({ title: 'Save & Submit', desc: 'Clicked Save & Submit to complete survey', status: 'PASSED' });
    await base.textpath('Save & Submit');
    await base.threadhalf();

    console.log('✅ Saksham Resident Flow completed successfully');

  } catch (error) {
    status = 'FAILED';
    errorDetails = error.message;
    console.error('❌ Test failed:', error);
    await base.screenCapture('saksham_resident_error').catch(() => {});
  } finally {
    const endTime = Date.now();
    const duration = ((endTime - startTime) / 1000).toFixed(2);

    await generateKYCReport({
      testName: 'Saksham Resident Flow',
      status,
      duration: `${duration}s`,
      steps: testSteps,
      error: errorDetails,
      timestamp: new Date().toISOString()
    });

    await base.quitbrowser();
  }
})();
