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
      profiles: {
        Row: {
          id: string
          email: string
          full_name: string
          streak_count: number
          last_activity_date: string | null
          total_study_time: number
          created_at: string
          updated_at: string
        }
        Insert: {
          id: string
          email: string
          full_name?: string
          streak_count?: number
          last_activity_date?: string | null
          total_study_time?: number
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          email?: string
          full_name?: string
          streak_count?: number
          last_activity_date?: string | null
          total_study_time?: number
          created_at?: string
          updated_at?: string
        }
      }
      playlists: {
        Row: {
          id: string
          user_id: string
          youtube_playlist_id: string
          title: string
          description: string
          thumbnail_url: string
          category: string
          total_videos: number
          watched_videos: number
          total_duration: number
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          youtube_playlist_id: string
          title: string
          description?: string
          thumbnail_url?: string
          category?: string
          total_videos?: number
          watched_videos?: number
          total_duration?: number
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          youtube_playlist_id?: string
          title?: string
          description?: string
          thumbnail_url?: string
          category?: string
          total_videos?: number
          watched_videos?: number
          total_duration?: number
          created_at?: string
          updated_at?: string
        }
      }
      videos: {
        Row: {
          id: string
          playlist_id: string
          youtube_video_id: string
          title: string
          thumbnail_url: string
          duration: number
          position: number
          watched: boolean
          important: boolean
          to_watch: boolean
          watched_at: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          playlist_id: string
          youtube_video_id: string
          title: string
          thumbnail_url?: string
          duration?: number
          position?: number
          watched?: boolean
          important?: boolean
          to_watch?: boolean
          watched_at?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          playlist_id?: string
          youtube_video_id?: string
          title?: string
          thumbnail_url?: string
          duration?: number
          position?: number
          watched?: boolean
          important?: boolean
          to_watch?: boolean
          watched_at?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      notes: {
        Row: {
          id: string
          user_id: string
          video_id: string
          content: string
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          video_id: string
          content?: string
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          video_id?: string
          content?: string
          created_at?: string
          updated_at?: string
        }
      }
      resources: {
        Row: {
          id: string
          user_id: string
          title: string
          description: string
          type: string
          url: string
          tags: string[]
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          title: string
          description?: string
          type: string
          url: string
          tags?: string[]
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          title?: string
          description?: string
          type?: string
          url?: string
          tags?: string[]
          created_at?: string
          updated_at?: string
        }
      }
      study_sessions: {
        Row: {
          id: string
          user_id: string
          study_date: string
          videos_watched: number
          study_time: number
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          study_date: string
          videos_watched?: number
          study_time?: number
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          study_date?: string
          videos_watched?: number
          study_time?: number
          created_at?: string
        }
      }
    }
  }
}
