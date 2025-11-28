# 📚 NEXTERA AI - API Documentation

## Base URL
**Production:** `https://next-era-ai-nigelludick-nigelludicks-projects.vercel.app/api`  
**Development:** `http://localhost:3000/api`

---

## 🔐 Authentication

NEXTERA AI uses **NextAuth.js** for authentication with session-based tokens.

### Authentication Flow
1. User registers or logs in
2. Session cookie is created automatically
3. Session is validated on protected routes
4. No manual token management needed

---

## 1️⃣ Authentication APIs

### 🔹 POST `/api/auth/register`
Create a new user account.

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "Password123!"
}
```

**Response (Success - 200):**
```json
{
  "success": true,
  "message": "User registered successfully",
  "user": {
    "id": "clx123abc",
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

**Response (Error - 400):**
```json
{
  "error": "Email already exists"
}
```

**Notes:**
- Password is automatically hashed with bcrypt
- User is NOT automatically logged in (must call signin)
- Redirects to `/auth/signin` after successful registration

---

### 🔹 POST `/api/auth/signin`
Sign in with email and password (handled by NextAuth).

**Endpoint:** Use NextAuth's built-in signin
```javascript
import { signIn } from 'next-auth/react';

const result = await signIn('credentials', {
  email: 'john@example.com',
  password: 'Password123!',
  redirect: false
});
```

**Response:**
```json
{
  "ok": true,
  "status": 200,
  "url": "/dashboard"
}
```

---

### 🔹 POST `/api/auth/signout`
Sign out the current user (handled by NextAuth).

```javascript
import { signOut } from 'next-auth/react';

await signOut({ callbackUrl: '/' });
```

---

### 🔹 POST `/api/auth/forgot-password`
Request a password reset email.

**Request Body:**
```json
{
  "email": "john@example.com"
}
```

**Response (Success - 200):**
```json
{
  "success": true,
  "message": "Password reset email sent"
}
```

---

### 🔹 POST `/api/auth/reset-password`
Reset password with token.

**Request Body:**
```json
{
  "token": "reset-token-from-email",
  "password": "NewPassword123!"
}
```

**Response (Success - 200):**
```json
{
  "success": true,
  "message": "Password reset successful"
}
```

---

## 2️⃣ User Profile APIs

### 🔹 GET `/api/profile/save`
Get current user's profile.

**Headers:**
```
Cookie: next-auth.session-token=<session-token>
```

**Response (Success - 200):**
```json
{
  "user": {
    "name": "John Doe",
    "phone": "+27 123 456 789",
    "location": "Cape Town, South Africa",
    "careerGoals": "Become a senior developer",
    "profilePicture": "data:image/jpeg;base64,..."
  },
  "profile": {
    "id": "profile-id",
    "userId": "user-id",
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
    "academicLevel": "bachelor",
    "fieldOfStudy": "Computer Science"
  }
}
```

---

### 🔹 POST `/api/profile/save`
Update user profile.

**Request Body:**
```json
{
  "name": "John Doe",
  "phone": "+27 123 456 789",
  "location": "Cape Town, South Africa",
  "careerGoals": "Become a senior developer",
  "skills": ["JavaScript", "React", "Python"],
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
  "profile": {
    "id": "profile-id",
    "userId": "user-id",
    "skills": "JavaScript, React, Python",
    "education": { ... },
    "experience": { ... }
  }
}
```

---

### 🔹 POST `/api/profile/upload-picture`
Upload profile picture.

**Request:** `multipart/form-data`
```
profilePicture: <image-file>
```

**Response (Success - 200):**
```json
{
  "success": true,
  "profilePicture": "data:image/jpeg;base64,...",
  "message": "Profile picture updated successfully"
}
```

**Constraints:**
- Max size: 2MB
- Allowed types: JPG, PNG, WebP

---

## 3️⃣ Resume APIs

### 🔹 POST `/api/resume/save`
Save a resume.

**Request Body:**
```json
{
  "title": "Software Developer Resume",
  "content": {
    "personalInfo": {
      "name": "John Doe",
      "email": "john@example.com",
      "phone": "+27 123 456 789",
      "location": "Cape Town"
    },
    "summary": "Experienced developer...",
    "experience": [...],
    "education": [...],
    "skills": [...]
  },
  "templateId": "modern"
}
```

**Response (Success - 200):**
```json
{
  "success": true,
  "resume": {
    "id": "resume-id",
    "title": "Software Developer Resume",
    "templateId": "modern",
    "createdAt": "2025-11-28T10:00:00Z"
  }
}
```

---

### 🔹 POST `/api/resume/upload`
Upload a resume file (PDF/DOC).

**Request:** `multipart/form-data`
```
file: <resume-file>
```

**Response (Success - 200):**
```json
{
  "success": true,
  "fileName": "resume.pdf",
  "message": "Resume uploaded successfully"
}
```

**Constraints:**
- Max size: 5MB
- Allowed types: PDF, DOC, DOCX

---

### 🔹 POST `/api/resume/generate`
Generate a resume using AI.

**Request Body:**
```json
{
  "personalInfo": { ... },
  "experience": [ ... ],
  "education": [ ... ],
  "skills": [ ... ],
  "templateId": "modern"
}
```

**Response (Success - 200):**
```json
{
  "success": true,
  "resume": {
    "id": "resume-id",
    "content": { ... },
    "pdfUrl": "data:application/pdf;base64,..."
  }
}
```

---

## 4️⃣ Job Search & Save APIs

### 🔹 GET `/api/jobs/search`
Search for jobs.

**Query Parameters:**
```
?query=software+developer
&location=cape+town
&jobType=full-time
&page=1
&limit=10
```

**Response (Success - 200):**
```json
{
  "success": true,
  "jobs": [
    {
      "id": "job-1",
      "title": "Software Developer",
      "company": "TechCorp",
      "location": "Cape Town",
      "description": "...",
      "salary": "$60,000 - $80,000",
      "jobType": "full-time",
      "applyUrl": "https://...",
      "source": "Indeed"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 50
  }
}
```

---

### 🔹 POST `/api/saved/save-job`
Save a job for later.

**Request Body:**
```json
{
  "id": "job-123",
  "title": "Software Developer",
  "company": "TechCorp",
  "location": "Cape Town",
  "description": "...",
  "salary": "$60,000",
  "jobType": "full-time",
  "applyUrl": "https://...",
  "source": "Indeed",
  "matchScore": 85,
  "matchReason": "Matches your skills"
}
```

**Response (Success - 200):**
```json
{
  "success": true,
  "savedJob": {
    "id": "saved-job-id",
    "userId": "user-id",
    "jobId": "job-123",
    "title": "Software Developer",
    "company": "TechCorp",
    "matchScore": 85,
    "createdAt": "2025-11-28T10:00:00Z"
  }
}
```

---

### 🔹 GET `/api/saved/items`
Get all saved items (jobs, internships, bursaries).

**Response (Success - 200):**
```json
{
  "items": [
    {
      "id": "saved-1",
      "type": "job",
      "title": "Software Developer",
      "company": "TechCorp",
      "location": "Cape Town",
      "description": "...",
      "matchScore": 85,
      "matchReason": "Matches your skills",
      "applyUrl": "https://...",
      "salary": "$60,000",
      "savedAt": "2025-11-28T10:00:00Z"
    },
    {
      "id": "saved-2",
      "type": "internship",
      "title": "Data Science Intern",
      "company": "DataCorp",
      "location": "Johannesburg",
      "matchScore": 78,
      "savedAt": "2025-11-27T15:00:00Z"
    }
  ]
}
```

---

### 🔹 DELETE `/api/saved/items/[id]`
Delete a saved item.

**Response (Success - 200):**
```json
{
  "success": true
}
```

---

## 5️⃣ Analytics APIs

### 🔹 GET `/api/analytics/user`
Get user analytics and statistics.

**Response (Success - 200):**
```json
{
  "analytics": {
    "overview": {
      "totalResumes": 3,
      "totalApplications": 8,
      "totalSavedJobs": 12,
      "totalSavedInternships": 5,
      "totalSavedBursaries": 4,
      "totalSavedItems": 21,
      "daysSinceJoining": 45
    },
    "recentActivity": {
      "resumesLast30Days": 2,
      "applicationsLast30Days": 5,
      "savesLast30Days": 8
    },
    "monthlyActivity": [
      {
        "month": "Jun 2025",
        "resumes": 1,
        "applications": 3
      },
      {
        "month": "Jul 2025",
        "resumes": 2,
        "applications": 5
      }
    ],
    "achievements": [
      {
        "id": "first-resume",
        "title": "Resume Creator",
        "description": "Created your first resume",
        "icon": "📄",
        "earned": true
      }
    ]
  }
}
```

---

## 6️⃣ Notification APIs

### 🔹 GET `/api/notifications/preferences`
Get notification preferences.

**Response (Success - 200):**
```json
{
  "success": true,
  "preferences": {
    "notificationsEnabled": true,
    "emailNotifications": true,
    "pushNotifications": true,
    "notificationFrequency": "instant"
  }
}
```

---

### 🔹 PUT `/api/notifications/preferences`
Update notification preferences.

**Request Body:**
```json
{
  "notificationsEnabled": true,
  "emailNotifications": true,
  "pushNotifications": false,
  "notificationFrequency": "daily"
}
```

**Response (Success - 200):**
```json
{
  "success": true,
  "message": "Notification preferences updated successfully",
  "preferences": {
    "notificationsEnabled": true,
    "emailNotifications": true,
    "pushNotifications": false,
    "notificationFrequency": "daily"
  }
}
```

---

### 🔹 POST `/api/notifications/subscribe`
Subscribe to push notifications.

**Request Body:**
```json
{
  "endpoint": "https://fcm.googleapis.com/...",
  "keys": {
    "p256dh": "base64-encoded-key",
    "auth": "base64-encoded-key"
  }
}
```

**Response (Success - 200):**
```json
{
  "success": true,
  "message": "Push subscription saved successfully"
}
```

---

### 🔹 DELETE `/api/notifications/subscribe`
Unsubscribe from push notifications.

**Request Body:**
```json
{
  "endpoint": "https://fcm.googleapis.com/..."
}
```

**Response (Success - 200):**
```json
{
  "success": true,
  "message": "Push subscription removed successfully"
}
```

---

### 🔹 GET `/api/notifications/vapid-key`
Get VAPID public key for push notifications.

**Response (Success - 200):**
```json
{
  "success": true,
  "vapidPublicKey": "BKxyz..."
}
```

---

## 7️⃣ Admin APIs

### 🔹 POST `/api/admin/trigger-job-matching`
Trigger job matching for users (Admin only).

**Request Body:**
```json
{
  "userId": "user-id-optional",
  "testMode": false
}
```

**Response (Success - 200):**
```json
{
  "success": true,
  "message": "Job matching completed",
  "data": {
    "stats": {
      "totalUsers": 100,
      "activeUsers": 75,
      "totalMatches": 250,
      "matchesThisWeek": 45
    }
  }
}
```

---

### 🔹 GET `/api/admin/trigger-job-matching`
Get job matching statistics (Admin only).

**Response (Success - 200):**
```json
{
  "success": true,
  "data": {
    "stats": {
      "totalUsers": 100,
      "activeUsers": 75,
      "totalMatches": 250,
      "matchesThisWeek": 45
    },
    "recentNotifications": [
      {
        "id": "notif-1",
        "title": "New Job Match: Software Developer",
        "user": {
          "email": "john@example.com",
          "name": "John Doe"
        },
        "sent": true,
        "createdAt": "2025-11-28T10:00:00Z"
      }
    ]
  }
}
```

---

## 🔒 Authentication & Authorization

### Session-Based Auth
NEXTERA AI uses NextAuth.js with session cookies:

```javascript
// Client-side: Check if user is authenticated
import { useSession } from 'next-auth/react';

const { data: session, status } = useSession();

if (status === 'authenticated') {
  // User is logged in
  console.log(session.user);
}
```

### Protected Routes
All API routes check for authentication:

```typescript
const session = await getServerSession(authOptions);
if (!session?.user?.id) {
  return NextResponse.json(
    { error: "Unauthorized" },
    { status: 401 }
  );
}
```

### Admin Routes
Admin routes check for admin email:

```typescript
const ADMIN_EMAILS = process.env.ADMIN_EMAILS?.split(',') || [];
const isAdmin = ADMIN_EMAILS.includes(session.user.email);

if (!isAdmin) {
  return NextResponse.json(
    { error: "Admin access required" },
    { status: 403 }
  );
}
```

---

## 📊 Error Responses

### Standard Error Format
```json
{
  "error": true,
  "message": "Error description",
  "code": "ERROR_CODE"
}
```

### Common Error Codes

| Code | Status | Description |
|------|--------|-------------|
| `UNAUTHORIZED` | 401 | User not authenticated |
| `FORBIDDEN` | 403 | Insufficient permissions |
| `NOT_FOUND` | 404 | Resource not found |
| `VALIDATION_ERROR` | 400 | Invalid input data |
| `RATE_LIMIT_EXCEEDED` | 429 | Too many requests |
| `INTERNAL_ERROR` | 500 | Server error |

---

## 🚀 Rate Limiting

Authentication endpoints are rate-limited:
- **Window:** 15 minutes
- **Max Requests:** 10 per IP
- **Applies to:** `/api/auth/*`

---

## 📝 Notes

1. **Session Management:** Sessions are handled automatically by NextAuth.js
2. **CORS:** Configured for your production domain
3. **File Uploads:** Max 2MB for images, 5MB for documents
4. **Database:** PostgreSQL via Prisma ORM
5. **Real-time:** Push notifications via Web Push API

---

## 🔗 Related Documentation

- [Setup Guide](./SETUP_GUIDE.md)
- [Testing Guide](./TESTING_GUIDE.md)
- [Deployment Guide](./DEPLOYMENT_GUIDE.md)
- [Enhanced Features](./ENHANCED_FEATURES.md)

---

**Last Updated:** 2025-11-28  
**API Version:** 1.0  
**Base URL:** https://next-era-ai-nigelludick-nigelludicks-projects.vercel.app/api