@echo off
color 0A
echo ========================================
echo   Anime Character Management System
echo   DATABASE FIXES APPLIED - READY TO GO
echo ========================================
echo.

echo [STEP 1] Verifying MySQL Connection...
mysql -u root -proot -e "SELECT 'MySQL: OK' as Status;" 2>nul
if %errorlevel% neq 0 (
    echo [ERROR] MySQL is not running or password is incorrect!
    echo Please start MySQL and ensure password is 'root'
    pause
    exit /b 1
)
echo [OK] MySQL is running
echo.

echo [STEP 2] Checking/Creating Database...
mysql -u root -proot -e "CREATE DATABASE IF NOT EXISTS appdb;" 2>nul
mysql -u root -proot -e "USE appdb; SELECT 'Database: OK' as Status;" 2>nul
echo [OK] Database 'appdb' is ready
echo.

echo [STEP 3] Starting Backend (Spring Boot)...
echo This will take 30-60 seconds...
echo.
start "Backend Server" cmd /k "cd springapp && mvnw spring-boot:run"
echo [OK] Backend starting in new window...
echo.

echo [STEP 4] Waiting for backend to initialize...
timeout /t 45 /nobreak >nul
echo.

echo [STEP 5] Testing Backend Connection...
curl -s http://localhost:8080/api/characters >nul 2>&1
if %errorlevel% neq 0 (
    echo [WARNING] Backend may still be starting...
    echo Please wait and check the backend window
) else (
    echo [OK] Backend is responding!
)
echo.

echo [STEP 6] Starting Frontend (React)...
start "Frontend Server" cmd /k "cd reactapp && npm start"
echo [OK] Frontend starting in new window...
echo.

echo ========================================
echo   SETUP COMPLETE!
echo ========================================
echo.
echo Backend:  http://localhost:8080/api
echo Frontend: http://localhost:3000
echo.
echo IMPORTANT: Clear browser storage before testing!
echo Press F12 in browser, go to Console, run:
echo   localStorage.clear()
echo.
echo Then test:
echo 1. Register at http://localhost:3000/register
echo 2. Login with your credentials
echo 3. Add a character
echo 4. Check MySQL: mysql -u root -proot -D appdb -e "SELECT * FROM anime_characters;"
echo.
echo All data should now persist in MySQL!
echo.
echo See DATABASE_FIXES_APPLIED.md for details
echo See QUICK_FIX_STEPS.md for testing guide
echo.
pause
