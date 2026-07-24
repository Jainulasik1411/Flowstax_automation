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

    testSteps.push({ title: 'Add New - Unfreeze Balance Status', desc: 'Clicked Add New, selected Unfreeze Balance Status, filled phone: 9256665111, date, name, docs, Branch 6/BAPANA/Y, address, salary, NRC, reason', status: 'PASSED' });
    await base.clickAddNew();
    await base.threadhalf();
    await base.page.keyboard.press('Control+Minus');
    await base.page.keyboard.press('Control+Minus');
    await base.threadhalf();
    await base.PleaseSelect();
    await base.threadhalf();
    await base.textpath('Unfreeze Balance Status');
    await base.threadone();
    await base.inputareasindex(1, '9256665111');
    await base.threadhalf();
    await base.page.click("xpath=(//*[@aria-label='YYYY-MM-DD'])[1]");
    await base.page.waitForTimeout(1000);
    await base.page.click("xpath=(//*[@role='button'])[26]");
    await base.page.waitForTimeout(500);
    await base.page.click("xpath=//*[text()='OK']");
    await base.page.waitForTimeout(1000);
    await base.page.evaluate(() => window.scrollBy(0, 200));
    await base.threadhalf();
    await base.inputareasindex(2, 'Cus name is Unfreeze');
    await base.threadhalf();
   // await base.uploadFile("xpath=(//*[@autocomplete='off'])[4]", "C:\\Users\\jainu\\Downloads\\Testpdf123.pdf");
    await base.threadone();
    await base.radiobutton(1);
    await base.threadone();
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
const uniqueValue = Math.floor(100000 + Math.random() * 900000).toString();

await base.inputareasindex(3, uniqueValue);
    await base.threadhalf();
    await base.page.waitForTimeout(2000);
    await base.uploadFile("xpath=(//*[@autocomplete='off'])[4]", "C:\\Users\\jainu\\Downloads\\Testpdf123.pdf");
    await base.threadone();
    await base.page.waitForTimeout(2000);
    await base.uploadFile("xpath=(//*[@autocomplete='off'])[5]", "C:\\Users\\jainu\\Downloads\\Testpdf123.pdf");
    await base.threadhalf();
        await base.inputareasindex(6, '95656565');

        await base.inputareasindex(7, 'No reason');
    await base.threadhalf();
    await base.threadhalf();

    await base.inputareasindex(9, '2/96,Australia ');
    await base.threadhalf();
        await base.uploadFile("xpath=(//*[@autocomplete='off'])[10]", "C:\\Users\\jainu\\Downloads\\Testpdf123.pdf");
    await base.threadhalf();
    await base.threadhalf();

    await base.inputareasindex(12, 'John');
    await base.threadhalf();
    await base.inputareasindex(11, '85000');
    await base.threadhalf();
    await base.uploadFile("xpath=(//*[@autocomplete='off'])[13]", "C:\\Users\\jainu\\Downloads\\Testpdf123.pdf");
    await base.threadhalf();
    await base.uploadFile("xpath=(//*[@autocomplete='off'])[14]", "C:\\Users\\jainu\\Downloads\\Testpdf123.pdf");
    await base.threadhalf();


    await base.inputareasindex(15, 'SD54S5D45S4D');
    await base.threadhalf();
    await base.inputareasindex(16, 'OLDDJ65S6D5');
    await base.threadhalf();
    await base.page.click("xpath=(//*[@autocomplete='off'])[17]");
    await base.threadhalf();
    await base.textpath('OK');
    await base.threadhalf();
    await base.textpath('OK');
    await base.threadhalf();
    await base.inputareasindex(19, '95656565');
    await base.threadhalf();
   // await base.inputareasindex(19, 'No reason as of now');
    await base.threadhalf();
    await base.page.evaluate(() => window.scrollBy(0, 300));
    await base.threadone();
    await base.page.evaluate(() => {
      const nextButton = document.evaluate("(//*[text()='Next'])[1]", document, null, XPathResult.FIRST_ORDERED_NODE_TYPE, null).singleNodeValue;
      if (nextButton) nextButton.click();
    });
    await base.threadone();

    testSteps.push({ title: 'Eye Icon - History - Edit - Assign to TSO', desc: 'Tab navigation, Eye, History, Edit: updated name/date/salary/phone, Next, Details, Back, Assign to TSO: radio buttons 1/3/5, Next', status: 'PASSED' });
    await base.tabNavigation1();
    await base.EyeButton();
    await base.threadone();
    await base.textpath('History');
    await base.threadhalf();
    await base.EditButton();
    await base.threadone();
    await base.clearAndTypeAutoCompleteByIndex(2, 'Flow 6 - Kbz ');
    await base.threadhalf();
    await base.clickAutoCompleteByIndex(8);
    await base.threadhalf();
    await base.DateclickOk(25);
    await base.threadone();
    await base.clearAndTypeAutoCompleteByIndex(11, '50000');
    await base.threadhalf();
    await base.clearAndTypeAutoCompleteByIndex(6, '9786546556');
    await base.threadhalf();
    await base.inputareasindex(19, '9956565555');
    await base.NextButton();
    await base.threadone();
    await base.textpath('History');
    await base.threadhalf();
    await base.textpath('Details');
    await base.threadone();
   // await base.backbutton();
    await base.threadone();
   // await base.tabNavigation1();
    await base.Texthome('Assign to TSO');
    await base.threadhalf();
    await base.radiobutton(1);
    await base.threadhalf();
    await base.radiobutton(3);
    await base.threadhalf();
    await base.radiobutton(5);
    await base.threadhalf();
    await base.NextButton();
    await base.thread();

    testSteps.push({ title: 'Logout - BranchTeam', desc: 'Logged out from BranchTeam account', status: 'PASSED' });
    await base.performLogout();
    await base.threadone();

    testSteps.push({ title: 'Login - TSO_KBZPay - Deny', desc: 'Logged in as TSO, selected queue TabIndex(3), pulled, tab navigation, three dot, Deny with remarks, Next', status: 'PASSED' });
    await base.performLogin('TSO_KBZPay@gmail.com', 'i00TLMvg~OWa3wW@xCE7');
    await base.textpath('Select');
    await base.threadone();
    await base.TabIndex(3);
    await base.threadhalf();
    await base.textpath('Pull');
    await base.threadone();
    await base.tabNavigation1();
    await base.threedott2();
    await base.threadhalf();
    await base.Texthome('Deny');
    await base.threadone();
    await base.typing('Testing - Deny');
    await base.NextButton();
    await base.thread();

    testSteps.push({ title: 'Logout - TSO', desc: 'Logged out from TSO account', status: 'PASSED' });
    await base.performLogout();
    await base.threadone();

    testSteps.push({ title: 'Login - BranchTeam - Final Check', desc: 'Logged in as BranchTeam, tab navigation to verify final state', status: 'PASSED' });
    await base.performLogin('BranchTeam_KBZPay@gmail.com', '98DjpLo4WVsdI5HILPVI');
    await base.tabNavigation1();
    await base.page.pause();

    console.log('✅ Unfreeze_Branch-flow completed successfully!');

  } catch (error) {
    console.error('TEST_FAILED:', error.message);
    status = 'FAILED';
    errorDetails = error.stack;
    if (testSteps.length > 0) testSteps[testSteps.length - 1].status = 'FAILED';
    try { await base.screenCapture('fatal_error_unfreeze_branch_flow'); } catch (e) {}
  } finally {
    // Browser stays open (pass or fail)
    const endTime = Date.now();
    generateKYCReport('kbz_Unfreeze_Branch-flow', status, startTime, endTime, testSteps, errorDetails);
  }
})();
