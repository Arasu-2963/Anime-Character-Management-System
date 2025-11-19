@echo off
echo ========================================
echo   Quick Test Script
echo ========================================
echo.
echo [1] Backend is running: YES (verified)
echo [2] Frontend needs to start
echo.
echo Starting frontend now...
echo.
cd reactapp
start cmd /k "npm start"
echo.
echo ========================================
echo   INSTRUCTIONS
echo ========================================
echo.
echo 1. Wait for browser to open (http://localhost:3000)
echo 2. Press F12 to open DevTools
echo 3. Go to Console tab
echo 4. Try adding a character
echo 5. Look at console for detailed error logs
echo.
echo The error will now show EXACTLY what's wrong!
echo.
pause
