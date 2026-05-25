import Groq from 'groq-sdk';

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY || process.env.NEXT_PUBLIC_GROQ_API_KEY,
});

export interface ChatMessage {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

export async function generateAIResponse(messages: ChatMessage[]): Promise<string> {
  try {
    const completion = await groq.chat.completions.create({
      messages,
      model: 'mixtral-8x7b-32768',
      temperature: 0.7,
      max_tokens: 1024,
    });

    return completion.choices[0]?.message?.content || 'No response generated';
  } catch (error) {
    console.error('Groq API Error:', error);
    throw new Error('Failed to generate AI response');
  }
}

export async function generateDailySummary(userData: any): Promise<string> {
  const systemPrompt = `You are Traco AI Coach, a motivational and insightful productivity assistant. 
  Analyze the user's daily progress and provide an encouraging, actionable summary.`;

  const userPrompt = `Generate a daily summary based on this data:
  - DSA Questions Solved: ${userData.dsaSolved || 0}
  - ML Progress: Day ${userData.mlDay || 0}
  - Workouts: ${userData.workouts || 0}
  - Habits Completed: ${userData.habitsCompleted || 0}/${userData.totalHabits || 0}
  - Current Streak: ${userData.streak || 0} days
  
  Provide a brief, motivating summary with 2-3 actionable insights.`;

  return generateAIResponse([
    { role: 'system', content: systemPrompt },
    { role: 'user', content: userPrompt },
  ]);
}

export async function generateWeeklySummary(weekData: any): Promise<string> {
  const systemPrompt = `You are Traco AI Coach. Analyze weekly performance and provide strategic insights.`;

  const userPrompt = `Generate a weekly review summary:
  ${JSON.stringify(weekData, null, 2)}
  
  Provide:
  1. Key achievements
  2. Areas needing improvement
  3. Strategic recommendations for next week`;

  return generateAIResponse([
    { role: 'system', content: systemPrompt },
    { role: 'user', content: userPrompt },
  ]);
}

export async function generateRecoveryPlan(context: string): Promise<string> {
  const systemPrompt = `You are Traco AI Coach. Create recovery plans for users who've lost momentum.`;

  const userPrompt = `User context: ${context}
  
  Create a 3-day recovery plan to rebuild momentum with specific, achievable tasks.`;

  return generateAIResponse([
    { role: 'system', content: systemPrompt },
    { role: 'user', content: userPrompt },
  ]);
}
