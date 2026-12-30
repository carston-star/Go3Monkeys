-- ============================================================================
-- Migration 002: Add Weekend Class & Adult-2027 Class Codes
-- ============================================================================
-- RLS STATUS: KEEP RLS ENABLED ON public.classes (Data-only insert)
-- Applied: 2026-12-29
-- ============================================================================

INSERT INTO public.classes (code, name, program) VALUES
  ('WEEKEND-2026', 'Weekend Chinese School', 'Weekend Class'),
  ('ADULT-2027', 'Adult Chinese Class', 'Adult Class')
ON CONFLICT (code) DO NOTHING;
