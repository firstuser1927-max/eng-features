export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  public: {
    Tables: {
      bookmarks: {
        Row: {
          created_at: string | null
          id: string
          resource_id: string
          student_id: string
        }
        Insert: {
          created_at?: string | null
          id?: string
          resource_id: string
          student_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          resource_id?: string
          student_id?: string
        }
      }
      profiles: {
        Row: {
          branch: string
          career_interests: string[] | null
          cgpa_range: string | null
          created_at: string | null
          email: string
          id: string
          learning_style: string | null
          name: string
          onboarding_done: boolean | null
          semester: number
          updated_at: string | null
        }
        Insert: {
          branch: string
          career_interests?: string[] | null
          cgpa_range?: string | null
          created_at?: string | null
          email: string
          id: string
          learning_style?: string | null
          name: string
          onboarding_done?: boolean | null
          semester: number
          updated_at?: string | null
        }
        Update: {
          branch?: string
          career_interests?: string[] | null
          cgpa_range?: string | null
          created_at?: string | null
          id?: string
          learning_style?: string | null
          name?: string
          onboarding_done?: boolean | null
          semester?: number
          updated_at?: string | null
        }
      }
      quiz_results: {
        Row: {
          created_at: string | null
          difficulty: string
          id: string
          score: number
          student_id: string
          subject: string
          time_taken_secs: number | null
          total: number
          weak_topics: string[] | null
        }
        Insert: {
          created_at?: string | null
          difficulty: string
          id: string
          score: number
          student_id: string
          subject: string
          time_taken_secs?: number | null
          total?: number
          weak_topics?: string[] | null
        }
        Update: {
          created_at?: string | null
          difficulty?: string
          id?: string
          score?: number
          student_id?: string
          subject?: string
          time_taken_secs?: number | null
          total?: number
          weak_topics?: string[] | null
        }
      }
      resources: {
        Row: {
          branch: string
          created_at: string | null
          duration: string | null
          id: string
          rating: number | null
          semester: number | null
          source: string | null
          subject: string | null
          title: string
          type: string
          url: string
        }
        Insert: {
          branch: string
          created_at?: string | null
          duration?: string | null
          id?: string
          rating?: number | null
          semester?: number | null
          source?: string | null
          subject?: string | null
          title: string
          type: string
          url: string
        }
        Update: {
          branch?: string
          created_at?: string | null
          duration?: string | null
          id?: string
          rating?: number | null
          semester?: number | null
          source?: string | null
          subject?: string | null
          title?: string
          type?: string
          url?: string
        }
      }
    }
  }
}

export { Database }
