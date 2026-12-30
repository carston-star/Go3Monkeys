-- ============================================================================
-- Go3Monkeys — Learn Chinese with Ms. Lin (Supabase Postgres Schema)
-- ============================================================================
-- RLS STATUS: ENABLED ON EVERY TABLE (Required & Safe for Public GitHub Pages!)
--
-- HOW TO RUN:
--   1. Open Ms. Lin's Go3Monkeys Supabase Dashboard -> SQL Editor -> New Query
--   2. Paste this entire file and click RUN.
--   3. Create Ms. Lin's Teacher user in Authentication -> Users -> Add User
--      (check "Auto Confirm User"), then run the 1-line INSERT at the very
--      bottom of this file with her email so she owns the Teacher Dashboard.
-- ============================================================================

-- 1. Teacher authorization table (prevents random authenticated users from becoming teachers)
CREATE TABLE IF NOT EXISTS public.teacher_profiles (
  user_id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  display_name text NOT NULL DEFAULT 'Ms. Lin',
  email text NOT NULL UNIQUE,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- 2. Classes & Class Join Codes (separates Ms. Lin's real classes from public visitors)
CREATE TABLE IF NOT EXISTS public.classes (
  code text PRIMARY KEY,
  name text NOT NULL,
  program text NOT NULL DEFAULT 'BASIS · Simplified',
  is_active boolean NOT NULL DEFAULT true,
  expires_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- 3. Student Check-Ins / Roster (English + Chinese Name + Preferences)
CREATE TABLE IF NOT EXISTS public.students (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  class_code text NOT NULL REFERENCES public.classes(code) ON DELETE CASCADE,
  english_name text NOT NULL CHECK (char_length(trim(english_name)) BETWEEN 1 AND 80),
  chinese_name text NOT NULL DEFAULT '',
  pinyin text NOT NULL DEFAULT '',
  study_year text NOT NULL DEFAULT 'Year 1 · Foundations',
  learner_pace text NOT NULL DEFAULT 'explorer',
  companion text NOT NULL DEFAULT 'monkey1',
  origin_host text NOT NULL DEFAULT '',
  created_at timestamptz NOT NULL DEFAULT now(),
  last_seen_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_students_class_name
  ON public.students (class_code, lower(english_name));
CREATE INDEX IF NOT EXISTS idx_students_last_seen
  ON public.students (last_seen_at DESC);

-- 4. Cloud-Synced Quizzes (Ms. Lin creates/publishes -> all devices get them!)
CREATE TABLE IF NOT EXISTS public.quizzes (
  id text PRIMARY KEY,
  title text NOT NULL,
  shelf text NOT NULL DEFAULT 'momo',
  program text NOT NULL DEFAULT 'BASIS · Simplified',
  study_year text NOT NULL DEFAULT 'Year 1 · Foundations',
  series text NOT NULL DEFAULT 'M1–M3 Early Foundations',
  unit text NOT NULL DEFAULT 'General',
  questions jsonb NOT NULL DEFAULT '[]'::jsonb,
  is_published boolean NOT NULL DEFAULT true,
  updated_at timestamptz NOT NULL DEFAULT now(),
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_quizzes_published ON public.quizzes (is_published, study_year);

-- 5. Quiz Submissions (Feeds Ms. Lin's Gradebook, AP 1-5 & Too Easy/Too Hard Analytics!)
CREATE TABLE IF NOT EXISTS public.quiz_submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  class_code text NOT NULL REFERENCES public.classes(code) ON DELETE CASCADE,
  quiz_id text NOT NULL,
  student_name text NOT NULL CHECK (char_length(trim(student_name)) BETWEEN 1 AND 80),
  chinese_name text NOT NULL DEFAULT '',
  companion text NOT NULL DEFAULT 'monkey1',
  answers jsonb NOT NULL DEFAULT '[]'::jsonb,
  score integer NOT NULL CHECK (score >= 0),
  total integer NOT NULL CHECK (total > 0),
  percent integer NOT NULL CHECK (percent BETWEEN 0 AND 100),
  ap_score integer NOT NULL CHECK (ap_score BETWEEN 1 AND 5),
  origin_host text NOT NULL DEFAULT '',
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_submissions_class_quiz
  ON public.quiz_submissions (class_code, quiz_id);
CREATE INDEX IF NOT EXISTS idx_submissions_class_student
  ON public.quiz_submissions (class_code, lower(student_name));
CREATE INDEX IF NOT EXISTS idx_submissions_created
  ON public.quiz_submissions (created_at DESC);

-- 6. Public Visitor Log (Legacy / Fallback visitor activity log)
CREATE TABLE IF NOT EXISTS public.public_visitors (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  visitor_name text NOT NULL DEFAULT 'Guest',
  chinese_name text NOT NULL DEFAULT '',
  lang_mode text NOT NULL DEFAULT 'en-hans',
  origin_host text NOT NULL DEFAULT '',
  action text NOT NULL DEFAULT 'check_in',
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_public_visitors_created
  ON public.public_visitors (created_at DESC);

-- 7. Verified Public Users (Authenticated via Supabase Email OTP + tracks Last Checked In date)
CREATE TABLE IF NOT EXISTS public.public_users (
  user_id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email text NOT NULL UNIQUE,
  display_name text NOT NULL CHECK (char_length(trim(display_name)) BETWEEN 1 AND 80),
  chinese_name text NOT NULL DEFAULT '',
  email_verified boolean NOT NULL DEFAULT true,
  check_in_count integer NOT NULL DEFAULT 1 CHECK (check_in_count >= 1),
  quizzes_completed integer NOT NULL DEFAULT 0 CHECK (quizzes_completed >= 0),
  last_action text NOT NULL DEFAULT 'verified_check_in',
  origin_host text NOT NULL DEFAULT '',
  created_at timestamptz NOT NULL DEFAULT now(),
  last_checked_in_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_public_users_last_checked_in
  ON public.public_users (last_checked_in_at DESC);

-- ============================================================================
-- HELPER FUNCTION FOR TEACHER AUTHORIZATION (Used in RLS Policies)
-- ============================================================================
CREATE OR REPLACE FUNCTION public.is_go3_teacher()
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.teacher_profiles tp
    WHERE tp.user_id = (SELECT auth.uid())
  );
$$;

REVOKE ALL ON FUNCTION public.is_go3_teacher() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.is_go3_teacher() TO authenticated;

-- ============================================================================
-- SCOPED STUDENT PROGRESS LOOKUP (Allows a student to load ONLY their own
-- Classroom Library Gold Stars across PC / iPad / Phone without exposing any
-- other student's name or grades!)
-- ============================================================================
CREATE OR REPLACE FUNCTION public.get_student_cloud_library(
  p_class_code text,
  p_student_name text
)
RETURNS TABLE (
  quiz_id text,
  best_percent integer,
  best_score integer,
  best_total integer,
  attempts bigint,
  latest_chinese_name text
)
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
  SELECT
    qs.quiz_id,
    MAX(qs.percent)::integer AS best_percent,
    MAX(qs.score)::integer AS best_score,
    MAX(qs.total)::integer AS best_total,
    COUNT(*)::bigint AS attempts,
    COALESCE(
      (
        SELECT s.chinese_name
        FROM public.students s
        WHERE s.class_code = p_class_code
          AND lower(s.english_name) = lower(trim(p_student_name))
          AND s.chinese_name <> ''
        ORDER BY s.last_seen_at DESC
        LIMIT 1
      ),
      ''
    ) AS latest_chinese_name
  FROM public.quiz_submissions qs
  WHERE qs.class_code = p_class_code
    AND lower(qs.student_name) = lower(trim(p_student_name))
  GROUP BY qs.quiz_id;
$$;

REVOKE ALL ON FUNCTION public.get_student_cloud_library(text, text) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.get_student_cloud_library(text, text) TO anon, authenticated;

-- Privacy-safe Class Code verifier (validates ONE typed code without listing all active classes)
CREATE OR REPLACE FUNCTION public.verify_class_code(p_code text)
RETURNS TABLE (
  code text,
  name text,
  program text,
  expires_at timestamptz
)
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
  SELECT c.code, c.name, c.program, c.expires_at
  FROM public.classes c
  WHERE c.code = upper(trim(p_code))
    AND c.is_active = true
    AND (c.expires_at IS NULL OR c.expires_at > now())
  LIMIT 1;
$$;

REVOKE ALL ON FUNCTION public.verify_class_code(text) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.verify_class_code(text) TO anon, authenticated;

-- ============================================================================
-- EXPLICIT API GRANTS (Required because "Grant API access automatically" is OFF)
-- ============================================================================
GRANT USAGE ON SCHEMA public TO anon, authenticated;

-- Public/Student (`anon`) gets least-privilege access ONLY (no direct class list SELECT!):
GRANT SELECT ON public.quizzes TO anon;
GRANT INSERT ON public.students TO anon;
GRANT INSERT ON public.quiz_submissions TO anon;
GRANT INSERT ON public.public_visitors TO anon;

-- Signed-in Users & Teacher (`authenticated`, scoped by RLS policies below):
GRANT SELECT ON public.teacher_profiles TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.classes TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.students TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.quizzes TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.quiz_submissions TO authenticated;
GRANT SELECT, DELETE ON public.public_visitors TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.public_users TO authenticated;

-- ============================================================================
-- ROW-LEVEL SECURITY (ENABLE RLS ON EVERY TABLE!)
-- ============================================================================
ALTER TABLE public.teacher_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.classes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.students ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.quizzes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.quiz_submissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.public_visitors ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.public_users ENABLE ROW LEVEL SECURITY;

-- teacher_profiles: teacher can see only their own profile row
CREATE POLICY "teacher_profiles_self_select"
  ON public.teacher_profiles FOR SELECT
  TO authenticated
  USING (user_id = (SELECT auth.uid()));

-- classes: teacher manages all classes; students verify ONE typed code via verify_class_code() RPC
CREATE POLICY "classes_teacher_all"
  ON public.classes FOR ALL
  TO authenticated
  USING ((SELECT public.is_go3_teacher()))
  WITH CHECK ((SELECT public.is_go3_teacher()));

-- students: anon can check in (INSERT only — cannot list other students!); teacher sees/manages all
CREATE POLICY "students_anon_insert"
  ON public.students FOR INSERT
  TO anon
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.classes c
      WHERE c.code = class_code
        AND c.is_active = true
        AND (c.expires_at IS NULL OR c.expires_at > now())
    )
  );

CREATE POLICY "students_teacher_all"
  ON public.students FOR ALL
  TO authenticated
  USING ((SELECT public.is_go3_teacher()))
  WITH CHECK ((SELECT public.is_go3_teacher()));

-- quizzes: anon & authenticated can read published quizzes; teacher manages all quizzes
CREATE POLICY "quizzes_anon_select_published"
  ON public.quizzes FOR SELECT
  TO anon
  USING (is_published = true);

CREATE POLICY "quizzes_authenticated_select_published"
  ON public.quizzes FOR SELECT
  TO authenticated
  USING (is_published = true);

CREATE POLICY "quizzes_teacher_all"
  ON public.quizzes FOR ALL
  TO authenticated
  USING ((SELECT public.is_go3_teacher()))
  WITH CHECK ((SELECT public.is_go3_teacher()));

-- quiz_submissions: anon can submit scores for active, non-expired classes (INSERT only)
CREATE POLICY "submissions_anon_insert"
  ON public.quiz_submissions FOR INSERT
  TO anon
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.classes c
      WHERE c.code = class_code
        AND c.is_active = true
        AND (c.expires_at IS NULL OR c.expires_at > now())
    )
  );

CREATE POLICY "submissions_teacher_all"
  ON public.quiz_submissions FOR ALL
  TO authenticated
  USING ((SELECT public.is_go3_teacher()))
  WITH CHECK ((SELECT public.is_go3_teacher()));

-- public_visitors: teacher can view/clean up legacy visitor logs
CREATE POLICY "visitors_anon_insert"
  ON public.public_visitors FOR INSERT
  TO anon
  WITH CHECK (char_length(trim(visitor_name)) BETWEEN 1 AND 80);

CREATE POLICY "visitors_teacher_select"
  ON public.public_visitors FOR SELECT
  TO authenticated
  USING ((SELECT public.is_go3_teacher()));

CREATE POLICY "visitors_teacher_delete"
  ON public.public_visitors FOR DELETE
  TO authenticated
  USING ((SELECT public.is_go3_teacher()));

-- public_users: verified public learners can manage ONLY their own row; teacher sees/manages all
CREATE POLICY "public_users_self_select"
  ON public.public_users FOR SELECT
  TO authenticated
  USING (user_id = (SELECT auth.uid()));

CREATE POLICY "public_users_self_insert"
  ON public.public_users FOR INSERT
  TO authenticated
  WITH CHECK (user_id = (SELECT auth.uid()));

CREATE POLICY "public_users_self_update"
  ON public.public_users FOR UPDATE
  TO authenticated
  USING (user_id = (SELECT auth.uid()))
  WITH CHECK (user_id = (SELECT auth.uid()));

CREATE POLICY "public_users_teacher_all"
  ON public.public_users FOR ALL
  TO authenticated
  USING ((SELECT public.is_go3_teacher()))
  WITH CHECK ((SELECT public.is_go3_teacher()));

-- ============================================================================
-- STARTER CLASS CODES (Edit or add more anytime in Ms. Lin's Dashboard!)
-- ============================================================================
INSERT INTO public.classes (code, name, program) VALUES
  ('BASIS-2026', 'BASIS Pflugerville Chinese (Simplified)', 'BASIS · Simplified'),
  ('WEEKEND-2026', 'Weekend Chinese School', 'Weekend Class'),
  ('ADULT-2027', 'Adult Chinese Class', 'Adult Class'),
  ('TRAD-2026', 'Traditional Chinese Program', 'Traditional Program'),
  ('AP-2026', 'AP Chinese Language & Culture', 'Both Programs')
ON CONFLICT (code) DO NOTHING;

-- ============================================================================
-- FINAL STEP AFTER CREATING MS. LIN'S ACCOUNT IN AUTHENTICATION -> USERS:
-- Uncomment and run this 1 line with Ms. Lin's exact email address:
--
-- INSERT INTO public.teacher_profiles (user_id, display_name, email)
-- SELECT id, 'Ms. Lin', email FROM auth.users WHERE email = 'mslin@example.com'
-- ON CONFLICT (user_id) DO NOTHING;
-- ============================================================================
