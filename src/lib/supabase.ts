import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL!
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

export type UserRole = 'admin' | 'doctor' | 'nurse' | 'patient' | 'reception' | 'cashier' | 'chemist'

export interface Profile {
  id: string
  email: string
  full_name: string
  role: UserRole
  phone?: string
  address?: string
  department_id?: string
  license_number?: string
  specialization?: string
  avatar_url?: string
  created_at: string
  updated_at: string
}

export interface Patient {
  id: string
  profile_id: string
  patient_id: string
  date_of_birth?: string
  gender?: string
  blood_group?: string
  emergency_contact_name?: string
  emergency_contact_phone?: string
  medical_history: any
  allergies?: string[]
  current_medications?: string[]
  insurance_info: any
  created_at: string
  updated_at: string
}

export interface Appointment {
  id: string
  patient_id: string
  doctor_id: string
  department_id?: string
  appointment_date: string
  duration_minutes: number
  status: 'scheduled' | 'completed' | 'cancelled' | 'no_show'
  reason?: string
  notes?: string
  created_by?: string
  created_at: string
  updated_at: string
}