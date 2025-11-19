# MySQL Storage Configuration

## ✅ Backend is Already Configured for MySQL

Your Spring Boot backend is configured to store ALL data in MySQL database.

### Database Configuration
- **Database Name:** `appdb`
- **Host:** `localhost:3306`
- **Username:** `root`
- **Password:** `root`
- **Auto-create:** Yes (database created automatically)

### Configuration File
`springapp/src/main/resources/application.properties`
```properties
spring.datasource.url=jdbc:mysql://localhost:3306/appdb?createDatabaseIfNotExist=true
spring.datasource.username=root
spring.datasource.password=root
spring.jpa.hibernate.ddl-auto=update
```

## How Data is Stored

### 1. Tables Auto-Created
When you start the backend, Hibernate automatically creates these tables:
- `abilities`
- `anime_characters`
- `anime_series`
- `users`

### 2. Data Flow
```
React Form → HTTP POST → Spring Controller → Service → Repository → MySQL Database
```

### 3. All Operations Use MySQL
- ✅ Create (POST) → INSERT INTO
- ✅ Read (GET) → SELECT FROM
- ✅ Update (PUT) → UPDATE
- ✅ Delete (DELETE) → DELETE FROM

## Verify MySQL Storage

### Method 1: Run Verification Script
```bash
verify-mysql-storage.bat
```
This will:
1. Create test data via API
2. Retrieve data from MySQL
3. Display results

### Method 2: Check MySQL Directly
```sql
-- Connect to MySQL
mysql -u root -p

-- Use the database
USE appdb;

-- Show all tables
SHOW TABLES;

-- View data
SELECT * FROM anime_characters;
SELECT * FROM anime_series;
SELECT * FROM abilities;
SELECT * FROM users;
```

### Method 3: Check Backend Logs
When backend is running, you'll see SQL queries:
```
Hibernate: insert into anime_characters (age, anime_series, character_name, power_level, role) values (?, ?, ?, ?, ?)
Hibernate: select * from anime_characters
```

## Confirm Storage is Working

### Test 1: Create Data via UI
1. Start backend: `start-backend.bat`
2. Start frontend: `cd reactapp && npm start`
3. Create a character in the UI
4. Check MySQL:
   ```sql
   SELECT * FROM anime_characters;
   ```
5. You should see the character ✅

### Test 2: Restart Backend
1. Create some data
2. Stop backend (Ctrl+C)
3. Start backend again
4. Data should still be there ✅

### Test 3: Check Backend Console
Look for these logs:
```
Hibernate: create table if not exists anime_characters...
Hibernate: insert into anime_characters...
```

## Database Tables Schema

### anime_characters
```sql
CREATE TABLE anime_characters (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  character_name VARCHAR(255),
  anime_series VARCHAR(255),
  role VARCHAR(255),
  age INT,
  power_level INT
);
```

### anime_series
```sql
CREATE TABLE anime_series (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  title VARCHAR(255),
  genre VARCHAR(255),
  studio VARCHAR(255),
  episodes INT,
  release_date DATE,
  status VARCHAR(255),
  popularity INT
);
```

### abilities
```sql
CREATE TABLE abilities (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  ability_name VARCHAR(255),
  description VARCHAR(1000),
  power_level INT,
  category VARCHAR(255),
  character_id BIGINT
);
```

### users
```sql
CREATE TABLE users (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  username VARCHAR(255),
  role VARCHAR(255)
);
```

## Important Notes

### ✅ Data Persistence
- All data is stored in MySQL
- Data persists across backend restarts
- Data persists across browser refreshes
- Data is NOT stored in localStorage (except for fallback in AddCharacter)

### ✅ Automatic Features
- Database auto-created on first run
- Tables auto-created by Hibernate
- Schema auto-updated when models change

### ✅ Configuration
- No additional setup needed
- MySQL connection configured in application.properties
- JPA/Hibernate handles all SQL operations

## Troubleshooting

### If Data Not Saving

1. **Check MySQL is Running**
   ```bash
   # Windows
   net start MySQL80
   ```

2. **Verify Database Exists**
   ```sql
   SHOW DATABASES;
   -- Should see 'appdb'
   ```

3. **Check Backend Logs**
   - Look for connection errors
   - Check for SQL exceptions

4. **Verify Connection**
   - Host: localhost:3306
   - Username: root
   - Password: root

### Common Issues

**Issue:** "Access denied for user 'root'"
**Solution:** Update password in application.properties

**Issue:** "Unknown database 'appdb'"
**Solution:** Database will be created automatically, ensure MySQL is running

**Issue:** "Communications link failure"
**Solution:** Ensure MySQL is running on port 3306

## Verification Checklist

- [ ] MySQL is running
- [ ] Backend starts without errors
- [ ] Can see SQL queries in backend console
- [ ] Can create data via UI
- [ ] Data appears in MySQL database
- [ ] Data persists after backend restart
- [ ] Data persists after browser refresh

## Quick Commands

```bash
# Start backend (connects to MySQL)
start-backend.bat

# Verify MySQL storage
verify-mysql-storage.bat

# Check backend status
check-backend.bat

# Test all endpoints
test-backend.bat
```

## Summary

✅ Your backend is **already configured** to store data in MySQL
✅ All CRUD operations use MySQL database
✅ Data persists permanently in MySQL
✅ No additional configuration needed
✅ Just ensure MySQL is running before starting backend

**Database:** `appdb` on `localhost:3306`
**Tables:** Auto-created by Hibernate
**Storage:** All data stored in MySQL, not localStorage

Your data is being stored in MySQL! 🎉
