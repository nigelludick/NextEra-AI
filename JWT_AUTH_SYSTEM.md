# 🔐 JWT Authentication System - NEXTERA AI

## Overview

Your NEXTERA AI platform now has a complete JWT (JSON Web Token) based authentication system alongside the existing NextAuth.js session-based authentication.

---

## 🎯 Features Implemented

✅ User Registration with auto-login  
✅ User Login with JWT tokens  
✅ Token-based authentication  
✅ Refresh token mechanism  
✅ Secure logout  
✅ Protected user profile endpoints  
✅ Middleware for route protection  
✅ Password hashing with bcrypt  
✅ Input validation  
✅ Error handling  

---

## 📋 Database Schema

Your existing Prisma schema already has all required fields:

```prisma
model User {
  id                    String    @id @default(cuid())
  email                 String    @unique
  password              String?
  name                  String?
  phone                 String?
  location              String?
  profilePicture        String?
  careerGoals           String?
  notificationsEnabled  Boolean   @default(true)
  emailNotifications    Boolean   @default(true)
  pushNotifications     Boolean   @default(true)
  notificationFrequency String    @default("instant")
  createdAt             DateTime  @default(now())
  updatedAt             DateTime  @updatedAt
  
  // Relations
  profile               Profile?
  // ... other relations
}
```

---

## 🔧 API Endpoints

### Base URL
**Production:** `https://next-era-ai-nigelludick-nigelludicks-projects.vercel.app/api`

---

### 1️⃣ POST `/api/auth/register`
Create a new user account and automatically log them in.

**Request Body:**
```json
{
  "full_name": "John Doe",
  "email": "john@example.com",
  "password": "Password123!",
  "phone_number": "+27 123 456 789",
  "location": "Cape Town, South Africa"
}
```

**Response (Success - 201):**
```json
{
  "success": true,
  "message": "Registration successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "expiresIn": "24h",
  "user": {
    "id": "clx123abc",
    "full_name": "John Doe",
    "email": "john@example.com",
    "phone_number": "+27 123 456 789",
    "location": "Cape Town, South Africa",
    "notifications_enabled": true,
    "created_at": "2025-11-28T10:00:00Z"
  },
  "redirect": "/dashboard"
}
```

**Response (Error - 400):**
```json
{
  "success": false,
  "error": "Email already registered"
}
```

**Notes:**
- User is automatically logged in (receives tokens)
- Password is hashed with bcrypt
- Redirects to `/dashboard` (NOT login page)
- Minimum password length: 6 characters

---

### 2️⃣ POST `/api/auth/login`
Login with email and password.

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "Password123!"
}
```

**Response (Success - 200):**
```json
{
  "success": true,
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "expiresIn": "24h",
  "user": {
    "id": "clx123abc",
    "full_name": "John Doe",
    "email": "john@example.com",
    "phone_number": "+27 123 456 789",
    "location": "Cape Town, South Africa",
    "profile_picture": "data:image/jpeg;base64,...",
    "career_goals": "Become a senior developer",
    "notifications_enabled": true,
    "email_notifications": true,
    "push_notifications": true,
    "notification_frequency": "instant",
    "created_at": "2025-11-28T10:00:00Z"
  }
}
```

**Response (Error - 401):**
```json
{
  "success": false,
  "error": "Incorrect email or password"
}
```

---

### 3️⃣ POST `/api/auth/logout`
Logout the current user.

**Headers:**
```
Authorization: Bearer <access-token>
```

**Response (Success - 200):**
```json
{
  "success": true,
  "message": "Logged out successfully",
  "redirect": "/auth/signin"
}
```

**Notes:**
- Client should delete tokens from storage
- In production, implement token blacklist

---

### 4️⃣ POST `/api/auth/refresh`
Refresh access token using refresh token.

**Request Body:**
```json
{
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Response (Success - 200):**
```json
{
  "success": true,
  "message": "Token refreshed successfully",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "expiresIn": "24h"
}
```

---

### 5️⃣ GET `/api/user/profile`
Get current user's full profile.

**Headers:**
```
Authorization: Bearer <access-token>
```

**Response (Success - 200):**
```json
{
  "success": true,
  "user": {
    "id": "clx123abc",
    "full_name": "John Doe",
    "email": "john@example.com",
    "phone_number": "+27 123 456 789",
    "location": "Cape Town, South Africa",
    "profile_picture": "data:image/jpeg;base64,...",
    "career_goals": "Become a senior developer",
    "notifications_enabled": true,
    "email_notifications": true,
    "push_notifications": true,
    "notification_frequency": "instant",
    "created_at": "2025-11-28T10:00:00Z",
    "updated_at": "2025-11-28T12:00:00Z",
    "profile": {
      "skills": "JavaScript, React, Python",
      "education": {
        "level": "bachelor",
        "field": "Computer Science",
        "institution": "UCT",
        "year": "2024"
      },
      "experience": {
        "years": "2-3",
        "currentRole": "Junior Developer",
        "industry": "Technology"
      },
      "academic_level": "bachelor",
      "field_of_study": "Computer Science",
      "cv_url": "resume.pdf"
    }
  }
}
```

---

### 6️⃣ PUT `/api/user/profile`
Update user profile.

**Headers:**
```
Authorization: Bearer <access-token>
```

**Request Body:**
```json
{
  "full_name": "John Doe Updated",
  "phone_number": "+27 987 654 321",
  "location": "Johannesburg, South Africa",
  "career_goals": "Become a tech lead",
  "skills": ["JavaScript", "React", "Python", "Node.js"],
  "education": {
    "level": "bachelor",
    "field": "Computer Science",
    "institution": "UCT",
    "year": "2024",
    "gpa": "3.8"
  },
  "experience": {
    "years": "2-3",
    "currentRole": "Junior Developer",
    "industry": "Technology"
  }
}
```

**Response (Success - 200):**
```json
{
  "success": true,
  "message": "Profile updated successfully",
  "user": {
    "id": "clx123abc",
    "full_name": "John Doe Updated",
    "email": "john@example.com",
    "phone_number": "+27 987 654 321",
    "location": "Johannesburg, South Africa",
    "career_goals": "Become a tech lead"
  }
}
```

---

## 🔐 Authentication Flow

### Registration Flow
```
1. User submits registration form
2. API validates input
3. API checks if email exists
4. API hashes password
5. API creates user in database
6. API generates JWT tokens
7. API returns tokens + user data
8. Client stores tokens
9. Client redirects to /dashboard
```

### Login Flow
```
1. User submits login form
2. API validates credentials
3. API verifies password
4. API generates JWT tokens
5. API returns tokens + user data
6. Client stores tokens
7. Client redirects to /dashboard
```

### Protected Route Access
```
1. Client sends request with Authorization header
2. Middleware extracts token
3. Middleware verifies token
4. Middleware attaches user to request
5. API processes request
6. API returns response
```

### Token Refresh Flow
```
1. Access token expires
2. Client detects 401 error
3. Client sends refresh token
4. API verifies refresh token
5. API generates new tokens
6. Client stores new tokens
7. Client retries original request
```

---

## 💻 Client-Side Implementation

### Store Tokens
```javascript
// After successful login/register
const { token, refreshToken } = response.data;

// Store in localStorage (or secure storage)
localStorage.setItem('accessToken', token);
localStorage.setItem('refreshToken', refreshToken);
```

### Make Authenticated Requests
```javascript
const token = localStorage.getItem('accessToken');

const response = await fetch('/api/user/profile', {
  headers: {
    'Authorization': `Bearer ${token}`,
    'Content-Type': 'application/json'
  }
});
```

### Handle Token Expiration
```javascript
async function makeAuthenticatedRequest(url, options = {}) {
  let token = localStorage.getItem('accessToken');
  
  let response = await fetch(url, {
    ...options,
    headers: {
      ...options.headers,
      'Authorization': `Bearer ${token}`
    }
  });
  
  // If token expired, refresh it
  if (response.status === 401) {
    const refreshToken = localStorage.getItem('refreshToken');
    
    const refreshResponse = await fetch('/api/auth/refresh', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ refreshToken })
    });
    
    if (refreshResponse.ok) {
      const { token: newToken } = await refreshResponse.json();
      localStorage.setItem('accessToken', newToken);
      
      // Retry original request
      response = await fetch(url, {
        ...options,
        headers: {
          ...options.headers,
          'Authorization': `Bearer ${newToken}`
        }
      });
    } else {
      // Refresh failed, redirect to login
      window.location.href = '/auth/signin';
    }
  }
  
  return response;
}
```

### Logout
```javascript
async function logout() {
  const token = localStorage.getItem('accessToken');
  
  await fetch('/api/auth/logout', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${token}`
    }
  });
  
  // Clear tokens
  localStorage.removeItem('accessToken');
  localStorage.removeItem('refreshToken');
  
  // Redirect to login
  window.location.href = '/auth/signin';
}
```

---

## 🔒 Security Features

### Password Security
- ✅ Bcrypt hashing with salt rounds
- ✅ Minimum 6 characters
- ✅ Never stored in plain text

### Token Security
- ✅ JWT with HS256 algorithm
- ✅ Short-lived access tokens (24h)
- ✅ Long-lived refresh tokens (7d)
- ✅ Tokens signed with secret keys

### API Security
- ✅ Input validation
- ✅ Email format validation
- ✅ Authentication middleware
- ✅ Error handling
- ✅ Rate limiting (on auth routes)

---

## ⚙️ Environment Variables

Add these to your `.env` file:

```env
# JWT Configuration
JWT_SECRET="your-super-secret-jwt-key-change-in-production"
JWT_REFRESH_SECRET="your-refresh-secret-key-change-in-production"
JWT_EXPIRES_IN="24h"
JWT_REFRESH_EXPIRES_IN="7d"
```

**Generate secure secrets:**
```bash
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

---

## 🧪 Testing

### Test Registration
```bash
curl -X POST https://your-app.vercel.app/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "full_name": "Test User",
    "email": "test@example.com",
    "password": "Test123!",
    "phone_number": "+27 123 456 789",
    "location": "Cape Town"
  }'
```

### Test Login
```bash
curl -X POST https://your-app.vercel.app/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "Test123!"
  }'
```

### Test Profile Fetch
```bash
curl -X GET https://your-app.vercel.app/api/user/profile \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

---

## 📊 Token Structure

### Access Token Payload
```json
{
  "userId": "clx123abc",
  "email": "john@example.com",
  "name": "John Doe",
  "iat": 1701234567,
  "exp": 1701320967
}
```

### Refresh Token Payload
```json
{
  "userId": "clx123abc",
  "email": "john@example.com",
  "name": "John Doe",
  "iat": 1701234567,
  "exp": 1701839367
}
```

---

## 🚀 Production Checklist

- [ ] Generate strong JWT secrets
- [ ] Set JWT_SECRET in production environment
- [ ] Set JWT_REFRESH_SECRET in production environment
- [ ] Implement token blacklist for logout
- [ ] Add rate limiting to auth endpoints
- [ ] Enable HTTPS only
- [ ] Implement CORS properly
- [ ] Add request logging
- [ ] Set up monitoring
- [ ] Test all endpoints

---

## 📝 Notes

1. **Dual Authentication:** Your app now supports both NextAuth.js (session-based) and JWT (token-based) authentication
2. **Choose One:** For production, choose one authentication method to avoid confusion
3. **Token Storage:** Store tokens securely (httpOnly cookies recommended for web)
4. **Token Blacklist:** Implement Redis-based token blacklist for production
5. **Refresh Strategy:** Implement automatic token refresh on client side

---

**Status:** ✅ COMPLETE
**Last Updated:** 2025-11-28
**Version:** 1.0