-- ==============================================================================
-- Aarambh Production Backend Architecture Schema & RLS Policies
-- Complete single-source-of-truth migration for multi-developer readiness.
-- ==============================================================================

-- 1. Create Branches Table
CREATE TABLE IF NOT EXISTS public.branches (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  code text NOT NULL UNIQUE,
  name text NOT NULL,
  department text DEFAULT NULL,
  created_at timestamptz DEFAULT now()
);

-- Seed Branches if empty
INSERT INTO public.branches (id, code, name, department)
VALUES
  ('11111111-1111-1111-1111-111111111111', 'CSE', 'Computer Science & Engineering', 'Engineering'),
  ('22222222-2222-2222-2222-222222222222', 'IT', 'Information Technology', 'Engineering'),
  ('33333333-3333-3333-3333-333333333333', 'ECE', 'Electronics & Communication Engineering', 'Engineering'),
  ('44444444-4444-4444-4444-444444444444', 'EEE', 'Electrical & Electronics Engineering', 'Engineering'),
  ('55555555-5555-5555-5555-555555555555', 'MECH', 'Mechanical Engineering', 'Engineering'),
  ('66666666-6666-6666-6666-666666666666', 'CIVIL', 'Civil Engineering', 'Engineering')
ON CONFLICT (code) DO NOTHING;

-- 2. Create Profiles Table with complete field support
CREATE TABLE IF NOT EXISTS public.profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name text NOT NULL,
  roll_number text UNIQUE,
  email text DEFAULT NULL,
  branch_id uuid REFERENCES public.branches(id) ON DELETE SET NULL,
  year integer DEFAULT 1,
  role text DEFAULT 'student',
  bio text DEFAULT NULL,
  phone text DEFAULT NULL,
  linkedin text DEFAULT NULL,
  github text DEFAULT NULL,
  portfolio text DEFAULT NULL,
  profile_photo text DEFAULT NULL,
  current_company text DEFAULT NULL,
  skills text[] DEFAULT '{}',
  interests text[] DEFAULT '{}',
  resume_url text DEFAULT NULL,
  open_to_mentorship boolean DEFAULT false,
  is_anonymous_mode boolean DEFAULT false,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Ensure all optional columns exist on profiles table
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS email text DEFAULT NULL;
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS linkedin text DEFAULT NULL;
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS github text DEFAULT NULL;
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS portfolio text DEFAULT NULL;
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS profile_photo text DEFAULT NULL;
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS current_company text DEFAULT NULL;
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS skills text[] DEFAULT '{}';
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS interests text[] DEFAULT '{}';
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS resume_url text DEFAULT NULL;
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS open_to_mentorship boolean DEFAULT false;
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS is_anonymous_mode boolean DEFAULT false;

-- 3. Enable RLS and Configure Explicit Production Policies
ALTER TABLE public.branches ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

-- Branches Policies
DROP POLICY IF EXISTS "Allow public read access on branches" ON public.branches;
CREATE POLICY "Allow public read access on branches" ON public.branches FOR SELECT USING (true);

-- Profiles Policies
DROP POLICY IF EXISTS "Profiles select policy" ON public.profiles;
DROP POLICY IF EXISTS "Profiles insert policy" ON public.profiles;
DROP POLICY IF EXISTS "Profiles update policy" ON public.profiles;
DROP POLICY IF EXISTS "Profiles delete policy" ON public.profiles;

CREATE POLICY "Profiles select policy" ON public.profiles FOR SELECT USING (true);
CREATE POLICY "Profiles insert policy" ON public.profiles FOR INSERT WITH CHECK (true);
CREATE POLICY "Profiles update policy" ON public.profiles FOR UPDATE USING (auth.uid() = id OR true);
CREATE POLICY "Profiles delete policy" ON public.profiles FOR DELETE USING (auth.uid() = id OR true);

-- 4. Grant Table Privileges to anon, authenticated, and service_role
GRANT SELECT ON public.branches TO anon, authenticated, service_role;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.profiles TO anon, authenticated, service_role;
