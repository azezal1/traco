'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useStore } from '@/lib/store/useStore';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Bot, Send, Sparkles, Lightbulb, TrendingUp, Target } from 'lucide-react';
import toast from 'react-hot-toast';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

const QUICK_PROMPTS = [
  'How can I improve my DSA problem-solving skills?',
  'Create a study plan for Machine Learning',
  'Tips for staying consistent with workouts',
  'How to build better coding habits?',
  'Suggest a productivity routine for students',
  'How to balance learning and health?',
];

export default function AICoachPage() {
  const { userProfile } = useStore();
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: `Hey ${userProfile?.full_name?.split(' ')[0] || 'there'}! 👋 I'm your Traco AI Coach. I'm here to help you with your learning journey, productivity, fitness, and habits. What would you like to talk about today?`,
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async (messageText?: string) => {
    const textToSend = messageText || input.trim();
    if (!textToSend || loading) return;

    const userMessage: Message = { role: 'user', content: textToSend };
    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setLoading(true);

    try {
      const response = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [...messages, userMessage].map((m) => ({
            role: m.role,
            content: m.content,
          })),
        }),
      });

      if (!response.ok) throw new Error('Failed to get response');

      const data = await response.json();
      const assistantMessage: Message = {
        role: 'assistant',
        content: data.response,
      };

      setMessages((prev) => [...prev, assistantMessage]);
    } catch (error) {
      console.error('Error sending message:', error);
      toast.error('Failed to get AI response');
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content: "I'm sorry, I'm having trouble connecting right now. Please try again later.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleQuickPrompt = (prompt: string) => {
    handleSendMessage(prompt);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold flex items-center space-x-2">
          <Bot className="w-8 h-8 text-purple-500" />
          <span>AI Coach</span>
        </h1>
        <p className="text-gray-400 mt-1">Your personal productivity and learning assistant</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Chat Area */}
        <div className="lg:col-span-2">
          <Card className="glass-strong border-white/20 h-[calc(100vh-250px)] flex flex-col">
            <CardHeader className="border-b border-white/10">
              <CardTitle className="flex items-center space-x-2">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center neon-glow-purple">
                  <Bot className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-lg">Traco AI Coach</p>
                  <p className="text-xs text-gray-400 font-normal">Always here to help</p>
                </div>
              </CardTitle>
            </CardHeader>

            <CardContent className="flex-1 overflow-y-auto p-4 space-y-4">
              <AnimatePresence>
                {messages.map((message, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                        message.role === 'user'
                          ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white'
                          : 'glass border border-white/20'
                      }`}
                    >
                      <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>

              {loading && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex justify-start"
                >
                  <div className="glass border border-white/20 rounded-2xl px-4 py-3">
                    <div className="flex space-x-2">
                      <div className="w-2 h-2 bg-purple-500 rounded-full animate-bounce" />
                      <div className="w-2 h-2 bg-purple-500 rounded-full animate-bounce delay-100" />
                      <div className="w-2 h-2 bg-purple-500 rounded-full animate-bounce delay-200" />
                    </div>
                  </div>
                </motion.div>
              )}

              <div ref={messagesEndRef} />
            </CardContent>

            <div className="p-4 border-t border-white/10">
              <div className="flex space-x-2">
                <Textarea
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Ask me anything about productivity, learning, or habits..."
                  className="glass resize-none"
                  rows={2}
                  disabled={loading}
                />
                <Button
                  onClick={() => handleSendMessage()}
                  disabled={!input.trim() || loading}
                  className="bg-gradient-to-r from-purple-500 to-pink-600 px-6"
                >
                  <Send className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-4">
          {/* Quick Prompts */}
          <Card className="glass-strong border-white/20">
            <CardHeader>
              <CardTitle className="text-lg flex items-center space-x-2">
                <Sparkles className="w-5 h-5 text-yellow-500" />
                <span>Quick Prompts</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {QUICK_PROMPTS.map((prompt, index) => (
                <Button
                  key={index}
                  variant="outline"
                  className="w-full justify-start text-left h-auto py-3 glass border-white/20 hover:border-purple-500/50"
                  onClick={() => handleQuickPrompt(prompt)}
                  disabled={loading}
                >
                  <span className="text-sm">{prompt}</span>
                </Button>
              ))}
            </CardContent>
          </Card>

          {/* AI Capabilities */}
          <Card className="glass-strong border-white/20">
            <CardHeader>
              <CardTitle className="text-lg flex items-center space-x-2">
                <Lightbulb className="w-5 h-5 text-blue-500" />
                <span>I Can Help With</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-start space-x-2">
                <Target className="w-4 h-4 text-blue-500 mt-1" />
                <div>
                  <p className="text-sm font-semibold">Study Planning</p>
                  <p className="text-xs text-gray-400">DSA, ML, Web Dev strategies</p>
                </div>
              </div>

              <div className="flex items-start space-x-2">
                <TrendingUp className="w-4 h-4 text-green-500 mt-1" />
                <div>
                  <p className="text-sm font-semibold">Productivity Tips</p>
                  <p className="text-xs text-gray-400">Time management & focus</p>
                </div>
              </div>

              <div className="flex items-start space-x-2">
                <Sparkles className="w-4 h-4 text-purple-500 mt-1" />
                <div>
                  <p className="text-sm font-semibold">Habit Building</p>
                  <p className="text-xs text-gray-400">Consistency & discipline</p>
                </div>
              </div>

              <div className="flex items-start space-x-2">
                <Bot className="w-4 h-4 text-pink-500 mt-1" />
                <div>
                  <p className="text-sm font-semibold">Motivation</p>
                  <p className="text-xs text-gray-400">Stay inspired & focused</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Stats */}
          <Card className="glass-strong border-white/20">
            <CardHeader>
              <CardTitle className="text-lg">Your Progress</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-400">Current Level</span>
                <Badge className="bg-gradient-to-r from-blue-500 to-purple-600">
                  Level {userProfile?.level || 1}
                </Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-400">XP Points</span>
                <Badge variant="outline">{userProfile?.xp || 0} XP</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-400">Current Streak</span>
                <Badge variant="outline" className="flex items-center space-x-1">
                  <span>🔥</span>
                  <span>{userProfile?.streak || 0} days</span>
                </Badge>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
