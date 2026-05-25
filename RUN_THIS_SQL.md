# 🗄️ Database Setup - IMPORTANT!

## ⚠️ You Must Run This Before Using the App!

Your Supabase credentials are configured, but the database tables don't exist yet.

---

## 📋 Steps to Set Up Database:

### 1. Open Supabase SQL Editor
1. Go to https://supabase.com/dashboard
2. Select your project: **xowyhjnoximkebggxuqq**
3. Click **SQL Editor** in the left sidebar
4. Click **New Query**

### 2. Copy the SQL Schema
1. Open the file: `lib/supabase/schema.sql`
2. Select ALL the content (Ctrl+A)
3. Copy it (Ctrl+C)

### 3. Run the Schema
1. Paste the SQL into Supabase SQL Editor (Ctrl+V)
2. Click **Run** button (or press Ctrl+Enter)
3. Wait for it to complete (~5 seconds)
4. You should see: **"Success. No rows returned"**

### 4. Verify Tables Created
1. In Supabase dashboard, click **Table Editor**
2. You should see these tables:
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

---

## ✅ After Running the Schema

1. Go back to http://localhost:3000
2. You should see the **Login page** (not an error!)
3. Click **Sign up**
4. Create your account
5. Start using Traco! 🎉

---

## 🐛 If You See Errors

### Error: "relation 'users' does not exist"
**Fix:** You haven't run the SQL schema yet. Follow steps above.

### Error: "permission denied for table users"
**Fix:** Make sure you ran the ENTIRE schema.sql file, including the RLS policies.

### Error: SQL execution failed
**Fix:** 
1. Make sure you copied the ENTIRE file
2. Try running it in smaller chunks if needed
3. Check for any error messages in Supabase

---

## 🎯 Quick Checklist

- [ ] Opened Supabase SQL Editor
- [ ] Copied ALL content from `lib/supabase/schema.sql`
- [ ] Pasted into SQL Editor
- [ ] Clicked Run
- [ ] Saw "Success" message
- [ ] Verified tables exist in Table Editor
- [ ] Refreshed http://localhost:3000
- [ ] Saw login page

---

**Once you complete this, Traco will be fully functional!** 🚀
