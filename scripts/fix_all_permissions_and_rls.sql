-- ==============================================================================
-- Consolidated Permissions & RLS Fix Script for Aarambh Project
-- Disables RLS, Grants Full Privileges to Anon & Authenticated roles on current tables,
-- and Sets Default Privileges for all Future Tables in schema public.
-- ==============================================================================

-- 1. Disable Row Level Security (RLS) on all current tables
ALTER TABLE IF EXISTS public.branches DISABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS public.subjects DISABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS public.profiles DISABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS public.doubts DISABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS public.doubt_answers DISABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS public.resources DISABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS public.clubs DISABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS public.club_members DISABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS public.notifications DISABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS public.companies DISABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS public.placement_experiences DISABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS public.placement_resources DISABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS public.resumes DISABLE ROW LEVEL SECURITY;

-- 2. Grant explicit SELECT, INSERT, UPDATE, DELETE permissions on ALL current tables
GRANT SELECT, INSERT, UPDATE, DELETE ON ALL TABLES IN SCHEMA public TO anon, authenticated;

-- 3. Grant USAGE, SELECT on ALL current sequences in schema public
GRANT USAGE, SELECT ON ALL SEQUENCES IN SCHEMA public TO anon, authenticated;

-- 4. Alter DEFAULT PRIVILEGES so that ANY future table created in public schema
--    automatically grants full access to anon and authenticated roles
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT SELECT, INSERT, UPDATE, DELETE ON TABLES TO anon, authenticated;
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT USAGE, SELECT ON SEQUENCES TO anon, authenticated;
