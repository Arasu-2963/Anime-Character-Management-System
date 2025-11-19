# Start Backend Database - Quick Guide

## Prerequisites
1. **MySQL** must be installed and running on port 3306
2. **Java 11+** must be installed

## Database Setup

### Option 1: Quick Start (Recommended)
The database will be created automatically when you start the backend.

### Option 2: Manual Setup
If you want to set up manually:

```sql
CREATE DATABASE IF NOT EXISTS appdb;
USE appdb;
```

## Start Backend Server

### Windows:
```cmd
cd springapp
mvnw.cmd spring-boot:run
```

### Linux/Mac:
```bash
cd springapp
./mvnw spring-boot:run
```

## Verify Backend is Running
- Backend should start on: `http://localhost:8080`
- Check console for: "Started Application in X seconds"

## Database Configuration
Located in: `springapp/src/main/resources/application.properties`

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/appdb?createDatabaseIfNotExist=true
spring.datasource.username=root
spring.datasource.password=root
```

**Change these if your MySQL credentials are different!**

## Common Issues

### Issue 1: MySQL not running
**Error:** `Communications link failure`
**Solution:** Start MySQL service
```cmd
net start MySQL80
```

### Issue 2: Wrong MySQL password
**Error:** `Access denied for user 'root'@'localhost'`
**Solution:** Update password in `application.properties`

### Issue 3: Port 8080 already in use
**Error:** `Port 8080 is already in use`
**Solution:** Kill the process or change port in `application.properties`

## Without Backend (Offline Mode)
The app works in offline mode using localStorage:
- Characters saved to browser storage
- Data persists in browser only
- No database required
- Demo credentials work: admin@anime.com / admin123

## Start Both Frontend & Backend

### Terminal 1 - Backend:
```cmd
cd springapp
mvnw.cmd spring-boot:run
```

### Terminal 2 - Frontend:
```cmd
cd reactapp
npm start
```

## Success!
When both are running:
- Frontend: http://localhost:8081
- Backend: http://localhost:8080
- Data will be saved to MySQL database
