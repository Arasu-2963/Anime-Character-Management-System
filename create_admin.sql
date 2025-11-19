-- Create admin user manually
-- Password: admin123 (BCrypt encoded)

USE appdb;

INSERT INTO users (email, username, password_hash, role, is_active, created_date)
VALUES (
    'admin@anime.com',
    'admin',
    '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy',
    'ADMIN',
    1,
    NOW()
);

-- Login credentials:
-- Email: admin@anime.com
-- Password: admin123
