'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useStore } from '@/lib/store/useStore';
import { supabase } from '@/lib/supabase/client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dumbbell, Plus, TrendingUp, Flame, Droplets, Moon, Apple } from 'lucide-react';
import toast from 'react-hot-toast';
import { format, subDays } from 'date-fns';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface Workout {
  id: string;
  date: string;
  exercise_type: string;
  duration: number;
  calories_burned: number | null;
  notes: string | null;
}

interface HealthLog {
  id: string;
  date: string;
  weight: number | null;
  calories: number | null;
  protein: number | null;
  water_intake: number | null;
  sleep_hours: number | null;
}

export default function GymTrackerPage() {
  const { userProfile } = useStore();
  const [workouts, setWorkouts] = useState<Workout[]>([]);
  const [healthLogs, setHealthLogs] = useState<HealthLog[]>([]);
  const [loading, setLoading] = useState(true);
  const [workoutDialogOpen, setWorkoutDialogOpen] = useState(false);
  const [healthDialogOpen, setHealthDialogOpen] = useState(false);

  const [workoutForm, setWorkoutForm] = useState({
    exerciseType: '',
    duration: 0,
    caloriesBurned: 0,
    notes: '',
  });

  const [healthForm, setHealthForm] = useState({
    weight: 0,
    calories: 0,
    protein: 0,
    waterIntake: 0,
    sleepHours: 0,
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    if (!userProfile) return;

    try {
      const { data: workoutData, error: workoutError } = await supabase
        .from('workouts')
        .select('*')
        .eq('user_id', userProfile.id)
        .order('date', { ascending: false })
        .limit(30);

      const { data: healthData, error: healthError } = await supabase
        .from('health_logs')
        .select('*')
        .eq('user_id', userProfile.id)
        .order('date', { ascending: false })
        .limit(30);

      if (workoutError) throw workoutError;
      if (healthError) throw healthError;

      setWorkouts(workoutData || []);
      setHealthLogs(healthData || []);
    } catch (error) {
      console.error('Error fetching data:', error);
      toast.error('Failed to load data');
    } finally {
      setLoading(false);
    }
  };

  const handleAddWorkout = async () => {
    if (!userProfile || !workoutForm.exerciseType) {
      toast.error('Please fill in required fields');
      return;
    }

    try {
      const { error } = await supabase.from('workouts').insert({
        user_id: userProfile.id,
        date: format(new Date(), 'yyyy-MM-dd'),
        exercise_type: workoutForm.exerciseType,
        duration: workoutForm.duration,
        calories_burned: workoutForm.caloriesBurned || null,
        notes: workoutForm.notes || null,
      });

      if (error) throw error;

      toast.success('Workout logged!');
      setWorkoutDialogOpen(false);
      fetchData();
      setWorkoutForm({ exerciseType: '', duration: 0, caloriesBurned: 0, notes: '' });
    } catch (error) {
      console.error('Error adding workout:', error);
      toast.error('Failed to log workout');
    }
  };

  const handleAddHealthLog = async () => {
    if (!userProfile) return;

    try {
      const today = format(new Date(), 'yyyy-MM-dd');

      const { error } = await supabase.from('health_logs').upsert({
        user_id: userProfile.id,
        date: today,
        weight: healthForm.weight || null,
        calories: healthForm.calories || null,
        protein: healthForm.protein || null,
        water_intake: healthForm.waterIntake || null,
        sleep_hours: healthForm.sleepHours || null,
      });

      if (error) throw error;

      toast.success('Health log updated!');
      setHealthDialogOpen(false);
      fetchData();
    } catch (error) {
      console.error('Error updating health log:', error);
      toast.error('Failed to update health log');
    }
  };

  const getTotalWorkouts = () => workouts.length;
  const getTotalCaloriesBurned = () =>
    workouts.reduce((sum, w) => sum + (w.calories_burned || 0), 0);
  const getTotalDuration = () => workouts.reduce((sum, w) => sum + w.duration, 0);

  const getWeightData = () => {
    return healthLogs
      .filter((log) => log.weight)
      .reverse()
      .map((log) => ({
        date: format(new Date(log.date), 'MMM dd'),
        weight: log.weight,
      }));
  };

  const getTodayHealthLog = () => {
    const today = format(new Date(), 'yyyy-MM-dd');
    return healthLogs.find((log) => log.date === today);
  };

  if (loading) {
    return <div className="skeleton h-96 rounded-xl"></div>;
  }

  const todayLog = getTodayHealthLog();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold flex items-center space-x-2">
            <Dumbbell className="w-8 h-8 text-red-500" />
            <span>Gym & Health</span>
          </h1>
          <p className="text-gray-400 mt-1">Track your fitness journey and health metrics</p>
        </div>
        <div className="flex space-x-2">
          <Dialog open={workoutDialogOpen} onOpenChange={setWorkoutDialogOpen}>
            <DialogTrigger>
              <Button className="bg-gradient-to-r from-red-500 to-orange-600">
                <Plus className="w-4 h-4 mr-2" />
                Log Workout
              </Button>
            </DialogTrigger>
            <DialogContent className="glass-strong border-white/20">
              <DialogHeader>
                <DialogTitle>Log Workout</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <Label>Exercise Type</Label>
                  <select
                    className="w-full mt-1 glass rounded-lg px-3 py-2 border border-white/20"
                    value={workoutForm.exerciseType}
                    onChange={(e) =>
                      setWorkoutForm({ ...workoutForm, exerciseType: e.target.value })
                    }
                  >
                    <option value="">Select type</option>
                    <option value="Chest">Chest</option>
                    <option value="Back">Back</option>
                    <option value="Legs">Legs</option>
                    <option value="Shoulders">Shoulders</option>
                    <option value="Arms">Arms</option>
                    <option value="Cardio">Cardio</option>
                    <option value="Full Body">Full Body</option>
                  </select>
                </div>

                <div>
                  <Label>Duration (minutes)</Label>
                  <Input
                    type="number"
                    min="0"
                    value={workoutForm.duration}
                    onChange={(e) =>
                      setWorkoutForm({ ...workoutForm, duration: parseInt(e.target.value) || 0 })
                    }
                    className="glass"
                  />
                </div>

                <div>
                  <Label>Calories Burned (optional)</Label>
                  <Input
                    type="number"
                    min="0"
                    value={workoutForm.caloriesBurned}
                    onChange={(e) =>
                      setWorkoutForm({
                        ...workoutForm,
                        caloriesBurned: parseInt(e.target.value) || 0,
                      })
                    }
                    className="glass"
                  />
                </div>

                <div>
                  <Label>Notes</Label>
                  <Textarea
                    value={workoutForm.notes}
                    onChange={(e) => setWorkoutForm({ ...workoutForm, notes: e.target.value })}
                    className="glass"
                    placeholder="How was your workout?"
                  />
                </div>

                <Button onClick={handleAddWorkout} className="w-full">
                  Save Workout
                </Button>
              </div>
            </DialogContent>
          </Dialog>

          <Dialog open={healthDialogOpen} onOpenChange={setHealthDialogOpen}>
            <DialogTrigger>
              <Button variant="outline" className="glass border-white/20">
                <Plus className="w-4 h-4 mr-2" />
                Log Health
              </Button>
            </DialogTrigger>
            <DialogContent className="glass-strong border-white/20">
              <DialogHeader>
                <DialogTitle>Log Health Metrics</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <Label>Weight (kg)</Label>
                  <Input
                    type="number"
                    step="0.1"
                    value={healthForm.weight}
                    onChange={(e) =>
                      setHealthForm({ ...healthForm, weight: parseFloat(e.target.value) || 0 })
                    }
                    className="glass"
                  />
                </div>

                <div>
                  <Label>Calories Consumed</Label>
                  <Input
                    type="number"
                    value={healthForm.calories}
                    onChange={(e) =>
                      setHealthForm({ ...healthForm, calories: parseInt(e.target.value) || 0 })
                    }
                    className="glass"
                  />
                </div>

                <div>
                  <Label>Protein (g)</Label>
                  <Input
                    type="number"
                    value={healthForm.protein}
                    onChange={(e) =>
                      setHealthForm({ ...healthForm, protein: parseInt(e.target.value) || 0 })
                    }
                    className="glass"
                  />
                </div>

                <div>
                  <Label>Water Intake (L)</Label>
                  <Input
                    type="number"
                    step="0.1"
                    value={healthForm.waterIntake}
                    onChange={(e) =>
                      setHealthForm({
                        ...healthForm,
                        waterIntake: parseFloat(e.target.value) || 0,
                      })
                    }
                    className="glass"
                  />
                </div>

                <div>
                  <Label>Sleep Hours</Label>
                  <Input
                    type="number"
                    step="0.5"
                    value={healthForm.sleepHours}
                    onChange={(e) =>
                      setHealthForm({
                        ...healthForm,
                        sleepHours: parseFloat(e.target.value) || 0,
                      })
                    }
                    className="glass"
                  />
                </div>

                <Button onClick={handleAddHealthLog} className="w-full">
                  Save Health Log
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        <Card className="glass-strong border-white/20">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-400">Total Workouts</CardTitle>
            <Dumbbell className="w-4 h-4 text-red-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{getTotalWorkouts()}</div>
            <p className="text-xs text-gray-400">Sessions logged</p>
          </CardContent>
        </Card>

        <Card className="glass-strong border-white/20">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-400">Calories Burned</CardTitle>
            <Flame className="w-4 h-4 text-orange-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{getTotalCaloriesBurned()}</div>
            <p className="text-xs text-gray-400">Total calories</p>
          </CardContent>
        </Card>

        <Card className="glass-strong border-white/20">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-400">Water Today</CardTitle>
            <Droplets className="w-4 h-4 text-blue-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{todayLog?.water_intake || 0}L</div>
            <p className="text-xs text-gray-400">of 3L goal</p>
            <Progress value={((todayLog?.water_intake || 0) / 3) * 100} className="mt-2" />
          </CardContent>
        </Card>

        <Card className="glass-strong border-white/20">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-400">Sleep</CardTitle>
            <Moon className="w-4 h-4 text-indigo-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{todayLog?.sleep_hours || 0}h</div>
            <p className="text-xs text-gray-400">Last night</p>
          </CardContent>
        </Card>

        <Card className="glass-strong border-white/20">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-400">Protein</CardTitle>
            <Apple className="w-4 h-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{todayLog?.protein || 0}g</div>
            <p className="text-xs text-gray-400">Today's intake</p>
          </CardContent>
        </Card>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="workouts" className="space-y-4">
        <TabsList className="glass">
          <TabsTrigger value="workouts">Workouts</TabsTrigger>
          <TabsTrigger value="weight">Weight Progress</TabsTrigger>
          <TabsTrigger value="health">Health Logs</TabsTrigger>
        </TabsList>

        <TabsContent value="workouts" className="space-y-4">
          <Card className="glass-strong border-white/20">
            <CardHeader>
              <CardTitle>Recent Workouts</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {workouts.length === 0 ? (
                  <div className="text-center py-12 text-gray-400">
                    <Dumbbell className="w-12 h-12 mx-auto mb-4 opacity-50" />
                    <p>No workouts logged yet. Start your fitness journey!</p>
                  </div>
                ) : (
                  workouts.map((workout) => (
                    <motion.div
                      key={workout.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="glass rounded-lg p-4 flex items-center justify-between"
                    >
                      <div>
                        <h3 className="font-semibold">{workout.exercise_type}</h3>
                        <p className="text-sm text-gray-400">
                          {workout.duration} min
                          {workout.calories_burned && ` • ${workout.calories_burned} cal`}
                        </p>
                        {workout.notes && (
                          <p className="text-xs text-gray-500 mt-1 italic">"{workout.notes}"</p>
                        )}
                      </div>
                      <div className="text-right text-sm text-gray-400">
                        {format(new Date(workout.date), 'MMM dd')}
                      </div>
                    </motion.div>
                  ))
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="weight">
          <Card className="glass-strong border-white/20">
            <CardHeader>
              <CardTitle>Weight Progress</CardTitle>
            </CardHeader>
            <CardContent>
              {getWeightData().length > 0 ? (
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={getWeightData()}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                    <XAxis dataKey="date" stroke="#888" />
                    <YAxis stroke="#888" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: 'rgba(0,0,0,0.8)',
                        border: '1px solid rgba(255,255,255,0.2)',
                      }}
                    />
                    <Line
                      type="monotone"
                      dataKey="weight"
                      stroke="#3b82f6"
                      strokeWidth={2}
                      dot={{ fill: '#3b82f6' }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              ) : (
                <div className="text-center py-12 text-gray-400">
                  <TrendingUp className="w-12 h-12 mx-auto mb-4 opacity-50" />
                  <p>No weight data yet. Start logging your weight!</p>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="health">
          <Card className="glass-strong border-white/20">
            <CardHeader>
              <CardTitle>Health Logs</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {healthLogs.length === 0 ? (
                  <div className="text-center py-12 text-gray-400">
                    <Apple className="w-12 h-12 mx-auto mb-4 opacity-50" />
                    <p>No health logs yet. Start tracking your health!</p>
                  </div>
                ) : (
                  healthLogs.map((log) => (
                    <motion.div
                      key={log.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="glass rounded-lg p-4"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="font-semibold">
                          {format(new Date(log.date), 'MMMM dd, yyyy')}
                        </h3>
                      </div>
                      <div className="grid grid-cols-2 md:grid-cols-5 gap-2 text-sm">
                        {log.weight && (
                          <div>
                            <span className="text-gray-400">Weight:</span>{' '}
                            <span className="font-semibold">{log.weight} kg</span>
                          </div>
                        )}
                        {log.calories && (
                          <div>
                            <span className="text-gray-400">Calories:</span>{' '}
                            <span className="font-semibold">{log.calories}</span>
                          </div>
                        )}
                        {log.protein && (
                          <div>
                            <span className="text-gray-400">Protein:</span>{' '}
                            <span className="font-semibold">{log.protein}g</span>
                          </div>
                        )}
                        {log.water_intake && (
                          <div>
                            <span className="text-gray-400">Water:</span>{' '}
                            <span className="font-semibold">{log.water_intake}L</span>
                          </div>
                        )}
                        {log.sleep_hours && (
                          <div>
                            <span className="text-gray-400">Sleep:</span>{' '}
                            <span className="font-semibold">{log.sleep_hours}h</span>
                          </div>
                        )}
                      </div>
                    </motion.div>
                  ))
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
