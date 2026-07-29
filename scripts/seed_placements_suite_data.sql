-- ============================================================
-- AARAMBH - SEED DATA FOR PLACEMENTS SUITE
-- Copy and paste this script directly into Supabase SQL Editor
-- ============================================================

DO $$
DECLARE
  p_id uuid;
  c_google uuid := gen_random_uuid();
  c_msft uuid := gen_random_uuid();
  c_tcs uuid := gen_random_uuid();
  c_infy uuid := gen_random_uuid();
  c_acc uuid := gen_random_uuid();
BEGIN
  -- Get first existing profile ID
  SELECT id INTO p_id FROM profiles ORDER BY created_at ASC LIMIT 1;

  IF p_id IS NULL THEN
    p_id := gen_random_uuid();
    INSERT INTO profiles (id, full_name, roll_number, year, role)
    VALUES (p_id, 'Senior Vishnuite Alumna', '21B01A0501', 4, 'student');
  END IF;

  -- 1. Seed Recruiter Companies
  INSERT INTO placement_companies (id, name, logo_url, industry, role_title, ctc_lpa, min_cgpa, eligible_branches, eligible_years, application_deadline, apply_url, is_active)
  VALUES
  (
    c_google,
    'Google',
    'https://images.unsplash.com/photo-1573804633927-bfcbcd909acd?w=150',
    'Software & Cloud',
    'Software Development Engineer (SDE-1)',
    24.50,
    7.50,
    ARRAY['CSE', 'IT', 'ECE'],
    ARRAY[4],
    NOW() + INTERVAL '14 days',
    'https://careers.google.com',
    true
  ),
  (
    c_msft,
    'Microsoft',
    'https://images.unsplash.com/photo-1642132652859-3ef5a1048fd1?w=150',
    'Enterprise Tech & AI',
    'Software Engineer',
    18.00,
    7.00,
    ARRAY['CSE', 'IT', 'ECE', 'EEE'],
    ARRAY[4],
    NOW() + INTERVAL '10 days',
    'https://careers.microsoft.com',
    true
  ),
  (
    c_tcs,
    'TCS Digital',
    'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=150',
    'IT Services',
    'Systems Engineer - Digital Cadre',
    7.00,
    6.50,
    ARRAY['CSE', 'IT', 'ECE', 'EEE', 'MECH', 'CIVIL'],
    ARRAY[4],
    NOW() + INTERVAL '7 days',
    'https://nextstep.tcs.com',
    true
  ),
  (
    c_infy,
    'Infosys',
    'https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=150',
    'Consulting & IT Services',
    'Specialist Programmer (SP)',
    9.50,
    6.50,
    ARRAY['CSE', 'IT', 'ECE', 'EEE'],
    ARRAY[4],
    NOW() + INTERVAL '5 days',
    'https://infytq.onwingspan.com',
    true
  ),
  (
    c_acc,
    'Accenture',
    'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=150',
    'Technology Consulting',
    'Advanced Application Engineering Associate',
    6.50,
    6.00,
    ARRAY['CSE', 'IT', 'ECE', 'EEE', 'MECH', 'CIVIL'],
    ARRAY[4],
    NOW() + INTERVAL '12 days',
    'https://accenture.com/careers',
    true
  )
  ON CONFLICT (id) DO NOTHING;

  -- 2. Seed Placement Resources
  INSERT INTO placement_resources (title, category, company_name, file_url, uploaded_by)
  VALUES
  (
    'TCS Digital 2025 Advanced Coding Question Archive',
    'OA Pattern',
    'TCS Digital',
    'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
    p_id
  ),
  (
    'Top 50 DBMS & SQL Interview Questions with Solutions',
    'System Design',
    'All Companies',
    'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
    p_id
  ),
  (
    'Infosys Specialist Programmer HackWithInfy Preparation Roadmap',
    'Coding Roadmap',
    'Infosys',
    'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
    p_id
  );

  -- 3. Seed Referral Board Requests
  INSERT INTO placement_referrals (target_company, role_title, job_id, resume_url, note, status, student_id)
  VALUES
  (
    'Google',
    'Software Engineer 2025',
    'JOB-GGL-8821',
    'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
    'Senior Vishnuite, I have solved 350+ LeetCode problems and maintained 8.8 CGPA in CSE. Requesting referral for SDE-1.',
    'Open',
    p_id
  ),
  (
    'Microsoft',
    'Support Engineer - Cloud & AI',
    'JOB-MSFT-4412',
    'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
    'Qualified Microsoft Learn Student Ambassador with AWS Solutions Architect certification.',
    'Connected',
    p_id
  );

  -- 4. Seed Mock Interview Sessions
  INSERT INTO placement_mock_interviews (topic, scheduled_at, meeting_url, student_id, status)
  VALUES
  (
    'Data Structures & Algorithms Mock Round',
    NOW() + INTERVAL '2 days',
    'https://meet.google.com/abc-defg-hij',
    p_id,
    'Scheduled'
  ),
  (
    'DBMS SQL Live Coding & Resume Grill',
    NOW() + INTERVAL '4 days',
    'https://meet.google.com/xyz-uvwx-rst',
    p_id,
    'Scheduled'
  );

END $$;
