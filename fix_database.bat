@echo off
echo Fixing database table structure...
mysql -u root -proot -e "USE appdb; DROP TABLE IF EXISTS users;"
echo Users table dropped successfully!
echo Now restart your Spring Boot application.
pause
