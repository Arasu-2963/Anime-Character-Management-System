@echo off
echo ========================================
echo Database Verification Script
echo ========================================
echo.

echo Checking MySQL Connection...
mysql -u root -proot -e "SELECT 'MySQL Connection: OK' as Status;" 2>nul
if %errorlevel% neq 0 (
    echo [ERROR] Cannot connect to MySQL. Check if MySQL is running and password is correct.
    pause
    exit /b 1
)
echo [OK] MySQL is running
echo.

echo Checking if appdb database exists...
mysql -u root -proot -e "USE appdb; SELECT 'Database appdb: OK' as Status;" 2>nul
if %errorlevel% neq 0 (
    echo [WARNING] Database 'appdb' does not exist. Creating it...
    mysql -u root -proot -e "CREATE DATABASE appdb;"
    echo [OK] Database created
) else (
    echo [OK] Database exists
)
echo.

echo Checking tables...
mysql -u root -proot -D appdb -e "SHOW TABLES;" 2>nul
echo.

echo Checking table structures...
echo.
echo --- USERS TABLE ---
mysql -u root -proot -D appdb -e "DESCRIBE users;" 2>nul
echo.
echo --- ANIME_CHARACTERS TABLE ---
mysql -u root -proot -D appdb -e "DESCRIBE anime_characters;" 2>nul
echo.
echo --- ANIME_SERIES TABLE ---
mysql -u root -proot -D appdb -e "DESCRIBE anime_series;" 2>nul
echo.
echo --- ABILITIES TABLE ---
mysql -u root -proot -D appdb -e "DESCRIBE abilities;" 2>nul
echo.

echo Checking data counts...
mysql -u root -proot -D appdb -e "SELECT (SELECT COUNT(*) FROM users) as users, (SELECT COUNT(*) FROM anime_characters) as characters, (SELECT COUNT(*) FROM anime_series) as series, (SELECT COUNT(*) FROM abilities) as abilities;" 2>nul
echo.

echo ========================================
echo Verification Complete
echo ========================================
echo.
echo If tables don't exist, start the Spring Boot backend to create them.
echo If structure is wrong, drop tables and restart backend.
echo.
pause
