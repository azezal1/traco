# ⚡ Traco - Quick Start Guide

Get Traco running in **5 minutes**!

---

## 🚀 Step 1: Install Dependencies (30 seconds)

```bash
cd traco
npm install
```

---

## 🗄️ Step 2: Set Up Supabase (2 minutes)

### 2.1 Create Project
1. Go to [supabase.com](https://supabase.com)
2. Click "New Project"
3. Name it "traco"
4. Wait ~2 minutes for creation

### 2.2 Run Database Schema
1. Go to **SQL Editor** in Supabase dashboard
2. Click "New Query"
3. Copy **ALL** content from `lib/supabase/schema.sql`
4. Paste and click "Run"
5. Should see "Success. No rows returned"

### 2.3 Get Credentials
1. Go to **Settings** → **API**
2. Copy:
   - **Project URL**
   - **anon public** key

---

## 🤖 Step 3: Get Groq API Key (1 minute)

1. Go to [console.groq.com](https://console.groq.com)
2. Sign up (free)
3. Go to **API Keys**
4. Click "Create API Key"
5. Copy the key (starts with `gsk_...`)

---

## 🔐 Step 4: Configure Environment (30 seconds)

Open `.env.local` and replace:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url_here
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key_here
GROQ_API_KEY=your_groq_api_key_here
NEXT_PUBLIC_GROQ_API_KEY=your_groq_api_key_here
```

---

## ▶️ Step 5: Run the App (10 seconds)

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## ✅ Step 6: Test It Out

1. Click "Sign up"
2. Create an account
3. Explore the dashboard
4. Try logging some progress!

---

## 🎉 You're Done!

Traco is now running locally. Start tracking your goals!

---

## 🐛 Troubleshooting

### "Invalid API key" error
- Check `.env.local` has correct Supabase credentials
- Restart dev server: `Ctrl+C` then `npm run dev`

### Database errors
- Make sure you ran the entire `schema.sql` file
- Check for error messages in Supabase SQL Editor

### Groq AI not working
- Verify Groq API key is correct
- Check you have API credits remaining

---

## 📚 Next Steps

- Read `README.md` for full feature list
- Check `SETUP_GUIDE.md` for detailed setup
- See `PROJECT_COMPLETE.md` for what's included

---

## 🚀 Deploy to Production

### Vercel (Recommended)

1. Push code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your repository
4. Add environment variables
5. Deploy!

---

**Happy tracking! 🎯**
