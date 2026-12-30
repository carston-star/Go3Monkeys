-- ============================================================================
-- Go3Monkeys Incremental Migration:
--   1. Verified Public Users Authenticator (Email OTP + Last Checked In date)
--   2. Private Class Join Codes (Hidden list + Optional 30-day Expiration)
-- ============================================================================
-- RLS STATUS: KEEP RLS ENABLED ON EVERY TABLE!
-- Safe to run on your existing live Supabase project (idempotent).
-- ============================================================================

-- 1. Add optional expiration timestamp to classes (NULL = never expires; e.g. 30-day code!)
ALTER TABLE public.classes
  ADD COLUMN IF NOT EXISTS expires_at timestamptz;

-- 2. Verified Public Users table (backed by Supabase Email OTP Auth!)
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

-- 3. Privacy-safe Class Code verification RPC (validates ONE typed code without exposing the class list!)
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

-- 4. Lock down public class-code listing (strangers can no longer scrape /rest/v1/classes)
REVOKE SELECT ON public.classes FROM anon;
DROP POLICY IF EXISTS "classes_anon_select_active" ON public.classes;

-- 5. Enforce class code expiration on student check-ins & quiz submissions
DROP POLICY IF EXISTS "students_anon_insert" ON public.students;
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

DROP POLICY IF EXISTS "submissions_anon_insert" ON public.quiz_submissions;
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

-- 6. Explicit API grants + RLS ENABLED on public.public_users
GRANT SELECT, INSERT, UPDATE, DELETE ON public.public_users TO authenticated;
ALTER TABLE public.public_users ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "public_users_self_select" ON public.public_users;
CREATE POLICY "public_users_self_select"
  ON public.public_users FOR SELECT
  TO authenticated
  USING (user_id = (SELECT auth.uid()));

DROP POLICY IF EXISTS "public_users_self_insert" ON public.public_users;
CREATE POLICY "public_users_self_insert"
  ON public.public_users FOR INSERT
  TO authenticated
  WITH CHECK (user_id = (SELECT auth.uid()));

DROP POLICY IF EXISTS "public_users_self_update" ON public.public_users;
CREATE POLICY "public_users_self_update"
  ON public.public_users FOR UPDATE
  TO authenticated
  USING (user_id = (SELECT auth.uid()))
  WITH CHECK (user_id = (SELECT auth.uid()));

DROP POLICY IF EXISTS "public_users_teacher_all" ON public.public_users;
CREATE POLICY "public_users_teacher_all"
  ON public.public_users FOR ALL
  TO authenticated
  USING ((SELECT public.is_go3_teacher()))
  WITH CHECK ((SELECT public.is_go3_teacher()));

-- Allow signed-in Public Learners to read published quizzes too
DROP POLICY IF EXISTS "quizzes_authenticated_select_published" ON public.quizzes;
CREATE POLICY "quizzes_authenticated_select_published"
  ON public.quizzes FOR SELECT
  TO authenticated
  USING (is_published = true);
