# 🔧 Fix Database Issues - Quick Guide

## Issues Detected

1. ❌ **File Permission Error** - Windows blocking Prisma
2. ❌ **Database Connection Error** - Can't reach Supabase

---

## 🚀 Quick Fixes

### Fix 1: File Permission Issue

**Option A: Run as Administrator**
```bash
# Right-click PowerShell/Terminal
# Select "Run as Administrator"
# Then run:
npm install
```

**Option B: Close Conflicting Programs**
```bash
# Close these if running:
# - VS Code
# - Any terminal windows
# - Database tools (Prisma Studio, etc.)

# Then run:
npm install
```

**Option C: Delete and Reinstall**
```bash
# Delete node_modules and reinstall
rmdir /s /q node_modules
rmdir /s /q .next
npm install
```

---

### Fix 2: Database Connection Issue

Your Supabase database might be:
- Paused (free tier auto-pauses after inactivity)
- Network blocked
- Credentials changed

**Steps to Fix:**

1. **Check Supabase Dashboard**
   - Go to: https://supabase.com/dashboard
   - Find your project: `ayqjfojtsmgmtfkdzccs`
   - Check if database is paused
   - Click "Resume" if paused

2. **Verify Database URL**
   - In Supabase dashboard, go to Settings → Database
   - Copy the connection string
   - Update your `.env` file:
   ```env
   DATABASE_URL="postgresql://postgres:nexteraai021@db.ayqjfojtsmgmtfkdzccs.supabase.co:5432/postgres"
   ```

3. **Test Connection**
   ```bash
   npx prisma db push
   ```

---

## 🎯 Recommended Solution

**Do this in order:**

### Step 1: Fix Permissions
```bash
# Close all VS Code windows and terminals
# Open PowerShell as Administrator
# Navigate to your project
cd "C:\Users\Nigel.Ludick\Desktop\NextEra AI"

# Clean install
rmdir /s /q node_modules
npm install
```

### Step 2: Wake Up Supabase
1. Go to https://supabase.com/dashboard
2. Find your project
3. Click "Resume" if paused
4. Wait 30 seconds for database to start

### Step 3: Push Schema
```bash
npx prisma generate
npx prisma db push
```

### Step 4: Start App
```bash
npm run dev
```

---

## 🔍 Alternative: Use Local Database

If Supabase continues to have issues, you can use a local PostgreSQL database:

### Install PostgreSQL Locally
1. Download: https://www.postgresql.org/download/windows/
2. Install with default settings
3. Remember the password you set

### Update .env
```env
DATABASE_URL="postgresql://postgres:your-password@localhost:5432/nextera"
```

### Create Database
```bash
# In PostgreSQL command line:
CREATE DATABASE nextera;
```

### Push Schema
```bash
npx prisma db push
```

---

## ✅ Verify Everything Works

After fixing, test with:

```bash
# 1. Generate Prisma client
npx prisma generate

# 2. Push schema
npx prisma db push

# 3. Open Prisma Studio (optional)
npx prisma studio

# 4. Start app
npm run dev
```

---

## 🆘 Still Having Issues?

### Check These:

1. **Antivirus/Firewall**
   - Temporarily disable to test
   - Add exception for Node.js and Prisma

2. **Network**
   - Check if you can reach Supabase:
   ```bash
   ping db.ayqjfojtsmgmtfkdzccs.supabase.co
   ```

3. **Supabase Status**
   - Check: https://status.supabase.com/

4. **Database Credentials**
   - Verify password is correct
   - Check if IP is whitelisted in Supabase

---

## 💡 Quick Test Without Database

If you want to test the app without fixing database issues:

The app will still work with limited functionality:
- ✅ Frontend pages load
- ✅ UI components work
- ❌ User registration/login won't work
- ❌ Data won't persist

Just run:
```bash
npm run dev
```

---

## 📞 Common Error Messages

### "EPERM: operation not permitted"
**Solution:** Run as Administrator or close VS Code

### "Can't reach database server"
**Solution:** Wake up Supabase database or check network

### "P1001: Can't reach database"
**Solution:** Database is paused or network issue

### "Invalid DATABASE_URL"
**Solution:** Check .env file format

---

**Status:** Issues Identified
**Next Step:** Follow Fix 1 and Fix 2 above
**Time Needed:** 5-10 minutes