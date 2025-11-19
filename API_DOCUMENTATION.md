# Anime Character Management System - API Documentation

## Base URL
```
http://localhost:8080/api
```

## Entities Overview

### 1. Users
**Endpoint:** `/api/users`

**Fields:**
- id (Long) - Auto-generated
- username (String) - Unique, required
- email (String) - Unique, required
- passwordHash (String) - Required
- role (String)
- studioId (Long)
- specialty (String)
- createdDate (LocalDateTime) - Auto-generated
- lastLogin (LocalDateTime)
- isActive (Boolean) - Default: true

**Endpoints:**
- `GET /api/users` - Get all users
- `GET /api/users/{id}` - Get user by ID
- `POST /api/users` - Create new user
- `PUT /api/users/{id}` - Update user
- `DELETE /api/users/{id}` - Delete user

---

### 2. Characters
**Endpoint:** `/api/characters`

**Fields:**
- id (Long) - Auto-generated
- name (String) - Required
- animeSeries (String)
- characterType (String)
- age (Integer)
- abilities (String)
- creator (Users) - ManyToOne relationship
- creationDate (LocalDateTime) - Auto-generated
- status (String)
- abilityList (List<Ability>) - OneToMany relationship

**Endpoints:**
- `GET /api/characters` - Get all characters
- `GET /api/characters/{id}` - Get character by ID
- `POST /api/characters` - Create new character
- `PUT /api/characters/{id}` - Update character
- `DELETE /api/characters/{id}` - Delete character

---

### 3. AnimeSeries
**Endpoint:** `/api/anime-series`

**Fields:**
- id (Long) - Auto-generated
- title (String) - Required
- genre (String)
- studio (String)
- episodes (Integer)
- releaseDate (LocalDate)
- status (String)
- popularity (Integer)

**Endpoints:**
- `GET /api/anime-series` - Get all anime series
- `GET /api/anime-series/{id}` - Get anime series by ID
- `POST /api/anime-series` - Create new anime series
- `PUT /api/anime-series/{id}` - Update anime series
- `DELETE /api/anime-series/{id}` - Delete anime series

---

### 4. CharacterRelationship
**Endpoint:** `/api/character-relationships`

**Fields:**
- id (Long) - Auto-generated
- character1 (Characters) - ManyToOne relationship
- character2 (Characters) - ManyToOne relationship
- relationshipType (String)
- description (String) - Max 1000 chars

**Endpoints:**
- `GET /api/character-relationships` - Get all relationships
- `GET /api/character-relationships/{id}` - Get relationship by ID
- `POST /api/character-relationships` - Create new relationship
- `PUT /api/character-relationships/{id}` - Update relationship
- `DELETE /api/character-relationships/{id}` - Delete relationship

---

### 5. Development
**Endpoint:** `/api/developments`

**Fields:**
- id (Long) - Auto-generated
- character (Characters) - ManyToOne relationship
- developer (Users) - ManyToOne relationship
- phase (String)
- notes (String) - Max 2000 chars
- developmentDate (LocalDateTime) - Auto-generated
- status (String)

**Endpoints:**
- `GET /api/developments` - Get all developments
- `GET /api/developments/{id}` - Get development by ID
- `POST /api/developments` - Create new development
- `PUT /api/developments/{id}` - Update development
- `DELETE /api/developments/{id}` - Delete development

---

### 6. Ability
**Endpoint:** `/api/abilities`

**Fields:**
- id (Long) - Auto-generated
- character (Characters) - ManyToOne relationship
- abilityName (String) - Required
- description (String) - Max 1000 chars
- powerLevel (Integer)
- category (String)

**Endpoints:**
- `GET /api/abilities` - Get all abilities
- `GET /api/abilities/{id}` - Get ability by ID
- `POST /api/abilities` - Create new ability
- `PUT /api/abilities/{id}` - Update ability
- `DELETE /api/abilities/{id}` - Delete ability

---

### 7. Analytics
**Endpoint:** `/api/analytics`

**Fields:**
- id (Long) - Auto-generated
- metricType (String)
- value (Double)
- date (LocalDate) - Auto-generated
- character (Characters) - ManyToOne relationship
- category (String)

**Endpoints:**
- `GET /api/analytics` - Get all analytics
- `GET /api/analytics/{id}` - Get analytics by ID
- `POST /api/analytics` - Create new analytics
- `PUT /api/analytics/{id}` - Update analytics
- `DELETE /api/analytics/{id}` - Delete analytics

---

### 8. Notification
**Endpoint:** `/api/notifications`

**Fields:**
- id (Long) - Auto-generated
- user (Users) - ManyToOne relationship
- message (String) - Required, max 1000 chars
- type (String)
- isRead (Boolean) - Default: false
- createdDate (LocalDateTime) - Auto-generated
- priority (String)

**Endpoints:**
- `GET /api/notifications` - Get all notifications
- `GET /api/notifications/{id}` - Get notification by ID
- `POST /api/notifications` - Create new notification
- `PUT /api/notifications/{id}` - Update notification
- `DELETE /api/notifications/{id}` - Delete notification

---

### 9. AuditLog
**Endpoint:** `/api/audit-logs`

**Fields:**
- id (Long) - Auto-generated
- user (Users) - ManyToOne relationship
- action (String) - Required
- entityType (String)
- entityId (Long)
- oldValue (String) - Max 2000 chars
- newValue (String) - Max 2000 chars
- timestamp (LocalDateTime) - Auto-generated

**Endpoints:**
- `GET /api/audit-logs` - Get all audit logs
- `GET /api/audit-logs/{id}` - Get audit log by ID
- `POST /api/audit-logs` - Create new audit log
- `PUT /api/audit-logs/{id}` - Update audit log
- `DELETE /api/audit-logs/{id}` - Delete audit log

---

## HTTP Status Codes

- `200 OK` - Successful GET, PUT requests
- `201 CREATED` - Successful POST request
- `204 NO CONTENT` - Successful DELETE request
- `404 NOT FOUND` - Resource not found
- `500 INTERNAL SERVER ERROR` - Server error

## Example Requests

### Create User
```json
POST /api/users
{
  "username": "john_doe",
  "email": "john@example.com",
  "passwordHash": "hashed_password",
  "role": "ADMIN",
  "specialty": "Character Design",
  "isActive": true
}
```

### Create Character
```json
POST /api/characters
{
  "name": "Naruto Uzumaki",
  "animeSeries": "Naruto",
  "characterType": "Protagonist",
  "age": 17,
  "abilities": "Shadow Clone Jutsu, Rasengan",
  "status": "Active"
}
```

### Create Ability
```json
POST /api/abilities
{
  "abilityName": "Rasengan",
  "description": "A spinning ball of chakra",
  "powerLevel": 9500,
  "category": "Ninjutsu"
}
```

### Create Notification
```json
POST /api/notifications
{
  "message": "New character created",
  "type": "INFO",
  "priority": "HIGH",
  "isRead": false
}
```

## Database Configuration

Update `application.properties`:
```properties
spring.datasource.url=jdbc:mysql://localhost:3306/appdb?createDatabaseIfNotExist=true
spring.datasource.username=root
spring.datasource.password=root
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
```

## Entity Relationships

1. **Users → Characters**: One-to-Many (creator)
2. **Characters → Abilities**: One-to-Many
3. **Characters → Analytics**: One-to-Many
4. **Characters → Developments**: One-to-Many
5. **Users → Developments**: One-to-Many (developer)
6. **Users → Notifications**: One-to-Many
7. **Users → AuditLogs**: One-to-Many
8. **Characters ↔ Characters**: Many-to-Many (via CharacterRelationship)

## Notes

- All entities use `@GeneratedValue(strategy = GenerationType.IDENTITY)` for auto-increment IDs
- Timestamps are automatically set on creation
- All controllers return `ResponseEntity` with proper HTTP status codes
- Services handle business logic and repository interactions
- Repositories extend `JpaRepository` for standard CRUD operations
