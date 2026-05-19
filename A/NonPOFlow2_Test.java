@Test
private void launchBrowser_NonPOFlow2() throws IOException, AWTException, InterruptedException {

	browserLaunch("chrome");
	urlLaunch("https://staging.flow.stax.run/#/login");
	maximize();

	waits(5000);

	// ======================== LOGIN - BRANCH USER ========================
	WebElement user = driver.findElement(By.xpath("//*[@aria-label='Enter registered email']"));
	wait(10);
	user.click();
	Thread.sleep(1000);
	user.sendKeys("branch_npo@gmail.com");

	wait(50);

	try {
		java.awt.Robot r = new java.awt.Robot();
		for (int i = 0; i < 1; i++) {
			r.keyPress(KeyEvent.VK_TAB);
			Thread.sleep(200);
		}
	} catch (Exception e) {
		e.printStackTrace();
	}

	wait(50);
	WebElement pass = driver.findElement(By.xpath("//flt-semantics[@aria-label='Enter Password']//input[@data-semantics-role='text-field']"));
	try {
		pass.sendKeys("P$2EorwK5cyc@Ar-8NOT");
	} catch (StaleElementReferenceException e) {
	}

	wait(100);

	WebElement loginbutn = driver.findElement(By.xpath("//*[text()='Login']"));
	wait(10);
	buttonClick(loginbutn);

	thread();

	// ======================== ADD NEW REQUEST ========================
	waitWithTimeout(driver, 30);
	thread();

	driver.findElement(By.xpath("//*[text()='Add New']")).click();
	thread();

	// Zoom out for better view
	java.awt.Robot robot = new java.awt.Robot();
	for (int i = 0; i < 2; i++) {
		robot.keyPress(KeyEvent.VK_CONTROL);
		robot.keyPress(KeyEvent.VK_MINUS);
		robot.keyRelease(KeyEvent.VK_MINUS);
		robot.keyRelease(KeyEvent.VK_CONTROL);
		Thread.sleep(500);
	}

	// Select Request Type
	WebElement requestType = driver.findElement(By.xpath("//*[text()='Please select']"));
	jsclick(driver, requestType);
	wait(500);

	driver.findElement(By.xpath("//*[text()='Petty Cash']")).click();
	wait(1000);

	// ======================== FILL BASIC DETAILS ========================
	// Invoice Number
	WebElement invoiceField = driver.findElement(By.xpath("(//*[@autocomplete='off'])[1]"));
	jsclick(driver, invoiceField);
	Actions actions = new Actions(driver);
	actions.moveToElement(invoiceField).click().perform();
	wait(1000);

	String timestamp = new SimpleDateFormat("MMddHHmmss").format(new Date());
	String invoiceNumber = "NPO" + timestamp;
	invoiceField.sendKeys(invoiceNumber);
	thread();

	// Invoice Date
	driver.findElement(By.xpath("(//*[@autocomplete='off'])[2]")).click();
	wait(1000);

	driver.findElement(By.xpath("(//*[@role='button'])[5]")).click();
	wait(500);

	driver.findElement(By.xpath("//*[text()='OK']")).click();
	wait(500);

	// ======================== VENDOR SELECTION ========================
	driver.findElement(By.xpath("(//*[@role='button'])[1]")).click();
	wait(500);

	driver.findElement(By.xpath("//*[text()='Vendor Id']")).click();
	wait(500);

	WebElement vendorSearch = driver.findElement(By.xpath("//*[@aria-label='Search for Vendor Id']"));
	actions.moveToElement(vendorSearch).click().perform();
	wait(1000);

	vendorSearch.sendKeys("1");
	thread();

	driver.findElement(By.xpath("//span[contains(text(), '100000') and contains(text(), 'A.MGR Co. Pte Ltd')]")).click();
	thread();

	waitWithTimeout(driver, 20);

	// ======================== CURRENCY SELECTION ========================
	driver.findElement(By.xpath("//*[text()='Please select']")).click();
	wait(500);

	WebElement currency = driver.findElement(By.xpath("//*[text()='USD']"));
	jsclick(driver, currency);
	wait(500);
	thread();

	// ======================== LINE ITEM 1 ========================
	// Description
	driver.findElement(By.xpath("(//*[@autocomplete='off'])[6]")).sendKeys("Office Supplies - Stationery");
	wait(1200);

	// Quantity
	WebElement quantity = driver.findElement(By.xpath("(//*[@autocomplete='off'])[11]"));
	buttonClick(quantity);
	wait(2000);
	sendText(quantity, "500.50");
	wait(2000);

	// Unit Price
	WebElement price = driver.findElement(By.xpath("(//*[@autocomplete='off'])[10]"));
	buttonClick(price);
	wait(2000);
	sendText(price, "250.75");
	thread();

	// Cost Center
	driver.findElement(By.xpath("(//*[@autocomplete='off'])[6]/following::*")).click();
	wait(500);

	driver.findElement(By.xpath("//*[text()='ATM - NCR']")).click();
	wait(2000);

	// GL Account
	WebElement glAccount = driver.findElement(By.xpath("(//*[@autocomplete='off'])[6]/following::flt-semantics[starts-with(@id,'flt-semantic-node-')][5]"));
	jsclick(driver, glAccount);
	wait(2000);

	WebElement glCode = driver.findElement(By.xpath("//*[text()='1B00300003']"));
	jsclick(driver, glCode);
	thread();

	waitWithTimeout(driver, 20);

	// Tax Code
	WebElement taxButton = driver.findElement(By.xpath("((//*[@autocomplete='off'])[11]/following::flt-semantics[@role='button'])[1]"));
	jsclick(driver, taxButton);
	thread();

	waitWithTimeout(driver, 10);

	WebElement taxCode = driver.findElement(By.xpath("//*[text()='The field is required']"));
	jsclick(driver, taxCode);
	Thread.sleep(1000);

	driver.findElement(By.xpath("//*[text()='5']")).click();
	waitWithTimeout(driver, 20);

	// ======================== FILE UPLOADS ========================
	driver.findElement(By.xpath("(//*[@data-semantics-role='text-field'])[32]")).click();
	Thread.sleep(1000);

	// Upload Image
	java.awt.Robot r11 = new java.awt.Robot();
	r11.setAutoDelay(800);

	StringSelection file11 = new StringSelection("C:\\Users\\jainu\\Downloads\\Test2.png");
	Toolkit.getDefaultToolkit().getSystemClipboard().setContents(file11, null);

	r11.keyPress(KeyEvent.VK_CONTROL);
	r11.keyPress(KeyEvent.VK_V);
	Thread.sleep(500);
	r11.keyPress(KeyEvent.VK_ENTER);
	thread();

	// Upload PDF
	driver.findElement(By.xpath("(//*[@data-semantics-role='text-field'])[32]")).click();
	Thread.sleep(1000);

	java.awt.Robot r111 = new java.awt.Robot();
	r111.setAutoDelay(800);

	StringSelection file111 = new StringSelection("C:\\Users\\jainu\\Downloads\\Testpdf123.pdf");
	Toolkit.getDefaultToolkit().getSystemClipboard().setContents(file111, null);

	r111.keyPress(KeyEvent.VK_CONTROL);
	r111.keyPress(KeyEvent.VK_V);
	Thread.sleep(500);
	r111.keyPress(KeyEvent.VK_ENTER);
	thread();

	// ======================== PROCEED TO NEXT STEP ========================
	driver.findElement(By.xpath("//*[text()='Next']")).click();
	thread();
	thread();

	waitWithTimeout(driver, 20);

	// ======================== VIEW FLOW & EYE ICON ========================
	Actions actionsjh = new Actions(driver);

	for (int i = 0; i < 30; i++) {
		actionsjh.sendKeys(Keys.TAB).perform();
		Thread.sleep(100);
	}

	tabb();
	Eyeicon();

	Thread.sleep(1500);

	// View Flow
	driver.findElement(By.xpath("//*[text()='View Flow']")).click();
	thread();
	thread();

	driver.findElement(By.xpath("//*[@role='button']")).click();
	thread();

	// ======================== SUBMIT REQUEST ========================
	waitWithTimeout(driver, 20);

	driver.findElement(By.xpath("(//*[text()='Submit'])[1]")).click();
	waitWithTimeout(driver, 20);
	threadhalf();

	// ======================== ADD ANOTHER LINE ITEM ========================
	// Update Invoice Number
	WebElement invoiceField1 = driver.findElement(By.xpath("(//*[@autocomplete='off'])[1]"));
	((JavascriptExecutor) driver).executeScript("arguments[0].scrollIntoView({block:'center'});", invoiceField1);
	((JavascriptExecutor) driver).executeScript("arguments[0].click();", invoiceField1);

	invoiceField1.sendKeys(Keys.CONTROL + "a");
	invoiceField1.sendKeys(Keys.BACK_SPACE);

	String timestamp1 = new SimpleDateFormat("MMddHHmmss").format(new Date());
	String invoiceNumber1 = "NPO" + timestamp1;
	invoiceField1.sendKeys(invoiceNumber1);
	Thread.sleep(500);

	threadone();
	clearAndTypeAutoCompleteByIndex(6, "Office Equipment - Printer");

	// Add New Row
	driver.findElement(By.xpath("(//*[text()='Show menu'])[1]")).click();
	waitWithTimeout(driver, 20);

	driver.findElement(By.xpath("//*[text()='Add Row']")).click();
	thread();

	// Fill Second Line Item
	threadone();
	
	// Description for Line 2
	WebElement desc2 = driver.findElement(By.xpath("(//*[@autocomplete='off'])[12]"));
	jsclick(driver, desc2);
	desc2.sendKeys("Printer Toner Cartridges");
	wait(1000);

	// Quantity for Line 2
	WebElement qty2 = driver.findElement(By.xpath("(//*[@autocomplete='off'])[17]"));
	buttonClick(qty2);
	wait(1000);
	sendText(qty2, "150.00");
	wait(1000);

	// Price for Line 2
	WebElement price2 = driver.findElement(By.xpath("(//*[@autocomplete='off'])[16]"));
	buttonClick(price2);
	wait(1000);
	sendText(price2, "85.50");
	thread();

	// Cost Center for Line 2
	WebElement costCenter2 = driver.findElement(By.xpath("((//*[@autocomplete='off'])[12]/following::flt-semantics[@role='button'])[1]"));
	jsclick(driver, costCenter2);
	wait(1000);

	driver.findElement(By.xpath("//*[text()='ATM - NCR']")).click();
	wait(1500);

	// GL Account for Line 2
	WebElement gl2 = driver.findElement(By.xpath("((//*[@autocomplete='off'])[12]/following::flt-semantics[starts-with(@id,'flt-semantic-node-')])[5]"));
	jsclick(driver, gl2);
	wait(1500);

	driver.findElement(By.xpath("//*[text()='1B00300003']")).click();
	thread();

	// Tax Code for Line 2
	waitWithTimeout(driver, 15);
	WebElement tax2 = driver.findElement(By.xpath("((//*[@autocomplete='off'])[17]/following::flt-semantics[@role='button'])[1]"));
	jsclick(driver, tax2);
	thread();

	driver.findElement(By.xpath("(//*[text()='The field is required'])[2]")).click();
	Thread.sleep(800);

	driver.findElement(By.xpath("//*[text()='5']")).click();
	thread();

	// ======================== PROCEED TO NEXT ========================
	driver.findElement(By.xpath("//*[text()='Next']")).click();
	thread();
	thread();

	// ======================== WITHDRAW ACTION ========================
	for (int i = 0; i < 30; i++) {
		actionsjh.sendKeys(Keys.TAB).perform();
		Thread.sleep(100);
	}

	waitWithTimeout(driver, 20);

	driver.findElement(By.xpath("(//*[text()='Withdraw'])[1]")).click();
	driver.findElement(By.xpath("(//*[@autocomplete='off'])[1]")).sendKeys("Need to revise quantities");
	thread();

	driver.findElement(By.xpath("//*[text()='Next']")).click();
	thread();

	// ======================== VIEW FLOW AFTER WITHDRAW ========================
	for (int i = 0; i < 30; i++) {
		actionsjh.sendKeys(Keys.TAB).perform();
		Thread.sleep(100);
	}

	Eyeicon();
	Thread.sleep(1500);

	driver.findElement(By.xpath("//*[text()='View Flow']")).click();
	thread();
	thread();

	driver.findElement(By.xpath("//*[@role='button']")).click();
	thread();

	// ======================== EDIT AFTER WITHDRAW ========================
	Thread.sleep(1000);
	driver.findElement(By.xpath("//*[text()='Edit']")).click();
	waitWithTimeout(driver, 20);
	Thread.sleep(1000);

	// Update Quantity in Line 1
	WebElement quantity1 = driver.findElement(By.xpath("(//*[@autocomplete='off'])[11]"));
	buttonClick(quantity1);
	quantity1.click();
	quantity1.sendKeys(Keys.chord(Keys.CONTROL, "a"));
	quantity1.sendKeys("650.75");
	thread();

	// Update Quantity in Line 2
	WebElement quantity2 = driver.findElement(By.xpath("(//*[@autocomplete='off'])[17]"));
	buttonClick(quantity2);
	quantity2.click();
	quantity2.sendKeys(Keys.chord(Keys.CONTROL, "a"));
	quantity2.sendKeys("200.00");
	thread();

	driver.findElement(By.xpath("//*[text()='Next']")).click();
	thread();
	thread();

	// ======================== VIEW FLOW BEFORE RESUBMIT ========================
	driver.findElement(By.xpath("//*[text()='View Flow']")).click();
	thread();
	thread();

	driver.findElement(By.xpath("//*[@role='button']")).click();
	thread();
	thread();

	// ======================== RESUBMIT ========================
	driver.findElement(By.xpath("(//*[text()='Submit'])[1]")).click();
	Thread.sleep(5000);
	thread();

	driver.findElement(By.xpath("//*[text()='Next']")).click();
	thread();
	thread();

	// ======================== LOGOUT BRANCH USER ========================
	driver.findElement(By.xpath("(//*[@role='button'])[3]")).click();

	WebElement logbt = driver.findElement(By.xpath("//*[@role='group']"));
	JavascriptExecutor js = (JavascriptExecutor) driver;
	js.executeScript("arguments[0].click();", logbt);

	thread();
	driver.findElement(By.xpath("//*[text()='Logout']")).click();

	// ======================== LOGIN - FINANCE AUTHORIZER ========================
	thread();
	WebElement user1 = driver.findElement(By.xpath("(//*[@autocomplete='off'])[1]"));
	buttonClick(user1);
	wait(100);
	user1.sendKeys("finance_authorizer_npo@gmail.com");
	thread();

	Actions ac = new Actions(driver);
	for (int i = 0; i < 1; i++) {
		ac.sendKeys(Keys.TAB).perform();
	}

	wait(500);
	Thread.sleep(500);

	WebElement pass1 = driver.findElement(By.xpath("(//*[@autocomplete='off'])[2]"));
	try {
		pass1.sendKeys("bbJyL6et2OCjao4hy30B");
	} catch (StaleElementReferenceException e) {
	}

	wait(500);

	WebElement loginbutn1 = driver.findElement(By.xpath("//*[text()='Login']"));
	wait(100);
	buttonClick(loginbutn1);

	thread();
	thread();

	waitWithTimeout(driver, 20);

	for (int i = 0; i < 30; i++) {
		actionsjh.sendKeys(Keys.TAB).perform();
		Thread.sleep(100);
	}

	// ======================== APPROVE - FINANCE AUTHORIZER ========================
	driver.findElement(By.xpath("(//*[text()='Approve'])[1]")).click();
	wait(2000);
	Thread.sleep(1000);

	driver.findElement(By.xpath("//*[@autocomplete='off']")).sendKeys("Approved - Budget Allocated");
	wait(500);

	driver.findElement(By.xpath("//*[text()='Next']")).click();
	waitWithTimeout(driver, 20);

	thread();
	thread();

	// ======================== LOGOUT FINANCE AUTHORIZER ========================
	driver.findElement(By.xpath("(//*[@role='button'])[3]")).click();

	WebElement logbt1 = driver.findElement(By.xpath("//*[@role='group']"));
	js.executeScript("arguments[0].click();", logbt1);

	thread();
	driver.findElement(By.xpath("//*[text()='Logout']")).click();

	// ======================== LOGIN - DCFO ========================
	thread();
	WebElement user2 = driver.findElement(By.xpath("(//*[@autocomplete='off'])[1]"));
	buttonClick(user2);
	wait(100);
	user2.sendKeys("dcfo_npo@gmail.com");
	thread();

	for (int i = 0; i < 1; i++) {
		ac.sendKeys(Keys.TAB).perform();
	}

	wait(500);
	Thread.sleep(500);

	WebElement pass2 = driver.findElement(By.xpath("(//*[@autocomplete='off'])[2]"));
	try {
		pass2.sendKeys("Pn!NskTNlvfJa8k~TRb$");
	} catch (StaleElementReferenceException e) {
	}

	wait(500);

	WebElement loginbutn2 = driver.findElement(By.xpath("//*[text()='Login']"));
	wait(100);
	buttonClick(loginbutn2);

	thread();
	thread();

	Actions acc = new Actions(driver);
	for (int i = 0; i < 30; i++) {
		acc.sendKeys(Keys.TAB).perform();
		Thread.sleep(100);
	}

	// ======================== APPROVE - DCFO ========================
	Thread.sleep(1000);

	driver.findElement(By.xpath("(//*[text()='Approve'])[1]")).click();
	wait(2000);
	Thread.sleep(1000);

	driver.findElement(By.xpath("//*[@autocomplete='off']")).sendKeys("Final Approval - DCFO Confirmed");
	wait(500);

	driver.findElement(By.xpath("//*[text()='Next']")).click();
	waitWithTimeout(driver, 20);

	thread();
	thread();

	// ======================== LOGOUT DCFO ========================
	WebElement logoutBtn = driver.findElement(By.xpath("(//*[@role='button'])[3]"));
	jsclick(driver, logoutBtn);

	WebElement logMenu = driver.findElement(By.xpath("//*[@role='group']"));
	js.executeScript("arguments[0].click();", logMenu);

	thread();
	driver.findElement(By.xpath("//*[text()='Logout']")).click();

	// ======================== LOGIN - RECONCILE USER ========================
	thread();
	WebElement user3 = driver.findElement(By.xpath("(//*[@autocomplete='off'])[1]"));
	buttonClick(user3);
	wait(100);
	user3.sendKeys("finance_reconcile_npo@gmail.com");
	thread();

	for (int i = 0; i < 1; i++) {
		ac.sendKeys(Keys.TAB).perform();
	}

	wait(500);
	Thread.sleep(500);

	WebElement pass3 = driver.findElement(By.xpath("(//*[@autocomplete='off'])[2]"));
	try {
		pass3.sendKeys("I9y0qsXlTx2u37ygJwis");
	} catch (StaleElementReferenceException e) {
	}

	wait(500);

	WebElement loginbutn3 = driver.findElement(By.xpath("//*[text()='Login']"));
	wait(100);
	buttonClick(loginbutn3);

	thread();
	thread();

	for (int i = 0; i < 30; i++) {
		acc.sendKeys(Keys.TAB).perform();
		Thread.sleep(100);
	}

	// ======================== RECONCILE - APPROVE ========================
	Thread.sleep(1000);

	driver.findElement(By.xpath("(//*[text()='Approve'])[1]")).click();
	wait(2000);
	Thread.sleep(1000);

	driver.findElement(By.xpath("//*[@autocomplete='off']")).sendKeys("Reconciled Successfully");
	wait(500);

	driver.findElement(By.xpath("//*[text()='Next']")).click();
	thread();
	thread();

	// ======================== LOGOUT RECONCILE USER ========================
	driver.findElement(By.xpath("(//*[@role='button'])[3]")).click();

	WebElement finalLogMenu = driver.findElement(By.xpath("//*[@role='group']"));
	js.executeScript("arguments[0].click();", finalLogMenu);

	thread();
	driver.findElement(By.xpath("//*[text()='Logout']")).click();

	// ======================== LOGIN BACK - BRANCH USER (VIEW HISTORY) ========================
	thread();
	WebElement userFinal = driver.findElement(By.xpath("(//*[@autocomplete='off'])[1]"));
	buttonClick(userFinal);
	wait(100);
	userFinal.sendKeys("branch_npo@gmail.com");
	thread();

	for (int i = 0; i < 1; i++) {
		ac.sendKeys(Keys.TAB).perform();
	}

	wait(500);
	Thread.sleep(500);

	WebElement passFinal = driver.findElement(By.xpath("(//*[@autocomplete='off'])[2]"));
	try {
		passFinal.sendKeys("P$2EorwK5cyc@Ar-8NOT");
	} catch (StaleElementReferenceException e) {
	}

	wait(500);

	WebElement loginbutnFinal = driver.findElement(By.xpath("//*[text()='Login']"));
	wait(100);
	buttonClick(loginbutnFinal);

	thread();
	thread();

	for (int i = 0; i < 30; i++) {
		acc.sendKeys(Keys.TAB).perform();
		Thread.sleep(100);
	}

	// ======================== VIEW HISTORY & DOWNLOAD ========================
	Eyeicon();
	threadhalf();
	History();
	threadhalf();
	downloadicon(1);

	thread();

	System.out.println("✓ Non-PO Flow 2 Test Completed Successfully!");
}
