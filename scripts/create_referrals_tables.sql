-- Script to create referrals and referral_applications tables for Aarambh
CREATE TABLE IF NOT EXISTS public.referrals (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  company_name TEXT NOT NULL,
  role TEXT NOT NULL,
  job_type TEXT NOT NULL DEFAULT 'Full Time',
  internship_or_fulltime TEXT DEFAULT 'Full Time',
  location TEXT DEFAULT 'Pan India / Remote',
  package TEXT DEFAULT 'Best in Industry',
  description TEXT,
  eligibility TEXT DEFAULT 'Open for All Branches',
  application_link TEXT,
  contact_method TEXT DEFAULT 'In-App Application',
  contact_details TEXT,
  deadline TIMESTAMPTZ,
  vacancies INT DEFAULT 1,
  experience_required TEXT DEFAULT 'Freshers (0-1 yrs)',
  posted_by UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  status TEXT NOT NULL DEFAULT 'Open',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Table for candidate referral applications
CREATE TABLE IF NOT EXISTS public.referral_applications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  referral_id UUID NOT NULL REFERENCES public.referrals(id) ON DELETE CASCADE,
  profile_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  message TEXT,
  resume_id UUID REFERENCES public.resumes(id) ON DELETE SET NULL,
  status TEXT NOT NULL DEFAULT 'Applied',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT unique_referral_applicant UNIQUE (referral_id, profile_id)
);

-- Indexes
CREATE INDEX IF NOT EXISTS idx_referrals_status ON public.referrals(status);
CREATE INDEX IF NOT EXISTS idx_referrals_posted_by ON public.referrals(posted_by);
CREATE INDEX IF NOT EXISTS idx_referral_applications_referral ON public.referral_applications(referral_id);
CREATE INDEX IF NOT EXISTS idx_referral_applications_profile ON public.referral_applications(profile_id);
