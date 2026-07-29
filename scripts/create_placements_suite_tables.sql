-- ============================================================
-- AARAMBH - CREATE PLACEMENTS SUITE TABLES
-- Copy and paste this script directly into Supabase SQL Editor
-- ============================================================

-- 1. Visiting Recruiter Companies
CREATE TABLE IF NOT EXISTS placement_companies (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  logo_url TEXT,
  industry TEXT,
  role_title TEXT NOT NULL,
  ctc_lpa NUMERIC(4,2) NOT NULL,
  min_cgpa NUMERIC(3,2) DEFAULT 6.00,
  eligible_branches TEXT[],
  eligible_years INT[] DEFAULT '{4}',
  application_deadline TIMESTAMPTZ,
  apply_url TEXT,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. Interview Experiences
CREATE TABLE IF NOT EXISTS placement_experiences (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  company_id UUID REFERENCES placement_companies(id) ON DELETE SET NULL,
  company_name TEXT NOT NULL,
  role TEXT NOT NULL,
  round_details TEXT NOT NULL,
  difficulty_rating INT CHECK (difficulty_rating BETWEEN 1 AND 5) DEFAULT 3,
  verdict TEXT CHECK (verdict IN ('Selected', 'Rejected', 'Waitlisted')) DEFAULT 'Selected',
  posted_by UUID REFERENCES profiles(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. Placement Study Resources & OA Question Papers
CREATE TABLE IF NOT EXISTS placement_resources (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  category TEXT CHECK (category IN ('OA Pattern', 'Coding Roadmap', 'Aptitude', 'System Design', 'HR Q&A')) NOT NULL,
  company_name TEXT,
  file_url TEXT NOT NULL,
  uploaded_by UUID REFERENCES profiles(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. Alumni & Senior Referral Requests
CREATE TABLE IF NOT EXISTS placement_referrals (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  target_company TEXT NOT NULL,
  role_title TEXT NOT NULL,
  job_id TEXT,
  resume_url TEXT NOT NULL,
  note TEXT,
  status TEXT DEFAULT 'Open' CHECK (status IN ('Open', 'Connected', 'Referred')),
  student_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 5. Mock Interview Bookings
CREATE TABLE IF NOT EXISTS placement_mock_interviews (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  topic TEXT NOT NULL,
  scheduled_at TIMESTAMPTZ NOT NULL,
  meeting_url TEXT,
  student_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  interviewer_id UUID REFERENCES profiles(id) ON DELETE SET NULL,
  status TEXT DEFAULT 'Scheduled' CHECK (status IN ('Scheduled', 'Completed', 'Cancelled')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Disable RLS for smooth initial development
ALTER TABLE placement_companies DISABLE ROW LEVEL SECURITY;
ALTER TABLE placement_experiences DISABLE ROW LEVEL SECURITY;
ALTER TABLE placement_resources DISABLE ROW LEVEL SECURITY;
ALTER TABLE placement_referrals DISABLE ROW LEVEL SECURITY;
ALTER TABLE placement_mock_interviews DISABLE ROW LEVEL SECURITY;

-- Grant permissions to public/authenticated roles
GRANT ALL ON TABLE placement_companies TO postgres, anon, authenticated, service_role;
GRANT ALL ON TABLE placement_experiences TO postgres, anon, authenticated, service_role;
GRANT ALL ON TABLE placement_resources TO postgres, anon, authenticated, service_role;
GRANT ALL ON TABLE placement_referrals TO postgres, anon, authenticated, service_role;
GRANT ALL ON TABLE placement_mock_interviews TO postgres, anon, authenticated, service_role;
