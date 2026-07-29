-- ============================================================
-- AARAMBH - PLACEMENTS MODULE SUPABASE DATABASE SCHEMA
-- Copy and paste this script directly into Supabase SQL Editor
-- ============================================================

-- Enable UUID extension if not already enabled
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Trigger function to automatically update 'updated_at' column
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- ------------------------------------------------------------
-- 1. TABLE: companies
-- Stores campus recruiter companies, CTC, CGPA criteria, and drive details
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS companies (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  logo_url TEXT,
  website_url TEXT,
  industry TEXT,
  role_title TEXT NOT NULL,
  ctc_lpa NUMERIC(5,2) NOT NULL,
  min_cgpa NUMERIC(3,2) DEFAULT 6.00 NOT NULL,
  eligible_branches TEXT[] DEFAULT '{}'::TEXT[],
  eligible_years INT[] DEFAULT '{4}'::INT[],
  application_deadline TIMESTAMPTZ,
  apply_url TEXT,
  is_active BOOLEAN DEFAULT true NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- Trigger for companies.updated_at
DROP TRIGGER IF EXISTS set_companies_updated_at ON companies;
CREATE TRIGGER set_companies_updated_at
BEFORE UPDATE ON companies
FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Indexes for companies
CREATE INDEX IF NOT EXISTS idx_companies_is_active ON companies(is_active);
CREATE INDEX IF NOT EXISTS idx_companies_name ON companies(name);

-- ------------------------------------------------------------
-- 2. TABLE: placement_experiences
-- Verified interview round breakdowns and candidate experiences
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS placement_experiences (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  company_id UUID REFERENCES companies(id) ON DELETE SET NULL,
  company_name TEXT NOT NULL,
  role TEXT NOT NULL,
  round_details TEXT NOT NULL,
  difficulty_rating INT CHECK (difficulty_rating BETWEEN 1 AND 5) DEFAULT 3 NOT NULL,
  verdict TEXT CHECK (verdict IN ('Selected', 'Rejected', 'Waitlisted')) DEFAULT 'Selected' NOT NULL,
  posted_by UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  branch_id UUID REFERENCES branches(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- Trigger for placement_experiences.updated_at
DROP TRIGGER IF EXISTS set_placement_experiences_updated_at ON placement_experiences;
CREATE TRIGGER set_placement_experiences_updated_at
BEFORE UPDATE ON placement_experiences
FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Indexes for placement_experiences
CREATE INDEX IF NOT EXISTS idx_placement_experiences_company ON placement_experiences(company_id);
CREATE INDEX IF NOT EXISTS idx_placement_experiences_posted_by ON placement_experiences(posted_by);
CREATE INDEX IF NOT EXISTS idx_placement_experiences_branch ON placement_experiences(branch_id);

-- ------------------------------------------------------------
-- 3. TABLE: placement_resources
-- Placement preparation guides, OA question papers, & roadmaps
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS placement_resources (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  category TEXT CHECK (category IN ('OA Pattern', 'Coding Roadmap', 'Aptitude', 'System Design', 'HR Q&A', 'General')) NOT NULL,
  company_id UUID REFERENCES companies(id) ON DELETE SET NULL,
  company_name TEXT,
  file_url TEXT NOT NULL,
  uploaded_by UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  branch_id UUID REFERENCES branches(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- Trigger for placement_resources.updated_at
DROP TRIGGER IF EXISTS set_placement_resources_updated_at ON placement_resources;
CREATE TRIGGER set_placement_resources_updated_at
BEFORE UPDATE ON placement_resources
FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Indexes for placement_resources
CREATE INDEX IF NOT EXISTS idx_placement_resources_category ON placement_resources(category);
CREATE INDEX IF NOT EXISTS idx_placement_resources_company ON placement_resources(company_id);
CREATE INDEX IF NOT EXISTS idx_placement_resources_uploaded_by ON placement_resources(uploaded_by);

-- ------------------------------------------------------------
-- 4. TABLE: resumes
-- Student resume uploads and ATS templates
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS resumes (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  title TEXT DEFAULT 'My Resume' NOT NULL,
  file_url TEXT NOT NULL,
  is_primary BOOLEAN DEFAULT false NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- Trigger for resumes.updated_at
DROP TRIGGER IF EXISTS set_resumes_updated_at ON resumes;
CREATE TRIGGER set_resumes_updated_at
BEFORE UPDATE ON resumes
FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Indexes for resumes
CREATE INDEX IF NOT EXISTS idx_resumes_user_id ON resumes(user_id);

-- ------------------------------------------------------------
-- 5. TABLE: referrals
-- Alumni referral request board for student connections
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS referrals (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  student_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  target_company TEXT NOT NULL,
  company_id UUID REFERENCES companies(id) ON DELETE SET NULL,
  role_title TEXT NOT NULL,
  job_id TEXT,
  resume_url TEXT NOT NULL,
  note TEXT,
  status TEXT CHECK (status IN ('Open', 'Connected', 'Referred', 'Closed')) DEFAULT 'Open' NOT NULL,
  referred_by UUID REFERENCES profiles(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- Trigger for referrals.updated_at
DROP TRIGGER IF EXISTS set_referrals_updated_at ON referrals;
CREATE TRIGGER set_referrals_updated_at
BEFORE UPDATE ON referrals
FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Indexes for referrals
CREATE INDEX IF NOT EXISTS idx_referrals_student_id ON referrals(student_id);
CREATE INDEX IF NOT EXISTS idx_referrals_target_company ON referrals(target_company);
CREATE INDEX IF NOT EXISTS idx_referrals_status ON referrals(status);

-- ------------------------------------------------------------
-- 6. TABLE: mock_interviews
-- Scheduled 1-on-[#1] peer & mentor mock interview sessions
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS mock_interviews (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  student_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  interviewer_id UUID REFERENCES profiles(id) ON DELETE SET NULL,
  topic TEXT NOT NULL,
  scheduled_at TIMESTAMPTZ NOT NULL,
  meeting_url TEXT,
  feedback TEXT,
  status TEXT CHECK (status IN ('Scheduled', 'Completed', 'Cancelled')) DEFAULT 'Scheduled' NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- Trigger for mock_interviews.updated_at
DROP TRIGGER IF EXISTS set_mock_interviews_updated_at ON mock_interviews;
CREATE TRIGGER set_mock_interviews_updated_at
BEFORE UPDATE ON mock_interviews
FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Indexes for mock_interviews
CREATE INDEX IF NOT EXISTS idx_mock_interviews_student ON mock_interviews(student_id);
CREATE INDEX IF NOT EXISTS idx_mock_interviews_status ON mock_interviews(status);

-- ------------------------------------------------------------
-- DISABLE ROW LEVEL SECURITY (RLS) FOR DEVELOPMENT
-- ------------------------------------------------------------
ALTER TABLE companies DISABLE ROW LEVEL SECURITY;
ALTER TABLE placement_experiences DISABLE ROW LEVEL SECURITY;
ALTER TABLE placement_resources DISABLE ROW LEVEL SECURITY;
ALTER TABLE resumes DISABLE ROW LEVEL SECURITY;
ALTER TABLE referrals DISABLE ROW LEVEL SECURITY;
ALTER TABLE mock_interviews DISABLE ROW LEVEL SECURITY;

-- Grant full table permissions to all Supabase roles
GRANT ALL ON TABLE companies TO postgres, anon, authenticated, service_role;
GRANT ALL ON TABLE placement_experiences TO postgres, anon, authenticated, service_role;
GRANT ALL ON TABLE placement_resources TO postgres, anon, authenticated, service_role;
GRANT ALL ON TABLE resumes TO postgres, anon, authenticated, service_role;
GRANT ALL ON TABLE referrals TO postgres, anon, authenticated, service_role;
GRANT ALL ON TABLE mock_interviews TO postgres, anon, authenticated, service_role;
