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
import { Code2, Plus, TrendingUp, Clock, Target } from 'lucide-react';
import toast from 'react-hot-toast';

const DSA_TOPICS = [
  { name: 'Arrays', total: 50 },
  { name: 'Strings', total: 40 },
  { name: 'Recursion', total: 30 },
  { name: 'Linked List', total: 35 },
  { name: 'Stack', total: 25 },
  { name: 'Queue', total: 20 },
  { name: 'Binary Search', total: 30 },
  { name: 'Trees', total: 45 },
  { name: 'Graphs', total: 40 },
  { name: 'Dynamic Programming', total: 60 },
  { name: 'Greedy', total: 35 },
  { name: 'Tries', total: 15 },
  { name: 'Segment Trees', total: 20 },
];

interface DSAProgress {
  id: string;
  topic: string;
  questions_solved: number;
  total_questions: number;
  difficulty_easy: number;
  difficulty_medium: number;
  difficulty_hard: number;
  time_spent: number;
  notes: string | null;
}

export default function DSATrackerPage() {
  const { userProfile } = useStore();
  const [progress, setProgress] = useState<DSAProgress[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [selectedTopic, setSelectedTopic] = useState('');
  const [formData, setFormData] = useState({
    easy: 0,
    medium: 0,
    hard: 0,
    timeSpent: 0,
    notes: '',
  });

  useEffect(() => {
    fetchProgress();
  }, []);

  const fetchProgress = async () => {
    if (!userProfile) return;

    try {
      const { data, error } = await supabase
        .from('dsa_progress')
        .select('*')
        .eq('user_id', userProfile.id);

      if (error) throw error;
      setProgress(data || []);
    } catch (error) {
      console.error('Error fetching DSA progress:', error);
      toast.error('Failed to load progress');
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateProgress = async () => {
    if (!userProfile || !selectedTopic) return;

    try {
      const topicData = DSA_TOPICS.find((t) => t.name === selectedTopic);
      const totalSolved = formData.easy + formData.medium + formData.hard;

      const { error } = await supabase
        .from('dsa_progress')
        .upsert({
          user_id: userProfile.id,
          topic: selectedTopic,
          questions_solved: totalSolved,
          total_questions: topicData?.total || 0,
          difficulty_easy: formData.easy,
          difficulty_medium: formData.medium,
          difficulty_hard: formData.hard,
          time_spent: formData.timeSpent,
          notes: formData.notes,
        });

      if (error) throw error;

      toast.success('Progress updated!');
      setDialogOpen(false);
      fetchProgress();
      setFormData({ easy: 0, medium: 0, hard: 0, timeSpent: 0, notes: '' });
    } catch (error) {
      console.error('Error updating progress:', error);
      toast.error('Failed to update progress');
    }
  };

  const getTopicProgress = (topicName: string) => {
    return progress.find((p) => p.topic === topicName);
  };

  const getTotalSolved = () => {
    return progress.reduce((sum, p) => sum + p.questions_solved, 0);
  };

  const getTotalQuestions = () => {
    return DSA_TOPICS.reduce((sum, t) => sum + t.total, 0);
  };

  const getOverallProgress = () => {
    return (getTotalSolved() / getTotalQuestions()) * 100;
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
            <Code2 className="w-8 h-8 text-blue-500" />
            <span>DSA Tracker</span>
          </h1>
          <p className="text-gray-400 mt-1">Track your Data Structures & Algorithms progress</p>
        </div>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger>
            <Button className="bg-gradient-to-r from-blue-500 to-purple-600">
              <Plus className="w-4 h-4 mr-2" />
              Update Progress
            </Button>
          </DialogTrigger>
          <DialogContent className="glass-strong border-white/20">
            <DialogHeader>
              <DialogTitle>Update DSA Progress</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label>Topic</Label>
                <select
                  className="w-full mt-1 glass rounded-lg px-3 py-2 border border-white/20"
                  value={selectedTopic}
                  onChange={(e) => setSelectedTopic(e.target.value)}
                >
                  <option value="">Select a topic</option>
                  {DSA_TOPICS.map((topic) => (
                    <option key={topic.name} value={topic.name}>
                      {topic.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <Label>Easy</Label>
                  <Input
                    type="number"
                    min="0"
                    value={formData.easy}
                    onChange={(e) => setFormData({ ...formData, easy: parseInt(e.target.value) || 0 })}
                    className="glass"
                  />
                </div>
                <div>
                  <Label>Medium</Label>
                  <Input
                    type="number"
                    min="0"
                    value={formData.medium}
                    onChange={(e) => setFormData({ ...formData, medium: parseInt(e.target.value) || 0 })}
                    className="glass"
                  />
                </div>
                <div>
                  <Label>Hard</Label>
                  <Input
                    type="number"
                    min="0"
                    value={formData.hard}
                    onChange={(e) => setFormData({ ...formData, hard: parseInt(e.target.value) || 0 })}
                    className="glass"
                  />
                </div>
              </div>
              <div>
                <Label>Time Spent (hours)</Label>
                <Input
                  type="number"
                  min="0"
                  value={formData.timeSpent}
                  onChange={(e) => setFormData({ ...formData, timeSpent: parseInt(e.target.value) || 0 })}
                  className="glass"
                />
              </div>
              <div>
                <Label>Notes</Label>
                <Textarea
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  className="glass"
                  placeholder="Add any notes or observations..."
                />
              </div>
              <Button onClick={handleUpdateProgress} className="w-full">
                Save Progress
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Overall Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="glass-strong border-white/20">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-400">Total Solved</CardTitle>
            <Target className="w-4 h-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{getTotalSolved()}</div>
            <p className="text-xs text-gray-400">of {getTotalQuestions()} questions</p>
            <Progress value={getOverallProgress()} className="mt-2" />
          </CardContent>
        </Card>

        <Card className="glass-strong border-white/20">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-400">Topics Completed</CardTitle>
            <TrendingUp className="w-4 h-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {progress.filter((p) => p.questions_solved === p.total_questions).length}
            </div>
            <p className="text-xs text-gray-400">of {DSA_TOPICS.length} topics</p>
          </CardContent>
        </Card>

        <Card className="glass-strong border-white/20">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-400">Time Invested</CardTitle>
            <Clock className="w-4 h-4 text-purple-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {progress.reduce((sum, p) => sum + p.time_spent, 0)}h
            </div>
            <p className="text-xs text-gray-400">Total study time</p>
          </CardContent>
        </Card>
      </div>

      {/* Topics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {DSA_TOPICS.map((topic) => {
          const topicProgress = getTopicProgress(topic.name);
          const solved = topicProgress?.questions_solved || 0;
          const percentage = (solved / topic.total) * 100;

          return (
            <motion.div
              key={topic.name}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
            >
              <Card className="glass card-hover border-white/20">
                <CardHeader>
                  <CardTitle className="text-lg">{topic.name}</CardTitle>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-400">
                      {solved}/{topic.total}
                    </span>
                    <Badge variant={percentage === 100 ? 'default' : 'outline'}>
                      {percentage.toFixed(0)}%
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <Progress value={percentage} className="mb-3" />
                  {topicProgress && (
                    <div className="flex items-center justify-between text-xs text-gray-400">
                      <span className="text-green-400">Easy: {topicProgress.difficulty_easy}</span>
                      <span className="text-yellow-400">Med: {topicProgress.difficulty_medium}</span>
                      <span className="text-red-400">Hard: {topicProgress.difficulty_hard}</span>
                    </div>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
