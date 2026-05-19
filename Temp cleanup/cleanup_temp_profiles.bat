@echo off
echo ========================================
echo Cleaning up temp-profile folders
echo ========================================

REM Kill any running Playwright/Node processes
echo.
echo Step 1: Stopping all Node.js and Chrome processes...
taskkill /F /IM node.exe /T 2>nul
taskkill /F /IM chrome.exe /T 2>nul
taskkill /F /IM msedge.exe /T 2>nul
echo Processes stopped.

REM Wait a moment for processes to fully close
timeout /t 2 /nobreak >nul

REM Delete all temp-profile directories
echo.
echo Step 2: Deleting all temp-profile folders...
cd /d C:\TestClaudeFile

REM Count folders before deletion
for /d %%i in (temp-profile-*) do set /a count+=1
echo Found %count% temp-profile folders.

REM Delete all temp-profile folders
for /d %%i in (temp-profile-*) do (
    echo Deleting: %%i
    rd /s /q "%%i"
)

echo.
echo ========================================
echo Cleanup Complete!
echo ========================================
echo All temp-profile folders have been removed.
echo.
pause
