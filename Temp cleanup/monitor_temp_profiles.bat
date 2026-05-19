@echo off
REM Monitor script - checks if temp-profile folders are being created
echo ========================================
echo Temp-Profile Monitor
echo ========================================
echo.
echo This script checks for temp-profile folders.
echo Run this AFTER your tests to verify the fix worked.
echo.

cd /d C:\TestClaudeFile

REM Count temp-profile folders
set count=0
for /d %%i in (temp-profile-*) do set /a count+=1

if %count%==0 (
    echo [OK] No temp-profile folders found! Fix is working! ✓
    echo.
) else (
    echo [WARNING] Found %count% temp-profile folders!
    echo.
    echo This means:
    echo  - Either cleanup wasn't run yet, OR
    echo  - Something is still creating temp profiles
    echo.
    echo Solution:
    echo  1. Run cleanup_temp_profiles.bat
    echo  2. Check your code for manual browser.launch() calls
    echo  3. Verify playwright.config.js was updated
    echo.
)

echo Checking for playwright-browser-profile folder...
if exist "playwright-browser-profile" (
    echo [OK] playwright-browser-profile exists - this is GOOD! ✓
) else (
    echo [INFO] playwright-browser-profile doesn't exist yet
    echo This folder will be created when you run your next test
)

echo.
echo ========================================
pause
