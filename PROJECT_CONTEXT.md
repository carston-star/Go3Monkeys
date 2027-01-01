# Project Context — Go3Monkeys (Learn Chinese with Ms. Lin)

## Project Overview

**Go3Monkeys — Learn Chinese with Ms. Lin** is a joyful, Montessori- and Sharestart (`学思达`)-aligned K–12, AP, Weekend, and Adult Mandarin Chinese learning web/mobile app and offline-first Teacher Dashboard built for Ms. Lin (Taiwanese Mandarin teacher at BASIS Pflugerville, TX; Master's in Early Childhood Development, Montessori certified, AP Chinese certified).

Students can practice flashcards, Montessori Grammar Pyramids (`语法金字塔`), and randomized Monkey Quizzes with Mandarin-only neural TTS voices across Simplified (`简体`) and Traditional (`繁體`) scripts, collecting **⭐ Gold Stars (100%)** in their personal **Classroom Library**. Ms. Lin can manage classrooms, move students, build quizzes from her multi-sheet Excel (`.xlsx`) workbooks 100% offline, track grades with College Board **AP 1–5** bands, spot **Too Easy (100%)** and **Too Hard (<50%)** questions, organize her teaching materials, and install the app on a new school laptop each year without admin rights.

## Tech Stack & Live Infrastructure

- **Frontend:** Vanilla HTML5, CSS3, JavaScript — zero framework, zero build step, zero external CDN dependencies (100% offline-capable PWA via `manifest.json` + `sw.js`).
- **Hosting & Local Dev:**
  - **GitHub Repo (Public):** `https://github.com/carston-star/Go3Monkeys` (`main` branch)
  - **Live Website (GitHub Pages):** `https://carston-star.github.io/Go3Monkeys/` (auto-deploys on push to `main`)
  - **Docker Desktop (Local):** `http://localhost:8080` (`Dockerfile` + `docker-compose.yml` + `nginx.conf`; GHCR image `ghcr.io/carston-star/go3monkeys:latest`)
- **Cloud Backend (Standalone Supabase — Ms. Lin's Account):**
  - **Project Ref / URL:** `https://whjevkbfazfggfohhmqe.supabase.co`
  - **Auth:** Teacher Dashboard protected by Supabase Auth (`go3monkeys@gmail.com`) + `public.teacher_profiles`; Public Learners authenticated via Supabase Email 6-digit OTP + `public.public_users`; Classroom Students checked in via private typed Class Codes verified by `verify_class_code()` RPC + 30-day device pass.
  - **Applied Migrations:** `001`–`004` all applied live & verified with RLS ENABLED (see `docs/MIGRATIONS_RUN.md`). **Next free migration number: `005`.**
  - **`.env` File:** **Not required** (static client-only app using public URL + Publishable Key protected by Postgres RLS; `.env` is already in `.gitignore` if an admin script is added later).

## Repository Structure

| Path | Purpose |
| --- | --- |
| `index.html`, `styles.css`, `script.js` | 4-view SPA (Schoolhouse Entrance Gate, Landing Check-In, Student Classroom, Protected Teacher Dashboard) |
| `i18n.js` | 4-way script/language toggle (`EN + 简体`, `EN + 繁體`, `简体`, `繁體`) + Simplified→Traditional converter |
| `names.js` | Offline English→Chinese name generator (150+ curated names + phonetic fallback + custom overrides) |
| `xlsx-reader.js` | Zero-dependency offline `.xlsx` multi-sheet Excel parser for Ms. Lin's workbooks |
| `store.js` | LocalStorage persistence, starter decks/pyramids/quizzes, AP 1–5 scoring, CSV & JSON backup export |
| `supabase-client.js` | Offline-first Supabase REST + GoTrue Auth client (Teacher Auth, Public OTP Auth, offline sync queue) |
| `sw.js`, `manifest.json`, `icon.svg` | Network-first Service Worker & PWA install assets (currently `v56 · Dec 31`) |
| `curriculum-pack.js`, `curriculum-library.js` | Built-in Montessori/AP + Practical Adult + Taiwan Geo pack (34 decks, 21 pyramids, 28 quizzes) + extracted textbook library (105 decks, 105 quizzes) |
| `taiwan-map-data.js`, `taiwan-geo-quiz.js` | **Explore Taiwan** station: live Google Map + 85 offline study-abroad spots + 4-mode interactive Montessori SVG Taiwan Puzzle & 13-County Geography Challenge |
| `tools/build-curriculum-pack.js` | Local Node extractor that regenerates `curriculum-library.js` from Ms. Lin's local `materials/` Excel workbooks |
| `installer/` | Zero-admin Windows laptop installer (`Install-Go3Monkeys.bat` / `.ps1`) |
| `supabase/migrations/` | Numbered SQL migrations (`001`–`003`, newest = largest number) |
| `supabase/schema.sql` | Combined full schema snapshot for fresh installs |
| `docs/MIGRATIONS_RUN.md` | Newest-first log of applied SQL migrations |
| `docs/NEXT_SESSION.md` | Current progress, outstanding action items waiting on user, and To-Do backlog |
| `docs/user-guide/` | Full User Guide (`user-guide.md`) and 1-page Quick Reference Guide (`quick-reference.md`) |
| `materials/` *(gitignored)* | Ms. Lin's private teaching files (11,836 files / 63 GB — NEVER committed) |
| `AGENT_RULES.md`, `PROJECT_CONTEXT.md` | AI agent rules and this decision journal |

## Decision Journal

### 2026-12-30 — Classroom Declutter, CE Level-Up Mastery, Spiral Review & Year Quiz Pools (v35–v38)
- **What changed:**
  - **v35:** Added calm pause (`1.15s` door zoom + `1.1s` pause) between opening the Schoolhouse Gate and Ms. Lin's spoken greeting, switched student display names to first-name-only (keeping full names internally for Supabase/Gradebook), collapsed the Landing sign-in card once signed in, and added shared-device Student `🔒 Sign Out`.
  - **v36:** Made `简体` and `繁體` pure Chinese modes 100% English-free (including all Check-In tabs, buttons, placeholders via `data-i18n-placeholder`, and teacher badge).
  - **v37:** Expanded desktop/widescreen viewport utilization (`1680px` container, wider Landing stage, 6–8 column Classroom Library grid, and compact side-by-side Classroom controls).
  - **v38:** Decluttered the Classroom (removed the duplicate top-right mini cast dock, renamed Course Shelf cards by Subject — `All Topics`, `Everyday & Core`, `Radicals & Grammar`, `Culture & Stories`, `Fluency & AP` — keeping **Study Buddy Voice** strictly for who speaks/coaches). Added **🌱 CE Level-Up** (`+1` new harder question per Gold Star up to 10 in Year 1 / 12 in Years 2–4 & AP, powered by curated `CE_RESERVE_QUESTIONS` + unused cards from each lesson's 20–28 card Flashcard Deck), **🔁 Spiral Review** (mixes 2–3 prior-year review questions into Year 2–4 & AP quizzes, disabled on Year 1), and two Year-aware randomized Quiz Pools (**`⭐ Quiz: Completed Topics`** and **`🎲 Quiz: Across ALL Topics`**), both honoring Spiral Review on Year 2+.
  - **v39:** Added the **🏆 Master** icon goal to the Classroom Library hint, binder cards (`.binder-master` crown glow when CE Level-Up is maxed out), and progress bar (`⭐ Gold Stars · 🏆 Master`). Added **6 Practical Real-Life & Adult Survival Chinese Units** (76 cards, 36 core quiz Qs + 40 CE reserve Qs, and 3 practical Grammar Pyramids): *Everyday Places & Restrooms*, *Dining, Restaurants & Markets*, *Shopping, Prices & Currency*, *Transportation & Directions* (Year 1), plus *Jobs, Careers & Workplace* and *Activities, Errands & Hours* (Year 2). Bumped `SCHEMA_VERSION` to `4` in `store.js` for automatic browser merge.
  - **v42:** Moved **🗺️ Explore Taiwan** ahead of **🎯 Monkey Quizzes**, added the interactive 4-mode **Montessori Taiwan Geography Challenge** (`taiwan-geo-quiz.js` — 🌱 K–2 Wooden Shape Puzzle, 🏙️ Capital & 6 Major Cities + HSR corridor, 🗺️ All 13 Taiwan Counties including Penghu/Kinmen/Matsu, and 🏛️ Museums & Landmarks match, with both Drag-and-Drop and Tap-to-Place + Study Mode + 💡 Hint + Ms. Lin Mandarin audio), and added **2 Taiwan Geography & Museums Monkey Quizzes + Flashcard Decks** (`quiz-y1-taiwan-geo`, `quiz-y2-taiwan-landmarks`) + HSR Grammar Pyramid (`SCHEMA_VERSION = 5`).
  - **v43–v47:** Fixed Taipei City SVG z-order above New Taipei, moved `💡 Hint` / `👀 Study Map First` / `🔄 Reset` onto the Taiwan map card with a pulsing gold beacon ring, upgraded Matsu/Kinmen/Penghu offshore inset boxes into full spoiler-free drop zones, centered the Landing speech banner text, added a site-wide **Live Reading Tracker** tuned to Ms. Lin's pedagogical rule (Dock-Magnification on Schoolhouse Gate proverb and words/clauses `≤ 4` chars; moving underscore-only on longer phrases `> 4` chars), and made `🚪 Go to Classroom →` jump straight into the Classroom with zero double-flash.
  - **v48–v56:** Restyled the Classroom top bar, added Dashboard user KPI counters (**Classroom**, **Public**, **Unique**, **Daily**), clickable Category & Class breakdowns, **🌍 Learners Worldwide (Country & State)** chips, a 26-week **GitHub-Style Daily Usage Activity Heatmap**, a **Usage & Frequency by Unique User** table, the **3-State Student Lifecycle (`Active` | `📦 Former` | `🚫 Blocked`) + Duplicate-Name Unique Learner IDs (`G3M-XXXXXX`) + Country/State Check-In** backed by **Migration `004`** (applied & verified live `2026-12-31` with RLS ENABLED), a universal quiz auto-spoiler guard, 3-tier Flashcard Pinyin pronunciation cues, and 4 distinct Edge Standard Mandarin neural voices (`Ms. Lin=晓伊`, `Momo=云夏`, `Bobo=云希`, `Kiki=晓晓`) excluding regional dialects.
- **Why:** Eliminate duplicate cast controls in the Classroom, let mastery students keep growing inside every topic toward a clear **🏆 Master** badge, reinforce earlier Years' vocabulary across Years 2–4 & AP, and give learners visual character-by-character reading cues and practical real-life & Taiwan geography skills.
- **Verified:** Syntax checks (`node --check`) and Node runtime integrity check across `i18n.js`, `curriculum-pack.js`, `curriculum-library.js`, `store.js`, and `script.js`; rebuilt Docker (`localhost:8080`) and pushed to GitHub Pages.

### 2026-12-29 — Version Stamp, Global Teacher Signed-In Pill & Persistent Deck/Pyramid Progress (v30–v34)
- **What changed:**
  - **v30:** Added an always-visible, `pointer-events: none` bottom-right version pill (`v34 · Dec 29`, `#app-version-badge`, `translate="no"`) like Daedalus, and added the version-bump rule to `AGENT_RULES.md`.
  - **v31–v32:** Added a browser-local global header pill (`● Ms. Lin (Signed In) [Sign Out]`, visible ONLY on browsers where Ms. Lin signed in) and defined `--basis-blue` and `--chinese-red` in `:root` for crisp dark-navy contrast on the Sign Out button.
  - **v33–v34:** Added per-student persistent Flashcard & Grammar Pyramid progress (`go3monkeys_study_progress_v1`), green/gold color highlights + **`✅ ⭐` / `📘 3/6 ·` / `⬜`** completion badges across Deck, Pyramid, and Quiz dropdowns, a live deck progress pill, a **🎉 Deck Complete** bar (`Next Unfinished Deck →` + `🎯 Take Matching Quiz`), and varied non-repeating praise phrases on flashcard flips.
- **Why:** Make it effortless to confirm which live build is loaded, see when Ms. Lin is signed in on a browser, and track which flashcard decks and grammar pyramids a student has already completed.
- **Verified:** All JS passed `node --check`; Docker Desktop rebuilt (`http://localhost:8080`) and pushed to GitHub (`dd516e2`).

### 2026-12-29 — Automated Excel Extractor (131 Decks / 125 Quizzes), Library Search & 2-Chance Varied Quiz Feedback (v28–v29)
- **What changed:**
  - **v28:** Replaced repetitive single-phrase quiz cheers with 45 non-repeating Mandarin + English shuffle-bag phrases (14 praises, 12 "Almost / Try Again" nudges, 8 retry-success celebrations, 6 gentle reveals, 5 finish cheers) and added **2-chance Montessori self-correction** per question (keeping first-try answers for honest Too Hard/Too Easy teacher analytics).
  - **v29:** Built repeatable local extractor `tools/build-curriculum-pack.js` that parsed Ms. Lin's actual Excel workbooks (`中文真棒` Books 1–4 = 48 lessons, `M10_口語00_Review_All` = 22 lessons, `M8_學習包` = 26 units, `2023_生词` M3 = 9 sets) into `curriculum-library.js` (637 KB, dynamically merged in `store.js` so `localStorage` stays ~70 KB!). Wired **Study Year** + **All Years** + **Shelf** + **Library Search** (`#library-search-input`) across Classroom Library, Flashcards, Pyramids, and Quizzes.
- **Why:** Unlock Ms. Lin's real multi-year textbook vocabulary directly inside Go3Monkeys while keeping navigation fast, focused by Study Year, and enjoyable with varied spoken coaching.
- **Verified:** Node runtime integrity test confirmed **131 decks (2,716 flashcards)**, **17 pyramids**, **125 quizzes (933 questions)**, zero duplicate IDs, all `correctIndex` valid, and `localStorage` footprint of only 70 KB.

### 2026-12-29 — Curriculum Expansion Pack Across All 5 Levels & 4 Shelves (v27)
- **What changed:** Audited Ms. Lin's private `materials/` workbooks (`M3_Newsletter`, `中文真棒 Books 1–4`, `M8/M9/M10`, `口語初級 1–10`, `部首2_人體`, `000_語法_00_量詞`, `高年級_金字塔`, `WWW_joke_謎語`, and `文化专题_正式版`) and created `curriculum-pack.js`, expanding built-in training material from **6 → 26 Flashcard Decks (184 cards)**, **5 → 17 Montessori Grammar Pyramids**, and **5 → 20 Randomized Quizzes (93 questions)** (filling Year 3 & Year 4 gaps completely and expanding Year 1, Year 2, and AP Chinese). Added automatic `localStorage` upgrade merge (`SCHEMA_VERSION = 3`) in `store.js` and added `curriculum-pack.js` to `index.html`, `sw.js`, `Dockerfile`, and `installer/Install-Go3Monkeys.ps1`.
- **Why:** Give every Study Year (`Year 1`–`Year 4` + `AP`), every Character Shelf (`Momo`, `Bobo`, `Kiki`, `Ms. Lin`), and both kids and `ADULT-2027` learners rich, authentic classroom lessons out of the box without committing private files.
- **Verified:** Node runtime integrity test verified 26 decks (184 flashcards), 17 grammar pyramids, 20 quizzes (93 questions), zero duplicate IDs, all valid `correctIndex` bounds, and clean upgrade merge from v2 `localStorage`.

### 2026-12-29 — Public Email OTP Authenticator, Private Expiring Class Codes, User Guides & Numbered Migrations (v26)
- **What changed:**
  - Created numbered SQL migrations `001`–`003` in `supabase/migrations/` and `docs/MIGRATIONS_RUN.md` (newest first, matching Daedalus's conventions).
  - Applied **Migration 003**: added `public.public_users` (Email OTP verified learners + `last_checked_in_at`), `classes.expires_at` (optional 30-day class codes), and `verify_class_code()` RPC; revoked direct `anon` SELECT on `public.classes`.
  - Replaced public class dropdown with a typed Class Code field + 30-day device pass; hid all other student/demo names from Landing & Classroom Library (`#library-student-input` read-only).
  - Added **🌍 Public Learner (Email Verification)** 6-digit OTP flow and upgraded Ms. Lin's Dashboard with **Verified Public Users** (showing Last Checked In + Assign to Class) and **+30 Days / No Expiry / Pause** controls on Class Join Codes.
  - Added `AGENT_RULES.md`, `PROJECT_CONTEXT.md`, `docs/NEXT_SESSION.md`, `docs/user-guide/user-guide.md`, and `docs/user-guide/quick-reference.md`.
- **Why:** Prevent public visitors from entering arbitrary names or browsing class codes/student lists, verify real public email addresses with Last Checked In dates, and give Carston & Ms. Lin clean Daedalus-style guides and an easy-to-scan outstanding items tracker.
- **Verified:** Read-only live Supabase REST checks confirmed `classes` anon SELECT `401` blocked, `public_users` anon SELECT `401` blocked, `verify_class_code('ADULT-2027')` returned 1 row, and `verify_class_code('FAKE-9999')` returned `[]`; all JS passed `node --check`.

### 2026-12-29 — Full Teacher Dashboard Lock, Move Student Between Classes & Adult-2027 / Weekend Classes (v22–v25)
- **What changed:** Connected Ms. Lin's standalone Supabase project (`whjevkbfazfggfohhmqe`), added `WEEKEND-2026` and `ADULT-2027`, added inline **Move Class** (transfers both `students` and `quiz_submissions` so Gold Stars move with the student) and **Assign to Class** for visitors, and locked the entire `#dashboard-view` behind Ms. Lin's sign-in gate with a header `🔒 Sign Out` button.
- **Why:** Keep students and outside visitors out of grades, quiz answer keys, and teacher tools while keeping Ms. Lin's personal laptop unlocked offline when travelling.
- **Verified:** Live sign-in verified as `go3monkeys@gmail.com`; cross-device Gold Star sync verified between `carston-star.github.io` and `localhost:8080`.

### 2026-12-29 — Schoolhouse Entrance Gate, Multi-Voice Mandarin TTS, Montessori Library & Private Materials Sweep (v1–v21)
- **What changed:** Built full 4-view SPA with animated Chinese Schoolhouse Gate (`林老师中文学校`, 6 rotating proverbs with audio, door-open zoom transition), animated Ms. Lin + 3 Monkeys (Momo, Bobo, Kiki) with distinct Mandarin-only voices (Cantonese voices blocked on mobile), Study Year vs. Learner Pace tracks, Classroom Library wooden bookshelf with Gold Stars, randomized 10-question Numbers quiz, offline `.xlsx` multi-sheet workbook importer, Grammar Pyramid Builder, AP 1–5 Gradebook & Question Difficulty Analyzer, and zero-admin Windows installer. Audited 11,836 private files in `materials/`.
- **Why:** Deliver an engaging, classroom- and travel-ready Mandarin platform tailored to Ms. Lin's Montessori + Sharestart + AP pedagogy.
