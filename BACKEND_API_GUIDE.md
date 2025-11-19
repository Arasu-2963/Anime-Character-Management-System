# Backend API Guide - Anime Character Management System

## Base URL
```
http://localhost:8080
```

## API Endpoints

### 1. Abilities API
**Base Path:** `/api/abilities`

#### Get All Abilities
```
GET http://localhost:8080/api/abilities
```

#### Get Ability by ID
```
GET http://localhost:8080/api/abilities/{id}
```

#### Create Ability
```
POST http://localhost:8080/api/abilities
Content-Type: application/json

{
  "abilityName": "Rasengan",
  "description": "A spinning ball of chakra",
  "powerLevel": 85,
  "category": "Ninjutsu",
  "characterId": 1
}
```

#### Update Ability
```
PUT http://localhost:8080/api/abilities/{id}
Content-Type: application/json

{
  "abilityName": "Rasengan",
  "description": "Updated description",
  "powerLevel": 90,
  "category": "Ninjutsu",
  "characterId": 1
}
```

#### Delete Ability
```
DELETE http://localhost:8080/api/abilities/{id}
```

---

### 2. Characters API
**Base Path:** `/api/characters`

#### Get All Characters
```
GET http://localhost:8080/api/characters
```

#### Get Characters (Paged)
```
GET http://localhost:8080/api/characters/paged?page=0&size=10&sortBy=id&direction=asc
```

#### Get Character by ID
```
GET http://localhost:8080/api/characters/{id}
```

#### Create Character
```
POST http://localhost:8080/api/characters
Content-Type: application/json

{
  "characterName": "Naruto Uzumaki",
  "animeSeries": "Naruto",
  "role": "Protagonist",
  "age": 17,
  "powerLevel": 95
}
```

#### Update Character
```
PUT http://localhost:8080/api/characters/{id}
Content-Type: application/json

{
  "characterName": "Naruto Uzumaki",
  "animeSeries": "Naruto Shippuden",
  "role": "Protagonist",
  "age": 19,
  "powerLevel": 100
}
```

#### Delete Character
```
DELETE http://localhost:8080/api/characters/{id}
```

#### Get Characters by Series
```
GET http://localhost:8080/api/characters/series/{seriesName}
```

---

### 3. Anime Series API
**Base Path:** `/api/anime-series`

#### Get All Series
```
GET http://localhost:8080/api/anime-series
```

#### Get Series by ID
```
GET http://localhost:8080/api/anime-series/{id}
```

#### Create Series
```
POST http://localhost:8080/api/anime-series
Content-Type: application/json

{
  "title": "Naruto",
  "genre": "Action, Adventure",
  "studio": "Pierrot",
  "episodes": 220,
  "releaseDate": "2002-10-03",
  "status": "Completed",
  "popularity": 95
}
```

#### Update Series
```
PUT http://localhost:8080/api/anime-series/{id}
Content-Type: application/json

{
  "title": "Naruto",
  "genre": "Action, Adventure, Fantasy",
  "studio": "Pierrot",
  "episodes": 220,
  "releaseDate": "2002-10-03",
  "status": "Completed",
  "popularity": 98
}
```

#### Delete Series
```
DELETE http://localhost:8080/api/anime-series/{id}
```

---

### 4. Users API
**Base Path:** `/api/users`

#### Get All Users
```
GET http://localhost:8080/api/users
```

#### Get User by ID
```
GET http://localhost:8080/api/users/{id}
```

#### Create User
```
POST http://localhost:8080/api/users
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123",
  "username": "johndoe",
  "role": "USER"
}
```

#### Update User
```
PUT http://localhost:8080/api/users/{id}
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "newpassword123",
  "username": "johndoe",
  "role": "ADMIN"
}
```

#### Delete User
```
DELETE http://localhost:8080/api/users/{id}
```

---

## Testing with cURL

### Test Abilities
```bash
# Create Ability
curl -X POST http://localhost:8080/api/abilities -H "Content-Type: application/json" -d "{\"abilityName\":\"Rasengan\",\"description\":\"Spinning chakra ball\",\"powerLevel\":85,\"category\":\"Ninjutsu\"}"

# Get All Abilities
curl http://localhost:8080/api/abilities
```

### Test Characters
```bash
# Create Character
curl -X POST http://localhost:8080/api/characters -H "Content-Type: application/json" -d "{\"characterName\":\"Naruto\",\"animeSeries\":\"Naruto\",\"role\":\"Protagonist\",\"age\":17,\"powerLevel\":95}"

# Get All Characters
curl http://localhost:8080/api/characters
```

### Test Series
```bash
# Create Series
curl -X POST http://localhost:8080/api/anime-series -H "Content-Type: application/json" -d "{\"title\":\"Naruto\",\"genre\":\"Action\",\"studio\":\"Pierrot\",\"episodes\":220,\"releaseDate\":\"2002-10-03\",\"status\":\"Completed\",\"popularity\":95}"

# Get All Series
curl http://localhost:8080/api/anime-series
```

### Test Users
```bash
# Create User
curl -X POST http://localhost:8080/api/users -H "Content-Type: application/json" -d "{\"email\":\"test@test.com\",\"password\":\"test123\",\"username\":\"testuser\",\"role\":\"USER\"}"

# Get All Users
curl http://localhost:8080/api/users
```

---

## Database Configuration

The application uses MySQL database with the following configuration:
- **Database:** appdb
- **Host:** localhost:3306
- **Username:** root
- **Password:** root

The database tables are auto-created by Hibernate on application startup.

---

## Starting the Backend

1. Ensure MySQL is running
2. Navigate to springapp directory
3. Run: `mvn spring-boot:run`
4. Backend will start on port 8080

---

## CORS Configuration

The backend is configured to accept requests from:
- http://localhost:8081 (React frontend)
- http://localhost:3000
- http://127.0.0.1:3000

All HTTP methods (GET, POST, PUT, DELETE, OPTIONS) are allowed.
