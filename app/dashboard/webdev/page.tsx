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
import { Globe, Plus, CheckCircle2, ExternalLink, Code } from 'lucide-react';
import toast from 'react-hot-toast';

const WEBDEV_SECTIONS = [
  { name: 'HTML Basics', category: 'Frontend' },
  { name: 'CSS Fundamentals', category: 'Frontend' },
  { name: 'CSS Flexbox & Grid', category: 'Frontend' },
  { name: 'JavaScript Basics', category: 'Frontend' },
  { name: 'ES6+ Features', category: 'Frontend' },
  { name: 'DOM Manipulation', category: 'Frontend' },
  { name: 'React Basics', category: 'Frontend' },
  { name: 'React Hooks', category: 'Frontend' },
  { name: 'State Management', category: 'Frontend' },
  { name: 'Next.js', category: 'Frontend' },
  { name: 'Node.js Basics', category: 'Backend' },
  { name: 'Express.js', category: 'Backend' },
  { name: 'REST APIs', category: 'Backend' },
  { name: 'MongoDB', category: 'Backend' },
  { name: 'PostgreSQL', category: 'Backend' },
  { name: 'Authentication', category: 'Backend' },
  { name: 'Deployment', category: 'DevOps' },
  { name: 'Git & GitHub', category: 'DevOps' },
];

interface WebDevProgress {
  id: string;
  section: string;
  completed: boolean;
  project_name: string | null;
  deployment_url: string | null;
  skills_learned: string[];
  notes: string | null;
}

export default function WebDevTrackerPage() {
  const { userProfile } = useStore();
  const [progress, setProgress] = useState<WebDevProgress[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [selectedSection, setSelectedSection] = useState('');
  const [formData, setFormData] = useState({
    completed: false,
    projectName: '',
    deploymentUrl: '',
    skills: '',
    notes: '',
  });

  useEffect(() => {
    fetchProgress();
  }, []);

  const fetchProgress = async () => {
    if (!userProfile) return;

    try {
      const { data, error } = await supabase
        .from('webdev_progress')
        .select('*')
        .eq('user_id', userProfile.id);

      if (error) throw error;
      setProgress(data || []);
    } catch (error) {
      console.error('Error fetching web dev progress:', error);
      toast.error('Failed to load progress');
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateProgress = async () => {
    if (!userProfile || !selectedSection) {
      toast.error('Please select a section');
      return;
    }

    try {
      const skillsArray = formData.skills
        .split(',')
        .map((s) => s.trim())
        .filter((s) => s);

      const { error } = await supabase.from('webdev_progress').upsert({
        user_id: userProfile.id,
        section: selectedSection,
        completed: formData.completed,
        project_name: formData.projectName || null,
        deployment_url: formData.deploymentUrl || null,
        skills_learned: skillsArray,
        notes: formData.notes || null,
      });

      if (error) throw error;

      toast.success('Progress updated!');
      setDialogOpen(false);
      fetchProgress();
      setFormData({
        completed: false,
        projectName: '',
        deploymentUrl: '',
        skills: '',
        notes: '',
      });
    } catch (error) {
      console.error('Error updating progress:', error);
      toast.error('Failed to update progress');
    }
  };

  const getSectionProgress = (sectionName: string) => {
    return progress.find((p) => p.section === sectionName);
  };

  const getCompletedCount = () => {
    return progress.filter((p) => p.completed).length;
  };

  const getOverallProgress = () => {
    return (getCompletedCount() / WEBDEV_SECTIONS.length) * 100;
  };

  const getProjectsCount = () => {
    return progress.filter((p) => p.project_name).length;
  };

  const getCategoryProgress = (category: string) => {
    const sections = WEBDEV_SECTIONS.filter((s) => s.category === category);
    const completed = sections.filter((s) => getSectionProgress(s.name)?.completed).length;
    return (completed / sections.length) * 100;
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
            <Globe className="w-8 h-8 text-green-500" />
            <span>Web Development</span>
          </h1>
          <p className="text-gray-400 mt-1">Track your web development learning journey</p>
        </div>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger>
            <Button className="bg-gradient-to-r from-green-500 to-emerald-600">
              <Plus className="w-4 h-4 mr-2" />
              Update Progress
            </Button>
          </DialogTrigger>
          <DialogContent className="glass-strong border-white/20">
            <DialogHeader>
              <DialogTitle>Update Web Dev Progress</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label>Section</Label>
                <select
                  className="w-full mt-1 glass rounded-lg px-3 py-2 border border-white/20"
                  value={selectedSection}
                  onChange={(e) => setSelectedSection(e.target.value)}
                >
                  <option value="">Select a section</option>
                  {WEBDEV_SECTIONS.map((section) => (
                    <option key={section.name} value={section.name}>
                      {section.name} ({section.category})
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  id="completed"
                  checked={formData.completed}
                  onChange={(e) => setFormData({ ...formData, completed: e.target.checked })}
                  className="w-4 h-4"
                />
                <Label htmlFor="completed">Mark as completed</Label>
              </div>

              <div>
                <Label>Project Name (Optional)</Label>
                <Input
                  value={formData.projectName}
                  onChange={(e) => setFormData({ ...formData, projectName: e.target.value })}
                  className="glass"
                  placeholder="e.g., Portfolio Website"
                />
              </div>

              <div>
                <Label>Deployment URL (Optional)</Label>
                <Input
                  value={formData.deploymentUrl}
                  onChange={(e) => setFormData({ ...formData, deploymentUrl: e.target.value })}
                  className="glass"
                  placeholder="https://your-project.vercel.app"
                />
              </div>

              <div>
                <Label>Skills Learned (comma-separated)</Label>
                <Input
                  value={formData.skills}
                  onChange={(e) => setFormData({ ...formData, skills: e.target.value })}
                  className="glass"
                  placeholder="e.g., Responsive Design, API Integration"
                />
              </div>

              <div>
                <Label>Notes</Label>
                <Textarea
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  className="glass"
                  placeholder="What did you learn? Any challenges?"
                />
              </div>

              <Button onClick={handleUpdateProgress} className="w-full">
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
            <CardTitle className="text-sm font-medium text-gray-400">Overall Progress</CardTitle>
            <CheckCircle2 className="w-4 h-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{getOverallProgress().toFixed(0)}%</div>
            <p className="text-xs text-gray-400">
              {getCompletedCount()}/{WEBDEV_SECTIONS.length} sections
            </p>
            <Progress value={getOverallProgress()} className="mt-2" />
          </CardContent>
        </Card>

        <Card className="glass-strong border-white/20">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-400">Frontend</CardTitle>
            <Code className="w-4 h-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{getCategoryProgress('Frontend').toFixed(0)}%</div>
            <Progress value={getCategoryProgress('Frontend')} className="mt-2" />
          </CardContent>
        </Card>

        <Card className="glass-strong border-white/20">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-400">Backend</CardTitle>
            <Code className="w-4 h-4 text-purple-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{getCategoryProgress('Backend').toFixed(0)}%</div>
            <Progress value={getCategoryProgress('Backend')} className="mt-2" />
          </CardContent>
        </Card>

        <Card className="glass-strong border-white/20">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-400">Projects</CardTitle>
            <Globe className="w-4 h-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{getProjectsCount()}</div>
            <p className="text-xs text-gray-400">Built & deployed</p>
          </CardContent>
        </Card>
      </div>

      {/* Sections by Category */}
      {['Frontend', 'Backend', 'DevOps'].map((category) => (
        <Card key={category} className="glass-strong border-white/20">
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>{category}</span>
              <Badge variant="outline">
                {getCategoryProgress(category).toFixed(0)}% Complete
              </Badge>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {WEBDEV_SECTIONS.filter((s) => s.category === category).map((section) => {
                const sectionProgress = getSectionProgress(section.name);
                const isCompleted = sectionProgress?.completed || false;

                return (
                  <motion.div
                    key={section.name}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className={`glass rounded-lg p-4 card-hover ${
                      isCompleted ? 'border-2 border-green-500/30' : ''
                    }`}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="font-semibold">{section.name}</h3>
                      {isCompleted && <CheckCircle2 className="w-5 h-5 text-green-500" />}
                    </div>

                    {sectionProgress && (
                      <>
                        {sectionProgress.project_name && (
                          <div className="mb-2">
                            <p className="text-sm text-gray-400">
                              Project: <span className="text-white">{sectionProgress.project_name}</span>
                            </p>
                            {sectionProgress.deployment_url && (
                              <a
                                href={sectionProgress.deployment_url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-xs text-blue-400 hover:text-blue-300 flex items-center mt-1"
                              >
                                View Live <ExternalLink className="w-3 h-3 ml-1" />
                              </a>
                            )}
                          </div>
                        )}

                        {sectionProgress.skills_learned.length > 0 && (
                          <div className="flex flex-wrap gap-1 mb-2">
                            {sectionProgress.skills_learned.map((skill, i) => (
                              <Badge key={i} variant="outline" className="text-xs">
                                {skill}
                              </Badge>
                            ))}
                          </div>
                        )}

                        {sectionProgress.notes && (
                          <p className="text-xs text-gray-400 italic">"{sectionProgress.notes}"</p>
                        )}
                      </>
                    )}

                    {!sectionProgress && (
                      <p className="text-sm text-gray-500">Not started yet</p>
                    )}
                  </motion.div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
