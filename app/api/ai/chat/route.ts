import { NextRequest, NextResponse } from 'next/server';
import { generateAIResponse } from '@/lib/groq/client';

export async function POST(request: NextRequest) {
  try {
    const { messages } = await request.json();

    if (!messages || !Array.isArray(messages)) {
      return NextResponse.json({ error: 'Invalid messages format' }, { status: 400 });
    }

    const systemMessage = {
      role: 'system' as const,
      content: `You are Traco AI Coach, a motivational and insightful productivity assistant for students. 
      You help users with:
      - DSA (Data Structures & Algorithms) learning strategies
      - Machine Learning study plans
      - Web Development guidance
      - Fitness and health advice
      - Habit building and consistency
      - Time management and productivity
      
      Be encouraging, practical, and provide actionable advice. Keep responses concise but helpful.
      Use emojis occasionally to make conversations engaging.`,
    };

    const response = await generateAIResponse([systemMessage, ...messages]);

    return NextResponse.json({ response });
  } catch (error) {
    console.error('AI Chat Error:', error);
    return NextResponse.json(
      { error: 'Failed to generate response' },
      { status: 500 }
    );
  }
}
