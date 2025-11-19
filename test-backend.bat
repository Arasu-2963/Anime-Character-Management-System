@echo off
echo ========================================
echo Testing Anime Character Management API
echo ========================================
echo.

echo [1/4] Testing Characters API...
curl -X POST http://localhost:8080/api/characters -H "Content-Type: application/json" -d "{\"characterName\":\"Naruto Uzumaki\",\"animeSeries\":\"Naruto\",\"role\":\"Protagonist\",\"age\":17,\"powerLevel\":95}"
echo.
echo.

echo [2/4] Testing Series API...
curl -X POST http://localhost:8080/api/anime-series -H "Content-Type: application/json" -d "{\"title\":\"Naruto\",\"genre\":\"Action\",\"studio\":\"Pierrot\",\"episodes\":220,\"releaseDate\":\"2002-10-03\",\"status\":\"Completed\",\"popularity\":95}"
echo.
echo.

echo [3/4] Testing Abilities API...
curl -X POST http://localhost:8080/api/abilities -H "Content-Type: application/json" -d "{\"abilityName\":\"Rasengan\",\"description\":\"Spinning chakra ball\",\"powerLevel\":85,\"category\":\"Ninjutsu\"}"
echo.
echo.

echo [4/4] Testing Users API...
curl -X POST http://localhost:8080/api/users -H "Content-Type: application/json" -d "{\"email\":\"test@test.com\",\"password\":\"test123\",\"username\":\"testuser\",\"role\":\"USER\"}"
echo.
echo.

echo ========================================
echo Getting All Data...
echo ========================================
echo.

echo Characters:
curl http://localhost:8080/api/characters
echo.
echo.

echo Series:
curl http://localhost:8080/api/anime-series
echo.
echo.

echo Abilities:
curl http://localhost:8080/api/abilities
echo.
echo.

echo Users:
curl http://localhost:8080/api/users
echo.
echo.

echo ========================================
echo Testing Complete!
echo ========================================
pause
