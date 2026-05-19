@echo off
echo ========================================
echo AI Validator - Quick Setup (Fixed)
echo ========================================
echo.

echo Upgrading pip first...
python.exe -m pip install --upgrade pip
echo.

echo Step 1: Installing Playwright...
pip install playwright
echo.

echo Step 2: Installing Playwright browser...
python -m playwright install chromium
echo.

echo ========================================
echo Setup Complete!
echo ========================================
echo.
echo To run the validator, double-click run.bat
echo Or type: python chatgpt_automation.py
echo.
pause
