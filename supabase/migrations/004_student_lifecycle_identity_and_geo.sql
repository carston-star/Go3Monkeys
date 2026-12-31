-- ============================================================================
-- Migration 004: Student Lifecycle (Active / Former / Blocked), Unique Learner
--                IDs (Duplicate-Name Protection), & Worldwide Country/Region
-- ============================================================================
-- RLS STATUS: ENABLE / KEEP RLS ENABLED ON EVERY TABLE (including blocked_users!)
-- Run this in Supabase -> SQL Editor -> New Query -> Run
-- ============================================================================

-- 1. Add Unique Learner UID, Status Lifecycle, & Worldwide Geo columns to public.students
ALTER TABLE public.students
  ADD COLUMN IF NOT EXISTS learner_uid text NOT NULL DEFAULT '',
  ADD COLUMN IF NOT EXISTS status text NOT NULL DEFAULT 'active'
    CHECK (status IN ('active', 'former', 'blocked')),
  ADD COLUMN IF NOT EXISTS status_note text NOT NULL DEFAULT '',
  ADD COLUMN IF NOT EXISTS archived_at timestamptz,
  ADD COLUMN IF NOT EXISTS country text NOT NULL DEFAULT '',
  ADD COLUMN IF NOT EXISTS region text NOT NULL DEFAULT '';

-- Backfill deterministic learner_uid for any existing students rows so existing Gold Stars stay linked
UPDATE public.students
SET learner_uid = 'G3M-' || upper(substr(md5(class_code || '::' || lower(trim(english_name))), 1, 6))
WHERE learner_uid = '';

CREATE INDEX IF NOT EXISTS idx_students_learner_uid
  ON public.students (learner_uid);
CREATE INDEX IF NOT EXISTS idx_students_status
  ON public.students (status, class_code);
CREATE INDEX IF NOT EXISTS idx_students_geo
  ON public.students (country, region);

-- 2. Add learner_uid to public.quiz_submissions so duplicate names in the same class keep separate Gold Stars
ALTER TABLE public.quiz_submissions
  ADD COLUMN IF NOT EXISTS learner_uid text NOT NULL DEFAULT '';

UPDATE public.quiz_submissions
SET learner_uid = 'G3M-' || upper(substr(md5(class_code || '::' || lower(trim(student_name))), 1, 6))
WHERE learner_uid = '';

CREATE INDEX IF NOT EXISTS idx_submissions_learner_uid
  ON public.quiz_submissions (class_code, learner_uid);

-- 3. Add Status Lifecycle & Worldwide Geo columns to public.public_users
ALTER TABLE public.public_users
  ADD COLUMN IF NOT EXISTS status text NOT NULL DEFAULT 'active'
    CHECK (status IN ('active', 'former', 'blocked')),
  ADD COLUMN IF NOT EXISTS status_note text NOT NULL DEFAULT '',
  ADD COLUMN IF NOT EXISTS archived_at timestamptz,
  ADD COLUMN IF NOT EXISTS country text NOT NULL DEFAULT '',
  ADD COLUMN IF NOT EXISTS region text NOT NULL DEFAULT '';

CREATE INDEX IF NOT EXISTS idx_public_users_status
  ON public.public_users (status, last_checked_in_at DESC);
CREATE INDEX IF NOT EXISTS idx_public_users_geo
  ON public.public_users (country, region);

-- 4. Server-enforced Blocklist table (Teacher-only read/write, checked via secure RPC & RLS!)
CREATE TABLE IF NOT EXISTS public.blocked_users (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text NOT NULL DEFAULT '',
  learner_uid text NOT NULL DEFAULT '',
  student_name text NOT NULL DEFAULT '',
  class_code text NOT NULL DEFAULT '',
  reason text NOT NULL DEFAULT 'Removed by teacher',
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_blocked_users_email
  ON public.blocked_users (lower(email)) WHERE email <> '';
CREATE INDEX IF NOT EXISTS idx_blocked_users_uid
  ON public.blocked_users (upper(learner_uid)) WHERE learner_uid <> '';
CREATE INDEX IF NOT EXISTS idx_blocked_users_name
  ON public.blocked_users (lower(student_name)) WHERE student_name <> '';

GRANT SELECT, INSERT, UPDATE, DELETE ON public.blocked_users TO authenticated;
ALTER TABLE public.blocked_users ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "blocked_users_teacher_all" ON public.blocked_users;
CREATE POLICY "blocked_users_teacher_all"
  ON public.blocked_users FOR ALL
  TO authenticated
  USING ((SELECT public.is_go3_teacher()))
  WITH CHECK ((SELECT public.is_go3_teacher()));

-- 5. Secure block-check helper (returns true if email, learner_uid, or name+class is blocked)
CREATE OR REPLACE FUNCTION public.is_learner_blocked(
  p_email text DEFAULT '',
  p_learner_uid text DEFAULT '',
  p_student_name text DEFAULT '',
  p_class_code text DEFAULT ''
)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.blocked_users b
    WHERE
      (coalesce(trim(p_email), '') <> '' AND b.email <> '' AND lower(b.email) = lower(trim(p_email)))
      OR (coalesce(trim(p_learner_uid), '') <> '' AND b.learner_uid <> '' AND upper(b.learner_uid) = upper(trim(p_learner_uid)))
      OR (
        coalesce(trim(p_student_name), '') <> ''
        AND b.student_name <> ''
        AND lower(b.student_name) = lower(trim(p_student_name))
        AND (b.class_code = '' OR upper(b.class_code) = upper(coalesce(trim(p_class_code), '')))
      )
  );
$$;

REVOKE ALL ON FUNCTION public.is_learner_blocked(text, text, text, text) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.is_learner_blocked(text, text, text, text) TO anon, authenticated;

-- 6. Client-callable access check RPC (returns allowed + neutral reason without leaking blocklist rows!)
CREATE OR REPLACE FUNCTION public.check_learner_access(
  p_email text DEFAULT '',
  p_learner_uid text DEFAULT '',
  p_student_name text DEFAULT '',
  p_class_code text DEFAULT ''
)
RETURNS TABLE (
  allowed boolean,
  reason text
)
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
  SELECT
    NOT public.is_learner_blocked(p_email, p_learner_uid, p_student_name, p_class_code) AS allowed,
    CASE
      WHEN public.is_learner_blocked(p_email, p_learner_uid, p_student_name, p_class_code)
      THEN 'This account is not authorized to access Ms. Lin''s classroom. Please contact your teacher if you believe this is a mistake.'
      ELSE ''
    END AS reason;
$$;

REVOKE ALL ON FUNCTION public.check_learner_access(text, text, text, text) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.check_learner_access(text, text, text, text) TO anon, authenticated;

-- 7. Enforce blocklist directly in RLS on students & quiz_submissions & public_users!
DROP POLICY IF EXISTS "students_anon_insert" ON public.students;
CREATE POLICY "students_anon_insert"
  ON public.students FOR INSERT
  TO anon
  WITH CHECK (
    status = 'active'
    AND NOT public.is_learner_blocked('', learner_uid, english_name, class_code)
    AND EXISTS (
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
    NOT public.is_learner_blocked('', learner_uid, student_name, class_code)
    AND EXISTS (
      SELECT 1 FROM public.classes c
      WHERE c.code = class_code
        AND c.is_active = true
        AND (c.expires_at IS NULL OR c.expires_at > now())
    )
  );

-- Prevent blocked public users from self-inserting or resetting their own status back to active!
DROP POLICY IF EXISTS "public_users_self_insert" ON public.public_users;
CREATE POLICY "public_users_self_insert"
  ON public.public_users FOR INSERT
  TO authenticated
  WITH CHECK (
    user_id = (SELECT auth.uid())
    AND status = 'active'
    AND NOT public.is_learner_blocked(email, '', display_name, '')
  );

DROP POLICY IF EXISTS "public_users_self_update" ON public.public_users;
CREATE POLICY "public_users_self_update"
  ON public.public_users FOR UPDATE
  TO authenticated
  USING (
    user_id = (SELECT auth.uid())
    AND status <> 'blocked'
    AND NOT public.is_learner_blocked(email, '', display_name, '')
  )
  WITH CHECK (
    user_id = (SELECT auth.uid())
    AND status IN ('active', 'former')
    AND NOT public.is_learner_blocked(email, '', display_name, '')
  );

-- 8. Upgrade get_student_cloud_library RPC to support learner_uid disambiguation (backwards-compatible!)
CREATE OR REPLACE FUNCTION public.get_student_cloud_library(
  p_class_code text,
  p_student_name text,
  p_learner_uid text DEFAULT NULL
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
        WHERE s.class_code = upper(trim(p_class_code))
          AND (
            (coalesce(trim(p_learner_uid), '') <> '' AND s.learner_uid = upper(trim(p_learner_uid)))
            OR (coalesce(trim(p_learner_uid), '') = '' AND lower(s.english_name) = lower(trim(p_student_name)))
          )
          AND s.chinese_name <> ''
        ORDER BY s.last_seen_at DESC
        LIMIT 1
      ),
      ''
    ) AS latest_chinese_name
  FROM public.quiz_submissions qs
  WHERE qs.class_code = upper(trim(p_class_code))
    AND (
      (coalesce(trim(p_learner_uid), '') <> '' AND qs.learner_uid = upper(trim(p_learner_uid)))
      OR (coalesce(trim(p_learner_uid), '') = '' AND lower(qs.student_name) = lower(trim(p_student_name)))
    )
  GROUP BY qs.quiz_id;
$$;

REVOKE ALL ON FUNCTION public.get_student_cloud_library(text, text, text) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.get_student_cloud_library(text, text, text) TO anon, authenticated;
