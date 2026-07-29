-- ============================================================
-- AARAMBH - ADD 'points' COLUMN TO 'profiles' TABLE
-- Copy and paste this script directly into Supabase SQL Editor
-- ============================================================

ALTER TABLE profiles 
ADD COLUMN IF NOT EXISTS points INT DEFAULT 0;

-- Optional: Update existing null values to 0
UPDATE profiles 
SET points = 0 
WHERE points IS NULL;
