# System Architecture - Anime Character Management System

## 🏗️ Architecture Overview

```
┌─────────────────────────────────────────────────────────────┐
│                     React Frontend                          │
│                  (http://localhost:8081)                    │
│                                                             │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐  │
│  │Abilities │  │Characters│  │  Series  │  │  Users   │  │
│  │   UI     │  │    UI    │  │    UI    │  │    UI    │  │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘  │
└─────────────────────────────────────────────────────────────┘
                            │
                            │ HTTP/REST API
                            │ (CORS Enabled)
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                   Spring Boot Backend                       │
│                  (http://localhost:8080)                    │
│                                                             │
│  ┌──────────────────────────────────────────────────────┐  │
│  │                    Controllers                        │  │
│  │  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌─────┐ │  │
│  │  │Ability   │  │Character │  │  Series  │  │User │ │  │
│  │  │Controller│  │Controller│  │Controller│  │Ctrl │ │  │
│  │  └──────────┘  └──────────┘  └──────────┘  └─────┘ │  │
│  └──────────────────────────────────────────────────────┘  │
│                            │                                │
│  ┌──────────────────────────────────────────────────────┐  │
│  │                     Services                          │  │
│  │  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌─────┐ │  │
│  │  │Ability   │  │Character │  │  Series  │  │User │ │  │
│  │  │Service   │  │Service   │  │Service   │  │Svc  │ │  │
│  │  └──────────┘  └──────────┘  └──────────┘  └─────┘ │  │
│  └──────────────────────────────────────────────────────┘  │
│                            │                                │
│  ┌──────────────────────────────────────────────────────┐  │
│  │                   Repositories                        │  │
│  │  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌─────┐ │  │
│  │  │Ability   │  │Character │  │  Series  │  │User │ │  │
│  │  │Repo      │  │Repo      │  │Repo      │  │Repo │ │  │
│  │  └──────────┘  └──────────┘  └──────────┘  └─────┘ │  │
│  └──────────────────────────────────────────────────────┘  │
│                            │                                │
│  ┌──────────────────────────────────────────────────────┐  │
│  │                      Models                           │  │
│  │  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌─────┐ │  │
│  │  │Ability   │  │Character │  │  Series  │  │User │ │  │
│  │  │Entity    │  │Entity    │  │Entity    │  │Ent  │ │  │
│  │  └──────────┘  └──────────┘  └──────────┘  └─────┘ │  │
│  └──────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
                            │
                            │ JPA/Hibernate
                            │ JDBC
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                      MySQL Database                         │
│                  (localhost:3306/appdb)                     │
│                                                             │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐  │
│  │abilities │  │anime_    │  │anime_    │  │  users   │  │
│  │  table   │  │characters│  │  series  │  │  table   │  │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘  │
└─────────────────────────────────────────────────────────────┘
```

## 📊 Data Flow

### Creating an Entity (e.g., Character)

```
User Action (React UI)
    │
    ▼
React Component
    │
    ▼
HTTP POST Request
    │ (JSON payload)
    ▼
Spring Boot Controller
    │ (@PostMapping)
    ▼
Service Layer
    │ (Business Logic)
    ▼
Repository Layer
    │ (JPA Repository)
    ▼
Hibernate/JPA
    │ (ORM)
    ▼
MySQL Database
    │
    ▼
Data Persisted ✅
    │
    ▼
Response (JSON)
    │
    ▼
React Component
    │
    ▼
UI Updated ✅
```

## 🔄 Request/Response Flow

### Example: Create Character

**1. Frontend Request**
```javascript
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

**2. Backend Processing**
```
AnimeCharacterController.createCharacter()
    ↓
AnimeCharacterService.saveCharacter()
    ↓
AnimeCharacterRepository.save()
    ↓
MySQL INSERT INTO anime_characters...
```

**3. Backend Response**
```json
{
  "id": 1,
  "characterName": "Naruto Uzumaki",
  "animeSeries": "Naruto",
  "role": "Protagonist",
  "age": 17,
  "powerLevel": 95
}
```

**4. Frontend Updates**
```
React Component receives response
    ↓
State updated with new character
    ↓
UI re-renders with new data
```

## 🗂️ Project Structure

```
Anime-Character-Management-System/
│
├── reactapp/                          # Frontend
│   ├── src/
│   │   ├── components/               # React components
│   │   ├── App.jsx                   # Main app
│   │   └── index.js                  # Entry point
│   └── package.json
│
├── springapp/                         # Backend
│   ├── src/main/java/com/examly/springapp/
│   │   ├── controller/               # REST Controllers
│   │   │   ├── AbilityController.java
│   │   │   ├── AnimeCharacterController.java
│   │   │   ├── AnimeSeriesController.java
│   │   │   └── UserController.java
│   │   │
│   │   ├── service/                  # Business Logic
│   │   │   ├── AbilityService.java
│   │   │   ├── AnimeCharacterService.java
│   │   │   ├── AnimeSeriesService.java
│   │   │   └── UserService.java
│   │   │
│   │   ├── repository/               # Data Access
│   │   │   ├── AbilityRepository.java
│   │   │   ├── AnimeCharacterRepository.java
│   │   │   ├── AnimeSeriesRepository.java
│   │   │   └── UserRepository.java
│   │   │
│   │   ├── model/                    # Entities
│   │   │   ├── Ability.java
│   │   │   ├── AnimeCharacter.java
│   │   │   ├── AnimeSeries.java
│   │   │   └── User.java
│   │   │
│   │   ├── config/                   # Configuration
│   │   │   ├── CorsConfig.java
│   │   │   └── SecurityConfig.java
│   │   │
│   │   └── SpringappApplication.java # Main class
│   │
│   ├── src/main/resources/
│   │   └── application.properties    # DB config
│   │
│   └── pom.xml                       # Maven dependencies
│
└── Database (MySQL)
    └── appdb                         # Database name
        ├── abilities
        ├── anime_characters
        ├── anime_series
        └── users
```

## 🔐 Security & CORS

### CORS Configuration
```java
@CrossOrigin(origins = "http://localhost:8081")
```
- Allows React frontend to access backend
- Configured on all controllers
- Also configured globally in SecurityConfig

### Security Configuration
```java
.authorizeHttpRequests(auth -> auth
    .requestMatchers("/**").permitAll()
)
```
- All endpoints are public (no authentication required)
- CSRF disabled for REST API
- Can be enhanced with JWT authentication later

## 🔌 API Endpoints Summary

| Entity     | Endpoint                  | Method | Description        |
|------------|---------------------------|--------|--------------------|
| Abilities  | /api/abilities            | GET    | Get all abilities  |
| Abilities  | /api/abilities/{id}       | GET    | Get by ID          |
| Abilities  | /api/abilities            | POST   | Create ability     |
| Abilities  | /api/abilities/{id}       | PUT    | Update ability     |
| Abilities  | /api/abilities/{id}       | DELETE | Delete ability     |
| Characters | /api/characters           | GET    | Get all characters |
| Characters | /api/characters/{id}      | GET    | Get by ID          |
| Characters | /api/characters           | POST   | Create character   |
| Characters | /api/characters/{id}      | PUT    | Update character   |
| Characters | /api/characters/{id}      | DELETE | Delete character   |
| Series     | /api/anime-series         | GET    | Get all series     |
| Series     | /api/anime-series/{id}    | GET    | Get by ID          |
| Series     | /api/anime-series         | POST   | Create series      |
| Series     | /api/anime-series/{id}    | PUT    | Update series      |
| Series     | /api/anime-series/{id}    | DELETE | Delete series      |
| Users      | /api/users                | GET    | Get all users      |
| Users      | /api/users/{id}           | GET    | Get by ID          |
| Users      | /api/users                | POST   | Create user        |
| Users      | /api/users/{id}           | PUT    | Update user        |
| Users      | /api/users/{id}           | DELETE | Delete user        |

## 🗄️ Database Schema

### Relationships
```
AnimeCharacter (1) ──── (Many) Ability
    │
    └─ One character can have many abilities
```

### Tables

**abilities**
- id (PK)
- ability_name
- description
- power_level
- category
- character_id (FK)

**anime_characters**
- id (PK)
- character_name
- anime_series
- role
- age
- power_level

**anime_series**
- id (PK)
- title
- genre
- studio
- episodes
- release_date
- status
- popularity

**users**
- id (PK)
- email (UNIQUE)
- password
- username
- role

## 🚀 Technology Stack

### Frontend
- React 18
- React Router
- Axios (HTTP client)
- CSS3 (Enhanced UI)

### Backend
- Spring Boot 3.0.1
- Spring Data JPA
- Spring Security
- Hibernate (ORM)
- MySQL Connector

### Database
- MySQL 8.0

### Build Tools
- Maven (Backend)
- npm (Frontend)

## 📈 Performance Considerations

1. **Connection Pooling**: Configured in Spring Boot
2. **Lazy Loading**: JPA entities use lazy loading by default
3. **Pagination**: Available for characters endpoint
4. **Caching**: Can be added with @Cacheable annotations
5. **Indexing**: Database indexes on primary keys

## 🔧 Configuration Files

### application.properties
```properties
spring.datasource.url=jdbc:mysql://localhost:3306/appdb
spring.datasource.username=root
spring.datasource.password=root
spring.jpa.hibernate.ddl-auto=update
server.port=8080
```

### package.json (React)
```json
{
  "proxy": "http://localhost:8080"
}
```

## ✅ System Status

- ✅ Frontend: Running on port 8081
- ✅ Backend: Running on port 8080
- ✅ Database: MySQL on port 3306
- ✅ CORS: Configured and working
- ✅ All CRUD operations: Functional
- ✅ Data persistence: Working

Your system is fully operational! 🎉
