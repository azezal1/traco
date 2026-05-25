'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useStore } from '@/lib/store/useStore';
import { supabase } from '@/lib/supabase/client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { BarChart3, TrendingUp, Clock, Target, Calendar } from 'lucide-react';
import { format, subDays, eachDayOfInterval } from 'date-fns';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

const COLORS = ['#3b82f6', '#8b5cf6', '#10b981', '#f59e0b', '#ef4444', '#06b6d4'];

export default function AnalyticsPage() {
  const { userProfile } = useStore();
  const [loading, setLoading] = useState(true);
  const [analyticsData, setAnalyticsData] = useState<any[]>([]);
  const [categoryData, setCategoryData] = useState<any[]>([]);

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
    if (!userProfile) return;

    try {
      // Fetch last 30 days of analytics
      const { data: analytics, error: analyticsError } = await supabase
        .from('analytics')
        .select('*')
        .eq('user_id', userProfile.id)
        .gte('date', format(subDays(new Date(), 30), 'yyyy-MM-dd'))
        .order('date', { ascending: true });

      if (analyticsError) throw analyticsError;

      // Fetch DSA progress
      const { data: dsaData } = await supabase
        .from('dsa_progress')
        .select('questions_solved')
        .eq('user_id', userProfile.id);

      // Fetch ML progress
      const { data: mlData } = await supabase
        .from('ml_progress')
        .select('*')
        .eq('user_id', userProfile.id);

      // Fetch workouts
      const { data: workoutData } = await supabase
        .from('workouts')
        .select('*')
        .eq('user_id', userProfile.id)
        .gte('date', format(subDays(new Date(), 30), 'yyyy-MM-dd'));

      // Fetch habits
      const { data: habitLogs } = await supabase
        .from('habit_logs')
        .select('*')
        .eq('user_id', userProfile.id)
        .eq('completed', true)
        .gte('date', format(subDays(new Date(), 30), 'yyyy-MM-dd'));

      // Process data for charts
      const last7Days = eachDayOfInterval({
        start: subDays(new Date(), 6),
        end: new Date(),
      });

      const chartData = last7Days.map((day) => {
        const dateStr = format(day, 'yyyy-MM-dd');
        const dayAnalytics = analytics?.find((a) => a.date === dateStr);
        const dayWorkouts = workoutData?.filter((w) => w.date === dateStr).length || 0;
        const dayHabits = habitLogs?.filter((h) => h.date === dateStr).length || 0;

        return {
          date: format(day, 'MMM dd'),
          productivity: dayAnalytics?.productivity_score || 0,
          focusTime: dayAnalytics?.focus_time || 0,
          workouts: dayWorkouts,
          habits: dayHabits,
        };
      });

      setAnalyticsData(chartData);

      // Category breakdown
      const totalDSA = dsaData?.reduce((sum, item) => sum + item.questions_solved, 0) || 0;
      const totalML = mlData?.length || 0;
      const totalWorkouts = workoutData?.length || 0;
      const totalHabits = habitLogs?.length || 0;

      setCategoryData([
        { name: 'DSA', value: totalDSA, color: '#3b82f6' },
        { name: 'ML', value: totalML, color: '#8b5cf6' },
        { name: 'Workouts', value: totalWorkouts, color: '#ef4444' },
        { name: 'Habits', value: totalHabits, color: '#10b981' },
      ]);
    } catch (error) {
      console.error('Error fetching analytics:', error);
    } finally {
      setLoading(false);
    }
  };

  const getAverageProductivity = () => {
    if (analyticsData.length === 0) return 0;
    const sum = analyticsData.reduce((acc, d) => acc + d.productivity, 0);
    return (sum / analyticsData.length).toFixed(0);
  };

  const getTotalFocusTime = () => {
    return analyticsData.reduce((acc, d) => acc + d.focusTime, 0);
  };

  const getTotalWorkouts = () => {
    return analyticsData.reduce((acc, d) => acc + d.workouts, 0);
  };

  const getTotalHabits = () => {
    return analyticsData.reduce((acc, d) => acc + d.habits, 0);
  };

  if (loading) {
    return <div className="skeleton h-96 rounded-xl"></div>;
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold flex items-center space-x-2">
          <BarChart3 className="w-8 h-8 text-blue-500" />
          <span>Analytics</span>
        </h1>
        <p className="text-gray-400 mt-1">Track your productivity and progress over time</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="glass-strong border-white/20">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-400">Avg Productivity</CardTitle>
            <TrendingUp className="w-4 h-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{getAverageProductivity()}%</div>
            <p className="text-xs text-gray-400">Last 7 days</p>
          </CardContent>
        </Card>

        <Card className="glass-strong border-white/20">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-400">Focus Time</CardTitle>
            <Clock className="w-4 h-4 text-purple-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{getTotalFocusTime()}h</div>
            <p className="text-xs text-gray-400">Last 7 days</p>
          </CardContent>
        </Card>

        <Card className="glass-strong border-white/20">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-400">Workouts</CardTitle>
            <Target className="w-4 h-4 text-red-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{getTotalWorkouts()}</div>
            <p className="text-xs text-gray-400">Last 7 days</p>
          </CardContent>
        </Card>

        <Card className="glass-strong border-white/20">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-400">Habits</CardTitle>
            <Calendar className="w-4 h-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{getTotalHabits()}</div>
            <p className="text-xs text-gray-400">Completed</p>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <Tabs defaultValue="productivity" className="space-y-4">
        <TabsList className="glass">
          <TabsTrigger value="productivity">Productivity</TabsTrigger>
          <TabsTrigger value="focus">Focus Time</TabsTrigger>
          <TabsTrigger value="activity">Activity</TabsTrigger>
          <TabsTrigger value="breakdown">Breakdown</TabsTrigger>
        </TabsList>

        <TabsContent value="productivity">
          <Card className="glass-strong border-white/20">
            <CardHeader>
              <CardTitle>Productivity Score Trend</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={analyticsData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                  <XAxis dataKey="date" stroke="#888" />
                  <YAxis stroke="#888" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'rgba(0,0,0,0.8)',
                      border: '1px solid rgba(255,255,255,0.2)',
                    }}
                  />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="productivity"
                    stroke="#3b82f6"
                    strokeWidth={2}
                    dot={{ fill: '#3b82f6' }}
                    name="Productivity %"
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="focus">
          <Card className="glass-strong border-white/20">
            <CardHeader>
              <CardTitle>Daily Focus Time</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={analyticsData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                  <XAxis dataKey="date" stroke="#888" />
                  <YAxis stroke="#888" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'rgba(0,0,0,0.8)',
                      border: '1px solid rgba(255,255,255,0.2)',
                    }}
                  />
                  <Legend />
                  <Bar dataKey="focusTime" fill="#8b5cf6" name="Focus Hours" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="activity">
          <Card className="glass-strong border-white/20">
            <CardHeader>
              <CardTitle>Daily Activity</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={analyticsData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                  <XAxis dataKey="date" stroke="#888" />
                  <YAxis stroke="#888" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'rgba(0,0,0,0.8)',
                      border: '1px solid rgba(255,255,255,0.2)',
                    }}
                  />
                  <Legend />
                  <Bar dataKey="workouts" fill="#ef4444" name="Workouts" />
                  <Bar dataKey="habits" fill="#10b981" name="Habits" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="breakdown">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card className="glass-strong border-white/20">
              <CardHeader>
                <CardTitle>Activity Breakdown</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={categoryData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percent }) => `${name} ${((percent || 0) * 100).toFixed(0)}%`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {categoryData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{
                        backgroundColor: 'rgba(0,0,0,0.8)',
                        border: '1px solid rgba(255,255,255,0.2)',
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card className="glass-strong border-white/20">
              <CardHeader>
                <CardTitle>Category Stats</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {categoryData.map((category) => (
                    <div key={category.name} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <div
                            className="w-3 h-3 rounded-full"
                            style={{ backgroundColor: category.color }}
                          />
                          <span className="font-medium">{category.name}</span>
                        </div>
                        <span className="text-2xl font-bold">{category.value}</span>
                      </div>
                      <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
                        <div
                          className="h-full transition-all"
                          style={{
                            width: `${(category.value / Math.max(...categoryData.map((c) => c.value))) * 100}%`,
                            backgroundColor: category.color,
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>

      {/* Insights */}
      <Card className="glass-strong border-white/20">
        <CardHeader>
          <CardTitle>Weekly Insights</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="glass rounded-lg p-4"
            >
              <h3 className="font-semibold mb-1">🎯 Productivity Trend</h3>
              <p className="text-sm text-gray-400">
                Your average productivity score is {getAverageProductivity()}%. Keep up the great work!
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="glass rounded-lg p-4"
            >
              <h3 className="font-semibold mb-1">⏰ Focus Time</h3>
              <p className="text-sm text-gray-400">
                You've logged {getTotalFocusTime()} hours of focused work this week. Excellent concentration!
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="glass rounded-lg p-4"
            >
              <h3 className="font-semibold mb-1">💪 Physical Activity</h3>
              <p className="text-sm text-gray-400">
                {getTotalWorkouts()} workouts completed this week. Your body thanks you!
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="glass rounded-lg p-4"
            >
              <h3 className="font-semibold mb-1">✅ Habit Consistency</h3>
              <p className="text-sm text-gray-400">
                {getTotalHabits()} habits completed. Consistency is the key to success!
              </p>
            </motion.div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
