@echo off
echo ========================================
echo Anime Character Management System
echo Starting Frontend and Backend
echo ========================================
echo.

echo [1/2] Starting Backend Server...
start "Backend Server" cmd /k "cd springapp && mvnw.cmd spring-boot:run"

timeout /t 5 /nobreak >nul

echo [2/2] Starting Frontend Server...
start "Frontend Server" cmd /k "cd reactapp && npm start"

echo.
echo ========================================
echo Both servers are starting!
echo ========================================
echo Frontend: http://localhost:8081
echo Backend:  http://localhost:8080
echo.
echo Close this window to keep servers running
echo Or press any key to exit...
pause >nul
