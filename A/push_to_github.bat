@echo off
echo Pushing Report_Comms.ai to GitHub...

cd Report_Comms.ai

:: Initialize git if not already done
if not exist .git (
    echo Initializing git repository...
    git init
)

:: Add remote repository
git remote remove origin 2>nul
git remote add origin https://github.com/Asik14/Comms.git

:: Add all files
echo Adding files...
git add .

:: Commit changes
echo Committing changes...
git commit -m "Initial commit: Report_Comms.ai project with test reports"

:: Push to GitHub
echo Pushing to GitHub...
git branch -M main
git push -u origin main --force

echo.
echo Done! Check your repository at https://github.com/Asik14/Comms.git
pause
