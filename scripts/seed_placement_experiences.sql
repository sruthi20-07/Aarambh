-- ============================================================
-- AARAMBH - SEED DATA FOR 'placement_experiences'
-- Copy and paste this script directly into Supabase SQL Editor
-- ============================================================

DO $$
DECLARE
  p_id uuid;
BEGIN
  -- Get first existing profile ID from profiles table
  SELECT id INTO p_id FROM profiles ORDER BY created_at ASC LIMIT 1;

  -- Fallback if profiles table is empty
  IF p_id IS NULL THEN
    p_id := gen_random_uuid();
    INSERT INTO profiles (id, full_name, roll_number, year, role)
    VALUES (p_id, 'Senior Vishnuite Alumna', '21B01A0501', 4, 'student');
  END IF;

  -- 1. TCS Digital (Systems Engineer)
  INSERT INTO placement_experiences (id, company_name, role, round_details, posted_by, created_at)
  VALUES (
    gen_random_uuid(),
    'TCS Digital',
    'Systems Engineer / Digital Cadre',
    'Round 1 (NQT Online Assessment): 100 mins test on Advanced Quantitative Aptitude, Verbal, Data Interpretation, and 2 Hands-on Coding Questions (1 String manipulation, 1 Graph/Tree DP problem).

Round 2 (Technical Interview): Interviewer asked deeply about DBMS indexing, B+ Trees vs Hash Indexing, OS Process vs Thread context switching, and asked me to write live SQL queries for finding 2nd highest salary with group by.

Round 3 (Managerial & HR): HR asked situational questions about team conflict resolution, willingness to relocate, and project architecture details from my 3rd year mini project.',
    p_id,
    NOW() - INTERVAL '3 days'
  );

  -- 2. Infosys (Specialist Programmer)
  INSERT INTO placement_experiences (id, company_name, role, round_details, posted_by, created_at)
  VALUES (
    gen_random_uuid(),
    'Infosys',
    'Specialist Programmer (SP)',
    'Round 1 (HackWithInfy / SP Coding Test): 3 algorithmic problems on Hackerrank (Problem 1: Greedy/Sorting, Problem 2: Dynamic Programming on Grid, Problem 3: Segment Tree / Graph shortest path). Solved 2.5 questions to get shortlisted for SP interview!

Round 2 (Technical Interview): 60 minutes intensive coding interview. Discussed my solutions from Round 1, followed by live coding on Google Docs: Reversing a Linked List in groups of K, and finding all anagrams in a string. Was asked core Java multithreading and garbage collection concepts.',
    p_id,
    NOW() - INTERVAL '5 days'
  );

  -- 3. Accenture (Advanced Application Engineering Associate)
  INSERT INTO placement_experiences (id, company_name, role, round_details, posted_by, created_at)
  VALUES (
    gen_random_uuid(),
    'Accenture',
    'Advanced Application Engineering Associate',
    'Round 1 (Cognitive & Technical Assessment): 90 mins test covering English Ability, Critical Reasoning, Abstract Reasoning, Common Applications & MS Office, Pseudo Code, and Networking fundamentals.

Round 2 (Coding Assessment): 45 mins - 2 questions on Array manipulation and String parsing. Easy to medium difficulty.

Round 3 (Communication Test): 20 mins automated AI voice assessment testing pronunciation, reading fluency, and listening comprehension.

Round 4 (HR Interview): 25 mins behavioral discussion on leadership experience in SVECW college clubs, handling project deadlines, and career goals in Cloud/DevOps.',
    p_id,
    NOW() - INTERVAL '7 days'
  );

  -- 4. Wipro (Turbo Cadre)
  INSERT INTO placement_experiences (id, company_name, role, round_details, posted_by, created_at)
  VALUES (
    gen_random_uuid(),
    'Wipro',
    'Turbo / Elite National Talent Hunt',
    'Round 1 (NLTH Online Test): Aptitude + Written English Essay + 2 Coding questions (Matrix rotation, Palindrome substring).

Round 2 (Technical + HR Combined): Interviewer reviewed my resume mini projects. Questions asked:
- Differences between REST API and SOAP
- Explain ACID properties in DBMS with real banking transaction example
- What is Deadlock prevention vs avoidance in OS?
- Write a C++/Java program to check if binary tree is a valid BST.',
    p_id,
    NOW() - INTERVAL '10 days'
  );

  -- 5. Cognizant (GenC Next)
  INSERT INTO placement_experiences (id, company_name, role, round_details, posted_by, created_at)
  VALUES (
    gen_random_uuid(),
    'Cognizant',
    'GenC Next Developer',
    'Round 1 (Skill Based Coding Test): 3 problems focusing on Data Structures (Stacks, Queues, Binary Trees) and Algorithm optimization.

Round 2 (Technical Discussion): 45 mins. Asked about OOPS concepts (Polymorphism, Abstraction vs Encapsulation), Git workflow (rebase vs merge), and live SQL query writing for JOINs and subqueries. Highly focused on practical project implementation!',
    p_id,
    NOW() - INTERVAL '12 days'
  );

END $$;
