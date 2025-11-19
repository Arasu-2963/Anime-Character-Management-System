@echo off
echo ========================================
echo   Connection Diagnostic Tool
echo ========================================
echo.

echo [1] Testing Backend API...
curl -s http://localhost:8080/api/characters >nul 2>&1
if %errorlevel% equ 0 (
    echo [OK] Backend is responding at http://localhost:8080/api
) else (
    echo [ERROR] Backend is NOT responding
)
echo.

echo [2] Testing CORS...
curl -s -H "Origin: http://localhost:3000" -H "Access-Control-Request-Method: POST" -X OPTIONS http://localhost:8080/api/characters -v 2>&1 | findstr "Access-Control"
echo.

echo [3] Testing POST endpoint...
curl -X POST http://localhost:8080/api/characters -H "Content-Type: application/json" -d "{\"characterName\":\"DiagTest\",\"animeSeries\":\"Test\",\"role\":\"Protagonist\",\"age\":20,\"powerLevel\":5000}" 2>nul
echo.
echo.

echo [4] Checking MySQL data...
mysql -u root -proot -D appdb -e "SELECT COUNT(*) as characters FROM anime_characters;" 2>nul
echo.

echo ========================================
echo   SOLUTION
echo ========================================
echo.
echo If backend is OK but frontend fails:
echo 1. Open browser DevTools (F12)
echo 2. Go to Console tab
echo 3. Look for CORS or network errors
echo 4. Clear cache: Ctrl+Shift+Delete
echo 5. Hard refresh: Ctrl+F5
echo.
echo If you see CORS errors, the backend SecurityConfig
echo needs to allow your frontend origin.
echo.
pause
