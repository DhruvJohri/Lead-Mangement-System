import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://jifgdlahunhotsuufuoj.supabase.co'
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImppZmdkbGFodW5ob3RzdXVmdW9qIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTU4NjM4NTMsImV4cCI6MjA3MTQzOTg1M30.UP7YGyc3QQNJ-NbyOfgtrqy4dMc3vlhOLf6VcEbvGh0'

export const supabase = createClient(supabaseUrl, supabaseKey)

export type Lead = {
  id: string
  first_name: string
  last_name: string
  email: string
  phone?: string
  company?: string
  city?: string
  state?: string
  source: 'website' | 'facebook_ads' | 'google_ads' | 'referral' | 'events' | 'other'
  status: 'new' | 'contacted' | 'qualified' | 'lost' | 'won'
  score: number
  lead_value?: number
  last_activity_at?: string
  is_qualified: boolean
  created_at: string
  updated_at: string
}

export type LeadFilters = {
  email?: string
  company?: string
  city?: string
  status?: string[]
  source?: string[]
  score_min?: number
  score_max?: number
  lead_value_min?: number
  lead_value_max?: number
  is_qualified?: boolean
}

export type PaginationResponse<T> = {
  data: T[]
  page: number
  limit: number
  total: number
  totalPages: number
}