'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useStore } from '@/lib/store/useStore';
import { supabase } from '@/lib/supabase/client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Calendar, Plus, Sparkles, TrendingUp, AlertCircle, Target } from 'lucide-react';
import toast from 'react-hot-toast';
import { format, startOfWeek, endOfWeek, subWeeks } from 'date-fns';

interface WeeklyReview {
  id: string;
  week_start: string;
  week_end: string;
  what_went_well: string | null;
  time_wasted: string | null;
  improvements: string | null;
  next_week_goals: string | null;
  mood: string | null;
  ai_summary: string | null;
  created_at: string;
}

const MOOD_OPTIONS = ['😊 Great', '🙂 Good', '😐 Okay', '😔 Tough', '😫 Difficult'];

export default function WeeklyReviewPage() {
  const { userProfile } = useStore();
  const [reviews, setReviews] = useState<WeeklyReview[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [generatingAI, setGeneratingAI] = useState(false);

  const [formData, setFormData] = useState({
    whatWentWell: '',
    timeWasted: '',
    improvements: '',
    nextWeekGoals: '',
    mood: '',
  });

  useEffect(() => {
    fetchReviews();
  }, []);

  const fetchReviews = async () => {
    if (!userProfile) return;

    try {
      const { data, error } = await supabase
        .from('weekly_reviews')
        .select('*')
        .eq('user_id', userProfile.id)
        .order('week_start', { ascending: false });

      if (error) throw error;
      setReviews(data || []);
    } catch (error) {
      console.error('Error fetching reviews:', error);
      toast.error('Failed to load reviews');
    } finally {
      setLoading(false);
    }
  };

  const generateAISummary = async () => {
    setGeneratingAI(true);
    try {
      const response = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [
            {
              role: 'user',
              content: `Generate a brief weekly summary and actionable recommendations based on this reflection:
              
What went well: ${formData.whatWentWell}
Time wasted on: ${formData.timeWasted}
What improved: ${formData.improvements}
Next week goals: ${formData.nextWeekGoals}
Mood: ${formData.mood}

Provide 3-4 key insights and 2-3 specific recommendations for next week.`,
            },
          ],
        }),
      });

      const data = await response.json();
      return data.response;
    } catch (error) {
      console.error('Error generating AI summary:', error);
      return null;
    } finally {
      setGeneratingAI(false);
    }
  };

  const handleSubmitReview = async () => {
    if (!userProfile) return;

    if (!formData.whatWentWell || !formData.mood) {
      toast.error('Please fill in required fields');
      return;
    }

    try {
      const weekStart = format(startOfWeek(new Date()), 'yyyy-MM-dd');
      const weekEnd = format(endOfWeek(new Date()), 'yyyy-MM-dd');

      // Generate AI summary
      const aiSummary = await generateAISummary();

      const { error } = await supabase.from('weekly_reviews').insert({
        user_id: userProfile.id,
        week_start: weekStart,
        week_end: weekEnd,
        what_went_well: formData.whatWentWell,
        time_wasted: formData.timeWasted || null,
        improvements: formData.improvements || null,
        next_week_goals: formData.nextWeekGoals || null,
        mood: formData.mood,
        ai_summary: aiSummary,
      });

      if (error) throw error;

      toast.success('Weekly review saved!');
      setShowForm(false);
      fetchReviews();
      setFormData({
        whatWentWell: '',
        timeWasted: '',
        improvements: '',
        nextWeekGoals: '',
        mood: '',
      });
    } catch (error) {
      console.error('Error saving review:', error);
      toast.error('Failed to save review');
    }
  };

  const hasReviewThisWeek = () => {
    const weekStart = format(startOfWeek(new Date()), 'yyyy-MM-dd');
    return reviews.some((r) => r.week_start === weekStart);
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
            <Calendar className="w-8 h-8 text-blue-500" />
            <span>Weekly Review</span>
          </h1>
          <p className="text-gray-400 mt-1">Reflect on your week and plan ahead</p>
        </div>
        {!hasReviewThisWeek() && !showForm && (
          <Button
            onClick={() => setShowForm(true)}
            className="bg-gradient-to-r from-blue-500 to-purple-600"
          >
            <Plus className="w-4 h-4 mr-2" />
            New Review
          </Button>
        )}
      </div>

      {/* Review Form */}
      {showForm && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <Card className="glass-strong border-white/20">
            <CardHeader>
              <CardTitle>This Week's Reflection</CardTitle>
              <p className="text-sm text-gray-400">
                Week of {format(startOfWeek(new Date()), 'MMM dd')} -{' '}
                {format(endOfWeek(new Date()), 'MMM dd, yyyy')}
              </p>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label>What went well this week? *</Label>
                <Textarea
                  value={formData.whatWentWell}
                  onChange={(e) => setFormData({ ...formData, whatWentWell: e.target.value })}
                  className="glass mt-1"
                  rows={3}
                  placeholder="Celebrate your wins, big or small..."
                />
              </div>

              <div>
                <Label>What wasted your time?</Label>
                <Textarea
                  value={formData.timeWasted}
                  onChange={(e) => setFormData({ ...formData, timeWasted: e.target.value })}
                  className="glass mt-1"
                  rows={2}
                  placeholder="Be honest about distractions..."
                />
              </div>

              <div>
                <Label>What improved compared to last week?</Label>
                <Textarea
                  value={formData.improvements}
                  onChange={(e) => setFormData({ ...formData, improvements: e.target.value })}
                  className="glass mt-1"
                  rows={2}
                  placeholder="Track your progress..."
                />
              </div>

              <div>
                <Label>Goals for next week</Label>
                <Textarea
                  value={formData.nextWeekGoals}
                  onChange={(e) => setFormData({ ...formData, nextWeekGoals: e.target.value })}
                  className="glass mt-1"
                  rows={3}
                  placeholder="What do you want to achieve?"
                />
              </div>

              <div>
                <Label>How was your week overall? *</Label>
                <div className="grid grid-cols-2 md:grid-cols-5 gap-2 mt-2">
                  {MOOD_OPTIONS.map((mood) => (
                    <Button
                      key={mood}
                      variant={formData.mood === mood ? 'default' : 'outline'}
                      className={`glass ${formData.mood === mood ? 'border-blue-500' : 'border-white/20'}`}
                      onClick={() => setFormData({ ...formData, mood })}
                    >
                      {mood}
                    </Button>
                  ))}
                </div>
              </div>

              <div className="flex space-x-2">
                <Button
                  onClick={handleSubmitReview}
                  className="flex-1 bg-gradient-to-r from-blue-500 to-purple-600"
                  disabled={generatingAI}
                >
                  {generatingAI ? (
                    <>
                      <Sparkles className="w-4 h-4 mr-2 animate-spin" />
                      Generating AI Insights...
                    </>
                  ) : (
                    'Save Review'
                  )}
                </Button>
                <Button variant="outline" onClick={() => setShowForm(false)} className="glass">
                  Cancel
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}

      {/* Past Reviews */}
      <div className="space-y-4">
        {reviews.length === 0 ? (
          <Card className="glass-strong border-white/20">
            <CardContent className="py-12 text-center text-gray-400">
              <Calendar className="w-12 h-12 mx-auto mb-4 opacity-50" />
              <p>No reviews yet. Start your first weekly reflection!</p>
            </CardContent>
          </Card>
        ) : (
          reviews.map((review, index) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="glass-strong border-white/20">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-lg">
                        Week of {format(new Date(review.week_start), 'MMM dd')} -{' '}
                        {format(new Date(review.week_end), 'MMM dd, yyyy')}
                      </CardTitle>
                      <p className="text-sm text-gray-400 mt-1">
                        Reviewed on {format(new Date(review.created_at), 'MMM dd, yyyy')}
                      </p>
                    </div>
                    <Badge variant="outline" className="text-lg">
                      {review.mood}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <div className="flex items-center space-x-2 mb-2">
                      <TrendingUp className="w-4 h-4 text-green-500" />
                      <h3 className="font-semibold">What Went Well</h3>
                    </div>
                    <p className="text-sm text-gray-300">{review.what_went_well}</p>
                  </div>

                  {review.time_wasted && (
                    <div>
                      <div className="flex items-center space-x-2 mb-2">
                        <AlertCircle className="w-4 h-4 text-yellow-500" />
                        <h3 className="font-semibold">Time Wasted</h3>
                      </div>
                      <p className="text-sm text-gray-300">{review.time_wasted}</p>
                    </div>
                  )}

                  {review.improvements && (
                    <div>
                      <div className="flex items-center space-x-2 mb-2">
                        <Sparkles className="w-4 h-4 text-blue-500" />
                        <h3 className="font-semibold">Improvements</h3>
                      </div>
                      <p className="text-sm text-gray-300">{review.improvements}</p>
                    </div>
                  )}

                  {review.next_week_goals && (
                    <div>
                      <div className="flex items-center space-x-2 mb-2">
                        <Target className="w-4 h-4 text-purple-500" />
                        <h3 className="font-semibold">Next Week Goals</h3>
                      </div>
                      <p className="text-sm text-gray-300">{review.next_week_goals}</p>
                    </div>
                  )}

                  {review.ai_summary && (
                    <div className="glass rounded-lg p-4 border border-purple-500/30">
                      <div className="flex items-center space-x-2 mb-2">
                        <Sparkles className="w-4 h-4 text-purple-500" />
                        <h3 className="font-semibold">AI Insights</h3>
                      </div>
                      <p className="text-sm text-gray-300 whitespace-pre-wrap">{review.ai_summary}</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          ))
        )}
      </div>
    </div>
  );
}
