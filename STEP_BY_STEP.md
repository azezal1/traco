# 🎯 STEP BY STEP - Run the Database Schema

You're seeing "Setup Required" because the database tables don't exist yet.

---

## ✅ What You've Done So Far:
- ✅ Environment variables configured
- ✅ Supabase credentials added
- ✅ Groq API key added
- ✅ Dev server running

## ⚠️ What's Missing:
- ❌ Database tables not created yet

---

## 🚀 DO THIS NOW (Takes 2 minutes):

### Step 1: Open Supabase
1. Go to: **https://supabase.com/dashboard**
2. You should see your project listed
3. Click on it to open

### Step 2: Open SQL Editor
1. Look at the left sidebar
2. Find and click: **"SQL Editor"** (has a database icon)
3. Click the **"New Query"** button (top right)

### Step 3: Copy the SQL
1. In VS Code, open the file: **`SETUP_DATABASE.sql`** (it's in the root folder)
2. Press **Ctrl+A** (select all)
3. Press **Ctrl+C** (copy)

### Step 4: Paste and Run
1. Go back to Supabase SQL Editor
2. Click in the text area
3. Press **Ctrl+V** (paste)
4. You should see a LOT of SQL code
5. Click the **"Run"** button (or press **Ctrl+Enter**)
6. Wait 5-10 seconds

### Step 5: Check for Success
You should see at the bottom:
```
Success. No rows returned
```

If you see this → **Perfect!** ✅

### Step 6: Verify Tables Created
1. In Supabase, click **"Table Editor"** in left sidebar
2. You should now see 12 tables:
   - users
   - goals
   - habits
   - habit_logs
   - dsa_progress
   - ml_progress
   - webdev_progress
   - workouts
   - health_logs
   - analytics
   - ai_logs
   - weekly_reviews

### Step 7: Test the App
1. Go back to: **http://localhost:3000**
2. Press **F5** to refresh
3. You should now see the **LOGIN PAGE** (not setup page!)
4. Click **"Sign up"**
5. Create your account
6. **Start using Traco!** 🎉

---

## 🐛 Troubleshooting

### If SQL fails to run:
- Make sure you copied the ENTIRE file
- Check for any red error messages
- Try running it in smaller sections

### If you still see "Setup Required":
- Make sure the SQL ran successfully
- Check that tables exist in Table Editor
- Refresh the page (F5)
- Clear browser cache (Ctrl+Shift+R)

### If you see "relation does not exist":
- The SQL didn't run successfully
- Go back and run it again
- Make sure you see "Success" message

---

## 📸 Visual Guide

**What you should see in Supabase:**

1. **SQL Editor** → Paste the SQL here
2. Click **Run** button
3. See **"Success. No rows returned"**
4. **Table Editor** → See 12 tables listed

**What you should see in the app:**

- Before SQL: "Setup Required" page ❌
- After SQL: "Login" page ✅

---

## ✅ Quick Checklist

- [ ] Opened Supabase dashboard
- [ ] Clicked SQL Editor
- [ ] Clicked New Query
- [ ] Copied SETUP_DATABASE.sql
- [ ] Pasted into Supabase
- [ ] Clicked Run
- [ ] Saw "Success" message
- [ ] Checked Table Editor - saw 12 tables
- [ ] Refreshed http://localhost:3000
- [ ] Saw Login page (not setup page)

---

**Once you complete these steps, Traco will be fully functional!** 🚀

**The SQL file is here:** `SETUP_DATABASE.sql` (in the root folder)

**Just copy it and paste it into Supabase SQL Editor!**
