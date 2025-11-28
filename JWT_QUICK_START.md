# 🚀 JWT Authentication - Quick Start Guide

## ⚡ 3-Step Setup

### 1. Install Dependencies
```bash
npm install
```

### 2. Add Environment Variables
Add to `.env`:
```env
JWT_SECRET="your-secret-key-here"
JWT_REFRESH_SECRET="your-refresh-secret-here"
```

Generate secrets:
```bash
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

### 3. Test It!
```bash
npm run dev
```

---

## 📝 API Quick Reference

### Register (Auto-Login)
```bash
POST /api/auth/register
{
  "full_name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "phone_number": "+27 123 456 789",
  "location": "Cape Town"
}

Response:
{
  "success": true,
  "token": "eyJhbGc...",
  "user": { ... },
  "redirect": "/dashboard"
}
```

### Login
```bash
POST /api/auth/login
{
  "email": "john@example.com",
  "password": "password123"
}

Response:
{
  "success": true,
  "token": "eyJhbGc...",
  "user": { ... }
}
```

### Get Profile
```bash
GET /api/user/profile
Headers: Authorization: Bearer <token>

Response:
{
  "success": true,
  "user": { ... }
}
```

### Logout
```bash
POST /api/auth/logout
Headers: Authorization: Bearer <token>

Response:
{
  "success": true,
  "redirect": "/auth/signin"
}
```

---

## 💻 Client-Side Code

### Register + Auto-Login
```javascript
const response = await fetch('/api/auth/register', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    full_name: 'John Doe',
    email: 'john@example.com',
    password: 'password123'
  })
});

const data = await response.json();

if (data.success) {
  localStorage.setItem('accessToken', data.token);
  window.location.href = data.redirect; // "/dashboard"
}
```

### Make Authenticated Request
```javascript
const token = localStorage.getItem('accessToken');

const response = await fetch('/api/user/profile', {
  headers: {
    'Authorization': `Bearer ${token}`
  }
});
```

---

## ✅ What's Included

- ✅ User registration with auto-login
- ✅ User login
- ✅ Token-based authentication
- ✅ Automatic dashboard redirect
- ✅ User profile fetch/update
- ✅ Token refresh
- ✅ Secure logout
- ✅ Password hashing
- ✅ Input validation

---

## 📚 Full Documentation

- `JWT_AUTH_SYSTEM.md` - Complete guide
- `COMPLETE_BACKEND_SYSTEM.md` - System overview
- `API_DOCUMENTATION.md` - All endpoints

---

**Status:** ✅ Ready to Use!
**Production:** ✅ Ready!