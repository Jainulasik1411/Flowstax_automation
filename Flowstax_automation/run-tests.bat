@echo off
echo ========================================
echo Flowstax Automation Test Runner
echo ========================================
echo.
echo Select a test to run:
echo.
echo KYC Verification Service:
echo   1. KYC Flow 1
echo   2. KYC Flow 2
echo.
echo Central Ops:
echo   3. Central Ops Flow 1
echo   4. imBanking Flow 1
echo   5. imBanking Flow 2
echo   6. imBanking Flow 3
echo.
echo KBZ Service Ops:
echo   7. Account Resumption Branch 15
echo   8. Account Close
echo   9. Account Resumption Branch Flow 2
echo  10. Phone Change Request
echo  11. Pin + Device Branch
echo  12. Pin Reset Branch 11
echo  13. Unfreeze Branch
echo.
echo  14. Install dependencies (first time only)
echo  15. Exit
echo.

set /p choice="Enter your choice (1-15): "

if "%choice%"=="1" (
    echo Running KYC Flow 1...
    node Codes/tests/KYC-Verification-Service/Kycverification-Flow1.spec.js
) else if "%choice%"=="2" (
    echo Running KYC Flow 2...
    node Codes/tests/KYC-Verification-Service/Kycverification-Flow2.spec.js
) else if "%choice%"=="3" (
    echo Running Central Ops Flow 1...
    node Codes/tests/CentralOps/CentralOps-Flow1.spec.js
) else if "%choice%"=="4" (
    echo Running imBanking Flow 1...
    node Codes/tests/CentralOps/imBanking-Flow1.spec.js
) else if "%choice%"=="5" (
    echo Running imBanking Flow 2...
    node Codes/tests/CentralOps/imBanking-Flow2.spec.js
) else if "%choice%"=="6" (
    echo Running imBanking Flow 3...
    node Codes/tests/CentralOps/imBanking-Flow3.spec.js
) else if "%choice%"=="7" (
    echo Running Account Resumption Branch 15...
    node "Codes/tests/KbzserviceOps/Account Resumption_Branch15-flow.spec.js"
) else if "%choice%"=="8" (
    echo Running Account Close...
    node Codes/tests/KbzserviceOps/Account-Close-flow.spec.js
) else if "%choice%"=="9" (
    echo Running Account Resumption Branch Flow 2...
    node Codes/tests/KbzserviceOps/Account-Resumption-Branch-flow2.spec.js
) else if "%choice%"=="10" (
    echo Running Phone Change Request...
    node Codes/tests/KbzserviceOps/Phone-Change-Request-flow.spec.js
) else if "%choice%"=="11" (
    echo Running Pin + Device Branch...
    node "Codes/tests/KbzserviceOps/Pin+Device_Branch-flow.spec.js"
) else if "%choice%"=="12" (
    echo Running Pin Reset Branch 11...
    node Codes/tests/KbzserviceOps/Pinreset-flow-Branch11.spec.js
) else if "%choice%"=="13" (
    echo Running Unfreeze Branch...
    node Codes/tests/KbzserviceOps/Unfreeze_Branch-flow.spec.js
) else if "%choice%"=="14" (
    echo Installing dependencies...
    call npm install
    call npx playwright install chromium
    echo.
    echo Dependencies installed successfully!
) else if "%choice%"=="15" (
    exit
) else (
    echo Invalid choice. Please try again.
)

echo.
echo ========================================
echo Test execution completed
echo ========================================
pause
