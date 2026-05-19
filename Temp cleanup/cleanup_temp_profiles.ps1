# PowerShell Script to Clean Up Temp-Profile Folders
# Run this as Administrator for best results

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  Temp-Profile Cleanup Script" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Step 1: Stop processes
Write-Host "[Step 1] Stopping Node.js and browser processes..." -ForegroundColor Yellow
$processes = @("node", "chrome", "msedge", "chromium")
foreach ($proc in $processes) {
    try {
        Get-Process -Name $proc -ErrorAction SilentlyContinue | Stop-Process -Force
        Write-Host "  ✓ Stopped $proc processes" -ForegroundColor Green
    } catch {
        Write-Host "  - No $proc processes running" -ForegroundColor Gray
    }
}

# Wait for processes to close
Write-Host "  Waiting for processes to fully close..." -ForegroundColor Gray
Start-Sleep -Seconds 2

# Step 2: Count and delete folders
Write-Host ""
Write-Host "[Step 2] Scanning for temp-profile folders..." -ForegroundColor Yellow
Set-Location -Path "C:\TestClaudeFile"

$folders = Get-ChildItem -Directory -Filter "temp-profile-*"
$count = $folders.Count

if ($count -eq 0) {
    Write-Host "  No temp-profile folders found! ✓" -ForegroundColor Green
} else {
    Write-Host "  Found $count temp-profile folders" -ForegroundColor Cyan
    
    Write-Host ""
    Write-Host "[Step 3] Deleting folders..." -ForegroundColor Yellow
    
    $deleted = 0
    foreach ($folder in $folders) {
        try {
            Remove-Item -Path $folder.FullName -Recurse -Force -ErrorAction Stop
            $deleted++
            if ($deleted % 50 -eq 0) {
                Write-Host "  Progress: $deleted / $count folders deleted..." -ForegroundColor Cyan
            }
        } catch {
            Write-Host "  ✗ Failed to delete: $($folder.Name)" -ForegroundColor Red
        }
    }
    
    Write-Host ""
    Write-Host "========================================" -ForegroundColor Green
    Write-Host "  Cleanup Complete!" -ForegroundColor Green
    Write-Host "========================================" -ForegroundColor Green
    Write-Host "  Deleted: $deleted folders" -ForegroundColor Green
    
    if ($deleted -lt $count) {
        Write-Host "  Failed: $($count - $deleted) folders" -ForegroundColor Red
    }
}

Write-Host ""
Write-Host "Next steps:" -ForegroundColor Yellow
Write-Host "  1. Check TEMP_PROFILE_FIX_README.txt for details" -ForegroundColor White
Write-Host "  2. Your playwright.config.js has been updated" -ForegroundColor White
Write-Host "  3. Run your tests - no more temp folders!" -ForegroundColor White
Write-Host ""
Write-Host "Press any key to exit..."
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
