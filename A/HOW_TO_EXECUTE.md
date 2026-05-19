# 🎯 HOW TO EXECUTE DYNAMIC TESTS - STEP BY STEP

## 🔥 SUPER EASY METHOD (Recommended!)

### Just Double-Click This File:
```
📂 C:\TestClaudeFile\run_dynamic.bat
```

**That's it!** The script will:
1. ✅ Check if packages are installed (auto-install if missing)
2. ✅ Check if test_data.xlsx exists (auto-create if missing)
3. ✅ Check if credentials are set in .env
4. ✅ Show you a menu to select what to run

---

## 📋 BEFORE FIRST RUN - One-Time Setup:

### Make Sure Your Credentials Are Set:

1. Open file: `C:\TestClaudeFile\.env`
2. Edit these lines:
   ```env
   TEST_EMAIL=testuser@gmail.com     ← Change to your email
   TEST_PASSWORD=jioMTe2Qjx           ← Change to your password
   ```
3. Save the file

**Done!** Now you can run tests.

---

## 🚀 THREE WAYS TO RUN:

### Method 1: DOUBLE-CLICK (Easiest!) ⭐⭐⭐

Just double-click:
```
run_dynamic.bat
```

You'll see a menu:
```
1. Run with DEFAULT settings (TEST user, UAT, first test case)
2. Run SPECIFIC test case
3. Run ALL test cases
4. Run with DIFFERENT user (USER2)
5. Exit

👉 Enter your choice (1-5):
```

Choose option and press Enter!

---

### Method 2: COMMAND LINE (Simple)

Open Command Prompt in `C:\TestClaudeFile\` and run:

```cmd
python run_dynamic_test.py
```

---

### Method 3: PYTHON SCRIPT (Advanced)

Open Command Prompt and run:

```cmd
cd C:\TestClaudeFile
python comms_ai_test_dynamic.py
```

---

## 📊 MENU OPTIONS EXPLAINED:

### Option 1: Default Test
```
Runs: TEST user, UAT environment, TC-001 (first test case)
```

### Option 2: Specific Test Case
```
You choose which test case to run:
0 = TC-001: New Product Launch
1 = TC-002: Marketing Campaign
2 = TC-003: Customer Onboarding
3 = TC-004: Mobile App Testing
```

### Option 3: Run All Tests
```
Runs all 4 enabled test cases in sequence
(TC-005 is disabled, so it's skipped)
```

### Option 4: Different User
```
Runs with USER2 credentials instead of TEST user
(You need to set USER2_EMAIL and USER2_PASSWORD in .env)
```

---

## 🎬 WHAT HAPPENS WHEN YOU RUN:

### You'll See:

1. **Dependency Check:**
   ```
   ✅ playwright - Installed
   ✅ python-dotenv - Installed
   ✅ openpyxl - Installed
   ```

2. **Test Data Check:**
   ```
   ✅ Test data file exists: C:/TestClaudeFile/test_data.xlsx
   ```

3. **Credentials Check:**
   ```
   ✅ Credentials found in .env file
   📧 Test User Email: testuser@gmail.com
   ```

4. **Menu Selection:**
   ```
   1. Run with DEFAULT settings
   2. Run SPECIFIC test case
   ...
   ```

5. **Test Execution:**
   ```
   🚀 COMMS.AI DYNAMIC TEST EXECUTION
   📧 User: testuser@gmail.com
   🌍 Environment: UAT (https://uat.app.comms.ai)
   📊 Test Case: TC-001 - New Product Launch Narrative
   
   [14:30:52] ⏳ Navigate to Comms.ai...
   [14:30:55] ✅ Navigate to Comms.ai - PASSED
   [14:30:55] ⏳ Enter email: testuser@gmail.com...
   [14:30:56] ✅ Enter email - PASSED
   ...
   ```

6. **Browser Opens:**
   - Chrome browser opens automatically
   - Watch it login and run the test!

7. **Test Results:**
   ```
   🎉 ALL TESTS PASSED SUCCESSFULLY!
   📄 HTML Report: C:/TestClaudeFile/reports/test_report_20260125_143052.html
   ```

8. **HTML Report Generated:**
   - Open the report in your browser
   - See beautiful test results!

---

## 💡 COMPARISON WITH OLD METHOD:

### OLD Hardcoded Way:
```cmd
python comms_ai_test.py
```
- ❌ Always runs same test
- ❌ Can't choose different test case
- ❌ Can't choose different user
- ❌ Password visible in code

### NEW Dynamic Way:
```cmd
run_dynamic.bat
```
- ✅ Choose which test to run (menu!)
- ✅ 5 different test cases available
- ✅ Multiple users supported
- ✅ Passwords secure in .env

---

## 🎯 QUICK EXAMPLES:

### Example 1: Run Default Test
```cmd
# Double-click: run_dynamic.bat
# Choose: Option 1
# Result: Runs TC-001 with TEST user on UAT
```

### Example 2: Run Marketing Campaign Test
```cmd
# Double-click: run_dynamic.bat
# Choose: Option 2
# Enter: 1
# Result: Runs TC-002 (Marketing Campaign)
```

### Example 3: Run All Tests
```cmd
# Double-click: run_dynamic.bat
# Choose: Option 3
# Result: Runs TC-001, TC-002, TC-003, TC-004 (all enabled tests)
```

---

## 🔧 TROUBLESHOOTING:

### "Module not found"
**Solution:** The script auto-installs packages. Just wait!

### "Credentials not configured"
**Solution:**
1. Open `C:\TestClaudeFile\.env`
2. Set TEST_EMAIL and TEST_PASSWORD
3. Run again

### "Test data file not found"
**Solution:** The script auto-creates it. Just wait!

### Browser doesn't open
**Solution:**
1. Open `C:\TestClaudeFile\config.json`
2. Change `"headless": false` (if it's true)
3. Save and run again

---

## 📁 WHERE ARE THE REPORTS?

After each test run, you'll find HTML reports in:
```
C:\TestClaudeFile\reports\
```

Files named like:
```
test_report_20260125_143052.html
test_report_20260125_150234.html
```

Double-click any HTML file to view in your browser!

---

## ✅ CHECKLIST BEFORE RUNNING:

- [ ] Python installed
- [ ] .env file has your credentials
- [ ] Run from: `C:\TestClaudeFile\`
- [ ] Double-click `run_dynamic.bat` OR run `python run_dynamic_test.py`

---

## 🎉 YOU'RE READY!

Just double-click `run_dynamic.bat` and follow the menu!

**That's it!** 🚀
