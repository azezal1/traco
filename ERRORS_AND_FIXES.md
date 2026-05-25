# 🔧 Traco - Common Errors & Fixes

## ❌ Error: "Invalid supabaseUrl: Must be a valid HTTP or HTTPS URL"

**Cause:** Environment variables are not configured.

**Fix:**
1. Open `.env.local` in the root directory
2. Replace placeholder values with your actual credentials:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
GROQ_API_KEY=gsk_your_actual_key_here
NEXT_PUBLIC_GROQ_API_KEY=gsk_your_actual_key_here
```

3. Restart the dev server:
```bash
# Stop the server (Ctrl+C)
npm run dev
```

---

## 🔑 How to Get Supabase Credentials

### Step 1: Create Supabase Project
1. Go to https://supabase.com
2. Click "New Project"
3. Fill in:
   - Name: `traco`
   - Database Password: (save this!)
   - Region: (choose closest)
4. Wait ~2 minutes for creation

### Step 2: Get API Credentials
1. In Supabase dashboard, go to **Settings** (gear icon)
2. Click **API** in sidebar
3. Copy these values:
   - **Project URL** → `NEXT_PUBLIC_SUPABASE_URL`
   - **anon public** key → `NEXT_PUBLIC_SUPABASE_ANON_KEY`

### Step 3: Run Database Schema
1. In Supabase dashboard, go to **SQL Editor**
2. Click "New Query"
3. Open `lib/supabase/schema.sql` in your code editor
4. Copy ALL the SQL code
5. Paste into Supabase SQL Editor
6. Click "Run" (or Ctrl+Enter)
7. Should see "Success. No rows returned"

---

## 🤖 How to Get Groq API Key

1. Go to https://console.groq.com
2. Sign up (free account)
3. Verify your email
4. Go to **API Keys** section
5. Click "Create API Key"
6. Name it: `traco-dev`
7. Copy the key (starts with `gsk_...`)
8. **Important:** Save it immediately - you won't see it again!

---

## 🔄 After Setting Up

1. **Restart the dev server:**
```bash
# Press Ctrl+C to stop
npm run dev
```

2. **Open the app:**
```
http://localhost:3000
```

3. **You should see the login page** (not the setup page)

4. **Create an account:**
   - Click "Sign up"
   - Enter your details
   - Start using Traco!

---

## 🐛 Other Common Errors

### Error: "Module not found"
**Fix:**
```bash
npm install
```

### Error: "Port 3000 already in use"
**Fix:**
```bash
# Option 1: Kill the process using port 3000
# Windows:
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Option 2: Use a different port
npm run dev -- -p 3001
```

### Error: Build fails with TypeScript errors
**Fix:**
```bash
# Clear Next.js cache
rm -rf .next
npm run dev
```

### Error: "Cannot find module '@supabase/ssr'"
**Fix:**
```bash
npm install @supabase/ssr
```

### Error: Supabase auth not working
**Fixes:**
1. Check that you ran the SQL schema
2. Verify RLS policies are enabled
3. Check that your Supabase URL and key are correct
4. Make sure you're using the **anon public** key, not the service role key

### Error: Groq AI not responding
**Fixes:**
1. Verify your API key is correct
2. Check you have API credits remaining
3. Try regenerating the API key
4. Make sure both `GROQ_API_KEY` and `NEXT_PUBLIC_GROQ_API_KEY` are set

---

## ✅ Verification Checklist

Before reporting issues, verify:

- [ ] `.env.local` exists in root directory
- [ ] All 4 environment variables are set
- [ ] Supabase URL starts with `https://`
- [ ] Supabase key is the **anon public** key (not service role)
- [ ] Groq API key starts with `gsk_`
- [ ] SQL schema was run in Supabase
- [ ] Dev server was restarted after changing `.env.local`
- [ ] No other process is using port 3000

---

## 📞 Still Having Issues?

1. **Check the browser console** (F12) for errors
2. **Check the terminal** for server errors
3. **Review the setup guide:** `QUICKSTART.md`
4. **Check Supabase logs** in dashboard
5. **Verify Groq API usage** in console

---

## 🎯 Quick Test

To verify everything is working:

1. Open http://localhost:3000
2. Should redirect to `/auth/login` (not `/setup-required`)
3. Click "Sign up"
4. Create an account
5. Should redirect to `/dashboard`
6. Try logging a DSA problem
7. Try chatting with AI Coach

If all these work, you're good to go! 🚀

---

## 💡 Pro Tips

1. **Never commit `.env.local`** - it's in `.gitignore` for security
2. **Use `.env.example`** as a template for team members
3. **Keep your Groq API key secret** - don't share it
4. **Backup your Supabase database** regularly
5. **Monitor your Groq API usage** to avoid hitting limits

---

**Need more help? Check `SETUP_GUIDE.md` for detailed instructions!**
