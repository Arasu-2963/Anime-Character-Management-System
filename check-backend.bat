@echo off
echo Checking if backend is running...
echo.

curl -s http://localhost:8080/api/characters >nul 2>&1
if %errorlevel% equ 0 (
    echo ✅ Backend is RUNNING on http://localhost:8080
    echo.
    echo Available endpoints:
    echo - http://localhost:8080/api/abilities
    echo - http://localhost:8080/api/characters
    echo - http://localhost:8080/api/anime-series
    echo - http://localhost:8080/api/users
) else (
    echo ❌ Backend is NOT running
    echo.
    echo Please start the backend using: start-backend.bat
)
echo.
pause
