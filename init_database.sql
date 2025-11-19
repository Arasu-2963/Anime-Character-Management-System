-- Initialize database and create admin user
DROP DATABASE IF EXISTS appdb;
CREATE DATABASE appdb;
USE appdb;

-- Create users table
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

-- Insert admin user (password: admin123)
INSERT INTO users (email, username, password_hash, role, is_active, created_date)
VALUES (
    'admin@anime.com',
    'admin',
    '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy',
    'ADMIN',
    TRUE,
    NOW()
);

-- Insert test user (password: user123)
INSERT INTO users (email, username, password_hash, role, is_active, created_date)
VALUES (
    'user@anime.com',
    'user',
    '$2a$10$dXJ3SW6G7P50lGmMkkmwe.20cQQubK3.HZWzG3YB1tlRy.fqvM/BG',
    'USER',
    TRUE,
    NOW()
);

SELECT 'Database initialized successfully!' AS message;
SELECT * FROM users;
