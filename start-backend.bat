@echo off
echo ========================================
echo Starting Anime Character Management Backend
echo ========================================
echo.
echo Checking MySQL connection...
echo.

cd springapp

echo Starting Spring Boot Application...
echo Backend will run on: http://localhost:8080
echo.
echo Press Ctrl+C to stop the server
echo.

call mvnw.cmd spring-boot:run

pause
