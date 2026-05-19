# QUICK START GUIDE

## First Time Setup (Do this once)

1. Open Command Prompt or PowerShell
2. Navigate to the project folder:
   ```
   cd C:\TestClaudeFile\Flowstax_automation
   ```

3. Install dependencies:
   ```
   npm install
   ```

4. Install Playwright browsers:
   ```
   npx playwright install chromium
   ```

## Running Tests

### Method 1: Using the Batch File (Easiest for Windows)

1. Double-click `run-tests.bat` in the Flowstax_automation folder
2. Choose a test number from the menu
3. Press Enter

### Method 2: Using Command Line

Open Command Prompt in the Flowstax_automation folder and run:

```bash
# KYC Tests
npm run test:kyc-flow1
npm run test:kyc-flow2

# Central Ops Tests  
npm run test:centralops
npm run test:imbanking1

# KBZ Service Ops Tests
npm run test:account-close
npm run test:pin-reset
```

### Method 3: Direct Node Execution

```bash
node Codes/tests/KYC-Verification-Service/Kycverification-Flow1.spec.js
```

## What's Fixed?

✅ BaseClass.js moved to correct location (Codes folder)
✅ Import paths now work correctly (`require('../../BaseClass')`)
✅ package.json created with all test scripts
✅ Easy-to-use batch file for Windows
✅ Proper folder structure maintained

## Current Structure

```
Flowstax_automation/
├── Codes/
│   ├── BaseClass.js          ← Moved here so tests can find it
│   └── tests/
│       ├── KYC-Verification-Service/
│       ├── CentralOps/
│       └── KbzserviceOps/
├── package.json               ← NEW: Dependencies & scripts
├── run-tests.bat             ← NEW: Easy test runner
└── README.md                 ← NEW: Full documentation
```

## Troubleshooting

**Error: Cannot find module 'playwright'**
- Run: `npm install`

**Error: Executable doesn't exist**
- Run: `npx playwright install chromium`

**Error: Cannot find module '../BaseClass'**
- This is now fixed! BaseClass is in the right location

**File upload errors**
- Make sure these files exist:
  - C:\Users\jainu\Downloads\Testpdf123.pdf
  - C:\Users\jainu\Downloads\test.png

## Need Help?

Check the full README.md for more detailed instructions.
