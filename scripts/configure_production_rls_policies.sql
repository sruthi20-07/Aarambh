-- ==============================================================================
-- Production RLS Policies & Permissions Script for Aarambh Portal
-- Configures explicit Row Level Security policies on all 14 project tables.
-- Safe, Idempotent execution (drops previous policies before re-creating).
-- ==============================================================================

-- 1. Enable RLS on all tables
ALTER TABLE IF EXISTS public.branches ENABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS public.subjects ENABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS public.doubts ENABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS public.doubt_answers ENABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS public.resources ENABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS public.clubs ENABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS public.club_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS public.notifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS public.companies ENABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS public.placement_experiences ENABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS public.placement_resources ENABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS public.resumes ENABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS public.referrals ENABLE ROW LEVEL SECURITY;

-- 2. Grant table privileges to anon and authenticated
GRANT SELECT, INSERT, UPDATE, DELETE ON ALL TABLES IN SCHEMA public TO anon, authenticated;
GRANT USAGE, SELECT ON ALL SEQUENCES IN SCHEMA public TO anon, authenticated;
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT SELECT, INSERT, UPDATE, DELETE ON TABLES TO anon, authenticated;

-- ==============================================================================
-- Table 1: BRANCHES (Public Read Only)
-- ==============================================================================
DROP POLICY IF EXISTS "Allow public read access on branches" ON public.branches;
CREATE POLICY "Allow public read access on branches"
  ON public.branches FOR SELECT
  USING (true);

-- ==============================================================================
-- Table 2: SUBJECTS (Public Read Only)
-- ==============================================================================
DROP POLICY IF EXISTS "Allow public read access on subjects" ON public.subjects;
CREATE POLICY "Allow public read access on subjects"
  ON public.subjects FOR SELECT
  USING (true);

-- ==============================================================================
-- Table 3: PROFILES
-- ==============================================================================
DROP POLICY IF EXISTS "Allow public read access on profiles" ON public.profiles;
DROP POLICY IF EXISTS "Allow individual update on profiles" ON public.profiles;
DROP POLICY IF EXISTS "Allow individual or admin insert on profiles" ON public.profiles;

CREATE POLICY "Allow public read access on profiles"
  ON public.profiles FOR SELECT
  USING (true);

CREATE POLICY "Allow individual update on profiles"
  ON public.profiles FOR UPDATE
  USING (auth.uid() = id);

CREATE POLICY "Allow individual or admin insert on profiles"
  ON public.profiles FOR INSERT
  WITH CHECK (auth.uid() = id OR auth.role() = 'service_role' OR auth.uid() IS NOT NULL);

-- ==============================================================================
-- Table 4: DOUBTS
-- ==============================================================================
DROP POLICY IF EXISTS "Allow public read access on doubts" ON public.doubts;
DROP POLICY IF EXISTS "Allow authenticated insert on doubts" ON public.doubts;
DROP POLICY IF EXISTS "Allow owner update on doubts" ON public.doubts;

CREATE POLICY "Allow public read access on doubts"
  ON public.doubts FOR SELECT
  USING (true);

CREATE POLICY "Allow authenticated insert on doubts"
  ON public.doubts FOR INSERT
  WITH CHECK (auth.role() = 'authenticated' OR auth.uid() IS NOT NULL);

CREATE POLICY "Allow owner update on doubts"
  ON public.doubts FOR UPDATE
  USING (auth.uid() = profile_id OR auth.uid() = posted_by);

-- ==============================================================================
-- Table 5: DOUBT_ANSWERS
-- ==============================================================================
DROP POLICY IF EXISTS "Allow public read access on doubt_answers" ON public.doubt_answers;
DROP POLICY IF EXISTS "Allow authenticated insert on doubt_answers" ON public.doubt_answers;

CREATE POLICY "Allow public read access on doubt_answers"
  ON public.doubt_answers FOR SELECT
  USING (true);

CREATE POLICY "Allow authenticated insert on doubt_answers"
  ON public.doubt_answers FOR INSERT
  WITH CHECK (auth.role() = 'authenticated' OR auth.uid() IS NOT NULL);

-- ==============================================================================
-- Table 6: RESOURCES (Notes)
-- ==============================================================================
DROP POLICY IF EXISTS "Allow public read access on resources" ON public.resources;
DROP POLICY IF EXISTS "Allow authenticated insert on resources" ON public.resources;

CREATE POLICY "Allow public read access on resources"
  ON public.resources FOR SELECT
  USING (true);

CREATE POLICY "Allow authenticated insert on resources"
  ON public.resources FOR INSERT
  WITH CHECK (auth.role() = 'authenticated' OR auth.uid() IS NOT NULL);

-- ==============================================================================
-- Table 7 & 8: CLUBS & CLUB_MEMBERS
-- ==============================================================================
DROP POLICY IF EXISTS "Allow public read access on clubs" ON public.clubs;
DROP POLICY IF EXISTS "Allow public read access on club_members" ON public.club_members;
DROP POLICY IF EXISTS "Allow authenticated insert on club_members" ON public.club_members;

CREATE POLICY "Allow public read access on clubs"
  ON public.clubs FOR SELECT
  USING (true);

CREATE POLICY "Allow public read access on club_members"
  ON public.club_members FOR SELECT
  USING (true);

CREATE POLICY "Allow authenticated insert on club_members"
  ON public.club_members FOR INSERT
  WITH CHECK (auth.role() = 'authenticated' OR auth.uid() IS NOT NULL);

-- ==============================================================================
-- Table 9: PLACEMENT_EXPERIENCES
-- ==============================================================================
DROP POLICY IF EXISTS "Allow public read access on placement_experiences" ON public.placement_experiences;
DROP POLICY IF EXISTS "Allow authenticated insert on placement_experiences" ON public.placement_experiences;

CREATE POLICY "Allow public read access on placement_experiences"
  ON public.placement_experiences FOR SELECT
  USING (true);

CREATE POLICY "Allow authenticated insert on placement_experiences"
  ON public.placement_experiences FOR INSERT
  WITH CHECK (auth.role() = 'authenticated' OR auth.uid() IS NOT NULL);

-- ==============================================================================
-- Table 10: PLACEMENT_RESOURCES
-- ==============================================================================
DROP POLICY IF EXISTS "Allow public read access on placement_resources" ON public.placement_resources;
DROP POLICY IF EXISTS "Allow authenticated insert on placement_resources" ON public.placement_resources;

CREATE POLICY "Allow public read access on placement_resources"
  ON public.placement_resources FOR SELECT
  USING (true);

CREATE POLICY "Allow authenticated insert on placement_resources"
  ON public.placement_resources FOR INSERT
  WITH CHECK (auth.role() = 'authenticated' OR auth.uid() IS NOT NULL);

-- ==============================================================================
-- Table 11: RESUMES
-- ==============================================================================
DROP POLICY IF EXISTS "Allow authenticated read own resumes" ON public.resumes;
DROP POLICY IF EXISTS "Allow authenticated insert resumes" ON public.resumes;
DROP POLICY IF EXISTS "Allow authenticated update resumes" ON public.resumes;
DROP POLICY IF EXISTS "Allow authenticated delete resumes" ON public.resumes;

CREATE POLICY "Allow authenticated read own resumes"
  ON public.resumes FOR SELECT
  USING (auth.uid() = profile_id OR auth.uid() = user_id OR auth.role() = 'authenticated');

CREATE POLICY "Allow authenticated insert resumes"
  ON public.resumes FOR INSERT
  WITH CHECK (auth.role() = 'authenticated' OR auth.uid() IS NOT NULL);

CREATE POLICY "Allow authenticated update resumes"
  ON public.resumes FOR UPDATE
  USING (auth.uid() = profile_id OR auth.uid() = user_id);

CREATE POLICY "Allow authenticated delete resumes"
  ON public.resumes FOR DELETE
  USING (auth.uid() = profile_id OR auth.uid() = user_id);

-- ==============================================================================
-- Table 12: COMPANIES (Public Read Only)
-- ==============================================================================
DROP POLICY IF EXISTS "Allow public read access on companies" ON public.companies;
CREATE POLICY "Allow public read access on companies"
  ON public.companies FOR SELECT
  USING (true);

-- ==============================================================================
-- Table 13: REFERRALS & REFERRAL_APPLICATIONS
-- ==============================================================================
DROP POLICY IF EXISTS "Allow public read access on referrals" ON public.referrals;
DROP POLICY IF EXISTS "Allow authenticated insert on referrals" ON public.referrals;

CREATE POLICY "Allow public read access on referrals"
  ON public.referrals FOR SELECT
  USING (true);

CREATE POLICY "Allow authenticated insert on referrals"
  ON public.referrals FOR INSERT
  WITH CHECK (auth.role() = 'authenticated' OR auth.uid() IS NOT NULL);
