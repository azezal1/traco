'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useStore } from '@/lib/store/useStore';
import { supabase } from '@/lib/supabase/client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import {
  Trophy,
  Flame,
  Target,
  TrendingUp,
  Code2,
  Brain,
  Globe,
  Dumbbell,
  Clock,
  Droplets,
  Moon,
} from 'lucide-react';
import { format } from 'date-fns';

interface DashboardStats {
  dsaSolved: number;
  mlDay: number;
  workoutsToday: number;
  habitsCompleted: number;
  totalHabits: number;
  waterIntake: number;
  sleepHours: number;
  focusTime: number;
}

export default function DashboardPage() {
  const { userProfile } = useStore();
  const [stats, setStats] = useState<DashboardStats>({
    dsaSolved: 0,
    mlDay: 0,
    workoutsToday: 0,
    habitsCompleted: 0,
    totalHabits: 0,
    waterIntake: 0,
    sleepHours: 0,
    focusTime: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    if (!userProfile) return;

    try {
      const today = format(new Date(), 'yyyy-MM-dd');

      // Fetch DSA progress
      const { data: dsaData } = await supabase
        .from('dsa_progress')
        .select('questions_solved')
        .eq('user_id', userProfile.id);

      const totalDSA = dsaData?.reduce((sum, item) => sum + item.questions_solved, 0) || 0;

      // Fetch ML progress
      const { data: mlData } = await supabase
        .from('ml_progress')
        .select('day_number')
        .eq('user_id', userProfile.id)
        .order('day_number', { ascending: false })
        .limit(1);

      // Fetch workouts today
      const { data: workoutData } = await supabase
        .from('workouts')
        .select('*')
        .eq('user_id', userProfile.id)
        .eq('date', today);

      // Fetch habits
      const { data: habitsData } = await supabase
        .from('habits')
        .select('id')
        .eq('user_id', userProfile.id);

      const { data: habitLogsData } = await supabase
        .from('habit_logs')
        .select('*')
        .eq('user_id', userProfile.id)
        .eq('date', today)
        .eq('completed', true);

      // Fetch health logs
      const { data: healthData } = await supabase
        .from('health_logs')
        .select('*')
        .eq('user_id', userProfile.id)
        .eq('date', today)
        .single();

      // Fetch analytics
      const { data: analyticsData } = await supabase
        .from('analytics')
        .select('*')
        .eq('user_id', userProfile.id)
        .eq('date', today)
        .single();

      setStats({
        dsaSolved: totalDSA,
        mlDay: mlData?.[0]?.day_number || 0,
        workoutsToday: workoutData?.length || 0,
        habitsCompleted: habitLogsData?.length || 0,
        totalHabits: habitsData?.length || 0,
        waterIntake: healthData?.water_intake || 0,
        sleepHours: healthData?.sleep_hours || 0,
        focusTime: analyticsData?.focus_time || 0,
      });
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 18) return 'Good Afternoon';
    return 'Good Evening';
  };

  const motivationalQuotes = [
    "The secret of getting ahead is getting started.",
    "Success is the sum of small efforts repeated day in and day out.",
    "Don't watch the clock; do what it does. Keep going.",
    "The future depends on what you do today.",
    "Believe you can and you're halfway there.",
  ];

  const randomQuote = motivationalQuotes[Math.floor(Math.random() * motivationalQuotes.length)];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="skeleton h-32 rounded-xl"></div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="skeleton h-32 rounded-xl"></div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6"
    >
      {/* Welcome Section */}
      <motion.div variants={itemVariants}>
        <Card className="glass-strong border-white/20 overflow-hidden">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between">
              <div className="space-y-2">
                <h1 className="text-3xl font-bold">
                  {getGreeting()}, {userProfile?.full_name?.split(' ')[0] || 'Champion'}! 👋
                </h1>
                <p className="text-gray-400 italic">"{randomQuote}"</p>
              </div>
              <div className="mt-4 md:mt-0 flex items-center space-x-4">
                <div className="text-center">
                  <div className="flex items-center space-x-2 glass rounded-lg px-4 py-2">
                    <Flame className="w-5 h-5 text-orange-500" />
                    <div>
                      <p className="text-2xl font-bold">{userProfile?.streak || 0}</p>
                      <p className="text-xs text-gray-400">Day Streak</p>
                    </div>
                  </div>
                </div>
                <div className="text-center">
                  <div className="flex items-center space-x-2 glass rounded-lg px-4 py-2">
                    <Trophy className="w-5 h-5 text-yellow-500" />
                    <div>
                      <p className="text-2xl font-bold">Level {userProfile?.level || 1}</p>
                      <p className="text-xs text-gray-400">{userProfile?.xp || 0} XP</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Stats Grid */}
      <motion.div
        variants={containerVariants}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4"
      >
        {/* DSA Progress */}
        <motion.div variants={itemVariants}>
          <Card className="glass card-hover border-white/20">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-gray-400">DSA Solved</CardTitle>
              <Code2 className="w-4 h-4 text-blue-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.dsaSolved}</div>
              <p className="text-xs text-gray-400 mt-1">Questions completed</p>
              <Progress value={65} className="mt-2" />
            </CardContent>
          </Card>
        </motion.div>

        {/* ML Progress */}
        <motion.div variants={itemVariants}>
          <Card className="glass card-hover border-white/20">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-gray-400">ML Journey</CardTitle>
              <Brain className="w-4 h-4 text-purple-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">Day {stats.mlDay}</div>
              <p className="text-xs text-gray-400 mt-1">of 100 Days</p>
              <Progress value={stats.mlDay} className="mt-2" />
            </CardContent>
          </Card>
        </motion.div>

        {/* Web Dev */}
        <motion.div variants={itemVariants}>
          <Card className="glass card-hover border-white/20">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-gray-400">Web Dev</CardTitle>
              <Globe className="w-4 h-4 text-green-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">75%</div>
              <p className="text-xs text-gray-400 mt-1">Course completion</p>
              <Progress value={75} className="mt-2" />
            </CardContent>
          </Card>
        </motion.div>

        {/* Workouts */}
        <motion.div variants={itemVariants}>
          <Card className="glass card-hover border-white/20">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-gray-400">Workouts</CardTitle>
              <Dumbbell className="w-4 h-4 text-red-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.workoutsToday}</div>
              <p className="text-xs text-gray-400 mt-1">Today's sessions</p>
              <Badge variant="outline" className="mt-2">
                {stats.workoutsToday > 0 ? '✓ Completed' : 'Pending'}
              </Badge>
            </CardContent>
          </Card>
        </motion.div>

        {/* Habits */}
        <motion.div variants={itemVariants}>
          <Card className="glass card-hover border-white/20">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-gray-400">Daily Habits</CardTitle>
              <Target className="w-4 h-4 text-cyan-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {stats.habitsCompleted}/{stats.totalHabits}
              </div>
              <p className="text-xs text-gray-400 mt-1">Completed today</p>
              <Progress
                value={(stats.habitsCompleted / (stats.totalHabits || 1)) * 100}
                className="mt-2"
              />
            </CardContent>
          </Card>
        </motion.div>

        {/* Focus Time */}
        <motion.div variants={itemVariants}>
          <Card className="glass card-hover border-white/20">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-gray-400">Focus Time</CardTitle>
              <Clock className="w-4 h-4 text-yellow-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.focusTime}h</div>
              <p className="text-xs text-gray-400 mt-1">Deep work today</p>
              <Badge variant="outline" className="mt-2">
                <TrendingUp className="w-3 h-3 mr-1" />
                +15% vs yesterday
              </Badge>
            </CardContent>
          </Card>
        </motion.div>

        {/* Water Intake */}
        <motion.div variants={itemVariants}>
          <Card className="glass card-hover border-white/20">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-gray-400">Water Intake</CardTitle>
              <Droplets className="w-4 h-4 text-blue-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.waterIntake}L</div>
              <p className="text-xs text-gray-400 mt-1">of 3L goal</p>
              <Progress value={(stats.waterIntake / 3) * 100} className="mt-2" />
            </CardContent>
          </Card>
        </motion.div>

        {/* Sleep */}
        <motion.div variants={itemVariants}>
          <Card className="glass card-hover border-white/20">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-gray-400">Sleep</CardTitle>
              <Moon className="w-4 h-4 text-indigo-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.sleepHours}h</div>
              <p className="text-xs text-gray-400 mt-1">Last night</p>
              <Badge variant="outline" className="mt-2">
                {stats.sleepHours >= 7 ? '✓ Good' : '⚠ Low'}
              </Badge>
            </CardContent>
          </Card>
        </motion.div>
      </motion.div>

      {/* Discipline Score */}
      <motion.div variants={itemVariants}>
        <Card className="glass-strong border-white/20">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Trophy className="w-5 h-5 text-yellow-500" />
              <span>Today's Discipline Score</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center space-x-4">
              <div className="flex-1">
                <Progress value={userProfile?.discipline_score || 0} className="h-4" />
              </div>
              <div className="text-2xl font-bold gradient-text">
                {userProfile?.discipline_score || 0}%
              </div>
            </div>
            <p className="text-sm text-gray-400 mt-2">
              Keep pushing! You're doing great today.
            </p>
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  );
}
