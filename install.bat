@echo off
echo ========================================
echo Installing Playwright Dependencies...
echo ========================================
echo.

cd /d C:\TestClaudeFile

echo Step 1: Installing Node packages...
call npm install
echo.

echo Step 2: Installing Playwright browsers...
call npx playwright install chromium
echo.

echo ========================================
echo Installation Complete!
echo ========================================
echo.
echo You can now run the test using:
echo   npm run test:flowstax
echo.
pause
