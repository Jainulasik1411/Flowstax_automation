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
    await base.urlLaunch('https://staging.flow.stax.run/#/login');
    await base.maximize();

    await base.wait(2);
    await base.thread();

    await base.performLogin('branch_COPS_stag@gmail.com', 'olvH~jMjqdmX-lYdecx3');

    await base.thread();
    //await base.tabNavigation(35);

    await base.page.click("xpath=//*[text()='Add New']");
    await base.thread();

    await base.page.keyboard.press('Control+Minus');
    await base.page.keyboard.press('Control+Minus');

    await base.PleaseSelect();
    await base.threadhalf();
    await base.textpath('Account Unlock - Paygilant');
    await base.threadone();
        await base.threadhalf();

    await base.inputareasindex(1, '002244556');
    await base.threadhalf();

    await base.inputareasindex(2, 'Cus name is Flow7');
    await base.threadhalf();


        await base.inputareasindex(3, 'LoginnameisAccountunlock');

    await base.threadhalf();

        await base.radiobutton(1);

        await base.threadhalf();


        await base.inputareasindex(4, 'Test@gmail.com');

    
        await base.threadhalf();


    await base.inputareasindex(5, '9898989898');
    await base.threadhalf();


    await base.radiobutton(5);
    await base.threadone();

    await base.inputareasindex(6, 'RTY9E8W6');
    await base.threadhalf();

    await base.uploadFile("xpath=(//*[@autocomplete='off'])[7]", "C:\\Users\\jainu\\Downloads\\test.png");
    await base.threadhalf();

    await base.uploadFile("xpath=(//*[@autocomplete='off'])[8]", "C:\\Users\\jainu\\Downloads\\test.png");
    await base.threadhalf();

    await base.uploadFile("xpath=(//*[@autocomplete='off'])[9]", "C:\\Users\\jainu\\Downloads\\Testpdf123.pdf");
    await base.threadone();


    await base.radiobutton(7);
    await base.threadhalf();

    await base.radiobutton(9);
    await base.threadhalf();

    await base.radiobutton(11);
    await base.threadhalf();

    await base.radiobutton(13);
    await base.threadhalf();

    await base.radiobutton(15);
    await base.threadone();

    await base.clearAndTypeAutoCompleteByIndex(6, 'SD4SD7788');
    await base.threadhalf();

    await base.radiobutton(17);

        await base.threadhalf();

        await base.uploadFile("xpath=(//*[@autocomplete='off'])[10]", "C:\\Users\\jainu\\Downloads\\Testpdf123.pdf");
        await base.threadhalf();

            await base.inputareasindex(11, 'Nikon95');



    // await base.clickCheckboxByIndex(1);
    // await base.clickCheckboxByIndex(2);
    // await base.clickCheckboxByIndex(3);
    // await base.threadone();

    await base.NextButton();
    await base.thread();

    await base.tabNavigation(35);

    await base.EyeButton();
    await base.threadone();

    await base.textpath('History');
    await base.threadone();

    await base.EditButton();
    await base.threadone();

    await base.clearAndTypeAutoCompleteByIndex(1, '678656565');
    await base.threadone();

    await base.clearAndTypeAutoCompleteByIndex(4, 'Test123@gmail.com');
    await base.thread();

    await base.radiobutton(2);

    await base.threadone();

    // await base.clickCheckboxByIndex(4);
    // await base.threadhalf();

    // await base.clickCheckboxByIndex(5);
    // await base.thread();

    //await base.clickCheckboxByIndex(6);

    await base.NextButton();
    await base.thread();

    await base.textpath('History');
    await base.threadone();

    await base.performLogout();
    await base.threadone();

    await base.performLogin('fmu1_cops@gmail.com', 'FPsvBbB6!!3Cfobbq$9E');
    await base.thread();

    await base.TabIndex(9);


    await base.tabNavigation(35);

    await base.Texthome('Start Action');
    await base.threadhalf();

    await base.typing('Testing - Start action');

    await base.NextButton();
    await base.thread();

    await base.tabNavigation(35);


    await base.Texthome('Update');
    await base.threadhalf();

    await base.typing('Testing - Update');
    await base.threadhalf();

    await base.NextButton();
    await base.thread();

    await base.performLogout();
    await base.threadone();

    await base.performLogin('CIF1_COPS_Stagi@gmail.com', 'kPI!~KsWwyh62TZD$ehN');
    await base.thread();

    
    await base.textpath('Select');
    await base.threadone();

    await base.TabIndex(4);

    await base.threadhalf();

        await base.textpath('Pull');

            await base.threadhalf();


        await base.tabNavigation(35);

    
    await base.textpath('Unlock User');
            await base.threadhalf();


        await base.typing('Testing - Unloack user');

                    await base.threadhalf();

            await base.NextButton();



    await base.thread();

    
    await base.performLogout();

        await base.thread();



    await base.performLogin('branch_COPS_stag@gmail.com', 'olvH~jMjqdmX-lYdecx3');
    await base.thread();
    await base.tabNavigation(35);

  
    console.log('✅ Account-Flow1 completed successfully!');

  } catch (error) {
    console.error('TEST_FAILED:', error.message);
    status = 'FAILED';
    errorDetails = error.stack;
    try {
      await base.screenCapture('fatal_error_imbanking_flow1');
    } catch (e) {}
  } finally {
    // Browser stays open (pass or fail)
    const endTime = Date.now();
    generateKYCReport('centralops_imBanking-Flow1', status, startTime, endTime, [], errorDetails);
  }
})();


