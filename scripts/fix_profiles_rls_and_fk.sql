-- ==============================================================================
-- Fix Profiles Table RLS & Permissions Script
-- ==============================================================================

-- 1. Ensure profiles table exists with expected schema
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

-- 2. Enable RLS on profiles
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

-- 3. Re-create permissive policies for profiles
DROP POLICY IF EXISTS "Profiles select policy" ON public.profiles;
DROP POLICY IF EXISTS "Profiles insert policy" ON public.profiles;
DROP POLICY IF EXISTS "Profiles update policy" ON public.profiles;
DROP POLICY IF EXISTS "Profiles delete policy" ON public.profiles;

CREATE POLICY "Profiles select policy"
  ON public.profiles FOR SELECT
  USING (true);

CREATE POLICY "Profiles insert policy"
  ON public.profiles FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Profiles update policy"
  ON public.profiles FOR UPDATE
  USING (true);

CREATE POLICY "Profiles delete policy"
  ON public.profiles FOR DELETE
  USING (true);

-- 4. Grant table privileges to anon, authenticated, and service_role
GRANT SELECT, INSERT, UPDATE, DELETE ON public.profiles TO anon, authenticated, service_role;
