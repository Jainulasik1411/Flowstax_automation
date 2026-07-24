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
    await base.thread();

    testSteps.push({ title: 'Login - BranchTeam_KBZPay', desc: 'Logged in as BranchTeam_KBZPay@gmail.com, navigated to KBZPay Service Operations', status: 'PASSED' });
    await base.page.click("xpath=//*[@aria-label='Enter registered email']");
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
    await base.page.click("xpath=//*[text()='KBZPay Service Operations']");
    await base.thread();
    await base.page.waitForTimeout(2000);

    testSteps.push({ title: 'Add New - Pin Reset Request + Device Change Request', desc: 'Clicked Add New, filled phone: 98765432, date, name, docs, Branch 6/BAPANA/Y, address, salary, NRC, reason, model', status: 'PASSED' });
    await base.clickAddNew();
    await base.threadhalf();
    await base.page.keyboard.press('Control+Minus');
    await base.page.keyboard.press('Control+Minus');
    await base.threadhalf();
    await base.PleaseSelect();
    await base.page.waitForTimeout(1000);
    await base.page.evaluate(() => {
      const element = Array.from(document.querySelectorAll('flt-semantics')).find(el => el.textContent.trim() === 'Pin Reset Request + Device Change Request');
      if (element) { element.scrollIntoView({ block: 'center' }); element.click(); }
    });
    await base.page.waitForTimeout(1000);
    await base.inputareasindex(1, '98765432');
    await base.threadhalf();
    await base.page.click("xpath=(//*[@aria-label='YYYY-MM-DD'])[1]");
    await base.threadhalf();
    await base.DateclickOk(6);
    await base.threadhalf();
    await base.inputareasindex(2, 'Customer Pin Reset Device');
   // await base.threadhalf();
   // await base.uploadFile("xpath=(//*[@autocomplete='off'])[4]", "C:\\Users\\jainu\\Downloads\\Testpdf123.pdf");
    //await base.threadone();
        await base.threadone();

    await base.radiobutton(1);
    await base.thread();
    await base.clickRoleButtonByIndex(3);
    await base.threadhalf();
    await base.textpath('6');
    await base.threadhalf();
    await base.clickRoleButtonByIndex(4);
    await base.threadhalf();
    await base.textpath('BAPANA');
    await base.threadhalf();
    await base.clickRoleButtonByIndex(5);
    await base.threadhalf();
    await base.textpath('Y');
    await base.threadone();

const unique6Digit = Math.floor(100000 + Math.random() * 900000).toString();

await base.inputareasindex(3, unique6Digit);
    await base.threadhalf();

    await base.uploadFile("xpath=(//*[@autocomplete='off'])[4]", "C:\\Users\\jainu\\Downloads\\Testpdf123.pdf");
    await base.threadhalf();
    await base.uploadFile("xpath=(//*[@autocomplete='off'])[5]", "C:\\Users\\jainu\\Downloads\\Testpdf123.pdf");
    await base.threadhalf();
    await base.inputareasindex(7, '5/42,Canada ');
    await base.threadhalf();
        await base.uploadFile("xpath=(//*[@autocomplete='off'])[8]", "C:\\Users\\jainu\\Downloads\\Testpdf123.pdf");

    await base.threadhalf();
    await base.inputareasindex(9, '92000');
    await base.threadhalf();
        await base.inputareasindex(10, 'william');
    await base.threadhalf();

    await base.inputareasindex(11, '98765432');
    await base.threadhalf();
    await base.inputareasindex(12, 'NIL');
    await base.threadone();
    await base.uploadFile("xpath=(//*[@autocomplete='off'])[11]", "C:\\Users\\jainu\\Downloads\\test.png");
    await base.threadhalf();
    await base.inputareasindex(14, 'No due');
    await base.threadhalf();
        await base.threadhalf();

    await base.inputareasindex(15, 'No error');
    await base.threadhalf();
    await base.clickAutoCompleteByIndex(16);
    await base.threadhalf();
    await base.textpath('OK');
    await base.threadhalf();
    await base.textpath('OK');
    await base.threadhalf();
    await base.uploadFile("xpath=(//*[@autocomplete='off'])[18]", "C:\\Users\\jainu\\Downloads\\test.png");
    await base.threadhalf();
    await base.inputareasindex(19, 'MODEL965');
    await base.threadhalf();
    await base.inputareasindex(20, '9896865565');
    await base.NextButton();
    await base.thread();

    testSteps.push({ title: 'Eye Icon - History - Edit - Assign to TSO', desc: 'Tab navigation, Eye, History, Edit: updated name/date/salary/phone, Next, Details, Back, Assign to TSO, Next', status: 'PASSED' });
    await base.tabNavigation1();
    await base.EyeButton();
    await base.threadone();
    await base.textpath('History');
    await base.threadhalf();
    await base.EditButton();
    await base.threadone();
    await base.clearAndTypeAutoCompleteByIndex(2, 'Flow 6 - Kbz ');
    await base.threadhalf();
        await base.threadhalf();

    await base.clearAndTypeAutoCompleteByIndex(3, '658902');
    await base.threadhalf();
    //await base.DateclickOk(6);
    await base.threadone();
    await base.clearAndTypeAutoCompleteByIndex(9, '75000');
    await base.threadhalf();
    await base.clearAndTypeAutoCompleteByIndex(10, '95656565');
    await base.threadhalf();
    await base.NextButton();
    await base.threadone();
    await base.textpath('History');
    await base.threadhalf();
    await base.textpath('Details');
   // await base.threadone();
   // await base.backbutton();
    await base.thread();
   // await base.tabNavigation1();
    await base.Texthome('Assign to TSO');
    await base.threadhalf();
    await base.typing('Testing - Assign to Tso');
    await base.threadhalf();
    await base.NextButton();
    await base.thread();

    testSteps.push({ title: 'Logout - BranchTeam', desc: 'Logged out from BranchTeam account', status: 'PASSED' });
    await base.performLogout();
    await base.threadone();

    testSteps.push({ title: 'Login - TSO_KBZPay - Resolve', desc: 'Logged in as TSO, selected queue, pulled, tab navigation, Resolve with remarks, Next', status: 'PASSED' });
    await base.performLogin('TSO_KBZPay@gmail.com', 'i00TLMvg~OWa3wW@xCE7');
    await base.thread();
    await base.thread();
    await base.textpath('Select');
    await base.threadone();
    await base.page.evaluate(() => {
      const xpath = "(//*[contains(text(),'Pin Reset Request + Device Change Request')])[1]";
      const el = document.evaluate(xpath, document, null, XPathResult.FIRST_ORDERED_NODE_TYPE, null).singleNodeValue;
      if (el) el.scrollIntoView({ block: 'center', behavior: 'smooth' });
    });
    await base.page.waitForTimeout(1000);
    await base.page.evaluate(() => {
      const xpath = "(//*[contains(text(),'Pin Reset Request + Device Change Request')])[1]";
      const el = document.evaluate(xpath, document, null, XPathResult.FIRST_ORDERED_NODE_TYPE, null).singleNodeValue;
      if (el) el.click();
    });
    await base.threadhalf();
    await base.textpath('Pull');
    await base.threadone();
    await base.tabNavigation1();
    await base.threadhalf();
    await base.Texthome('Resolve');
    await base.threadone();
    await base.typing('Testing - Resolve');
    await base.NextButton();
    await base.thread();

    testSteps.push({ title: 'Logout - TSO', desc: 'Logged out from TSO account', status: 'PASSED' });
    await base.performLogout();
    await base.threadone();

    testSteps.push({ title: 'Login - closeloopteam - Close', desc: 'Logged in as closeloopteam, tab navigation, Close with remarks, Next', status: 'PASSED' });
    await base.performLogin('closeloopteam@gmail.com', 'Nw5ZQMJNx9uN85AJb0n0');
    await base.thread();
    await base.tabNavigation1();
    await base.Texthome('Close');
    await base.threadhalf();
    await base.typing('Testing - Close');
    await base.threadhalf();
    await base.NextButton();
    await base.page.pause();

    console.log('✅ Pin+Device_Branch-flow completed successfully!');

  } catch (error) {
    console.error('TEST_FAILED:', error.message);
    status = 'FAILED';
    errorDetails = error.stack;
    if (testSteps.length > 0) testSteps[testSteps.length - 1].status = 'FAILED';
    try { await base.screenCapture('fatal_error_pin_device_branch_flow'); } catch (e) {}
  } finally {
    // Browser stays open (pass or fail)
    const endTime = Date.now();
    generateKYCReport('kbz_Pin+Device_Branch-flow', status, startTime, endTime, testSteps, errorDetails);
  }
})();
