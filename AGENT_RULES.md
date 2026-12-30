# Go3Monkeys Agent Rules

These rules apply to any AI agent working on **Go3Monkeys — Learn Chinese with Ms. Lin**, whether supervised or unattended. The user is the sole reviewer and final approver of all changes. Modeled after the Daedalus project's workflow, scaled cleanly for Go3Monkeys.

## 1. Privacy, Secrets & Excluded Files

- **NEVER commit or stage `materials/`** — it holds Ms. Lin's 11,836+ private teaching files (~63 GB) and is strictly gitignored and dockerignored.
- **NEVER commit `.env` or any `service_role` / `sb_secret_` key.** Only Supabase's public Project URL and Publishable Key (`sb_publishable_...`) belong in frontend code (`supabase-client.js`), backed by Postgres Row-Level Security (RLS).
- **NEVER link Ms. Lin's Supabase project (`whjevkbfazfggfohhmqe`) to the developer's personal Supabase accounts.**

## 2. Numbered SQL Migrations & Mandatory RLS Rule

- Every SQL change gets its own sequential numbered file in `supabase/migrations/`:
  `001_...sql`, `002_...sql`, `003_...sql`, etc. **The largest number is always the most recent.**
- **Also keep `supabase/schema.sql` updated** as the clean combined fresh-install snapshot.
- **MANDATORY RLS REMINDER:** Whenever asking the user to paste or run ANY SQL in Supabase, **ALWAYS explicitly state whether RLS should be ENABLED or kept ENABLED** (and include explicit `GRANT`s + `ALTER TABLE ... ENABLE ROW LEVEL SECURITY` because *Grant API access automatically* is OFF on this project).
- **Never run migrations automatically** against live Supabase — the user runs each migration by hand in Supabase SQL Editor. The app must degrade gracefully before the migration runs.
- **Always update `docs/MIGRATIONS_RUN.md`** (newest first) whenever a new migration is created (marked `—` until run) and again as soon as the user confirms it was run.

## 3. Verification Standard — Raw Output & Read-Only Live DB

- Any claim that a feature, syntax check, or Supabase rule "works" must be backed by actual command output (`node --check`, read-only REST/RPC checks, etc.) — never a prose assumption.
- **Verification against live Supabase (`whjevkbfazfggfohhmqe`) must be READ-ONLY.** Never `INSERT`, `UPDATE`, or `DELETE` real rows during verification tests.

## 4. Static Offline-First Architecture & Cache Busting

- Keep Go3Monkeys **100% offline-capable with zero external CDN dependencies** so Ms. Lin can teach in class, while travelling, and on planes.
- **Whenever editing CSS or JS files:**
  1. Bump the `?v=N` query string in `index.html`, the bottom-right version badge (`#app-version-badge` + `APP_VERSION` in `script.js`), and matching `CACHE_NAME = "go3monkeys-offline-vN"` + asset URLs in `sw.js`.
  2. Run `node --check` on every modified `.js` file.
  3. Commit and push to `origin main` (triggers GitHub Pages + GHCR Docker image automatically).
  4. Rebuild the local Docker Desktop container (`docker compose up -d --build`) so `http://localhost:8080` matches GitHub Pages.
- **Pure Chinese Script Contract:** `简体` and `繁體` modes must display **zero English UI text**; `EN + 简体` and `EN + 繁體` provide bilingual English + Chinese.

## 5. Living Documentation & Handoffs

- **`PROJECT_CONTEXT.md`:** Record every meaningful architectural or feature change with a date, *what* changed, *why*, and how it was verified.
- **`docs/NEXT_SESSION.md`:** Keep the **"Waiting on You (Outstanding Items)"** checklist and **To-Do / Backlog** current so nothing gets lost in long chat scrolls.
- **`docs/user-guide/`:** Update `user-guide.md` and `quick-reference.md` whenever user-facing workflows change.

## 6. Task Scope & Stop-and-Wait Default

- Stay focused on the requested task; do not add unrequested refactors or third-party packages without asking first.
- After completing the task and reporting verification output, stop and wait for review.
