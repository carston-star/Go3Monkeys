-- ============================================================================
-- Migration 001: Initial Go3Monkeys Schema (Supabase Postgres)
-- ============================================================================
-- RLS STATUS: ENABLED ON EVERY TABLE (Required & Safe for Public GitHub Pages!)
-- Applied: 2026-12-29 (via supabase/schema.sql)
-- ============================================================================

CREATE TABLE IF NOT EXISTS public.teacher_profiles (
  user_id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  display_name text NOT NULL DEFAULT 'Ms. Lin',
  email text NOT NULL UNIQUE,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.classes (
  code text PRIMARY KEY,
  name text NOT NULL,
  program text NOT NULL DEFAULT 'BASIS · Simplified',
  is_active boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now()
);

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

GRANT USAGE ON SCHEMA public TO anon, authenticated;
GRANT SELECT ON public.classes TO anon;
GRANT SELECT ON public.quizzes TO anon;
GRANT INSERT ON public.students TO anon;
GRANT INSERT ON public.quiz_submissions TO anon;
GRANT INSERT ON public.public_visitors TO anon;

GRANT SELECT ON public.teacher_profiles TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.classes TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.students TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.quizzes TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.quiz_submissions TO authenticated;
GRANT SELECT, DELETE ON public.public_visitors TO authenticated;

ALTER TABLE public.teacher_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.classes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.students ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.quizzes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.quiz_submissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.public_visitors ENABLE ROW LEVEL SECURITY;

CREATE POLICY "teacher_profiles_self_select"
  ON public.teacher_profiles FOR SELECT
  TO authenticated
  USING (user_id = (SELECT auth.uid()));

CREATE POLICY "classes_anon_select_active"
  ON public.classes FOR SELECT
  TO anon
  USING (is_active = true);

CREATE POLICY "classes_teacher_all"
  ON public.classes FOR ALL
  TO authenticated
  USING ((SELECT public.is_go3_teacher()))
  WITH CHECK ((SELECT public.is_go3_teacher()));

CREATE POLICY "students_anon_insert"
  ON public.students FOR INSERT
  TO anon
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.classes c
      WHERE c.code = class_code AND c.is_active = true
    )
  );

CREATE POLICY "students_teacher_all"
  ON public.students FOR ALL
  TO authenticated
  USING ((SELECT public.is_go3_teacher()))
  WITH CHECK ((SELECT public.is_go3_teacher()));

CREATE POLICY "quizzes_anon_select_published"
  ON public.quizzes FOR SELECT
  TO anon
  USING (is_published = true);

CREATE POLICY "quizzes_teacher_all"
  ON public.quizzes FOR ALL
  TO authenticated
  USING ((SELECT public.is_go3_teacher()))
  WITH CHECK ((SELECT public.is_go3_teacher()));

CREATE POLICY "submissions_anon_insert"
  ON public.quiz_submissions FOR INSERT
  TO anon
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.classes c
      WHERE c.code = class_code AND c.is_active = true
    )
  );

CREATE POLICY "submissions_teacher_all"
  ON public.quiz_submissions FOR ALL
  TO authenticated
  USING ((SELECT public.is_go3_teacher()))
  WITH CHECK ((SELECT public.is_go3_teacher()));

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

INSERT INTO public.classes (code, name, program) VALUES
  ('BASIS-2026', 'BASIS Pflugerville Chinese (Simplified)', 'BASIS · Simplified'),
  ('TRAD-2026', 'Traditional Chinese Program', 'Traditional Program'),
  ('AP-2026', 'AP Chinese Language & Culture', 'Both Programs')
ON CONFLICT (code) DO NOTHING;
