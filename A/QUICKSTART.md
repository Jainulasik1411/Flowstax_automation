# ⚡ QUICK START GUIDE - 5 Minutes to Running!

## 🎯 Goal
Get the dynamic test framework running in 5 minutes!

---

## Step 1: Install Dependencies (1 minute)

Open terminal in `C:\TestClaudeFile\` and run:

```bash
pip install -r requirements.txt
playwright install chromium
```

---

## Step 2: Create Test Data (30 seconds)

```bash
python create_test_data.py
```

✅ This creates `test_data.xlsx` with 5 sample test cases

---

## Step 3: Set Your Credentials (1 minute)

Open `.env` file and edit:

```env
TEST_EMAIL=testuser@gmail.com      ← Change this to your email
TEST_PASSWORD=jioMTe2Qjx            ← Change this to your password
```

💾 Save the file

---

## Step 4: Run Your First Test! (2 minutes)

```bash
python comms_ai_test_dynamic.py
```

🎉 **Done!** Watch the browser automate the test!

---

## 📊 What Happens:

1. ✅ Browser opens automatically
2. ✅ Logs in with credentials from `.env`
3. ✅ Creates narrative with data from `test_data.xlsx` (first row)
4. ✅ Generates beautiful HTML report in `reports/` folder
5. ✅ Shows success summary in terminal

---

## 🔍 Check Results:

1. **Terminal Output:**
   ```
   🎉 ALL TESTS PASSED SUCCESSFULLY!
   📄 HTML Report: C:/TestClaudeFile/reports/test_report_20260123_143052.html
   ```

2. **Open HTML Report:**
   - Navigate to `C:\TestClaudeFile\reports\`
   - Open the latest `.html` file in browser
   - See beautiful test report! 🎨

---

## 🎮 Try Different Options:

### Run with Different Test Case:

Edit last line in `comms_ai_test_dynamic.py`:

```python
# Change from:
run_comms_ai_test_dynamic()

# To:
run_comms_ai_test_dynamic(test_case_index=1)  # Runs 2nd test case
```

### Run All 5 Test Cases:

```python
# Change from:
run_comms_ai_test_dynamic()

# To:
run_all_test_cases()  # Runs all enabled test cases!
```

---

## ❓ Troubleshooting:

### "Module not found: dotenv"
**Fix:** `pip install python-dotenv`

### "Module not found: openpyxl"
**Fix:** `pip install openpyxl`

### "Playwright not installed"
**Fix:** `playwright install chromium`

### "File not found: test_data.xlsx"
**Fix:** `python create_test_data.py`

### Browser doesn't open
**Fix:** Check `headless=false` in `config.json`

---

## 🎓 Next Steps:

1. ✅ **Add your own test data:**
   - Open `test_data.xlsx`
   - Add new rows
   - Run test again!

2. ✅ **Add more users:**
   - Edit `.env`
   - Add `USER2_EMAIL` and `USER2_PASSWORD`
   - Run with `user_key="USER2"`

3. ✅ **Switch to Production:**
   - Change environment: `run_comms_ai_test_dynamic(environment="PROD")`

---

## 📚 Full Documentation:

- **README.md** - Complete guide
- **COMPARISON.md** - Old vs New comparison
- Comments in `comms_ai_test_dynamic.py` - Code documentation

---

## 🎉 You're All Set!

You now have a production-ready test framework that:
- ✅ Reads credentials securely from `.env`
- ✅ Reads test data from Excel
- ✅ Supports multiple users & environments
- ✅ Generates beautiful HTML reports

**Happy Testing! 🚀**
