'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useStore } from '@/lib/store/useStore';
import { supabase } from '@/lib/supabase/client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Settings, User, Bell, Shield, Download, Trash2 } from 'lucide-react';
import toast from 'react-hot-toast';

export default function SettingsPage() {
  const { userProfile, setUserProfile } = useStore();
  const [loading, setLoading] = useState(false);
  const [profileForm, setProfileForm] = useState({
    fullName: userProfile?.full_name || '',
    email: userProfile?.email || '',
  });

  useEffect(() => {
    if (userProfile) {
      setProfileForm({
        fullName: userProfile.full_name || '',
        email: userProfile.email || '',
      });
    }
  }, [userProfile]);

  const handleUpdateProfile = async () => {
    if (!userProfile) return;

    setLoading(true);
    try {
      const { error } = await supabase
        .from('users')
        .update({
          full_name: profileForm.fullName,
        })
        .eq('id', userProfile.id);

      if (error) throw error;

      setUserProfile({
        ...userProfile,
        full_name: profileForm.fullName,
      });

      toast.success('Profile updated successfully!');
    } catch (error) {
      console.error('Error updating profile:', error);
      toast.error('Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  const handleExportData = async () => {
    if (!userProfile) return;

    try {
      toast.success('Exporting your data...');

      // Fetch all user data
      const { data: habits } = await supabase
        .from('habits')
        .select('*')
        .eq('user_id', userProfile.id);

      const { data: dsaProgress } = await supabase
        .from('dsa_progress')
        .select('*')
        .eq('user_id', userProfile.id);

      const { data: mlProgress } = await supabase
        .from('ml_progress')
        .select('*')
        .eq('user_id', userProfile.id);

      const { data: workouts } = await supabase
        .from('workouts')
        .select('*')
        .eq('user_id', userProfile.id);

      const exportData = {
        profile: userProfile,
        habits,
        dsaProgress,
        mlProgress,
        workouts,
        exportedAt: new Date().toISOString(),
      };

      // Create and download JSON file
      const blob = new Blob([JSON.stringify(exportData, null, 2)], {
        type: 'application/json',
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `traco-data-${new Date().toISOString().split('T')[0]}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);

      toast.success('Data exported successfully!');
    } catch (error) {
      console.error('Error exporting data:', error);
      toast.error('Failed to export data');
    }
  };

  const getInitials = (name: string | null) => {
    if (!name) return 'U';
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold flex items-center space-x-2">
          <Settings className="w-8 h-8 text-gray-500" />
          <span>Settings</span>
        </h1>
        <p className="text-gray-400 mt-1">Manage your account and preferences</p>
      </div>

      <Tabs defaultValue="profile" className="space-y-4">
        <TabsList className="glass">
          <TabsTrigger value="profile">Profile</TabsTrigger>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
          <TabsTrigger value="privacy">Privacy</TabsTrigger>
          <TabsTrigger value="data">Data</TabsTrigger>
        </TabsList>

        {/* Profile Tab */}
        <TabsContent value="profile">
          <Card className="glass-strong border-white/20">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <User className="w-5 h-5" />
                <span>Profile Information</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Avatar */}
              <div className="flex items-center space-x-4">
                <Avatar className="w-20 h-20">
                  <AvatarImage src={userProfile?.avatar_url || ''} />
                  <AvatarFallback className="bg-gradient-to-br from-blue-500 to-purple-600 text-2xl">
                    {getInitials(userProfile?.full_name || null)}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <Button variant="outline" className="glass border-white/20" size="sm">
                    Change Avatar
                  </Button>
                  <p className="text-xs text-gray-400 mt-1">JPG, PNG or GIF. Max 2MB.</p>
                </div>
              </div>

              {/* Form */}
              <div className="space-y-4">
                <div>
                  <Label>Full Name</Label>
                  <Input
                    value={profileForm.fullName}
                    onChange={(e) =>
                      setProfileForm({ ...profileForm, fullName: e.target.value })
                    }
                    className="glass mt-1"
                  />
                </div>

                <div>
                  <Label>Email</Label>
                  <Input
                    value={profileForm.email}
                    disabled
                    className="glass mt-1 opacity-50 cursor-not-allowed"
                  />
                  <p className="text-xs text-gray-400 mt-1">Email cannot be changed</p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Level</Label>
                    <Input
                      value={`Level ${userProfile?.level || 1}`}
                      disabled
                      className="glass mt-1 opacity-50"
                    />
                  </div>
                  <div>
                    <Label>XP Points</Label>
                    <Input
                      value={`${userProfile?.xp || 0} XP`}
                      disabled
                      className="glass mt-1 opacity-50"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Current Streak</Label>
                    <Input
                      value={`${userProfile?.streak || 0} days`}
                      disabled
                      className="glass mt-1 opacity-50"
                    />
                  </div>
                  <div>
                    <Label>Discipline Score</Label>
                    <Input
                      value={`${userProfile?.discipline_score || 0}%`}
                      disabled
                      className="glass mt-1 opacity-50"
                    />
                  </div>
                </div>

                <Button
                  onClick={handleUpdateProfile}
                  disabled={loading}
                  className="bg-gradient-to-r from-blue-500 to-purple-600"
                >
                  {loading ? 'Saving...' : 'Save Changes'}
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Notifications Tab */}
        <TabsContent value="notifications">
          <Card className="glass-strong border-white/20">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Bell className="w-5 h-5" />
                <span>Notification Preferences</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between py-3 border-b border-white/10">
                <div>
                  <p className="font-medium">Daily Reminders</p>
                  <p className="text-sm text-gray-400">Get reminded to log your progress</p>
                </div>
                <input type="checkbox" className="w-5 h-5" defaultChecked />
              </div>

              <div className="flex items-center justify-between py-3 border-b border-white/10">
                <div>
                  <p className="font-medium">Streak Alerts</p>
                  <p className="text-sm text-gray-400">Don't break your streak!</p>
                </div>
                <input type="checkbox" className="w-5 h-5" defaultChecked />
              </div>

              <div className="flex items-center justify-between py-3 border-b border-white/10">
                <div>
                  <p className="font-medium">Weekly Review Reminder</p>
                  <p className="text-sm text-gray-400">Every Sunday evening</p>
                </div>
                <input type="checkbox" className="w-5 h-5" defaultChecked />
              </div>

              <div className="flex items-center justify-between py-3 border-b border-white/10">
                <div>
                  <p className="font-medium">Achievement Notifications</p>
                  <p className="text-sm text-gray-400">Celebrate your milestones</p>
                </div>
                <input type="checkbox" className="w-5 h-5" defaultChecked />
              </div>

              <div className="flex items-center justify-between py-3">
                <div>
                  <p className="font-medium">Email Notifications</p>
                  <p className="text-sm text-gray-400">Receive updates via email</p>
                </div>
                <input type="checkbox" className="w-5 h-5" />
              </div>

              <Button className="bg-gradient-to-r from-blue-500 to-purple-600">
                Save Preferences
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Privacy Tab */}
        <TabsContent value="privacy">
          <Card className="glass-strong border-white/20">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Shield className="w-5 h-5" />
                <span>Privacy & Security</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h3 className="font-semibold mb-2">Change Password</h3>
                <p className="text-sm text-gray-400 mb-4">
                  Update your password to keep your account secure
                </p>
                <Button variant="outline" className="glass border-white/20">
                  Change Password
                </Button>
              </div>

              <div className="pt-4 border-t border-white/10">
                <h3 className="font-semibold mb-2">Two-Factor Authentication</h3>
                <p className="text-sm text-gray-400 mb-4">
                  Add an extra layer of security to your account
                </p>
                <Button variant="outline" className="glass border-white/20">
                  Enable 2FA
                </Button>
              </div>

              <div className="pt-4 border-t border-white/10">
                <h3 className="font-semibold mb-2">Active Sessions</h3>
                <p className="text-sm text-gray-400 mb-4">
                  Manage devices where you're currently logged in
                </p>
                <Button variant="outline" className="glass border-white/20">
                  View Sessions
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Data Tab */}
        <TabsContent value="data">
          <Card className="glass-strong border-white/20">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Download className="w-5 h-5" />
                <span>Data Management</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h3 className="font-semibold mb-2">Export Your Data</h3>
                <p className="text-sm text-gray-400 mb-4">
                  Download all your progress data in JSON format
                </p>
                <Button
                  onClick={handleExportData}
                  variant="outline"
                  className="glass border-white/20"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Export Data
                </Button>
              </div>

              <div className="pt-4 border-t border-white/10">
                <h3 className="font-semibold mb-2 text-red-400">Danger Zone</h3>
                <p className="text-sm text-gray-400 mb-4">
                  Permanently delete your account and all associated data
                </p>
                <Button variant="destructive" className="bg-red-600 hover:bg-red-700">
                  <Trash2 className="w-4 h-4 mr-2" />
                  Delete Account
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
