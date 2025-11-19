-- Fix Database Schema to Match Entity Models
USE appdb;

-- Drop existing tables if they exist
DROP TABLE IF EXISTS abilities;
DROP TABLE IF EXISTS characters;
DROP TABLE IF EXISTS anime_characters;

-- Create anime_characters table (matching AnimeCharacter entity)
CREATE TABLE anime_characters (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    character_name VARCHAR(255) NOT NULL,
    anime_series VARCHAR(255),
    role VARCHAR(255),
    age INT,
    power_level INT
);

-- Create abilities table (matching Ability entity)
CREATE TABLE abilities (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    ability_name VARCHAR(255) NOT NULL,
    description VARCHAR(1000),
    power_level INT,
    category VARCHAR(255),
    character_id BIGINT,
    FOREIGN KEY (character_id) REFERENCES anime_characters(id) ON DELETE CASCADE
);

-- Insert Sample Characters
INSERT INTO anime_characters (character_name, anime_series, role, age, power_level) VALUES
('Naruto Uzumaki', 'Naruto', 'Protagonist', 17, 9500),
('Sasuke Uchiha', 'Naruto', 'Deuteragonist', 17, 9200),
('Luffy', 'One Piece', 'Captain', 19, 8500),
('Zoro', 'One Piece', 'Swordsman', 21, 8000),
('Eren Yeager', 'Attack on Titan', 'Protagonist', 19, 12000),
('Mikasa Ackerman', 'Attack on Titan', 'Soldier', 19, 9800),
('Izuku Midoriya', 'My Hero Academia', 'Student', 16, 7500),
('Tanjiro Kamado', 'Demon Slayer', 'Demon Slayer', 15, 8200);

-- Insert Sample Abilities
INSERT INTO abilities (ability_name, description, power_level, category, character_id) VALUES
('Rasengan', 'A spinning ball of chakra', 8500, 'Ninjutsu', 1),
('Shadow Clone Jutsu', 'Creates multiple clones', 7000, 'Ninjutsu', 1),
('Chidori', 'Lightning blade technique', 8800, 'Ninjutsu', 2),
('Gear Fourth', 'Advanced rubber transformation', 9000, 'Devil Fruit', 3),
('Titan Transformation', 'Transform into Attack Titan', 15000, 'Titan Power', 5),
('One For All', 'Stockpiled power quirk', 10000, 'Quirk', 7),
('Water Breathing', 'Sword technique using water forms', 8500, 'Breathing Style', 8);

SELECT 'Database schema fixed successfully!' AS Status;
SELECT COUNT(*) AS Characters FROM anime_characters;
SELECT COUNT(*) AS Abilities FROM abilities;
