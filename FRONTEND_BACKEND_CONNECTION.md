# Frontend-Backend Connection Guide

## ✅ Already Connected!

Your frontend and backend are already properly configured and connected. Here's the setup:

## Configuration

### Backend (Spring Boot)
- **Port:** 8080
- **Base URL:** `http://localhost:8080/api`
- **CORS:** Enabled for `http://localhost:8081`
- **Security:** All endpoints open (CSRF disabled)

### Frontend (React)
- **Port:** 8081
- **API Base URL:** `http://localhost:8080/api` (configured in `axiosConfig.js`)

## How to Run

### 1. Start Backend
```bash
cd springapp
mvn spring-boot:run
```
Backend will run on: `http://localhost:8080`

### 2. Start Frontend
```bash
cd reactapp
npm install
npm start
```
Frontend will run on: `http://localhost:8081`

## API Endpoints Available

### Existing (Already Working)
- `POST /api/auth/register` - User registration
- `GET /api/characters` - Get all characters
- `GET /api/characters/{id}` - Get character by ID
- `POST /api/characters` - Create character
- `PUT /api/characters/{id}` - Update character
- `DELETE /api/characters/{id}` - Delete character

### New Endpoints (Ready to Use)
- `GET /api/anime-series` - Get all anime series
- `POST /api/anime-series` - Create anime series
- `GET /api/abilities` - Get all abilities
- `POST /api/abilities` - Create ability
- `GET /api/developments` - Get character developments
- `GET /api/analytics` - Get analytics data
- `GET /api/notifications` - Get notifications
- `GET /api/audit-logs` - Get audit logs
- `GET /api/character-relationships` - Get relationships

## Test Connection

### 1. Start both servers
```bash
# Terminal 1 - Backend
cd springapp
mvn spring-boot:run

# Terminal 2 - Frontend
cd reactapp
npm start
```

### 2. Open browser
Navigate to: `http://localhost:8081`

### 3. Test flow
1. Click "Get Started" or "Login"
2. Enter any email/password
3. Click "Sign In"
4. You should see the dashboard with characters

## Frontend Files Already Configured

### ✅ axiosConfig.js
```javascript
baseURL: 'http://localhost:8080/api'
```

### ✅ Components Using API
- `Login.jsx` - Authentication
- `Register.jsx` - User registration
- `CharacterList.jsx` - Fetch characters
- `AddCharacter.jsx` - Create character
- `EditCharacter.jsx` - Update character

## Troubleshooting

### If frontend can't connect to backend:

1. **Check backend is running:**
```bash
curl http://localhost:8080/api/characters
```

2. **Check CORS configuration:**
Backend allows: `http://localhost:8081` ✅

3. **Check ports:**
- Backend: 8080 ✅
- Frontend: 8081 ✅

4. **Check MySQL:**
Ensure MySQL is running on port 3306

### Common Issues

**Issue:** "Network Error" in frontend
**Solution:** Make sure backend is running on port 8080

**Issue:** "CORS Error"
**Solution:** Already configured! Both CorsConfig.java and SecurityConfig.java allow localhost:8081

**Issue:** "404 Not Found"
**Solution:** Check endpoint URL matches backend controller mapping

## Database Connection

Ensure MySQL is running with these credentials (in `application.properties`):
```properties
spring.datasource.url=jdbc:mysql://localhost:3306/appdb?createDatabaseIfNotExist=true
spring.datasource.username=root
spring.datasource.password=root
```

## Quick Test Commands

### Test Backend Directly
```bash
# Get all characters
curl http://localhost:8080/api/characters

# Create character
curl -X POST http://localhost:8080/api/characters \
  -H "Content-Type: application/json" \
  -d '{
    "characterName": "Test Character",
    "animeSeries": "Test Series",
    "role": "Hero",
    "age": 20,
    "powerLevel": 5000
  }'
```

### Test Frontend Connection
1. Open browser console (F12)
2. Go to Network tab
3. Navigate to `http://localhost:8081`
4. Login and check if API calls are successful (Status 200)

## Summary

✅ Backend configured on port 8080
✅ Frontend configured on port 8081
✅ CORS enabled for frontend
✅ Security configured (all endpoints open)
✅ Axios configured with correct base URL
✅ All components using axios for API calls

**Your frontend and backend are ready to communicate!**

Just start both servers and navigate to `http://localhost:8081` to see your app in action.
