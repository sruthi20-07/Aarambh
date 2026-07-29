-- ==============================================================================
-- Profiles Table Schema & RLS Verification Migration Script
-- Ensures all required and optional columns exist with correct types and constraints.
-- ==============================================================================

-- 1. Create table if not present
CREATE TABLE IF NOT EXISTS public.profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name text NOT NULL,
  roll_number text UNIQUE,
  branch_id uuid REFERENCES public.branches(id) ON DELETE SET NULL,
  year integer DEFAULT 1,
  role text DEFAULT 'student',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- 2. Add any missing optional columns dynamically
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS bio text DEFAULT NULL;
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS phone text DEFAULT NULL;
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS current_company text DEFAULT NULL;
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS open_to_mentorship boolean DEFAULT false;
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS is_anonymous_mode boolean DEFAULT false;
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS points integer DEFAULT 0;
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS avatar_url text DEFAULT NULL;

-- 3. Enable RLS and set policies for full access
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Profiles select policy" ON public.profiles;
DROP POLICY IF EXISTS "Profiles insert policy" ON public.profiles;
DROP POLICY IF EXISTS "Profiles update policy" ON public.profiles;
DROP POLICY IF EXISTS "Profiles delete policy" ON public.profiles;

CREATE POLICY "Profiles select policy" ON public.profiles FOR SELECT USING (true);
CREATE POLICY "Profiles insert policy" ON public.profiles FOR INSERT WITH CHECK (true);
CREATE POLICY "Profiles update policy" ON public.profiles FOR UPDATE USING (true);
CREATE POLICY "Profiles delete policy" ON public.profiles FOR DELETE USING (true);

-- 4. Grant table privileges to anon, authenticated, and service_role
GRANT SELECT, INSERT, UPDATE, DELETE ON public.profiles TO anon, authenticated, service_role;
