/*
  # Hospital Management System Database Schema

  1. New Tables
    - `profiles` - User profiles with role-based access
    - `patients` - Patient information and medical history
    - `appointments` - Appointment scheduling system
    - `medical_records` - Patient medical records and visits
    - `medications` - Medication inventory
    - `prescriptions` - Doctor prescriptions
    - `billing` - Billing and payment records
    - `notifications` - System notifications
    - `departments` - Hospital departments

  2. Security
    - Enable RLS on all tables
    - Add role-based policies for each user type
    - Secure data access based on user permissions

  3. User Roles
    - admin: Full system access
    - doctor: Patient records, appointments, prescriptions
    - nurse: Patient care, medication administration
    - patient: Own records and appointments
    - reception: Appointments, patient registration
    - cashier: Billing and payments
    - chemist: Medication inventory and dispensing
*/

-- Create custom types
CREATE TYPE user_role AS ENUM ('admin', 'doctor', 'nurse', 'patient', 'reception', 'cashier', 'chemist');
CREATE TYPE appointment_status AS ENUM ('scheduled', 'completed', 'cancelled', 'no_show');
CREATE TYPE prescription_status AS ENUM ('pending', 'dispensed', 'cancelled');

-- Profiles table
CREATE TABLE IF NOT EXISTS profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email text UNIQUE NOT NULL,
  full_name text NOT NULL,
  role user_role NOT NULL DEFAULT 'patient',
  phone text,
  address text,
  department_id uuid,
  license_number text,
  specialization text,
  avatar_url text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Departments table
CREATE TABLE IF NOT EXISTS departments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  description text,
  head_doctor_id uuid REFERENCES profiles(id),
  created_at timestamptz DEFAULT now()
);

-- Patients table
CREATE TABLE IF NOT EXISTS patients (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  profile_id uuid REFERENCES profiles(id) ON DELETE CASCADE,
  patient_id text UNIQUE NOT NULL,
  date_of_birth date,
  gender text,
  blood_group text,
  emergency_contact_name text,
  emergency_contact_phone text,
  medical_history jsonb DEFAULT '{}',
  allergies text[],
  current_medications text[],
  insurance_info jsonb DEFAULT '{}',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Appointments table
CREATE TABLE IF NOT EXISTS appointments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  patient_id uuid REFERENCES patients(id) NOT NULL,
  doctor_id uuid REFERENCES profiles(id) NOT NULL,
  department_id uuid REFERENCES departments(id),
  appointment_date timestamptz NOT NULL,
  duration_minutes integer DEFAULT 30,
  status appointment_status DEFAULT 'scheduled',
  reason text,
  notes text,
  created_by uuid REFERENCES profiles(id),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Medical records table
CREATE TABLE IF NOT EXISTS medical_records (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  patient_id uuid REFERENCES patients(id) NOT NULL,
  doctor_id uuid REFERENCES profiles(id) NOT NULL,
  appointment_id uuid REFERENCES appointments(id),
  visit_date timestamptz DEFAULT now(),
  chief_complaint text,
  diagnosis text,
  treatment_plan text,
  vital_signs jsonb DEFAULT '{}',
  lab_results jsonb DEFAULT '{}',
  notes text,
  created_at timestamptz DEFAULT now()
);

-- Medications table
CREATE TABLE IF NOT EXISTS medications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  generic_name text,
  manufacturer text,
  batch_number text,
  expiry_date date,
  stock_quantity integer DEFAULT 0,
  unit_price decimal(10,2),
  description text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Prescriptions table
CREATE TABLE IF NOT EXISTS prescriptions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  patient_id uuid REFERENCES patients(id) NOT NULL,
  doctor_id uuid REFERENCES profiles(id) NOT NULL,
  medication_id uuid REFERENCES medications(id) NOT NULL,
  quantity integer NOT NULL,
  dosage text NOT NULL,
  frequency text NOT NULL,
  duration text NOT NULL,
  instructions text,
  status prescription_status DEFAULT 'pending',
  prescribed_date timestamptz DEFAULT now(),
  dispensed_date timestamptz,
  dispensed_by uuid REFERENCES profiles(id)
);

-- Billing table
CREATE TABLE IF NOT EXISTS billing (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  patient_id uuid REFERENCES patients(id) NOT NULL,
  appointment_id uuid REFERENCES appointments(id),
  amount decimal(10,2) NOT NULL,
  description text,
  payment_status text DEFAULT 'pending',
  payment_method text,
  payment_date timestamptz,
  created_by uuid REFERENCES profiles(id),
  created_at timestamptz DEFAULT now()
);

-- Notifications table
CREATE TABLE IF NOT EXISTS notifications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES profiles(id) NOT NULL,
  title text NOT NULL,
  message text NOT NULL,
  type text DEFAULT 'info',
  read boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE departments ENABLE ROW LEVEL SECURITY;
ALTER TABLE patients ENABLE ROW LEVEL SECURITY;
ALTER TABLE appointments ENABLE ROW LEVEL SECURITY;
ALTER TABLE medical_records ENABLE ROW LEVEL SECURITY;
ALTER TABLE medications ENABLE ROW LEVEL SECURITY;
ALTER TABLE prescriptions ENABLE ROW LEVEL SECURITY;
ALTER TABLE billing ENABLE ROW LEVEL SECURITY;
ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;

-- Profiles policies
CREATE POLICY "Users can read own profile"
  ON profiles FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

CREATE POLICY "Users can update own profile"
  ON profiles FOR UPDATE
  TO authenticated
  USING (auth.uid() = id);

CREATE POLICY "Admin can read all profiles"
  ON profiles FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

-- Patients policies
CREATE POLICY "Patients can read own data"
  ON patients FOR SELECT
  TO authenticated
  USING (
    profile_id = auth.uid() OR
    EXISTS (
      SELECT 1 FROM profiles
      WHERE id = auth.uid() AND role IN ('admin', 'doctor', 'nurse', 'reception')
    )
  );

-- Appointments policies
CREATE POLICY "Users can read relevant appointments"
  ON appointments FOR SELECT
  TO authenticated
  USING (
    doctor_id = auth.uid() OR
    patient_id IN (SELECT id FROM patients WHERE profile_id = auth.uid()) OR
    EXISTS (
      SELECT 1 FROM profiles
      WHERE id = auth.uid() AND role IN ('admin', 'reception')
    )
  );

-- Medical records policies
CREATE POLICY "Medical records access"
  ON medical_records FOR SELECT
  TO authenticated
  USING (
    doctor_id = auth.uid() OR
    patient_id IN (SELECT id FROM patients WHERE profile_id = auth.uid()) OR
    EXISTS (
      SELECT 1 FROM profiles
      WHERE id = auth.uid() AND role IN ('admin', 'nurse')
    )
  );

-- Medications policies
CREATE POLICY "Medication access"
  ON medications FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE id = auth.uid() AND role IN ('admin', 'doctor', 'chemist')
    )
  );

-- Prescriptions policies
CREATE POLICY "Prescription access"
  ON prescriptions FOR SELECT
  TO authenticated
  USING (
    doctor_id = auth.uid() OR
    patient_id IN (SELECT id FROM patients WHERE profile_id = auth.uid()) OR
    EXISTS (
      SELECT 1 FROM profiles
      WHERE id = auth.uid() AND role IN ('admin', 'chemist')
    )
  );

-- Billing policies
CREATE POLICY "Billing access"
  ON billing FOR SELECT
  TO authenticated
  USING (
    patient_id IN (SELECT id FROM patients WHERE profile_id = auth.uid()) OR
    EXISTS (
      SELECT 1 FROM profiles
      WHERE id = auth.uid() AND role IN ('admin', 'cashier', 'reception')
    )
  );

-- Notifications policies
CREATE POLICY "Users can read own notifications"
  ON notifications FOR SELECT
  TO authenticated
  USING (user_id = auth.uid());

-- Add foreign key constraint after department table is created
ALTER TABLE profiles ADD CONSTRAINT fk_profiles_department 
  FOREIGN KEY (department_id) REFERENCES departments(id);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_profiles_role ON profiles(role);
CREATE INDEX IF NOT EXISTS idx_appointments_date ON appointments(appointment_date);
CREATE INDEX IF NOT EXISTS idx_appointments_doctor ON appointments(doctor_id);
CREATE INDEX IF NOT EXISTS idx_appointments_patient ON appointments(patient_id);
CREATE INDEX IF NOT EXISTS idx_medical_records_patient ON medical_records(patient_id);
CREATE INDEX IF NOT EXISTS idx_prescriptions_status ON prescriptions(status);
CREATE INDEX IF NOT EXISTS idx_billing_status ON billing(payment_status);