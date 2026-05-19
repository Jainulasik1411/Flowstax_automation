# Flowstax Automation Testing

This project contains Playwright automation tests for Flowstax application.

## Setup Instructions

### 1. Install Dependencies

First, navigate to the Flowstax_automation folder and install dependencies:

```bash
cd C:\TestClaudeFile\Flowstax_automation
npm install
```

### 2. Install Playwright Browsers

```bash
npx playwright install chromium
```

## Running Tests

### Run Individual Tests

You can run any test using npm scripts:

#### KYC Verification Service Tests
```bash
npm run test:kyc-flow1
npm run test:kyc-flow2
```

#### Central Ops Tests
```bash
npm run test:centralops
npm run test:imbanking1
npm run test:imbanking2
npm run test:imbanking3
```

#### KBZ Service Ops Tests
```bash
npm run test:account-resumption
npm run test:account-close
npm run test:account-resumption2
npm run test:phone-change
npm run test:pin-device
npm run test:pin-reset
npm run test:unfreeze
```

### Run Tests Directly with Node

Alternatively, you can run tests directly:

```bash
node Codes/tests/KYC-Verification-Service/Kycverification-Flow1.spec.js
node Codes/tests/CentralOps/CentralOps-Flow1.spec.js
node Codes/tests/KbzserviceOps/Account-Close-flow.spec.js
```

## Project Structure

```
Flowstax_automation/
├── Codes/
│   ├── BaseClass.js          # Base class with reusable methods
│   └── tests/
│       ├── KYC-Verification-Service/
│       │   ├── Kycverification-Flow1.spec.js
│       │   └── Kycverification-Flow2.spec.js
│       ├── CentralOps/
│       │   ├── CentralOps-Flow1.spec.js
│       │   ├── imBanking-Flow1.spec.js
│       │   ├── imBanking-Flow2.spec.js
│       │   └── imBanking-Flow3.spec.js
│       └── KbzserviceOps/
│           ├── Account Resumption_Branch15-flow.spec.js
│           ├── Account-Close-flow.spec.js
│           ├── Account-Resumption-Branch-flow2.spec.js
│           ├── Phone-Change-Request-flow.spec.js
│           ├── Pin+Device_Branch-flow.spec.js
│           ├── Pinreset-flow-Branch11.spec.js
│           └── Unfreeze_Branch-flow.spec.js
├── package.json
└── README.md
```

## Notes

- Tests use Chrome browser by default (non-headless mode)
- Tests require specific file paths for uploads (currently set to C:\Users\jainu\Downloads\)
- Make sure the required files exist before running tests:
  - Testpdf123.pdf
  - test.png

## Troubleshooting

1. **Module not found errors**: Make sure you've run `npm install`
2. **Browser not found**: Run `npx playwright install chromium`
3. **File upload errors**: Update file paths in test files to match your local system
