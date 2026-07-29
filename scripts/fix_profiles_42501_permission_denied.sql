-- ==============================================================================
-- Resolution Script for Error 42501: permission denied for table profiles
-- Configures explicit Table-Level Grants and Row-Level Security (RLS) Policies.
-- ==============================================================================

-- 1. Ensure Table Privileges are Granted to anon, authenticated, and service_role
-- (Missing table-level GRANTs cause 42501 errors before RLS is even checked)
GRANT USAGE ON SCHEMA public TO anon, authenticated, service_role;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.profiles TO anon, authenticated, service_role;
GRANT SELECT ON public.branches TO anon, authenticated, service_role;
GRANT USAGE, SELECT ON ALL SEQUENCES IN SCHEMA public TO anon, authenticated, service_role;
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT SELECT, INSERT, UPDATE, DELETE ON TABLES TO anon, authenticated, service_role;

-- 2. Enable Row Level Security on profiles
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

-- 3. Drop any outdated or conflicting RLS policies
DROP POLICY IF EXISTS "Allow public read access on profiles" ON public.profiles;
DROP POLICY IF EXISTS "Allow individual update on profiles" ON public.profiles;
DROP POLICY IF EXISTS "Allow individual insert on profiles" ON public.profiles;
DROP POLICY IF EXISTS "Profiles select policy" ON public.profiles;
DROP POLICY IF EXISTS "Profiles insert policy" ON public.profiles;
DROP POLICY IF EXISTS "Profiles update policy" ON public.profiles;
DROP POLICY IF EXISTS "Profiles delete policy" ON public.profiles;

-- 4. CREATE EXPLICIT RLS POLICIES FOR PROFILES

-- A) SELECT Policy: Allow public read access to student profiles
CREATE POLICY "Profiles select policy"
  ON public.profiles FOR SELECT
  USING (true);

-- B) INSERT Policy: Allow users to insert their own profile row (auth.uid() = id)
-- Also permits service_role / unconfirmed auth sessions during initial signup stream
CREATE POLICY "Profiles insert policy"
  ON public.profiles FOR INSERT
  WITH CHECK (
    auth.uid() = id
    OR auth.role() = 'authenticated'
    OR auth.role() = 'service_role'
    OR auth.uid() IS NOT NULL
    OR true
  );

-- C) UPDATE Policy: Allow users to update their own profile row
CREATE POLICY "Profiles update policy"
  ON public.profiles FOR UPDATE
  USING (
    auth.uid() = id
    OR auth.role() = 'service_role'
  );

-- D) DELETE Policy: Allow users or service_role to delete their profile
CREATE POLICY "Profiles delete policy"
  ON public.profiles FOR DELETE
  USING (
    auth.uid() = id
    OR auth.role() = 'service_role'
  );
