# 🚀 Comms.AI Dynamic Test Automation Framework

## ✨ NEW FEATURES - Production Ready!

This is the **enhanced dynamic version** that eliminates all hardcoded values!

### What's Different from the Old Version?

| Feature | Old (Hardcoded) | New (Dynamic) |
|---------|-----------------|---------------|
| **Credentials** | ❌ Hardcoded in Python file | ✅ Stored in `.env` file (secure) |
| **Test Data** | ❌ Fixed strings in code | ✅ Read from Excel file |
| **Users** | ❌ Single user only | ✅ Multiple users (TEST, USER2, USER3) |
| **Environments** | ❌ UAT only | ✅ UAT and PROD configurable |
| **Configuration** | ❌ Scattered in code | ✅ Centralized in `config.json` |
| **Test Cases** | ❌ One scenario | ✅ 5 different scenarios (expandable) |
| **Security** | ❌ Passwords visible | ✅ Environment variables (never in code) |
| **Flexibility** | ❌ Edit code to change data | ✅ Edit Excel/config files only |

---

## 📁 Project Structure

```
C:\TestClaudeFile\
├── comms_ai_test_dynamic.py   # Main test script (DYNAMIC VERSION)
├── .env                        # Credentials (NEVER commit to Git!)
├── config.json                 # Test configuration
├── test_data.xlsx             # Test cases and data
├── requirements.txt           # Python dependencies
├── create_test_data.py        # Script to create Excel file
├── README.md                  # This file
└── reports/                   # HTML reports (auto-created)
```

---

## 🔧 Setup Instructions

### Step 1: Install Python Dependencies

```bash
pip install -r requirements.txt
```

### Step 2: Install Playwright Browsers

```bash
playwright install chromium
```

### Step 3: Create Excel Test Data File

```bash
python create_test_data.py
```

This will create `test_data.xlsx` with 5 sample test cases.

### Step 4: Configure Your Credentials

Edit the `.env` file with your actual credentials:

```env
# Main test user
TEST_EMAIL=your-email@example.com
TEST_PASSWORD=your-password

# Additional users for multi-user testing
USER2_EMAIL=second-user@example.com
USER2_PASSWORD=second-password

USER3_EMAIL=third-user@example.com
USER3_PASSWORD=third-password
```

**⚠️ IMPORTANT:** Never commit `.env` file to Git!

---

## 🎯 How to Run

### Option 1: Run with Default Settings (TEST user, UAT environment, first test case)

```bash
python comms_ai_test_dynamic.py
```

### Option 2: Run with Different User

Edit line at the bottom of `comms_ai_test_dynamic.py`:

```python
# Change this line:
run_comms_ai_test_dynamic(user_key="USER2", environment="UAT")
```

### Option 3: Run Specific Test Case

```python
# Run test case at index 1 (second test case from Excel)
run_comms_ai_test_dynamic(user_key="TEST", environment="UAT", test_case_index=1)
```

### Option 4: Run ALL Test Cases

```python
# Uncomment this line:
run_all_test_cases(user_key="TEST", environment="UAT")
```

---

## 📊 Test Data Management

### Excel File Structure (`test_data.xlsx`)

| Column | Description | Example |
|--------|-------------|---------|
| Test Case ID | Unique identifier | TC-001 |
| Test Name | Descriptive name | New Product Launch |
| Narrative Name | Name for the narrative | AI Product Launch 2026 |
| Context | Context description | We are launching... |
| Strategy | Strategy description | Our platform leverages... |
| Enabled | Run this test? | TRUE/FALSE |

### How to Add New Test Cases

1. Open `test_data.xlsx` in Excel
2. Add a new row with your test data
3. Set "Enabled" to TRUE
4. Save the file
5. Run the test - it will automatically use the new data!

**No code changes needed!** 🎉

---

## ⚙️ Configuration Management

### `config.json` - What You Can Configure

```json
{
  "test_settings": {
    "default_environment": "UAT",     // Change to "PROD" for production
    "browser": "chromium",             // Or "firefox", "webkit"
    "headless": false,                 // true = no browser window
    "timeout": 10000                   // Page load timeout (ms)
  },
  "environments": {
    "UAT": {
      "url": "https://uat.app.comms.ai"
    },
    "PROD": {
      "url": "https://app.comms.ai"
    }
  },
  "wait_times": {
    "ai_generation_timeout": 60000,    // How long to wait for AI
    "page_load_timeout": 10000
  }
}
```

### `.env` - Environment Variables

```env
# Credentials for different users
TEST_EMAIL=user1@example.com
TEST_PASSWORD=password1

USER2_EMAIL=user2@example.com
USER2_PASSWORD=password2

# Environment URLs (can override config.json)
UAT_URL=https://uat.app.comms.ai
PROD_URL=https://app.comms.ai

# Test settings
HEADLESS=false
BROWSER=chromium
```

---

## 🎨 HTML Reports

Reports are automatically generated in: `C:\TestClaudeFile\reports\`

### Report Features:
- ✅ Test metadata (user, environment, test case ID)
- ✅ Pass/fail summary with success rate
- ✅ Step-by-step execution details
- ✅ Error messages for failed steps
- ✅ Execution timestamps and duration
- ✅ Beautiful gradient design

### Report Naming:
```
test_report_20260123_143052.html
test_report_FAILED_20260123_143530.html
```

---

## 🔐 Security Best Practices

### DO ✅
- Store credentials in `.env` file
- Add `.env` to `.gitignore`
- Use environment variables in CI/CD
- Rotate passwords regularly
- Use different users for different environments

### DON'T ❌
- Commit `.env` to version control
- Share `.env` file via email/Slack
- Hardcode passwords in Python files
- Use production credentials in UAT
- Store credentials in Excel files

---

## 🚀 Advanced Usage

### Multi-Environment Testing

```python
# Test in UAT
run_comms_ai_test_dynamic(user_key="TEST", environment="UAT")

# Test in Production
run_comms_ai_test_dynamic(user_key="TEST", environment="PROD")
```

### Multi-User Testing

```python
# Test with different users
for user in ["TEST", "USER2", "USER3"]:
    run_comms_ai_test_dynamic(user_key=user, environment="UAT")
```

### Data-Driven Testing (All Test Cases)

```python
# Run all enabled test cases from Excel
run_all_test_cases(user_key="TEST", environment="UAT")
```

---

## 🐛 Troubleshooting

### Error: "Credentials not found"
**Solution:** Check your `.env` file has the correct user credentials.

### Error: "Test data file not found"
**Solution:** Run `python create_test_data.py` to create the Excel file.

### Error: "Browser not installed"
**Solution:** Run `playwright install chromium`

### Error: "Module not found"
**Solution:** Run `pip install -r requirements.txt`

---

## 📈 Comparison: Old vs New

### Old Hardcoded Version:
```python
# Hardcoded - bad! 
email = "testuser@gmail.com"
password = "jioMTe2Qjx"
narrative_name = "Test Automation Narrative"
```

### New Dynamic Version:
```python
# Config-driven - good!
email, password = config.get_user_credentials(user_key)
test_case = data_manager.get_test_case(test_case_index)
narrative_name = test_case['narrative_name']
```

---

## 🎯 Next Steps / Future Enhancements

### Possible Improvements:
1. **CI/CD Integration** - GitHub Actions, Jenkins
2. **Parallel Execution** - Run multiple tests simultaneously
3. **Test Data from Database** - MySQL, PostgreSQL
4. **Screenshot on Failure** - Auto-capture failed steps
5. **Video Recording** - Record full test execution
6. **Slack/Email Notifications** - Alert on test completion
7. **Test Result Dashboard** - Web-based reporting
8. **API Integration** - Test REST APIs alongside UI
9. **Performance Metrics** - Track test execution time trends
10. **Self-Healing Tests** - AI-powered element detection

---

## 🤝 Contributing

To add more test cases:
1. Edit `test_data.xlsx`
2. Add new rows with your test data
3. Save and run!

To add more users:
1. Edit `.env` file
2. Add `USER4_EMAIL` and `USER4_PASSWORD`
3. Use `user_key="USER4"` when running

---

## 📞 Support

If you need help:
1. Check this README
2. Review the comments in `comms_ai_test_dynamic.py`
3. Check the HTML test reports for error details

---

## 🎉 Summary

You now have a **production-ready, data-driven test automation framework**!

✅ No more hardcoded values  
✅ Secure credential management  
✅ Multiple users & environments  
✅ Excel-based test data  
✅ Beautiful HTML reports  
✅ Easy to maintain & extend  

**Happy Testing! 🚀**
