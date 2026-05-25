# Traco Setup Guide

Complete step-by-step guide to get Traco running on your machine.

## 📋 Prerequisites Checklist

- [ ] Node.js 18 or higher installed
- [ ] npm or yarn package manager
- [ ] Supabase account (free tier works)
- [ ] Groq API account (free tier available)
- [ ] Code editor (VS Code recommended)

## 🔧 Step 1: Install Dependencies

The project is already created with all dependencies. Verify installation:

```bash
cd traco
npm install
```

## 🗄️ Step 2: Set Up Supabase Database

### 2.1 Create Supabase Project

1. Go to [supabase.com](https://supabase.com)
2. Click "New Project"
3. Fill in:
   - Project name: `traco`
   - Database password: (save this securely)
   - Region: (choose closest to you)
4. Wait for project to be created (~2 minutes)

### 2.2 Run Database Schema

1. In your Supabase dashboard, go to **SQL Editor**
2. Click "New Query"
3. Copy the entire contents of `lib/supabase/schema.sql`
4. Paste into the SQL editor
5. Click "Run" or press Ctrl+Enter
6. You should see "Success. No rows returned"

### 2.3 Get Supabase Credentials

1. Go to **Project Settings** (gear icon)
2. Click **API** in the sidebar
3. Copy these values:
   - **Project URL** (looks like: `https://xxxxx.supabase.co`)
   - **anon public** key (long string starting with `eyJ...`)

### 2.4 Enable Google OAuth (Optional)

1. Go to **Authentication** > **Providers**
2. Find **Google** and click to expand
3. Toggle "Enable Sign in with Google"
4. Follow instructions to set up Google OAuth
5. Add authorized redirect URL: `https://your-project.supabase.co/auth/v1/callback`

## 🤖 Step 3: Get Groq API Key

### 3.1 Create Groq Account

1. Go to [console.groq.com](https://console.groq.com)
2. Sign up for a free account
3. Verify your email

### 3.2 Generate API Key

1. Go to **API Keys** section
2. Click "Create API Key"
3. Give it a name: `traco-dev`
4. Copy the API key (starts with `gsk_...`)
5. **Important**: Save it securely - you won't see it again!

## 🔐 Step 4: Configure Environment Variables

1. Open `.env.local` in the `traco` folder
2. Replace the placeholder values:

```env
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key_here

# Groq AI Configuration
GROQ_API_KEY=gsk_your_groq_api_key_here
NEXT_PUBLIC_GROQ_API_KEY=gsk_your_groq_api_key_here
```

3. Save the file

## 🚀 Step 5: Run the Application

### 5.1 Start Development Server

```bash
npm run dev
```

You should see:
```
▲ Next.js 15.x.x
- Local:        http://localhost:3000
- Ready in X.Xs
```

### 5.2 Open in Browser

1. Navigate to [http://localhost:3000](http://localhost:3000)
2. You should see the Traco login page
3. Click "Sign up" to create your first account

## ✅ Step 6: Verify Setup

### 6.1 Test Authentication

1. Create a new account with email/password
2. Check your email for verification (if enabled)
3. Log in to the dashboard

### 6.2 Test Database Connection

1. Go to Dashboard
2. You should see your profile with:
   - Level 1
   - 0 XP
   - 0 day streak
3. If you see this, database is working! ✅

### 6.3 Test AI Features (Optional)

1. Navigate to "AI Coach" in the sidebar
2. Send a test message
3. If you get a response, Groq is working! ✅

## 🐛 Troubleshooting

### Issue: "Invalid API key" error

**Solution**: 
- Check that your Supabase URL and anon key are correct
- Make sure there are no extra spaces in `.env.local`
- Restart the dev server after changing env variables

### Issue: Database tables not found

**Solution**:
- Go back to Supabase SQL Editor
- Run the schema.sql file again
- Check for any error messages in the SQL output

### Issue: Groq API not working

**Solution**:
- Verify your Groq API key is correct
- Check if you have API credits remaining
- Try regenerating the API key

### Issue: "Module not found" errors

**Solution**:
```bash
rm -rf node_modules
rm package-lock.json
npm install
```

### Issue: Port 3000 already in use

**Solution**:
```bash
# Run on different port
npm run dev -- -p 3001
```

## 📊 Step 7: Add Sample Data (Optional)

To test the app with some data:

1. Go to **DSA Tracker**
2. Click "Update Progress"
3. Select a topic (e.g., "Arrays")
4. Add some numbers:
   - Easy: 10
   - Medium: 5
   - Hard: 2
   - Time: 5 hours
5. Click "Save Progress"

Repeat for other sections to see the dashboard populate!

## 🎨 Step 8: Customize (Optional)

### Change App Name
- Edit `app/layout.tsx` - update metadata title
- Edit `components/layout/Sidebar.tsx` - update logo text

### Modify Colors
- Edit `app/globals.css` - update gradient colors
- Edit Tailwind config for theme colors

### Add More Topics
- Edit `app/dashboard/dsa/page.tsx` - modify `DSA_TOPICS` array

## 📱 Step 9: Mobile Testing

1. Find your local IP address:
   ```bash
   # Windows
   ipconfig
   
   # Mac/Linux
   ifconfig
   ```

2. Access from mobile:
   ```
   http://YOUR_IP:3000
   ```

3. Test responsive design on different screen sizes

## 🚀 Step 10: Deploy to Production

### Deploy to Vercel (Recommended)

1. Push code to GitHub:
   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. Go to [vercel.com](https://vercel.com)
3. Click "Import Project"
4. Select your GitHub repository
5. Add environment variables:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `GROQ_API_KEY`
   - `NEXT_PUBLIC_GROQ_API_KEY`
6. Click "Deploy"
7. Wait for deployment (~2 minutes)
8. Your app is live! 🎉

### Update Supabase Redirect URLs

1. Go to Supabase Dashboard
2. **Authentication** > **URL Configuration**
3. Add your Vercel URL to:
   - Site URL: `https://your-app.vercel.app`
   - Redirect URLs: `https://your-app.vercel.app/auth/callback`

## 🎯 Next Steps

Now that Traco is running:

1. **Explore all features**: Try each tracker page
2. **Set up daily habits**: Create habits you want to track
3. **Log your progress**: Start tracking DSA, ML, workouts
4. **Use AI Coach**: Get personalized insights
5. **Build consistency**: Aim for a 7-day streak!

## 📚 Additional Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Supabase Documentation](https://supabase.com/docs)
- [Groq Documentation](https://console.groq.com/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Framer Motion](https://www.framer.com/motion/)

## 💡 Tips for Success

1. **Track daily**: Make it a habit to log progress every day
2. **Use AI Coach**: Ask for advice when stuck
3. **Weekly reviews**: Reflect every Sunday
4. **Set realistic goals**: Start small, build momentum
5. **Celebrate wins**: Acknowledge your progress!

## 🆘 Need Help?

If you encounter issues:
1. Check the troubleshooting section above
2. Review the error messages carefully
3. Check browser console for errors (F12)
4. Verify all environment variables are set
5. Ensure database schema was run successfully

---

**You're all set! Start tracking and conquering your goals! 🚀**
