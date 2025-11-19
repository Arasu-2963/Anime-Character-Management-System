-- Check MySQL Data Storage
-- Run this in MySQL Workbench or command line

-- Use the database
USE appdb;

-- Show all tables
SHOW TABLES;

-- Count records in each table
SELECT 'Characters' AS Table_Name, COUNT(*) AS Record_Count FROM anime_characters
UNION ALL
SELECT 'Series', COUNT(*) FROM anime_series
UNION ALL
SELECT 'Abilities', COUNT(*) FROM abilities
UNION ALL
SELECT 'Users', COUNT(*) FROM users;

-- View all data
SELECT '=== CHARACTERS ===' AS Info;
SELECT * FROM anime_characters;

SELECT '=== SERIES ===' AS Info;
SELECT * FROM anime_series;

SELECT '=== ABILITIES ===' AS Info;
SELECT * FROM abilities;

SELECT '=== USERS ===' AS Info;
SELECT * FROM users;

-- Show table structures
DESCRIBE anime_characters;
DESCRIBE anime_series;
DESCRIBE abilities;
DESCRIBE users;
