# Dual Authentication System Implementation

## Overview
Implemented separate login and registration systems for Admin and User roles with JWT authentication.

## Backend (Spring Boot)

### New Files Created:
1. **JwtUtil.java** - JWT token generation and validation utility

### Modified Files:
1. **AuthController.java** - Added 4 new endpoints:
   - `POST /api/auth/admin/register` - Admin registration
   - `POST /api/auth/admin/login` - Admin login
   - `POST /api/auth/user/register` - User registration
   - `POST /api/auth/user/login` - User login

### Features:
- BCrypt password encryption
- JWT token generation with role claims
- Role-based authentication (ADMIN/USER)
- HTTP 201 for successful registration
- HTTP 401 for invalid credentials
- Automatic role assignment during registration

## Frontend (React)

### New Files Created:
1. **AuthContext.jsx** - Global authentication state management
2. **RoleSelection.jsx** - Landing page with Admin/User selection
3. **AdminLogin.jsx** - Admin login form
4. **AdminRegister.jsx** - Admin registration form
5. **UserLogin.jsx** - User login form
6. **UserRegister.jsx** - User registration form
7. **AdminDashboard.jsx** - Admin dashboard after login
8. **UserDashboard.jsx** - User dashboard after login
9. **PrivateRoute.jsx** - Protected route component with role checking

### Modified Files:
1. **App.jsx** - Updated with new routing structure

### Features:
- Separate login/register flows for Admin and User
- JWT token storage in localStorage
- Loading indicators during API calls
- Error/success message display
- Automatic redirect after successful login
- Protected routes with role-based access
- Logout functionality
- Responsive design with Tailwind CSS

## API Endpoints

### Admin Endpoints:
```
POST /api/auth/admin/register
Body: { "username": "admin1", "email": "admin@example.com", "password": "password123" }
Response: { "message": "Admin registered successfully" }

POST /api/auth/admin/login
Body: { "email": "admin@example.com", "password": "password123" }
Response: { "token": "jwt-token", "userId": 1, "username": "admin1", "email": "admin@example.com", "role": "ADMIN" }
```

### User Endpoints:
```
POST /api/auth/user/register
Body: { "username": "user1", "email": "user@example.com", "password": "password123" }
Response: { "message": "User registered successfully" }

POST /api/auth/user/login
Body: { "email": "user@example.com", "password": "password123" }
Response: { "token": "jwt-token", "userId": 2, "username": "user1", "email": "user@example.com", "role": "USER" }
```

## Routes

### Public Routes:
- `/` - Role selection landing page
- `/admin/login` - Admin login
- `/admin/register` - Admin registration
- `/user/login` - User login
- `/user/register` - User registration

### Protected Routes:
- `/admin/dashboard` - Admin dashboard (requires ADMIN role)
- `/user/dashboard` - User dashboard (requires USER role)

## Usage

1. Start backend: `cd springapp && mvn spring-boot:run`
2. Start frontend: `cd reactapp && npm start`
3. Navigate to `http://localhost:8081`
4. Select Admin or User
5. Register a new account or login
6. Access role-specific dashboard

## Security Features
- Passwords encrypted with BCrypt
- JWT tokens for stateless authentication
- Role-based access control
- Protected routes prevent unauthorized access
- Token validation on protected endpoints
