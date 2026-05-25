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
import { Brain, Plus, Calendar, TrendingUp, BookOpen, Lightbulb } from 'lucide-react';
import toast from 'react-hot-toast';
import { format } from 'date-fns';

interface MLProgress {
  id: string;
  day_number: number;
  topic: string;
  concepts_learned: string[];
  confidence_score: number;
  notes: string | null;
  project_name: string | null;
  project_status: string | null;
  date: string;
}

const ML_TOPICS = [
  'Python Basics',
  'NumPy',
  'Pandas',
  'Data Visualization',
  'Statistics',
  'Linear Regression',
  'Logistic Regression',
  'Decision Trees',
  'Random Forest',
  'SVM',
  'K-Means Clustering',
  'Neural Networks',
  'Deep Learning',
  'CNN',
  'RNN',
  'NLP Basics',
];

export default function MLTrackerPage() {
  const { userProfile } = useStore();
  const [progress, setProgress] = useState<MLProgress[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [formData, setFormData] = useState({
    dayNumber: 1,
    topic: '',
    concepts: '',
    confidenceScore: 5,
    notes: '',
    projectName: '',
    projectStatus: 'not_started',
  });

  useEffect(() => {
    fetchProgress();
  }, []);

  const fetchProgress = async () => {
    if (!userProfile) return;

    try {
      const { data, error } = await supabase
        .from('ml_progress')
        .select('*')
        .eq('user_id', userProfile.id)
        .order('day_number', { ascending: false });

      if (error) throw error;
      setProgress(data || []);
    } catch (error) {
      console.error('Error fetching ML progress:', error);
      toast.error('Failed to load progress');
    } finally {
      setLoading(false);
    }
  };

  const handleAddProgress = async () => {
    if (!userProfile || !formData.topic) {
      toast.error('Please fill in required fields');
      return;
    }

    try {
      const conceptsArray = formData.concepts
        .split(',')
        .map((c) => c.trim())
        .filter((c) => c);

      const { error } = await supabase.from('ml_progress').insert({
        user_id: userProfile.id,
        day_number: formData.dayNumber,
        topic: formData.topic,
        concepts_learned: conceptsArray,
        confidence_score: formData.confidenceScore,
        notes: formData.notes || null,
        project_name: formData.projectName || null,
        project_status: formData.projectStatus,
        date: format(new Date(), 'yyyy-MM-dd'),
      });

      if (error) throw error;

      toast.success('Progress added!');
      setDialogOpen(false);
      fetchProgress();
      setFormData({
        dayNumber: formData.dayNumber + 1,
        topic: '',
        concepts: '',
        confidenceScore: 5,
        notes: '',
        projectName: '',
        projectStatus: 'not_started',
      });
    } catch (error) {
      console.error('Error adding progress:', error);
      toast.error('Failed to add progress');
    }
  };

  const getCurrentDay = () => {
    return progress.length > 0 ? progress[0].day_number : 0;
  };

  const getAverageConfidence = () => {
    if (progress.length === 0) return 0;
    const sum = progress.reduce((acc, p) => acc + p.confidence_score, 0);
    return (sum / progress.length).toFixed(1);
  };

  const getProjectsCount = () => {
    return progress.filter((p) => p.project_name).length;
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
            <Brain className="w-8 h-8 text-purple-500" />
            <span>ML Journey</span>
          </h1>
          <p className="text-gray-400 mt-1">100 Days of Machine Learning</p>
        </div>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger>
            <Button className="bg-gradient-to-r from-purple-500 to-pink-600">
              <Plus className="w-4 h-4 mr-2" />
              Log Day {getCurrentDay() + 1}
            </Button>
          </DialogTrigger>
          <DialogContent className="glass-strong border-white/20 max-w-2xl">
            <DialogHeader>
              <DialogTitle>Log ML Progress - Day {formData.dayNumber}</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 max-h-[70vh] overflow-y-auto pr-2">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Day Number</Label>
                  <Input
                    type="number"
                    min="1"
                    max="100"
                    value={formData.dayNumber}
                    onChange={(e) =>
                      setFormData({ ...formData, dayNumber: parseInt(e.target.value) || 1 })
                    }
                    className="glass"
                  />
                </div>
                <div>
                  <Label>Topic</Label>
                  <select
                    className="w-full glass rounded-lg px-3 py-2 border border-white/20"
                    value={formData.topic}
                    onChange={(e) => setFormData({ ...formData, topic: e.target.value })}
                  >
                    <option value="">Select topic</option>
                    {ML_TOPICS.map((topic) => (
                      <option key={topic} value={topic}>
                        {topic}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <Label>Concepts Learned (comma-separated)</Label>
                <Input
                  value={formData.concepts}
                  onChange={(e) => setFormData({ ...formData, concepts: e.target.value })}
                  className="glass"
                  placeholder="e.g., Gradient Descent, Loss Functions, Backpropagation"
                />
              </div>

              <div>
                <Label>Confidence Score: {formData.confidenceScore}/10</Label>
                <input
                  type="range"
                  min="1"
                  max="10"
                  value={formData.confidenceScore}
                  onChange={(e) =>
                    setFormData({ ...formData, confidenceScore: parseInt(e.target.value) })
                  }
                  className="w-full"
                />
                <div className="flex justify-between text-xs text-gray-400 mt-1">
                  <span>Beginner</span>
                  <span>Intermediate</span>
                  <span>Expert</span>
                </div>
              </div>

              <div>
                <Label>Project Name (Optional)</Label>
                <Input
                  value={formData.projectName}
                  onChange={(e) => setFormData({ ...formData, projectName: e.target.value })}
                  className="glass"
                  placeholder="e.g., House Price Prediction"
                />
              </div>

              <div>
                <Label>Project Status</Label>
                <select
                  className="w-full glass rounded-lg px-3 py-2 border border-white/20"
                  value={formData.projectStatus}
                  onChange={(e) => setFormData({ ...formData, projectStatus: e.target.value })}
                >
                  <option value="not_started">Not Started</option>
                  <option value="in_progress">In Progress</option>
                  <option value="completed">Completed</option>
                </select>
              </div>

              <div>
                <Label>Notes</Label>
                <Textarea
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  className="glass"
                  placeholder="What did you learn today? Any challenges?"
                  rows={4}
                />
              </div>

              <Button onClick={handleAddProgress} className="w-full">
                Save Progress
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="glass-strong border-white/20">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-400">Current Day</CardTitle>
            <Calendar className="w-4 h-4 text-purple-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{getCurrentDay()}</div>
            <p className="text-xs text-gray-400">of 100 days</p>
            <Progress value={getCurrentDay()} className="mt-2" />
          </CardContent>
        </Card>

        <Card className="glass-strong border-white/20">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-400">Avg Confidence</CardTitle>
            <TrendingUp className="w-4 h-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{getAverageConfidence()}/10</div>
            <p className="text-xs text-gray-400">Overall mastery</p>
          </CardContent>
        </Card>

        <Card className="glass-strong border-white/20">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-400">Projects</CardTitle>
            <Lightbulb className="w-4 h-4 text-yellow-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{getProjectsCount()}</div>
            <p className="text-xs text-gray-400">Completed projects</p>
          </CardContent>
        </Card>

        <Card className="glass-strong border-white/20">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-400">Topics Covered</CardTitle>
            <BookOpen className="w-4 h-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {new Set(progress.map((p) => p.topic)).size}
            </div>
            <p className="text-xs text-gray-400">Unique topics</p>
          </CardContent>
        </Card>
      </div>

      {/* Timeline */}
      <Card className="glass-strong border-white/20">
        <CardHeader>
          <CardTitle>Learning Timeline</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4 max-h-[600px] overflow-y-auto">
            {progress.length === 0 ? (
              <div className="text-center py-12 text-gray-400">
                <Brain className="w-12 h-12 mx-auto mb-4 opacity-50" />
                <p>No progress logged yet. Start your ML journey today!</p>
              </div>
            ) : (
              progress.map((day, index) => (
                <motion.div
                  key={day.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="glass rounded-lg p-4 card-hover"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <Badge className="bg-purple-500/20 text-purple-300">
                          Day {day.day_number}
                        </Badge>
                        <h3 className="font-semibold text-lg">{day.topic}</h3>
                        <Badge variant="outline">
                          Confidence: {day.confidence_score}/10
                        </Badge>
                      </div>

                      {day.concepts_learned.length > 0 && (
                        <div className="mb-2">
                          <p className="text-sm text-gray-400 mb-1">Concepts:</p>
                          <div className="flex flex-wrap gap-2">
                            {day.concepts_learned.map((concept, i) => (
                              <Badge key={i} variant="outline" className="text-xs">
                                {concept}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      )}

                      {day.project_name && (
                        <div className="mb-2">
                          <p className="text-sm text-gray-400">
                            Project: <span className="text-white">{day.project_name}</span>
                          </p>
                          <Badge
                            variant={
                              day.project_status === 'completed' ? 'default' : 'outline'
                            }
                            className="text-xs mt-1"
                          >
                            {day.project_status?.replace('_', ' ')}
                          </Badge>
                        </div>
                      )}

                      {day.notes && (
                        <p className="text-sm text-gray-300 mt-2 italic">"{day.notes}"</p>
                      )}
                    </div>

                    <div className="text-right text-sm text-gray-400">
                      {format(new Date(day.date), 'MMM dd, yyyy')}
                    </div>
                  </div>
                </motion.div>
              ))
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
