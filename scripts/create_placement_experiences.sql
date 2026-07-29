-- ============================================================
-- AARAMBH - CREATE TABLE 'placement_experiences'
-- Copy and paste this script directly into Supabase SQL Editor
-- ============================================================

CREATE TABLE IF NOT EXISTS placement_experiences (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  company_name TEXT NOT NULL,
  role TEXT NOT NULL,
  round_details TEXT NOT NULL,
  posted_by UUID REFERENCES profiles(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Disable RLS matching other tables during initial development
ALTER TABLE placement_experiences DISABLE ROW LEVEL SECURITY;

-- Grant permissions to public/authenticated roles
GRANT ALL ON TABLE placement_experiences TO postgres, anon, authenticated, service_role;
