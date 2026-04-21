import { neon } from '@neondatabase/serverless'

// Create a reusable SQL client for Neon
export const sql = neon(process.env.DATABASE_URL!)

// Helper types for database operations
export interface ContactSubmission {
  id: string
  name: string
  phone: string
  email: string | null
  service: string | null
  message: string | null
  created_at: string
  read: boolean
}

export interface AvailabilitySlot {
  id: string
  date: string
  start_time: string
  end_time: string
  is_available: boolean
  created_at: string
}

export interface Booking {
  id: string
  slot_id: string | null
  customer_name: string
  customer_phone: string
  customer_email: string | null
  service: string | null
  message: string | null
  preferred_date: string | null
  preferred_time: string | null
  status: string
  created_at: string
}

export interface BlogPost {
  id: string
  slug: string
  title: string
  excerpt: string | null
  content: string
  cover_image: string | null
  category: string
  tags: string[]
  author: string
  is_published: boolean
  views_count: number
  views: number
  read_time: number | null
  created_at: string
  updated_at: string
  published_at: string | null
}

export interface PageSection {
  id: string
  section_key: string
  title: string | null
  subtitle: string | null
  description: string | null
  is_visible: boolean
  sort_order: number
  extra_data: Record<string, unknown> | null
  created_at: string
  updated_at: string
}
