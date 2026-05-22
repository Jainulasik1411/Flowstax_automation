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
    await base.page.waitForTimeout(2000);
    await base.thread();

    testSteps.push({ title: 'Login - BranchTeam_KBZPay', desc: 'Logged in as BranchTeam_KBZPay@gmail.com, navigated to KBZPay Service Operations', status: 'PASSED' });
    await base.page.click("xpath=//*[@aria-label='Enter registered email']");
    await base.wait(10);
    await base.page.waitForTimeout(1000);
    await base.page.fill("xpath=//*[@aria-label='Enter registered email']", 'BranchTeam_KBZPay@gmail.com');
    await base.wait(50);
    await base.page.keyboard.press('Tab');
    await base.page.waitForTimeout(200);
    await base.wait(50);
    await base.page.fill("xpath=//flt-semantics[@aria-label='Enter Password']//input[@data-semantics-role='text-field']", '98DjpLo4WVsdI5HILPVI');
    await base.wait(100);
    await base.page.click("xpath=//*[text()='Login']");
    await base.page.waitForTimeout(2000);
    await base.thread();
    await base.page.waitForTimeout(2000);
    await base.page.click("xpath=//*[text()='KBZPay Service Operations']");
    await base.thread();
    await base.page.waitForTimeout(2000);

    testSteps.push({ title: 'Add New - Phone Change Request', desc: 'Clicked Add New, selected Phone Change Request, filled phone: 95656565, name, date, docs, NRC, reason, old/new phone, balance, website', status: 'PASSED' });
    await base.clickAddNew();
    await base.thread();
    await base.page.keyboard.press('Control+Minus');
    await base.page.keyboard.press('Control+Minus');
    await base.PleaseSelect();
    await base.threadhalf();
 await base.page.waitForTimeout(1000);
    await base.page.evaluate(() => {
      const element = Array.from(document.querySelectorAll('flt-semantics')).find(el => el.textContent.trim() === 'Phone Change Request + Device Change Request');
      if (element) { element.scrollIntoView({ block: 'center' }); element.click(); }
    });
    await base.page.waitForTimeout(1000);    await base.threadhalf();
    await base.inputareasindex(1, '95656565');
    await base.threadhalf();
    await base.inputareasindex(2, 'Customer name : Flow1');
    await base.threadhalf();
    await base.threadone();
    await base.page.click("xpath=//*[@aria-label='YYYY-MM-DD']");
    await base.threadhalf();
    await base.DateclickOk(9);
    await base.thread();
    await base.uploadFile("xpath=(//*[@autocomplete='off'])[4]", "C:\\Users\\jainu\\Downloads\\Testpdf123.pdf");
    await base.threadone();
    await base.radiobutton(2);
    await base.threadhalf();
        await base.threadhalf();


const uniqueValue = 'S5DS6D86_' + Date.now();

await base.inputareasindex(5, uniqueValue);   
    await base.threadone();
    await base.uploadFile("xpath=(//*[@autocomplete='off'])[6]", "C:\\Users\\jainu\\Downloads\\Testpdf123.pdf");
    await base.threadone();
    await base.uploadFile("xpath=(//*[@autocomplete='off'])[7]", "C:\\Users\\jainu\\Downloads\\Testpdf123.pdf");
    await base.threadone();
    await base.inputareasindex(8, '1200');
    await base.threadone();
    await base.uploadFile("xpath=(//*[@autocomplete='off'])[9]", "C:\\Users\\jainu\\Downloads\\test.png");
    await base.threadone();
    await base.uploadFile("xpath=(//*[@autocomplete='off'])[11]", "C:\\Users\\jainu\\Downloads\\test.png");
    await base.threadone();
    await base.inputareasindex(12, 'JDKS5454');
    await base.threadhalf();
    await base.inputareasindex(13, '9898989887');
    await base.threadhalf();

    await base.inputareasindex(15, '9898989888');

    await base.threadhalf();
    await base.inputareasindex(16, 'www.stax.ai');
    await base.threadhalf();
    await base.NextButton();
    await base.thread();
    await base.thread();

    testSteps.push({ title: 'Eye Icon - History - Edit - Assign to TSO', desc: 'Tab navigation, Eye, History, Edit: updated phone/name/doc/currency/balance, Next, Assign to TSO: radio buttons 1/3/5, remarks, Next', status: 'PASSED' });
    await base.tabNavigation(50);
    await base.EyeButton();
    await base.threadone();
    await base.textpath('History');
    await base.threadone();
    await base.EditButton();
    await base.threadhalf();
    await base.clearAndTypeAutoCompleteByIndex(1, '9656589898');
    await base.threadhalf();
    await base.clearAndTypeAutoCompleteByIndex(2, 'Flow1');
    await base.page.waitForTimeout(1000);
        await base.threadone();

    await base.uploadFile("xpath=(//*[@autocomplete='off'])[9]", "C:\\Users\\jainu\\Downloads\\test.png");
    await base.thread();
   // await base.TabIndex(11).click();
   // await base.threadhalf();
    // await base.textpath('INR');
    // await base.threadhalf();
    await base.clearAndTypeAutoCompleteByIndex(8, '568900');
   await base.threadhalf();

        await base.clearAndTypeAutoCompleteByIndex(15, '9656589797');

    await base.threadone();
    await base.NextButton();
    await base.thread();
    await base.threadone();
    await base.Texthome('Assign to TSO');
    // await base.threadhalf();
    // await base.radiobutton(1);
    // await base.threadhalf();
    // await base.radiobutton(3);
    // await base.threadhalf();
    // await base.radiobutton(5);
    await base.threadone();
    await base.typing('Testing - Assign to TSO');
    await base.threadone();
    await base.NextButton();
    await base.thread();

    testSteps.push({ title: 'Logout - BranchTeam', desc: 'Logged out from BranchTeam account', status: 'PASSED' });
    await base.performLogout();
    await base.threadone();

    testSteps.push({ title: 'Login - TSO_KBZPay - Marked for Correction', desc: 'Logged in as TSO, selected Phone Change Request queue, pulled, tab navigation, Marked for Correction, Next', status: 'PASSED' });
    await base.performLogin('TSO_KBZPay@gmail.com', 'i00TLMvg~OWa3wW@xCE7');
    await base.thread();
    await base.textpath('Select');
    await base.threadone();
    await base.page.evaluate(() => {
      const xpath = "(//*[contains(text(),'Phone Change Request + Device Change Request')])";
      const el = document.evaluate(xpath, document, null, XPathResult.FIRST_ORDERED_NODE_TYPE, null).singleNodeValue;
      if (el) el.scrollIntoView({ block: 'center', behavior: 'smooth' });
    });
    await base.page.waitForTimeout(1000);
    await base.page.evaluate(() => {
      const xpath = "(//*[contains(text(),'Phone Change Request + Device Change Request')])";
      const el = document.evaluate(xpath, document, null, XPathResult.FIRST_ORDERED_NODE_TYPE, null).singleNodeValue;
      if (el) el.click();
    });
    await base.threadone();
    await base.textpath('Pull');
    await base.threadone();
    await base.tabNavigation(50);
        await base.tabNavigation(50);
    await base.threadhalf();

    await base.Texthome('Mark for Correction');
    await base.threadone();
    await base.typing('Testing - Mark for correction');
    await base.threadhalf();
    await base.NextButton();
    await base.thread();

    testSteps.push({ title: 'Logout - TSO', desc: 'Logged out from TSO account', status: 'PASSED' });
    await base.performLogout();
    await base.threadone();

    testSteps.push({ title: 'Login - BranchTeam - Application Corrected', desc: 'Logged in, tab navigation, Application Corrected: updated NRC, doc, phone, balance, Next', status: 'PASSED' });
    await base.performLogin('BranchTeam_KBZPay@gmail.com', '98DjpLo4WVsdI5HILPVI');
    await base.thread();
    await base.tabNavigation(50);
    await base.Texthome('Application Corrected');
    await base.threadhalf();
const uniqueValue2 = 'S5DS6D86_' + Date.now();

await base.inputareasindex(5, uniqueValue2);
    await base.threadhalf();

// e.g., 493099    await base.threadone();
    await base.page.waitForTimeout(1000);
    await base.uploadFile("xpath=(//*[@autocomplete='off'])[9]", "C:\\Users\\jainu\\Downloads\\Testpdf123.pdf");
    await base.threadhalf();
    await base.clearAndTypeAutoCompleteByIndex(12, 'S6D5S6D500');
    await base.threadhalf();
    await base.clearAndTypeAutoCompleteByIndex(13, '9898989898');
    await base.threadhalf();
    await base.NextButton();
    await base.threadone();
        await base.threadone();

    testSteps.push({ title: 'Logout - BranchTeam', desc: 'Logged out from BranchTeam account', status: 'PASSED' });
    await base.performLogout();
    await base.threadone();

    testSteps.push({ title: 'Login - TSO_KBZPay - Need more info', desc: 'Logged in as TSO, tab navigation, three dot, Need more info, Next', status: 'PASSED' });
    await base.performLogin('TSO_KBZPay@gmail.com', 'i00TLMvg~OWa3wW@xCE7');
    await base.thread();
    await base.threadone();
    await base.tabNavigation(50);
        await base.threadone();

    await base.threedott2();
    await base.threadone();
    await base.Texthome('Need more info');
    await base.threadhalf();
    await base.typing('Testing - Need more info');
    await base.threadhalf();
    await base.NextButton();
    await base.thread();

    testSteps.push({ title: 'Logout - TSO', desc: 'Logged out from TSO account', status: 'PASSED' });
    await base.performLogout();
    await base.threadone();

    testSteps.push({ title: 'Login - closeloopteam - Update', desc: 'Logged in as closeloopteam, tab navigation, Update: uploaded doc, remarks, Next', status: 'PASSED' });
    await base.performLogin('closeloopteam@gmail.com', 'Nw5ZQMJNx9uN85AJb0n0');
    await base.thread();
    await base.tabNavigation(50);
    await base.Texthome('Update');
    await base.threadhalf();
    await base.uploadFile("xpath=(//*[@autocomplete='off'])[1]", "C:\\Users\\jainu\\Downloads\\Testpdf123.pdf");
    await base.inputareasindex(2, 'Testing - Update');
    await base.threadhalf();
    await base.NextButton();
    await base.thread();

    testSteps.push({ title: 'Logout - closeloopteam', desc: 'Logged out from closeloopteam account', status: 'PASSED' });
    await base.performLogout();
    await base.threadone();

    testSteps.push({ title: 'Login - TSO_KBZPay - Resolve', desc: 'Logged in as TSO, selected queue, pulled, tab navigation, Resolve with remarks, Next', status: 'PASSED' });
    await base.performLogin('TSO_KBZPay@gmail.com', 'i00TLMvg~OWa3wW@xCE7');
    await base.thread();
    await base.textpath('Select');
    await base.threadone();
    // await base.page.evaluate(() => {
    //   const xpath = "(//*[contains(text(),'Phone Change Request')])[2]";
    //   const el = document.evaluate(xpath, document, null, XPathResult.FIRST_ORDERED_NODE_TYPE, null).singleNodeValue;
    //   if (el) el.scrollIntoView({ block: 'center', behavior: 'smooth' });
    // });
    // await base.page.waitForTimeout(1000);
    // await base.page.evaluate(() => {
    //   const xpath = "(//*[contains(text(),'Phone Change Request')])[2]";
    //   const el = document.evaluate(xpath, document, null, XPathResult.FIRST_ORDERED_NODE_TYPE, null).singleNodeValue;
    //   if (el) el.click();
    // });
    await base.threadone();
    await base.textpath('Pull');
    await base.threadone();
    await base.tabNavigation(50);
        await base.threadone();

    await base.Texthome('Resolve');
    await base.threadhalf();
    await base.threadhalf();
    await base.typing('Testing - Resolve');
    await base.threadhalf();
    await base.NextButton();
    await base.thread();
    await base.performLogout();
    await base.threadone();

    testSteps.push({ title: 'Login - closeloopteam - Close', desc: 'Logged in as closeloopteam, tab navigation, Close: remarks, Next', status: 'PASSED' });
    await base.performLogin('closeloopteam@gmail.com', 'Nw5ZQMJNx9uN85AJb0n0');
    await base.thread();
    await base.tabNavigation(50);

        await base.threadhalf();

    await base.Texthome('Close');
    await base.threadhalf();
    await base.threadhalf();
    await base.typing('Testing - Close');
    await base.threadhalf();
    await base.NextButton();

    console.log('✅ Phone-Change-Request-flow completed successfully!');

  } catch (error) {
    console.error('TEST_FAILED:', error.message);
    status = 'FAILED';
    errorDetails = error.stack;
    if (testSteps.length > 0) testSteps[testSteps.length - 1].status = 'FAILED';
    try { await base.screenCapture('fatal_error_phone_change_request_flow'); } catch (e) {}
  } finally {
    // Browser stays open (pass or fail)
    const endTime = Date.now();
    generateKYCReport('kbz_Phone-Change-Request-flow', status, startTime, endTime, testSteps, errorDetails);
  }
})();
