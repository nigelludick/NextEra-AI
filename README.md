# NextEra AI - AI Career & Education Assistant

🚀 **A fully functional AI-powered career ecosystem** that helps users create resumes, find jobs/internships, match scholarships/bursaries, and generate application letters — all in one platform with login and saving capabilities.

## ✨ Features

### 🤖 AI-Powered Core Features
- **AI Resume Builder**: Create ATS-friendly resumes with GPT-4 powered suggestions and professional templates
- **Smart Job Matching**: AI analyzes your profile and matches you to relevant job opportunities with match scores
- **Internship Finder**: Discover internships tailored to your studies and career goals
- **Scholarship Matcher**: Find scholarships and bursaries you qualify for with AI-powered eligibility analysis
- **Application Generator**: Generate personalized cover letters, motivation letters, scholarship essays, and statements of purpose

### 👤 User Management
- **Secure Authentication**: Email/password login + Google & LinkedIn OAuth integration
- **User Profiles**: Complete profile system with education, experience, skills, and career goals
- **Dashboard**: Clean, modern interface to manage all opportunities
- **Save & Organize**: Save jobs, internships, and scholarships for later

### 🎨 Modern UI/UX
- **Futuristic Design**: Clean, minimal interface with electric blue and purple accents
- **Mobile Responsive**: Works perfectly on all devices
- **Real-time Updates**: Live preview and instant AI generation

## 🛠 Tech Stack

- **Frontend**: Next.js 14 (App Router) + TypeScript + Tailwind CSS
- **Backend**: Next.js API routes with tRPC-ready structure
- **Database**: PostgreSQL with Prisma ORM
- **Authentication**: NextAuth.js (email/password + Google OAuth)
- **AI**: OpenAI GPT-4 API integration
- **Styling**: Tailwind CSS with custom design system
- **Icons**: Lucide React icons

## 🚀 Quick Start

### 1. Clone and Install
```bash
git clone <your-repo>
cd nextera-ai
npm install
```

### 2. Environment Setup
```bash
cp .env.example .env
```

Edit `.env` with your credentials:
```env
# Database (Supabase recommended)
DATABASE_URL="postgresql://postgres:password@host:5432/postgres"

# NextAuth
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-key"

# OpenAI (Required for AI features)
OPENAI_API_KEY="sk-your-openai-key"

# OAuth Providers (Optional)
GOOGLE_CLIENT_ID="your-google-client-id"
GOOGLE_CLIENT_SECRET="your-google-client-secret"
LINKEDIN_CLIENT_ID="your-linkedin-client-id"
LINKEDIN_CLIENT_SECRET="your-linkedin-client-secret"

# Job APIs (Optional - for real job data)
ADZUNA_APP_ID="your-adzuna-app-id"
ADZUNA_APP_KEY="your-adzuna-app-key"
RAPIDAPI_KEY="your-rapidapi-key"

# Email Configuration (Optional - for sending applications)
SMTP_HOST="smtp.gmail.com"
SMTP_USER="your-email@gmail.com"
SMTP_PASS="your-app-password"

# Admin Access
ADMIN_EMAILS="admin@nextera.ai,your-email@example.com"
```

### 3. Database Setup
```bash
npx prisma generate
npx prisma db push
```

### 4. Run Development Server
```bash
npm run dev
```

Visit **http://localhost:3000** 🎉

## 📊 Database Schema

Complete database structure with Prisma:

- **Users**: Authentication, profile data, preferences
- **Profiles**: Detailed user information (education, skills, experience)
- **Resumes**: Multiple resume versions with AI-generated content
- **Jobs/Internships/Scholarships**: Opportunity listings with AI matching
- **SavedItems**: User's saved opportunities
- **Applications**: Generated cover letters and essays

## 🤖 AI Features in Detail

### Resume Builder
- Generate professional content from basic input
- ATS-friendly formatting and optimization
- Multiple templates and customization options
- Real-time preview with professional styling

### Job Matching Algorithm
- Analyzes user skills, experience, and preferences
- Provides match scores (0-100%) with detailed reasoning
- Considers location, salary, and career goals
- Sample job data included for testing

### Application Letter Generator
- **Cover Letters**: Personalized for specific job applications
- **Motivation Letters**: For internship applications
- **Scholarship Essays**: Academic and merit-based applications
- **Statement of Purpose**: For graduate school applications
- Multiple tone options (professional, enthusiastic, formal)

## 🎯 Current Status

### ✅ Fully Implemented
- User authentication and registration
- Complete profile management system
- AI-powered resume builder with live preview
- Job matching with sample data and AI analysis
- Internship and scholarship listings with match scores
- Application letter generator for all types
- Modern, responsive UI across all pages
- Database integration with Supabase

### ✅ Production Features Added
- **Real Job APIs**: Adzuna, RapidAPI, LinkedIn, and Indeed integration
- **Scholarship Database**: Curated real scholarship opportunities with smart matching
- **PDF Downloads**: Generate and download resumes and cover letters as PDFs
- **Email Integration**: Send applications directly via email with attachments
- **Admin Dashboard**: Complete admin panel for managing users, jobs, and scholarships
- **Advanced Matching**: AI-powered eligibility analysis and match scoring

### 🔄 Future Enhancements
- Advanced filtering and search
- Mobile app development
- Integration with more job boards
- Video interview preparation
- Career coaching features

## 🌐 Deployment

### Vercel (Recommended)
```bash
npm install -g vercel
vercel deploy
```

Set environment variables in Vercel dashboard.

### Other Platforms
- Railway
- Netlify
- DigitalOcean App Platform

## 🔧 Development

### Available Scripts
```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
npm run db:push      # Push database schema
npm run db:studio    # Open Prisma Studio
```

### Project Structure
```
src/
├── app/                 # Next.js 14 App Router
│   ├── api/            # API routes
│   ├── auth/           # Authentication pages
│   └── dashboard/      # Main application pages
├── components/         # Reusable React components
├── lib/               # Utilities and configurations
│   ├── auth.ts        # NextAuth configuration
│   ├── openai.ts      # AI integration
│   └── prisma.ts      # Database client
└── types/             # TypeScript type definitions
```

## 🎨 Design System

- **Primary Colors**: Electric blue (#0ea5e9) and purple (#8b5cf6)
- **Typography**: Inter font family
- **Components**: Consistent spacing, rounded corners, subtle shadows
- **Icons**: Lucide React for consistent iconography

## 📝 License

MIT License - feel free to use this project for learning or commercial purposes.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

---

**NextEra AI** - Empowering careers with artificial intelligence 🚀
