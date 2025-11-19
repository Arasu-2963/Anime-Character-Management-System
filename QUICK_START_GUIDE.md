# Quick Start Guide - Anime Character Management System

## 🚀 Start Everything in 3 Steps

### Step 1: Start MySQL
Ensure MySQL is running on your system with:
- Host: localhost:3306
- Username: root
- Password: root

### Step 2: Start Backend
```bash
start-backend.bat
```
Wait for the message: "Started SpringappApplication"

### Step 3: Start Frontend
```bash
cd reactapp
npm start
```
Frontend will open on http://localhost:8081

---

## ✅ Verify Everything is Working

### Check Backend Status
```bash
check-backend.bat
```

### Test All Endpoints
```bash
test-backend.bat
```

---

## 📝 What You Can Do Now

### 1. Add Abilities
- Navigate to Abilities section in your React app
- Click "Add Ability"
- Fill in the form:
  - Ability Name (e.g., "Rasengan")
  - Description
  - Power Level (1-100)
  - Category (e.g., "Ninjutsu")
  - Character ID (optional)
- Click Save
- ✅ Data is stored in MySQL database

### 2. Add Characters
- Navigate to Characters section
- Click "Add Character"
- Fill in the form:
  - Character Name (e.g., "Naruto Uzumaki")
  - Anime Series (e.g., "Naruto")
  - Role (e.g., "Protagonist")
  - Age
  - Power Level
- Click Save
- ✅ Data is stored in MySQL database

### 3. Add Series
- Navigate to Series section
- Click "Add Series"
- Fill in the form:
  - Title (e.g., "Naruto")
  - Genre (e.g., "Action, Adventure")
  - Studio (e.g., "Pierrot")
  - Episodes
  - Release Date
  - Status (e.g., "Completed")
  - Popularity (1-100)
- Click Save
- ✅ Data is stored in MySQL database

### 4. Add Users
- Navigate to Users section
- Click "Add User"
- Fill in the form:
  - Email
  - Password
  - Username
  - Role (USER or ADMIN)
- Click Save
- ✅ Data is stored in MySQL database

---

## 🔧 Backend API Endpoints

All endpoints are accessible at `http://localhost:8080`

### Abilities
- `GET /api/abilities` - List all
- `POST /api/abilities` - Create new
- `PUT /api/abilities/{id}` - Update
- `DELETE /api/abilities/{id}` - Delete

### Characters
- `GET /api/characters` - List all
- `POST /api/characters` - Create new
- `PUT /api/characters/{id}` - Update
- `DELETE /api/characters/{id}` - Delete

### Series
- `GET /api/anime-series` - List all
- `POST /api/anime-series` - Create new
- `PUT /api/anime-series/{id}` - Update
- `DELETE /api/anime-series/{id}` - Delete

### Users
- `GET /api/users` - List all
- `POST /api/users` - Create new
- `PUT /api/users/{id}` - Update
- `DELETE /api/users/{id}` - Delete

---

## 🗄️ Database Tables

The following tables are auto-created in MySQL:

1. **abilities**
   - id, ability_name, description, power_level, category, character_id

2. **anime_characters**
   - id, character_name, anime_series, role, age, power_level

3. **anime_series**
   - id, title, genre, studio, episodes, release_date, status, popularity

4. **users**
   - id, email, password, username, role

---

## 🐛 Troubleshooting

### Backend won't start
- Check if MySQL is running
- Verify port 8080 is not in use
- Check console for error messages

### Frontend can't connect to backend
- Verify backend is running: `check-backend.bat`
- Check if backend is on port 8080
- Look for CORS errors in browser console

### Data not saving
- Check backend console for SQL errors
- Verify MySQL database `appdb` exists
- Ensure all required fields are filled

### CORS errors
- Backend is configured for http://localhost:8081
- If using different port, update SecurityConfig.java

---

## 📚 Additional Resources

- **API Documentation**: See `BACKEND_API_GUIDE.md`
- **Backend Fixes**: See `BACKEND_FIXES_COMPLETE.md`
- **Test Script**: Run `test-backend.bat`

---

## ✨ Features Working

✅ Create, Read, Update, Delete (CRUD) for:
- Abilities
- Characters
- Series
- Users

✅ Data persistence in MySQL
✅ CORS configured for React frontend
✅ RESTful API endpoints
✅ Automatic database table creation
✅ No authentication required (all endpoints public)

---

## 🎯 Success Checklist

- [ ] MySQL is running
- [ ] Backend started successfully (port 8080)
- [ ] Frontend started successfully (port 8081)
- [ ] Can create abilities
- [ ] Can create characters
- [ ] Can create series
- [ ] Can create users
- [ ] Data persists after page refresh
- [ ] Can view all created data
- [ ] Can update existing data
- [ ] Can delete data

If all items are checked, your system is fully operational! 🎉

---

## 💡 Pro Tips

1. **Test with cURL first**: Use `test-backend.bat` to verify backend before testing UI
2. **Check browser console**: Look for network errors if data doesn't save
3. **Monitor backend logs**: Watch the console for SQL queries and errors
4. **Use Postman**: For advanced API testing
5. **Database GUI**: Use MySQL Workbench to view data directly

---

## 🆘 Need Help?

1. Run `check-backend.bat` to verify backend status
2. Check backend console for error messages
3. Check browser console for frontend errors
4. Verify MySQL is running and accessible
5. Ensure all ports are available (8080, 8081, 3306)

Your Anime Character Management System is ready to use! 🚀
