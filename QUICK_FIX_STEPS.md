# Quick Fix Steps - Database Not Storing Data

## What Was Wrong?

1. **Ability Model had conflicting column mappings** - Fixed ✅
2. **MySQL connection parameters were incomplete** - Fixed ✅
3. **Frontend was using localStorage fallback** - Fixed ✅
4. **Error messages were being hidden** - Fixed ✅

## Quick Start (After Fixes)

### 1. Verify MySQL is Running
```cmd
mysql -u root -proot -e "SELECT 1"
```

### 2. Run Database Verification
```cmd
verify-database.bat
```

### 3. Clean and Start Backend
```cmd
cd springapp
mvnw clean install
mvnw spring-boot:run
```

**Watch for:**
- ✅ `HikariPool-1 - Start completed` (database connected)
- ✅ `Hibernate: create table...` (tables being created)
- ✅ `Started SpringappApplication` (server ready)

### 4. Test Backend API
Open browser: http://localhost:8080/api/characters

Should see: `[]` (empty array)

### 5. Start Frontend
```cmd
cd reactapp
npm start
```

### 6. Clear Browser Data
Open browser console (F12) and run:
```javascript
localStorage.clear()
sessionStorage.clear()
```

### 7. Test Complete Flow

**A. Register User**
1. Go to http://localhost:3000/register
2. Register with: test@test.com / password123
3. Should redirect to login

**B. Verify in Database**
```sql
mysql -u root -proot -D appdb -e "SELECT * FROM users;"
```
You should see your registered user!

**C. Login**
1. Login with registered credentials
2. Should redirect to dashboard

**D. Add Character**
1. Click "Add Character"
2. Fill form:
   - Name: Naruto
   - Series: Naruto
   - Role: Protagonist
   - Age: 17
   - Power: 9000
3. Submit

**E. Verify Character in Database**
```sql
mysql -u root -proot -D appdb -e "SELECT * FROM anime_characters;"
```
You should see Naruto!

**F. Add Ability**
1. Click "Add Ability"
2. Select character: Naruto
3. Fill form:
   - Ability: Rasengan
   - Description: Spinning chakra sphere
   - Power Level: 85
   - Category: Attack
4. Submit

**G. Verify Ability in Database**
```sql
mysql -u root -proot -D appdb -e "SELECT * FROM abilities;"
```
You should see Rasengan with character_id!

## Troubleshooting

### Backend won't start
```cmd
# Check if port 8080 is in use
netstat -ano | findstr :8080

# Kill process if needed
taskkill /PID <PID> /F
```

### MySQL connection error
1. Check MySQL is running: Services → MySQL
2. Verify password in `springapp/src/main/resources/application.properties`
3. Test connection: `mysql -u root -proot`

### Frontend can't connect
1. Verify backend is running on port 8080
2. Check browser console for errors
3. Verify axiosConfig.js has: `baseURL: 'http://localhost:8080/api'`

### Data not saving
1. Check backend console for SQL INSERT statements
2. Look for exceptions in backend logs
3. Run: `mysql -u root -proot -D appdb -e "SHOW TABLES;"`
4. Check table structure: `DESCRIBE abilities;`

## Expected Backend Logs (When Saving Data)

```
Hibernate: insert into users (email, password, role, username) values (?, ?, ?, ?)
Hibernate: insert into anime_characters (age, anime_series, character_name, power_level, role) values (?, ?, ?, ?, ?)
Hibernate: insert into abilities (ability_name, category, character_id, description, power_level) values (?, ?, ?, ?, ?)
```

If you see these logs, data IS being saved!

## Verify Everything Works

Run this SQL to see all your data:
```sql
mysql -u root -proot -D appdb < test-database-storage.sql
```

## Success Checklist

- [ ] MySQL is running
- [ ] Backend starts without errors
- [ ] Frontend starts without errors
- [ ] Can register user → User appears in database
- [ ] Can login → Authentication works
- [ ] Can add character → Character appears in database
- [ ] Can add ability → Ability appears with correct character_id
- [ ] Can add series → Series appears in database
- [ ] Data persists after backend restart
- [ ] No localStorage fallback messages

## If Still Not Working

1. Stop backend and frontend
2. Drop all tables:
```sql
mysql -u root -proot -D appdb -e "DROP TABLE IF EXISTS abilities, anime_characters, anime_series, users;"
```
3. Restart backend (tables will be recreated)
4. Clear browser: `localStorage.clear()`
5. Try again from step 7

## Need More Help?

Check the detailed guide: `DATABASE_FIX_GUIDE.md`
