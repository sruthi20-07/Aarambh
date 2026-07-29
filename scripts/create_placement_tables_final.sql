-- SQL Script to Create All 3 Placement Suite Tables: resumes, placement_resources, placement_experiences

-- 1. Create resumes table
CREATE TABLE IF NOT EXISTS public.resumes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  profile_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
  file_name TEXT NOT NULL,
  title TEXT,
  file_url TEXT NOT NULL,
  file_size BIGINT DEFAULT 0,
  is_primary BOOLEAN DEFAULT false,
  is_default BOOLEAN DEFAULT false,
  version INT DEFAULT 1,
  uploaded_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. Create placement_resources table
CREATE TABLE IF NOT EXISTS public.placement_resources (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  description TEXT,
  category TEXT NOT NULL,
  resource_type TEXT DEFAULT 'PDF',
  company_id UUID REFERENCES public.companies(id) ON DELETE SET NULL,
  company_name TEXT,
  target_company TEXT,
  difficulty TEXT DEFAULT 'Medium',
  difficulty_level TEXT DEFAULT 'Medium',
  file_url TEXT,
  external_url TEXT,
  link_url TEXT,
  storage_path TEXT,
  subject TEXT,
  downloads INT DEFAULT 0,
  is_featured BOOLEAN DEFAULT false,
  uploaded_by UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. Create placement_experiences table
CREATE TABLE IF NOT EXISTS public.placement_experiences (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id UUID REFERENCES public.companies(id) ON DELETE SET NULL,
  company_name TEXT NOT NULL,
  role TEXT NOT NULL,
  role_title TEXT,
  ctc_lpa TEXT,
  package_ctc_lpa TEXT,
  job_type TEXT DEFAULT 'Full Time',
  offer_type TEXT DEFAULT 'On Campus',
  drive_type TEXT DEFAULT 'On Campus',
  interview_date TEXT,
  round_details TEXT NOT NULL,
  rounds_breakdown TEXT,
  questions_asked TEXT,
  difficulty_rating INT DEFAULT 3,
  preparation_tips TEXT,
  verdict TEXT DEFAULT 'Selected',
  outcome_verdict TEXT DEFAULT 'Selected',
  posted_by UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Grant select, insert, update, delete permissions to anon and authenticated
grant select, insert, update, delete on resumes, placement_resources, placement_experiences to anon, authenticated;
