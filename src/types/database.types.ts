export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          email: string
          full_name: string | null
          avatar_url: string | null
          role: 'adopter' | 'shelter_admin'
          created_at: string
          updated_at: string
        }
        Insert: {
          id: string
          email: string
          full_name?: string | null
          avatar_url?: string | null
          role?: 'adopter' | 'shelter_admin'
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          email?: string
          full_name?: string | null
          avatar_url?: string | null
          role?: 'adopter' | 'shelter_admin'
          created_at?: string
          updated_at?: string
        }
      }
      shelters: {
        Row: {
          id: string
          name: string
          description: string | null
          email: string
          phone: string | null
          address: string
          city: string
          region: string
          website: string | null
          logo_url: string | null
          verified: boolean
          admin_id: string
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          name: string
          description?: string | null
          email: string
          phone?: string | null
          address: string
          city: string
          region: string
          website?: string | null
          logo_url?: string | null
          verified?: boolean
          admin_id: string
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          name?: string
          description?: string | null
          email?: string
          phone?: string | null
          address?: string
          city?: string
          region?: string
          website?: string | null
          logo_url?: string | null
          verified?: boolean
          admin_id?: string
          created_at?: string
          updated_at?: string
        }
      }
      pets: {
        Row: {
          id: string
          name: string
          type: 'dog' | 'cat' | 'other'
          breed: string | null
          age_months: number
          size: 'small' | 'medium' | 'large'
          gender: 'male' | 'female'
          description: string
          personality_traits: string[]
          health_info: string | null
          is_vaccinated: boolean
          is_sterilized: boolean
          adoption_fee: number | null
          status: 'available' | 'pending' | 'adopted' | 'not_available'
          shelter_id: string
          primary_image_url: string | null
          image_urls: string[]
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          name: string
          type: 'dog' | 'cat' | 'other'
          breed?: string | null
          age_months: number
          size: 'small' | 'medium' | 'large'
          gender: 'male' | 'female'
          description: string
          personality_traits?: string[]
          health_info?: string | null
          is_vaccinated?: boolean
          is_sterilized?: boolean
          adoption_fee?: number | null
          status?: 'available' | 'pending' | 'adopted' | 'not_available'
          shelter_id: string
          primary_image_url?: string | null
          image_urls?: string[]
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          name?: string
          type?: 'dog' | 'cat' | 'other'
          breed?: string | null
          age_months?: number
          size?: 'small' | 'medium' | 'large'
          gender?: 'male' | 'female'
          description?: string
          personality_traits?: string[]
          health_info?: string | null
          is_vaccinated?: boolean
          is_sterilized?: boolean
          adoption_fee?: number | null
          status?: 'available' | 'pending' | 'adopted' | 'not_available'
          shelter_id?: string
          primary_image_url?: string | null
          image_urls?: string[]
          created_at?: string
          updated_at?: string
        }
      }
      adoption_applications: {
        Row: {
          id: string
          pet_id: string
          applicant_id: string
          status: 'pending' | 'approved' | 'rejected' | 'completed'
          application_data: Record<string, any>
          notes: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          pet_id: string
          applicant_id: string
          status?: 'pending' | 'approved' | 'rejected' | 'completed'
          application_data: Record<string, any>
          notes?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          pet_id?: string
          applicant_id?: string
          status?: 'pending' | 'approved' | 'rejected' | 'completed'
          application_data?: Record<string, any>
          notes?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      favorites: {
        Row: {
          id: string
          user_id: string
          pet_id: string
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          pet_id: string
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          pet_id?: string
          created_at?: string
        }
      }
      notifications: {
        Row: {
          id: string
          user_id: string
          title: string
          message: string
          type: 'application_update' | 'new_match' | 'general'
          read: boolean
          data: Record<string, any> | null
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          title: string
          message: string
          type: 'application_update' | 'new_match' | 'general'
          read?: boolean
          data?: Record<string, any> | null
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          title?: string
          message?: string
          type?: 'application_update' | 'new_match' | 'general'
          read?: boolean
          data?: Record<string, any> | null
          created_at?: string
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