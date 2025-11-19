@echo off
echo ========================================
echo Verifying MySQL Storage
echo ========================================
echo.

echo [Step 1] Creating test data...
echo.

echo Creating Character...
curl -X POST http://localhost:8080/api/characters -H "Content-Type: application/json" -d "{\"characterName\":\"Naruto Uzumaki\",\"animeSeries\":\"Naruto\",\"role\":\"Protagonist\",\"age\":17,\"powerLevel\":95}"
echo.
echo.

echo Creating Series...
curl -X POST http://localhost:8080/api/anime-series -H "Content-Type: application/json" -d "{\"title\":\"Naruto\",\"genre\":\"Action\",\"studio\":\"Pierrot\",\"episodes\":220,\"status\":\"Completed\",\"popularity\":95}"
echo.
echo.

echo Creating Ability...
curl -X POST http://localhost:8080/api/abilities -H "Content-Type: application/json" -d "{\"abilityName\":\"Rasengan\",\"description\":\"Spinning chakra ball\",\"powerLevel\":85,\"category\":\"Attack\"}"
echo.
echo.

echo Creating User...
curl -X POST http://localhost:8080/api/users -H "Content-Type: application/json" -d "{\"username\":\"testuser\",\"email\":\"test@test.com\",\"password\":\"test123\",\"role\":\"USER\"}"
echo.
echo.

echo ========================================
echo [Step 2] Retrieving data from MySQL...
echo ========================================
echo.

echo Characters in database:
curl -s http://localhost:8080/api/characters
echo.
echo.

echo Series in database:
curl -s http://localhost:8080/api/anime-series
echo.
echo.

echo Abilities in database:
curl -s http://localhost:8080/api/abilities
echo.
echo.

echo Users in database:
curl -s http://localhost:8080/api/users
echo.
echo.

echo ========================================
echo Verification Complete!
echo Data is stored in MySQL database: appdb
echo ========================================
pause
