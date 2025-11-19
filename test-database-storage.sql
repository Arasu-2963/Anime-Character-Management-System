-- Test Database Storage Script
-- Run this after starting the backend to verify data persistence

USE appdb;

-- 1. Check if tables exist
SHOW TABLES;

-- 2. View table structures
DESCRIBE users;
DESCRIBE anime_characters;
DESCRIBE anime_series;
DESCRIBE abilities;

-- 3. Check current data
SELECT 'USERS' as Table_Name, COUNT(*) as Record_Count FROM users
UNION ALL
SELECT 'CHARACTERS', COUNT(*) FROM anime_characters
UNION ALL
SELECT 'SERIES', COUNT(*) FROM anime_series
UNION ALL
SELECT 'ABILITIES', COUNT(*) FROM abilities;

-- 4. View all data
SELECT '=== USERS ===' as Info;
SELECT * FROM users;

SELECT '=== CHARACTERS ===' as Info;
SELECT * FROM anime_characters;

SELECT '=== SERIES ===' as Info;
SELECT * FROM anime_series;

SELECT '=== ABILITIES ===' as Info;
SELECT * FROM abilities;

-- 5. Test ability-character relationship
SELECT '=== ABILITIES WITH CHARACTER NAMES ===' as Info;
SELECT 
    a.id,
    a.ability_name,
    a.description,
    a.power_level,
    a.category,
    a.character_id,
    c.character_name,
    c.anime_series
FROM abilities a
LEFT JOIN anime_characters c ON a.character_id = c.id;

-- 6. Insert test data (optional - uncomment to test)
-- INSERT INTO anime_characters (character_name, anime_series, role, age, power_level) 
-- VALUES ('Test Character', 'Test Series', 'Protagonist', 25, 9000);

-- INSERT INTO abilities (character_id, ability_name, description, power_level, category)
-- VALUES (LAST_INSERT_ID(), 'Test Ability', 'Test Description', 100, 'Attack');

-- 7. Verify test data was inserted
-- SELECT * FROM anime_characters WHERE character_name = 'Test Character';
-- SELECT * FROM abilities WHERE ability_name = 'Test Ability';
