# Database Storage Fix Guide

## Issues Found and Fixed

### 1. **Ability Model - Column Mapping Conflict** ✅ FIXED
**Problem:** The Ability entity had both a `@ManyToOne` relationship AND a separate `@Column` for `character_id`, causing Hibernate to fail silently.

**Fix Applied:**
- Removed the conflicting `@ManyToOne` relationship
- Kept only the `@Column(name = "character_id")` mapping
- Removed unused getter/setter methods

### 2. **Application Properties - Missing MySQL Parameters** ✅ FIXED
**Problem:** Missing critical MySQL connection parameters causing connection issues.

**Fix Applied:**
- Added `useSSL=false`
- Added `allowPublicKeyRetrieval=true`
- Added `serverTimezone=UTC`
- Added proper driver class name
- Enhanced JPA logging for debugging

### 3. **Frontend Axios Config - Wrong Base URL** ✅ FIXED
**Problem:** The `.env` file had a hardcoded examly.io URL instead of localhost.

**Fix Applied:**
- Ensured axiosConfig.js uses `http://localhost:8080/api`
- Added timeout configuration
- Enhanced error logging

### 4. **LocalStorage Fallback Masking Issues** ✅ FIXED
**Problem:** Frontend code was falling back to localStorage on errors, hiding database problems.

**Fix Applied:**
- Removed localStorage fallback from AddCharacter
- Removed localStorage fallback from Login
- Removed localStorage fallback from Register
- Added proper error messages to indicate backend connectivity

## Verification Steps

### Step 1: Verify MySQL is Running
```cmd
mysql -u root -p
```
Enter password: `root`

### Step 2: Check Database Exists
```sql
SHOW DATABASES;
USE appdb;
SHOW TABLES;
```

### Step 3: Verify Table Structure
```sql
DESCRIBE users;
DESCRIBE anime_characters;
DESCRIBE anime_series;
DESCRIBE abilities;
```

Expected `abilities` table structure:
```
+---------------+--------------+------+-----+---------+----------------+
| Field         | Type         | Null | Key | Default | Extra          |
+---------------+--------------+------+-----+---------+----------------+
| id            | bigint       | NO   | PRI | NULL    | auto_increment |
| character_id  | bigint       | NO   |     | NULL    |                |
| ability_name  | varchar(255) | YES  |     | NULL    |                |
| description   | varchar(1000)| YES  |     | NULL    |                |
| power_level   | int          | YES  |     | NULL    |                |
| category      | varchar(255) | YES  |     | NULL    |                |
+---------------+--------------+------+-----+---------+----------------+
```

### Step 4: Clean Start (If Needed)
If tables have wrong structure, drop and recreate:
```sql
DROP TABLE IF EXISTS abilities;
DROP TABLE IF EXISTS anime_characters;
DROP TABLE IF EXISTS anime_series;
DROP TABLE IF EXISTS users;
```

Then restart the Spring Boot backend - it will recreate tables with correct structure.

### Step 5: Start Backend
```cmd
cd springapp
mvnw clean install
mvnw spring-boot:run
```

Watch for these log messages:
- `Hibernate: create table abilities ...` (if tables don't exist)
- `HikariPool-1 - Start completed.` (connection pool started)
- `Started SpringappApplication` (app started successfully)

### Step 6: Test Database Connection
Open browser: http://localhost:8080/api/characters

Should return: `[]` (empty array, not an error)

### Step 7: Start Frontend
```cmd
cd reactapp
npm start
```

### Step 8: Test Full Flow

1. **Register a User**
   - Go to http://localhost:3000/register
   - Register with email/password
   - Check MySQL: `SELECT * FROM users;`

2. **Login**
   - Login with registered credentials
   - Should redirect to dashboard

3. **Add a Character**
   - Go to Add Character
   - Fill form and submit
   - Check MySQL: `SELECT * FROM anime_characters;`

4. **Add an Ability**
   - Go to Add Ability
   - Select character, fill form
   - Check MySQL: `SELECT * FROM abilities;`

5. **Add an Anime Series**
   - Go to Add Series
   - Fill form and submit
   - Check MySQL: `SELECT * FROM anime_series;`

## Common Issues and Solutions

### Issue: "Access denied for user 'root'@'localhost'"
**Solution:** Update password in `application.properties`:
```properties
spring.datasource.password=YOUR_ACTUAL_PASSWORD
```

### Issue: "Unknown database 'appdb'"
**Solution:** Create database manually:
```sql
CREATE DATABASE appdb;
```

### Issue: "Table doesn't exist"
**Solution:** Ensure `spring.jpa.hibernate.ddl-auto=update` in application.properties and restart backend.

### Issue: "Cannot connect to server"
**Solution:** 
1. Verify backend is running on port 8080
2. Check for port conflicts: `netstat -ano | findstr :8080`
3. Check backend logs for errors

### Issue: Data not persisting
**Solution:**
1. Check backend console for SQL statements (should see INSERT queries)
2. Verify no exceptions in backend logs
3. Check MySQL general log: `SET GLOBAL general_log = 'ON';`
4. Query tables directly to confirm data

## Testing Queries

```sql
-- Check all data
SELECT * FROM users;
SELECT * FROM anime_characters;
SELECT * FROM anime_series;
SELECT * FROM abilities;

-- Check abilities with character names
SELECT a.*, c.character_name 
FROM abilities a 
LEFT JOIN anime_characters c ON a.character_id = c.id;

-- Count records
SELECT 
  (SELECT COUNT(*) FROM users) as users,
  (SELECT COUNT(*) FROM anime_characters) as characters,
  (SELECT COUNT(*) FROM anime_series) as series,
  (SELECT COUNT(*) FROM abilities) as abilities;
```

## Success Indicators

✅ Backend starts without errors
✅ MySQL connection pool initializes
✅ Tables are created automatically
✅ Frontend can reach backend (no CORS errors)
✅ Registration creates user in database
✅ Login authenticates against database
✅ Characters are saved to database
✅ Abilities are saved with correct character_id
✅ Series are saved to database
✅ Data persists after server restart

## Next Steps After Fix

1. Clear browser localStorage: `localStorage.clear()` in console
2. Restart both backend and frontend
3. Test complete user flow from registration to data entry
4. Verify all data in MySQL after each operation
