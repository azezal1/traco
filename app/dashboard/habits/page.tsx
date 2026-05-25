'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useStore } from '@/lib/store/useStore';
import { supabase } from '@/lib/supabase/client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { CheckSquare, Plus, Flame, Target, TrendingUp, Calendar } from 'lucide-react';
import toast from 'react-hot-toast';
import { format, subDays, startOfWeek, endOfWeek, eachDayOfInterval } from 'date-fns';

interface Habit {
  id: string;
  name: string;
  description: string | null;
  frequency: string;
  streak: number;
  best_streak: number;
}

interface HabitLog {
  id: string;
  habit_id: string;
  completed: boolean;
  date: string;
  notes: string | null;
}

export default function HabitsTrackerPage() {
  const { userProfile } = useStore();
  const [habits, setHabits] = useState<Habit[]>([]);
  const [habitLogs, setHabitLogs] = useState<HabitLog[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    frequency: 'daily',
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    if (!userProfile) return;

    try {
      const { data: habitsData, error: habitsError } = await supabase
        .from('habits')
        .select('*')
        .eq('user_id', userProfile.id);

      const { data: logsData, error: logsError } = await supabase
        .from('habit_logs')
        .select('*')
        .eq('user_id', userProfile.id)
        .gte('date', format(subDays(new Date(), 30), 'yyyy-MM-dd'));

      if (habitsError) throw habitsError;
      if (logsError) throw logsError;

      setHabits(habitsData || []);
      setHabitLogs(logsData || []);
    } catch (error) {
      console.error('Error fetching habits:', error);
      toast.error('Failed to load habits');
    } finally {
      setLoading(false);
    }
  };

  const handleAddHabit = async () => {
    if (!userProfile || !formData.name) {
      toast.error('Please enter a habit name');
      return;
    }

    try {
      const { error } = await supabase.from('habits').insert({
        user_id: userProfile.id,
        name: formData.name,
        description: formData.description || null,
        frequency: formData.frequency,
      });

      if (error) throw error;

      toast.success('Habit added!');
      setDialogOpen(false);
      fetchData();
      setFormData({ name: '', description: '', frequency: 'daily' });
    } catch (error) {
      console.error('Error adding habit:', error);
      toast.error('Failed to add habit');
    }
  };

  const handleToggleHabit = async (habitId: string, currentStatus: boolean) => {
    if (!userProfile) return;

    const today = format(new Date(), 'yyyy-MM-dd');

    try {
      if (currentStatus) {
        // Delete the log
        const { error } = await supabase
          .from('habit_logs')
          .delete()
          .eq('habit_id', habitId)
          .eq('date', today);

        if (error) throw error;
      } else {
        // Insert the log
        const { error } = await supabase.from('habit_logs').insert({
          habit_id: habitId,
          user_id: userProfile.id,
          date: today,
          completed: true,
        });

        if (error) throw error;
      }

      toast.success(currentStatus ? 'Habit unchecked' : 'Habit completed! 🎉');
      fetchData();
    } catch (error) {
      console.error('Error toggling habit:', error);
      toast.error('Failed to update habit');
    }
  };

  const isHabitCompletedToday = (habitId: string) => {
    const today = format(new Date(), 'yyyy-MM-dd');
    return habitLogs.some((log) => log.habit_id === habitId && log.date === today && log.completed);
  };

  const getHabitCompletionRate = (habitId: string) => {
    const last7Days = eachDayOfInterval({
      start: subDays(new Date(), 6),
      end: new Date(),
    });

    const completedDays = last7Days.filter((day) => {
      const dateStr = format(day, 'yyyy-MM-dd');
      return habitLogs.some((log) => log.habit_id === habitId && log.date === dateStr && log.completed);
    }).length;

    return (completedDays / 7) * 100;
  };

  const getTodayCompletionRate = () => {
    if (habits.length === 0) return 0;
    const completedToday = habits.filter((h) => isHabitCompletedToday(h.id)).length;
    return (completedToday / habits.length) * 100;
  };

  const getWeeklyHeatmap = (habitId: string) => {
    const last7Days = eachDayOfInterval({
      start: subDays(new Date(), 6),
      end: new Date(),
    });

    return last7Days.map((day) => {
      const dateStr = format(day, 'yyyy-MM-dd');
      const completed = habitLogs.some(
        (log) => log.habit_id === habitId && log.date === dateStr && log.completed
      );
      return {
        date: dateStr,
        day: format(day, 'EEE'),
        completed,
      };
    });
  };

  const getTotalHabitsCompleted = () => {
    return habitLogs.filter((log) => log.completed).length;
  };

  const getCurrentStreak = (habitId: string) => {
    const habit = habits.find((h) => h.id === habitId);
    return habit?.streak || 0;
  };

  if (loading) {
    return <div className="skeleton h-96 rounded-xl"></div>;
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold flex items-center space-x-2">
            <CheckSquare className="w-8 h-8 text-cyan-500" />
            <span>Habit Tracker</span>
          </h1>
          <p className="text-gray-400 mt-1">Build consistency, one day at a time</p>
        </div>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger>
            <Button className="bg-gradient-to-r from-cyan-500 to-blue-600">
              <Plus className="w-4 h-4 mr-2" />
              Add Habit
            </Button>
          </DialogTrigger>
          <DialogContent className="glass-strong border-white/20">
            <DialogHeader>
              <DialogTitle>Create New Habit</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label>Habit Name</Label>
                <Input
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="glass"
                  placeholder="e.g., Morning Meditation"
                />
              </div>

              <div>
                <Label>Description (Optional)</Label>
                <Textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="glass"
                  placeholder="Why is this habit important?"
                />
              </div>

              <div>
                <Label>Frequency</Label>
                <select
                  className="w-full glass rounded-lg px-3 py-2 border border-white/20"
                  value={formData.frequency}
                  onChange={(e) => setFormData({ ...formData, frequency: e.target.value })}
                >
                  <option value="daily">Daily</option>
                  <option value="weekly">Weekly</option>
                </select>
              </div>

              <Button onClick={handleAddHabit} className="w-full">
                Create Habit
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="glass-strong border-white/20">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-400">Today's Progress</CardTitle>
            <Target className="w-4 h-4 text-cyan-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{getTodayCompletionRate().toFixed(0)}%</div>
            <p className="text-xs text-gray-400">
              {habits.filter((h) => isHabitCompletedToday(h.id)).length}/{habits.length} completed
            </p>
          </CardContent>
        </Card>

        <Card className="glass-strong border-white/20">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-400">Total Habits</CardTitle>
            <CheckSquare className="w-4 h-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{habits.length}</div>
            <p className="text-xs text-gray-400">Active habits</p>
          </CardContent>
        </Card>

        <Card className="glass-strong border-white/20">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-400">Total Completed</CardTitle>
            <TrendingUp className="w-4 h-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{getTotalHabitsCompleted()}</div>
            <p className="text-xs text-gray-400">All time</p>
          </CardContent>
        </Card>

        <Card className="glass-strong border-white/20">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-400">Best Streak</CardTitle>
            <Flame className="w-4 h-4 text-orange-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {Math.max(...habits.map((h) => h.best_streak), 0)}
            </div>
            <p className="text-xs text-gray-400">Days in a row</p>
          </CardContent>
        </Card>
      </div>

      {/* Habits List */}
      <div className="space-y-4">
        {habits.length === 0 ? (
          <Card className="glass-strong border-white/20">
            <CardContent className="py-12 text-center text-gray-400">
              <CheckSquare className="w-12 h-12 mx-auto mb-4 opacity-50" />
              <p>No habits yet. Create your first habit to get started!</p>
            </CardContent>
          </Card>
        ) : (
          habits.map((habit) => {
            const isCompleted = isHabitCompletedToday(habit.id);
            const completionRate = getHabitCompletionRate(habit.id);
            const heatmap = getWeeklyHeatmap(habit.id);

            return (
              <motion.div
                key={habit.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <Card className={`glass-strong border-white/20 ${isCompleted ? 'border-green-500/30' : ''}`}>
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <button
                            onClick={() => handleToggleHabit(habit.id, isCompleted)}
                            className={`w-8 h-8 rounded-lg border-2 flex items-center justify-center transition-all ${
                              isCompleted
                                ? 'bg-green-500 border-green-500'
                                : 'border-gray-600 hover:border-gray-400'
                            }`}
                          >
                            {isCompleted && <CheckSquare className="w-5 h-5 text-white" />}
                          </button>
                          <div>
                            <h3 className="text-lg font-semibold">{habit.name}</h3>
                            {habit.description && (
                              <p className="text-sm text-gray-400">{habit.description}</p>
                            )}
                          </div>
                        </div>

                        <div className="flex items-center space-x-4 ml-11">
                          <Badge variant="outline" className="flex items-center space-x-1">
                            <Flame className="w-3 h-3 text-orange-500" />
                            <span>{getCurrentStreak(habit.id)} day streak</span>
                          </Badge>
                          <Badge variant="outline">
                            {completionRate.toFixed(0)}% this week
                          </Badge>
                          <Badge variant="outline">{habit.frequency}</Badge>
                        </div>
                      </div>
                    </div>

                    {/* Weekly Heatmap */}
                    <div className="flex items-center space-x-2 ml-11">
                      {heatmap.map((day) => (
                        <div key={day.date} className="flex flex-col items-center">
                          <div
                            className={`w-8 h-8 rounded-lg transition-all heatmap-cell ${
                              day.completed
                                ? 'bg-green-500/80 border-2 border-green-400'
                                : 'bg-gray-700/50 border-2 border-gray-600'
                            }`}
                            title={`${day.day} - ${day.completed ? 'Completed' : 'Not completed'}`}
                          />
                          <span className="text-xs text-gray-500 mt-1">{day.day[0]}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })
        )}
      </div>
    </div>
  );
}
