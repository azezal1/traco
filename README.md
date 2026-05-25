# Traco - Track & Conquer Your Goals

A full-stack AI-powered personal productivity and life tracking web app designed for students who want to track their learning journey, fitness goals, and daily habits.

## 🚀 Features

- **Dashboard**: Comprehensive overview with XP system, streaks, and daily stats
- **DSA Tracker**: Track Data Structures & Algorithms progress with difficulty levels
- **ML Journey**: 100 Days of Machine Learning tracker
- **Web Development**: Track web dev learning and projects
- **Gym & Health**: Workout logging, weight tracking, nutrition monitoring
- **Habit Tracker**: Daily habits with streak tracking
- **Analytics**: Advanced charts and productivity insights
- **AI Coach**: Groq-powered AI assistant for motivation and guidance
- **Weekly Review**: Reflect and plan with AI-generated summaries

## 🛠️ Tech Stack

### Frontend
- **Next.js 15** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Framer Motion** (animations)
- **Shadcn/ui** (components)
- **Recharts** (charts)
- **Zustand** (state management)

### Backend
- **Supabase** (PostgreSQL database)
- **Supabase Auth** (authentication)
- **Row Level Security** (RLS)

### AI
- **Groq API** (AI assistant)

## 📦 Installation

### Prerequisites
- Node.js 18+ installed
- Supabase account
- Groq API key

### Setup Steps

1. **Clone and install dependencies**
```bash
cd traco
npm install
```

2. **Set up Supabase**
   - Create a new project at [supabase.com](https://supabase.com)
   - Go to SQL Editor and run the schema from `lib/supabase/schema.sql`
   - Enable Google OAuth in Authentication > Providers (optional)

3. **Configure environment variables**
   
   Update `.env.local` with your credentials:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   GROQ_API_KEY=your_groq_api_key
   NEXT_PUBLIC_GROQ_API_KEY=your_groq_api_key
   ```

4. **Get Groq API Key**
   - Sign up at [console.groq.com](https://console.groq.com)
   - Create an API key
   - Add it to `.env.local`

5. **Run the development server**
```bash
npm run dev
```

6. **Open the app**
   - Navigate to [http://localhost:3000](http://localhost:3000)
   - Create an account and start tracking!

## 🗄️ Database Schema

The app uses the following main tables:
- `users` - User profiles with XP, level, streak
- `dsa_progress` - DSA topic tracking
- `ml_progress` - Machine Learning journey
- `webdev_progress` - Web development progress
- `workouts` - Gym session logs
- `health_logs` - Daily health metrics
- `habits` - Habit definitions
- `habit_logs` - Daily habit completions
- `analytics` - Productivity analytics
- `ai_logs` - AI conversation history
- `weekly_reviews` - Weekly reflections

All tables have Row Level Security (RLS) enabled for data protection.

## 🎨 Design Features

- **Dark Theme** with glassmorphism effects
- **Neon Accents** and gradient text
- **Smooth Animations** with Framer Motion
- **Responsive Design** (mobile-first)
- **Loading Skeletons** for better UX
- **Toast Notifications** for user feedback

## 🎮 Gamification

- **XP System**: Earn points for completing tasks
- **Level System**: Progress through levels
- **Streak Tracking**: Build consistency
- **Discipline Score**: Daily performance metric
- **Achievements**: Unlock badges and milestones

## 🤖 AI Features

The AI Coach can:
- Generate daily summaries
- Provide motivational messages
- Analyze productivity patterns
- Suggest recovery plans
- Create weekly reviews

## 📱 Pages Structure

```
/auth
  /login - Sign in page
  /signup - Create account
  /forgot-password - Password reset

/dashboard
  / - Main dashboard
  /dsa - DSA tracker
  /ml - ML journey tracker
  /webdev - Web dev tracker
  /gym - Gym & health tracker
  /habits - Habit tracker
  /analytics - Analytics dashboard
  /ai-coach - AI assistant
  /weekly-review - Weekly reflection
  /settings - User settings
```

## 🔒 Security

- Row Level Security (RLS) on all tables
- Secure authentication with Supabase Auth
- Environment variables for sensitive data
- Protected API routes

## 🚀 Deployment

### Quick Deploy to Vercel (Recommended)

**Your app is deployment-ready!** Follow these steps:

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/YOUR_USERNAME/traco.git
   git push -u origin main
   ```

2. **Deploy to Vercel**
   - Go to [vercel.com/new](https://vercel.com/new)
   - Import your GitHub repository
   - Vercel auto-detects Next.js settings
   - Click "Deploy"

3. **Add Environment Variables**
   
   In Vercel Dashboard → Settings → Environment Variables:
   ```
   NEXT_PUBLIC_SUPABASE_URL=https://xowyhjnoximkebggxuqq.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
   GROQ_API_KEY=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
   NEXT_PUBLIC_GROQ_API_KEY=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
   ```

4. **Configure Supabase**
   - Add your Vercel URL to Supabase → Authentication → URL Configuration
   - Add redirect URL: `https://your-app.vercel.app/auth/callback`

5. **Redeploy** and you're live! 🎉

**Detailed guide:** See `DEPLOY_TO_VERCEL.md`  
**Checklist:** See `DEPLOYMENT_CHECKLIST.md`

### Alternative Platforms

- **Netlify**: Similar to Vercel, auto-detects Next.js
- **Railway**: Great for full-stack apps
- **AWS Amplify**: Enterprise-grade hosting

### Cost

**Free Tier (Perfect for personal use):**
- Vercel: Free hosting, 100GB bandwidth
- Supabase: Free database, 500MB storage
- Groq: Free API access
- **Total: $0/month** 💰

## 📝 Usage Tips

1. **Start with the Dashboard**: Get an overview of your progress
2. **Set Daily Goals**: Use the habit tracker for consistency
3. **Track Everything**: Log DSA, ML, workouts, and health metrics
4. **Use AI Coach**: Get personalized insights and motivation
5. **Weekly Reviews**: Reflect every week for continuous improvement

## 🎯 Roadmap

- [ ] Mobile app (React Native)
- [ ] Pomodoro timer integration
- [ ] Calendar view
- [ ] Social features (friends, leaderboards)
- [ ] Export data functionality
- [ ] Dark/Light theme toggle
- [ ] More AI features
- [ ] Achievement system
- [ ] Notification system

## 🤝 Contributing

This is a personal project, but suggestions and feedback are welcome!

## 📄 License

MIT License - feel free to use this project for learning and personal use.

## 🙏 Acknowledgments

- Shadcn/ui for beautiful components
- Supabase for backend infrastructure
- Groq for AI capabilities
- Vercel for hosting

---

**Built with ❤️ for students who want to conquer their goals**

Start tracking, stay consistent, and achieve greatness! 🚀
