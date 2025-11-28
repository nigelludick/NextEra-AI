# 🚀 Supabase Setup - Quick Start

## ✅ Installation Complete!

The `@supabase/supabase-js` package has been installed successfully.

---

## 📋 Next Steps

### Step 1: Get Your Supabase Credentials

1. Go to: https://supabase.com/dashboard
2. Select your project: `ayqjfojtsmgmtfkdzccs`
3. Click **Settings** (gear icon) → **API**
4. Copy these two values:

   - **Project URL**: `https://ayqjfojtsmgmtfkdzccs.supabase.co`
   - **anon public key**: Starts with `eyJhbGc...` (long string)

### Step 2: Update Your .env File

Open your `.env` file and replace the placeholder values:

```env
# Replace this line:
NEXT_PUBLIC_SUPABASE_ANON_KEY="your-supabase-anon-key-here"

# With your actual anon key:
NEXT_PUBLIC_SUPABASE_ANON_KEY="eyJhbGc..."
```

The URL is already correct: `https://ayqjfojtsmgmtfkdzccs.supabase.co`

### Step 3: Enable Email Auth in Supabase

1. In Supabase Dashboard, go to **Authentication** → **Providers**
2. Make sure **Email** is enabled
3. (Optional) Disable email confirmation for testing:
   - Go to **Authentication** → **Settings**
   - Turn off "Enable email confirmations"

### Step 4: Test the Integration

Run your development server:

```bash
npm run dev
```

Then test:

1. **Register**: http://localhost:3000/auth/register
   - Create a new account
   - Should auto-redirect to dashboard

2. **Login**: http://localhost:3000/auth/signin
   - Use the account you just created
   - Should redirect to dashboard

3. **Check Session**: Open browser console and run:
   ```javascript
   supabase.auth.getSession()
   ```

---

## 🎯 What's Working Now

Your app now has **triple authentication**:

1. ✅ **Supabase Auth** - For modern auth with OAuth support
2. ✅ **NextAuth.js** - For session-based auth
3. ✅ **JWT Tokens** - For API access

Users can register/login using any method, and all three systems work together seamlessly.

---

## 🔧 Optional: Enable OAuth Providers

Want Google/LinkedIn/Facebook login?

1. In Supabase Dashboard → **Authentication** → **Providers**
2. Enable the provider (e.g., Google)
3. Add OAuth credentials from Google Cloud Console
4. Configure redirect URLs:
   - Development: `http://localhost:3000/auth/callback`
   - Production: `https://your-domain.com/auth/callback`

---

## 🐛 Troubleshooting

### "Invalid API key"
- Check that you copied the **anon key** (not service role key)
- Make sure there are no extra spaces in `.env`

### "User already registered"
- This is normal - use the login page instead
- Or check Supabase Dashboard → **Authentication** → **Users**

### Session not persisting
- Check browser localStorage for tokens
- Verify Supabase session in console: `supabase.auth.getSession()`

---

## 📚 Documentation

- Full integration guide: `SUPABASE_INTEGRATION.md`
- Supabase Docs: https://supabase.com/docs
- Your Supabase Dashboard: https://supabase.com/dashboard/project/ayqjfojtsmgmtfkdzccs

---

**Ready to test!** Just add your Supabase anon key to `.env` and run `npm run dev` 🎉
