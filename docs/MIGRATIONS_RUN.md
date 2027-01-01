# Migrations Run — Go3Monkeys

Tracks every numbered SQL migration in `supabase/migrations/` and when it was applied to Ms. Lin's live Supabase project (`whjevkbfazfggfohhmqe`). **Newest first — the largest number is always the most recent.**

- **Who updates it:** The AI agent adds a row (with `—`) whenever a new SQL migration is created, and records the date as soon as the user confirms it was run.
- **RLS Policy Rule:** Every table in `public` MUST have **Row-Level Security (RLS) ENABLED**.
- **Next free migration number:** **`005`**

| Migration | LIVE (`whjevkbfazfggfohhmqe`) | RLS Status | Note |
| --- | --- | --- | --- |
| [004_student_lifecycle_identity_and_geo.sql](../supabase/migrations/004_student_lifecycle_identity_and_geo.sql) | 2026-12-31 | **ENABLED** | Adds `learner_uid` (duplicate-name protection), `status` (`active` / `former` / `blocked`), `status_note`, `country` & `region` to `students` & `public_users`; creates `public.blocked_users` + `check_learner_access()` RPC & RLS block enforcement (verified live) |
| [003_public_auth_and_class_codes.sql](../supabase/migrations/003_public_auth_and_class_codes.sql) | 2026-12-29 | **ENABLED** | Verified `public_users` (Email OTP + `last_checked_in_at`), `classes.expires_at` (30-day codes), `verify_class_code()` RPC, revokes direct `anon` SELECT on `classes` (verified live) |
| [002_add_weekend_and_adult_classes.sql](../supabase/migrations/002_add_weekend_and_adult_classes.sql) | 2026-12-29 | **ENABLED** | Adds `WEEKEND-2026` (Weekend Class) and `ADULT-2027` (Adult Class) class codes (verified live) |
| [001_initial_schema.sql](../supabase/migrations/001_initial_schema.sql) | 2026-12-29 | **ENABLED** | Initial tables (`teacher_profiles`, `classes`, `students`, `quizzes`, `quiz_submissions`, `public_visitors`), `is_go3_teacher()` & `get_student_cloud_library()` RPCs, explicit grants & RLS policies (ran via `supabase/schema.sql`) |
