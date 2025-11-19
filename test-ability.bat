@echo off
echo Testing Ability Creation...
echo.

curl -X POST http://localhost:8080/api/abilities -H "Content-Type: application/json" -d "{\"abilityName\":\"Test Ability\",\"description\":\"Test Description\",\"powerLevel\":75,\"category\":\"Attack\"}"

echo.
echo.
echo Getting all abilities...
curl http://localhost:8080/api/abilities

echo.
pause
