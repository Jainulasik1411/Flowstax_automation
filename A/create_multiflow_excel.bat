@echo off
echo ========================================
echo  Creating Multi-Flow Excel Test Data
echo ========================================
echo.

cd /d C:\TestClaudeFile

python create_multiflow_data.py

echo.
echo ========================================
echo Press any key to close...
pause
