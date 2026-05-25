export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      users: {
        Row: {
          id: string
          email: string
          full_name: string | null
          avatar_url: string | null
          xp: number
          level: number
          streak: number
          discipline_score: number
          created_at: string
          updated_at: string
        }
        Insert: {
          id: string
          email: string
          full_name?: string | null
          avatar_url?: string | null
          xp?: number
          level?: number
          streak?: number
          discipline_score?: number
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          email?: string
          full_name?: string | null
          avatar_url?: string | null
          xp?: number
          level?: number
          streak?: number
          discipline_score?: number
          created_at?: string
          updated_at?: string
        }
      }
      goals: {
        Row: {
          id: string
          user_id: string
          category: string
          title: string
          description: string | null
          target_value: number | null
          current_value: number
          status: string
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          category: string
          title: string
          description?: string | null
          target_value?: number | null
          current_value?: number
          status?: string
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          category?: string
          title?: string
          description?: string | null
          target_value?: number | null
          current_value?: number
          status?: string
          created_at?: string
          updated_at?: string
        }
      }
      habits: {
        Row: {
          id: string
          user_id: string
          name: string
          description: string | null
          frequency: string
          streak: number
          best_streak: number
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          name: string
          description?: string | null
          frequency?: string
          streak?: number
          best_streak?: number
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          name?: string
          description?: string | null
          frequency?: string
          streak?: number
          best_streak?: number
          created_at?: string
          updated_at?: string
        }
      }
      habit_logs: {
        Row: {
          id: string
          habit_id: string
          user_id: string
          completed: boolean
          date: string
          notes: string | null
          created_at: string
        }
        Insert: {
          id?: string
          habit_id: string
          user_id: string
          completed?: boolean
          date: string
          notes?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          habit_id?: string
          user_id?: string
          completed?: boolean
          date?: string
          notes?: string | null
          created_at?: string
        }
      }
      dsa_progress: {
        Row: {
          id: string
          user_id: string
          topic: string
          questions_solved: number
          total_questions: number
          difficulty_easy: number
          difficulty_medium: number
          difficulty_hard: number
          last_revised: string | null
          notes: string | null
          time_spent: number
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          topic: string
          questions_solved?: number
          total_questions?: number
          difficulty_easy?: number
          difficulty_medium?: number
          difficulty_hard?: number
          last_revised?: string | null
          notes?: string | null
          time_spent?: number
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          topic?: string
          questions_solved?: number
          total_questions?: number
          difficulty_easy?: number
          difficulty_medium?: number
          difficulty_hard?: number
          last_revised?: string | null
          notes?: string | null
          time_spent?: number
          created_at?: string
          updated_at?: string
        }
      }
      ml_progress: {
        Row: {
          id: string
          user_id: string
          day_number: number
          topic: string
          concepts_learned: string[]
          confidence_score: number
          notes: string | null
          project_name: string | null
          project_status: string | null
          date: string
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          day_number: number
          topic: string
          concepts_learned?: string[]
          confidence_score?: number
          notes?: string | null
          project_name?: string | null
          project_status?: string | null
          date: string
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          day_number?: number
          topic?: string
          concepts_learned?: string[]
          confidence_score?: number
          notes?: string | null
          project_name?: string | null
          project_status?: string | null
          date?: string
          created_at?: string
          updated_at?: string
        }
      }
      webdev_progress: {
        Row: {
          id: string
          user_id: string
          section: string
          completed: boolean
          project_name: string | null
          deployment_url: string | null
          skills_learned: string[]
          notes: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          section: string
          completed?: boolean
          project_name?: string | null
          deployment_url?: string | null
          skills_learned?: string[]
          notes?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          section?: string
          completed?: boolean
          project_name?: string | null
          deployment_url?: string | null
          skills_learned?: string[]
          notes?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      workouts: {
        Row: {
          id: string
          user_id: string
          date: string
          exercise_type: string
          duration: number
          calories_burned: number | null
          notes: string | null
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          date: string
          exercise_type: string
          duration: number
          calories_burned?: number | null
          notes?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          date?: string
          exercise_type?: string
          duration?: number
          calories_burned?: number | null
          notes?: string | null
          created_at?: string
        }
      }
      health_logs: {
        Row: {
          id: string
          user_id: string
          date: string
          weight: number | null
          calories: number | null
          protein: number | null
          water_intake: number | null
          sleep_hours: number | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          date: string
          weight?: number | null
          calories?: number | null
          protein?: number | null
          water_intake?: number | null
          sleep_hours?: number | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          date?: string
          weight?: number | null
          calories?: number | null
          protein?: number | null
          water_intake?: number | null
          sleep_hours?: number | null
          created_at?: string
          updated_at?: string
        }
      }
      analytics: {
        Row: {
          id: string
          user_id: string
          date: string
          productivity_score: number
          focus_time: number
          tasks_completed: number
          category_breakdown: Json
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          date: string
          productivity_score: number
          focus_time: number
          tasks_completed: number
          category_breakdown?: Json
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          date?: string
          productivity_score?: number
          focus_time?: number
          tasks_completed?: number
          category_breakdown?: Json
          created_at?: string
        }
      }
      ai_logs: {
        Row: {
          id: string
          user_id: string
          message: string
          response: string
          context: Json | null
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          message: string
          response: string
          context?: Json | null
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          message?: string
          response?: string
          context?: Json | null
          created_at?: string
        }
      }
      weekly_reviews: {
        Row: {
          id: string
          user_id: string
          week_start: string
          week_end: string
          what_went_well: string | null
          time_wasted: string | null
          improvements: string | null
          next_week_goals: string | null
          mood: string | null
          ai_summary: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          week_start: string
          week_end: string
          what_went_well?: string | null
          time_wasted?: string | null
          improvements?: string | null
          next_week_goals?: string | null
          mood?: string | null
          ai_summary?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          week_start?: string
          week_end?: string
          what_went_well?: string | null
          time_wasted?: string | null
          improvements?: string | null
          next_week_goals?: string | null
          mood?: string | null
          ai_summary?: string | null
          created_at?: string
          updated_at?: string
        }
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
  }
}
