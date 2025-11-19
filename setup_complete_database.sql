-- Complete Database Setup for Anime Character Management System
DROP DATABASE IF EXISTS appdb;
CREATE DATABASE appdb;
USE appdb;

-- Users Table
CREATE TABLE users (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    username VARCHAR(255),
    password_hash VARCHAR(255) NOT NULL,
    role VARCHAR(50) DEFAULT 'USER',
    studio_id BIGINT,
    specialty VARCHAR(255),
    created_date DATETIME DEFAULT CURRENT_TIMESTAMP,
    last_login DATETIME,
    is_active BOOLEAN DEFAULT TRUE
);

-- Anime Series Table
CREATE TABLE anime_series (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    genre VARCHAR(255),
    release_year INT,
    episodes INT,
    created_date DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Characters Table
CREATE TABLE characters (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    character_name VARCHAR(255) NOT NULL,
    anime_series VARCHAR(255),
    role VARCHAR(255),
    age INT,
    power_level INT,
    image VARCHAR(500),
    created_date DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Abilities Table
CREATE TABLE abilities (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    power_level INT,
    character_id BIGINT,
    created_date DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (character_id) REFERENCES characters(id) ON DELETE CASCADE
);

-- Insert Admin User (password: admin123)
INSERT INTO users (email, username, password_hash, role, is_active, created_date)
VALUES (
    'admin@anime.com',
    'admin',
    '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy',
    'ADMIN',
    TRUE,
    NOW()
);

-- Insert Test User (password: user123)
INSERT INTO users (email, username, password_hash, role, is_active, created_date)
VALUES (
    'user@anime.com',
    'user',
    '$2a$10$dXJ3SW6G7P50lGmMkkmwe.20cQQubK3.HZWzG3YB1tlRy.fqvM/BG',
    'USER',
    TRUE,
    NOW()
);

-- Insert Sample Anime Series
INSERT INTO anime_series (name, genre, release_year, episodes) VALUES
('Naruto', 'Action, Adventure', 2002, 220),
('One Piece', 'Adventure, Fantasy', 1999, 1000),
('Attack on Titan', 'Action, Dark Fantasy', 2013, 87),
('My Hero Academia', 'Action, Superhero', 2016, 113),
('Demon Slayer', 'Action, Supernatural', 2019, 44);

-- Insert Sample Characters
INSERT INTO characters (character_name, anime_series, role, age, power_level) VALUES
('Naruto Uzumaki', 'Naruto', 'Protagonist', 17, 9500),
('Sasuke Uchiha', 'Naruto', 'Deuteragonist', 17, 9200),
('Luffy', 'One Piece', 'Captain', 19, 8500),
('Zoro', 'One Piece', 'Swordsman', 21, 8000),
('Eren Yeager', 'Attack on Titan', 'Protagonist', 19, 12000),
('Mikasa Ackerman', 'Attack on Titan', 'Soldier', 19, 9800),
('Izuku Midoriya', 'My Hero Academia', 'Student', 16, 7500),
('Tanjiro Kamado', 'Demon Slayer', 'Demon Slayer', 15, 8200);

-- Insert Sample Abilities
INSERT INTO abilities (name, description, power_level, character_id) VALUES
('Rasengan', 'A spinning ball of chakra', 8500, 1),
('Shadow Clone Jutsu', 'Creates multiple clones', 7000, 1),
('Chidori', 'Lightning blade technique', 8800, 2),
('Gear Fourth', 'Advanced rubber transformation', 9000, 3),
('Titan Transformation', 'Transform into Attack Titan', 15000, 5),
('One For All', 'Stockpiled power quirk', 10000, 7),
('Water Breathing', 'Sword technique using water forms', 8500, 8);

SELECT 'Database setup completed successfully!' AS Status;
SELECT 'Admin Login: admin@anime.com / admin123' AS Credentials;
SELECT 'User Login: user@anime.com / user123' AS Credentials;
