# TEMP-PROFILE CLEANUP AND FIX GUIDE
===========================================

## PROBLEM IDENTIFIED
You have 800+ temp-profile folders because Playwright was creating a new temporary browser profile for EVERY test run and browser launch.

## ROOT CAUSE
Your Playwright configuration was not specifying a persistent user data directory, causing Chrome/Edge to create new temp profiles constantly.

## SOLUTION - 3 STEPS

### STEP 1: RUN THE CLEANUP SCRIPT
1. Close ALL browser windows and stop any running tests
2. Double-click: **cleanup_temp_profiles.bat**
3. This will:
   - Kill all Node.js and Chrome/Edge processes
   - Delete ALL temp-profile-* folders (may take a few minutes)

### STEP 2: UPDATED PLAYWRIGHT CONFIG
I've already updated your `playwright.config.js` to:
- Use a single persistent browser profile: `playwright-browser-profile/`
- Stop creating new temp profiles for every test
- Keep all browser data in one place

### STEP 3: VERIFY THE FIX
After running cleanup:
1. Run one of your test files
2. Check C:\TestClaudeFile folder
3. You should see ONLY ONE new folder: `playwright-browser-profile/`
4. NO MORE temp-profile-* folders should be created!

## WHAT CHANGED IN YOUR CONFIG

**BEFORE (created temp profiles):**
```javascript
launchOptions: {
  slowMo: 500,
}
```

**AFTER (uses persistent profile):**
```javascript
launchOptions: {
  slowMo: 500,
  args: [
    `--user-data-dir=${path.join(__dirname, 'playwright-browser-profile')}`,
    '--no-first-run',
    '--no-default-browser-check',
  ],
},
```

## IMPORTANT NOTES
1. The `playwright-browser-profile/` folder is NORMAL and should exist
2. If you want a clean browser state, just delete the `playwright-browser-profile/` folder
3. To monitor: After running tests, check if new temp-profile-* folders appear. If they do, something else is creating them.

## IF PROBLEM PERSISTS
Check for:
- Hardcoded browser launch commands in your Python or JS files
- Other test frameworks running (pytest-playwright, etc.)
- Manual playwright.chromium.launch() calls without userDataDir

## DISK SPACE SAVED
With 800+ folders × 50-100MB each = 40-80GB freed! 

========================================
Created by Claude AI
Date: January 22, 2026
========================================
