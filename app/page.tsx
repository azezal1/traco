import { redirect } from 'next/navigation';
import { createServerSupabaseClient } from '@/lib/supabase/server';

export default async function Home() {
  // Check if environment variables are set
  if (
    !process.env.NEXT_PUBLIC_SUPABASE_URL ||
    process.env.NEXT_PUBLIC_SUPABASE_URL === 'your_supabase_url_here' ||
    !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY === 'your_supabase_anon_key_here'
  ) {
    redirect('/setup-required');
  }

  try {
    const supabase = await createServerSupabaseClient();
    const { data: { session } } = await supabase.auth.getSession();

    if (session) {
      redirect('/dashboard');
    } else {
      redirect('/auth/login');
    }
  } catch (error: any) {
    console.error('Error checking session:', error);
    // If it's a database error, the tables probably don't exist yet
    if (error?.message?.includes('relation') || error?.message?.includes('does not exist')) {
      redirect('/setup-required');
    }
    // For other errors, still try to show login
    redirect('/auth/login');
  }
}
