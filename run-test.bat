@echo off
echo ========================================
echo Running FlowStax Demo Test
echo ========================================
echo.

cd /d C:\TestClaudeFile

echo Starting test in headed mode (browser will be visible)...
echo.

call npm run test:flowstax

echo.
echo ========================================
echo Test execution completed!
echo ========================================
echo.
pause
