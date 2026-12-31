# Go3Monkeys — Progress, Outstanding Items & To-Do List

A single, scroll-free status board so nothing gets missed between sessions. **Newest first.** Update as items are completed.

---

## 1. Waiting on You (Outstanding Setup Items)

Check these off whenever you have 5 minutes — none of them block Classroom Students or Ms. Lin's Dashboard right now, and you have **not** missed any `.env` step!

- [x] **Supabase Project & Teacher Account:** Created under `go3monkeys@gmail.com` (`whjevkbfazfggfohhmqe`), linked to `public.teacher_profiles`, and verified signing into Ms. Lin's Dashboard.
- [x] **SQL Migrations `001`–`003`:** All three applied live and verified with RLS ENABLED (see [MIGRATIONS_RUN.md](MIGRATIONS_RUN.md)).
- [ ] **Run SQL Migration `004` (`supabase/migrations/004_student_lifecycle_identity_and_geo.sql`) — KEEP RLS ENABLED:** Paste into Supabase → **SQL Editor → New Query → Run** to enable `learner_uid` (duplicate-name protection), `country`/`region` (Worldwide Reach), `status` (`active` / `former` / `blocked`), and the server-enforced `blocked_users` table & `check_learner_access()` RPC.
- [x] **`.env` File — NO ACTION NEEDED:** Go3Monkeys is a 100% static frontend app (no Node backend server). It only uses Supabase's public Project URL and Publishable Key (`sb_publishable_...`), which are safe in [supabase-client.js](../supabase-client.js) and protected by Postgres RLS. `.env` is already listed in `.gitignore` just in case we ever add a backend script later.
- [ ] **Supabase Email Templates (`{{ .Token }}`) — Needed for Public Learner 6-Digit Codes *(unlocks right after enabling Custom SMTP below)*:**
  1. Open Supabase → **Authentication → Email Templates** → edit **both `Confirm sign up`** (first-time users) **and `Magic link`** (returning users).
  2. Switch to **Source**, paste this snippet into both, and click **Save changes**:
     ```html
     <h2>Learn Chinese with Ms. Lin (Go3Monkeys)</h2>
     <p>Your 6-digit verification code is:</p>
     <p style="font-size:28px;font-weight:bold;letter-spacing:4px;">{{ .Token }}</p>
     <p>Enter this code on the Go3Monkeys page to verify your email and enter the classroom.</p>
     ```
- [ ] **Supabase Free Custom SMTP — Needed Before Public Users Can Verify Emails:**
  - *Why:* Supabase's default built-in mailer blocks non-team emails (`email_address_not_authorized`) and caps at 2/hr.
  - *Easiest free setup (Gmail App Password for `go3monkeys@gmail.com`):*
    1. Turn on **2-Step Verification** on `go3monkeys@gmail.com`, then generate a 16-char **App Password** at `myaccount.google.com/apppasswords`.
    2. In Supabase → **Project Settings → Authentication → SMTP Settings** → toggle **Enable Custom SMTP**:
       - Sender email: `go3monkeys@gmail.com` · Sender name: `Go3Monkeys - Ms. Lin`
       - Host: `smtp.gmail.com` · Port: `465` (or `587`)
       - Username: `go3monkeys@gmail.com` · Password: *(16-char App Password)*
  - *(Alternative: free **Resend** or **Brevo** SMTP.)*
- [ ] **End-to-End Test of Public Learner OTP:** After setting up the template + SMTP above, click **🌍 Public Learner (Email Verification)** on the Welcome page, send a 6-digit code to a non-team email, verify it, and check **Ms. Lin's Dashboard → ☁️ Cloud Roster & Sync → 🌍 Verified Public Users** to confirm **Email ✅** and **Last Checked In** appear.

---

## 2. Completed & Live (`v51 · Dec 31`)

- **Live Build:** **`v51 · Dec 31`**, live on GitHub Pages (`https://carston-star.github.io/Go3Monkeys/`), Docker Desktop (`http://localhost:8080`), and GHCR (`ghcr.io/carston-star/go3monkeys:latest`). Always-visible version pill in bottom-right corner.
- **Student Lifecycle, Duplicate-Name IDs, Worldwide Geo & GitHub Heatmap (`v49–v51`):** Ms. Lin's Dashboard now includes **Classroom / Public / Unique / Daily** KPI counters, **Category & 🌍 Worldwide (Country/State)** breakdowns, a 26-week **GitHub-Style Daily Usage Activity Heatmap**, a **Usage & Frequency by Unique User** table, **`Active` | `📦 Former` | `🚫 Blocked`** Roster tabs with **Re-Enroll / Block / Unblock / Delete**, unique **`G3M-XXXXXX`** Learner IDs for duplicate names, and timezone-assisted Country & State capture (backed by **Migration `004`**, RLS ENABLED).
- **Live Reading Tracker & Smooth Classroom Entry (`v46–v47`):** Centered the Landing speech banner, added a site-wide **Live Reading Tracker** following Ms. Lin's exact rule (full **Dock-Magnification Wave** on the Schoolhouse Gate proverb and short words/clauses of `≤ 4` characters like `你好` and the student's name; clean **moving underscore-only** on longer phrases `> 4` characters like `欢迎回到林老师的中文教室！`), and made `🚪 Go to Classroom →` jump straight into the Classroom for returning signed-in learners with zero double-flash.
- **🗺️ Explore Taiwan & Montessori Geography Challenge (`v40–v42`):** Positioned right before Monkey Quizzes; features the clean public **Taiwan Public Guide** Google My Map (`mid=11bamb9ECejmFQJzQkDv2gJcGjsEVPMc`, 4 public layers, owner bar hidden), an offline **85-Spot Mandarin Activity Guide** with Ms. Lin audio & directions, AND a 4-mode interactive **Montessori SVG Taiwan Geography Challenge** (`taiwan-geo-quiz.js`: 🌱 K–2 Shape Puzzle, 🏙️ Capital & 6 Major Cities, 🗺️ All 13 Counties, 🏛️ Museums & Landmarks — Drag-and-Drop + Tap-to-Place + Study Mode + 💡 Hint), paired with **2 Taiwan Geography & Museums Monkey Quizzes** (`139 Decks / 2,818 Cards`, `21 Pyramids`, `133 Quizzes / 981 Questions`).
- **Landing & Student Experience:**
  - Animated Chinese Schoolhouse Entrance Gate (`林老师中文学校`) with 6 rotating learning proverbs (with audio), door-open zoom transition, and a calm `1.1s` pause before Ms. Lin speaks.
  - Animated Ms. Lin (glasses, red/gold bow barrette, subtle purple hair highlight) + 3 Monkeys (Momo, Bobo, Kiki) with distinct Mandarin-only voices (Cantonese voices blocked on phones).
  - 4-way Language/Script toggle (`EN + 简体`, `EN + 繁體`, `简体`, `繁體`) with Chrome auto-translate protection (`translate="no"`) and **100% English-free** pure Chinese modes (all buttons, tabs, labels, badges, and input placeholders).
  - Privacy-first Check-In: **🎒 Class Student** (private typed Class Code verified via `verify_class_code()` RPC + 30-day device pass), **🌍 Public Learner** (Email + 6-digit OTP verification), first-name-only UI displays, collapsed Signed-In bar on Landing, and shared-device Student `🔒 Sign Out`.
  - **Decluttered Widescreen Classroom (`1680px`):** Distinct Subject Course Shelves (`All Topics`, `Everyday & Core`, `Radicals & Grammar`, `Culture & Stories`, `Fluency & AP`) separate from **Study Buddy Voice** (`Momo`, `Bobo`, `Kiki`, `Ms. Lin`).
  - **CE Level-Up → 🏆 Master Badge, Spiral Review & Quiz Pools (`v38–v39`):**
    - **🌱 CE Level-Up (`+1 Q per Gold Star` → `🏆 Master`):** Earning 100% unlocks +1 new harder question next attempt (up to **10 Qs** in Year 1, **12 Qs** in Years 2–4 & AP), culminating in the glowing **`🏆 Master`** icon on Classroom Library binders & progress counter!
    - **🔁 Spiral Review (`Include Prior Years`):** Default ON for Year 2–4 & AP (auto-disabled on Year 1); mixes 2–3 throwback review questions from earlier Years tagged `🔁 Year N Review`.
    - **Two Year-Aware Quiz Pools:** **`⭐ Quiz: Completed Topics`** and **`🎲 Quiz: Across ALL Topics`** (10–12 randomized questions per run, honoring Spiral Review on Year 2+).
  - **Practical Real-Life & Adult Survival Units (`v39`):** 6 dedicated real-world units (**Everyday Places & Restrooms**, **Dining, Restaurants & Markets**, **Shopping, Prices & Currency**, **Transportation & Directions**, **Jobs, Careers & Workplace**, **Activities, Errands & Hours**) + 3 practical Grammar Pyramids (`找地点与洗手间`, `点菜与买单`, `购物与付款`).
  - **My Classroom Library** wooden bookshelf with ⭐ Gold Stars & 🏆 Master icons synced across PC/iPad/phone, read-only learner lock, **Study Year + All Years** filter pills, and instant **Search** bar.
  - **Word Flashcards (137 Decks / 2,792 Cards)**, **Montessori Grammar Pyramids (`语法金字塔`, 20 Pyramids)**, and **Randomized Monkey Quizzes (131 Quizzes / 969 Questions)** spanning **Year 1–Year 4 + AP Chinese**, extracted directly from Ms. Lin's real `materials/` workbooks plus custom practical adult units.
  - **Completion Tracking & Montessori Quiz Flow:** Persistent per-student Deck & Pyramid progress with green/gold color highlights + **`✅ ⭐` / `📘 3/6 ·` / `⬜`** badges in every dropdown, **🎉 Deck Complete** bar (`Next Unfinished Deck →` + `🎯 Take Matching Quiz`), **45 varied non-repeating spoken/text phrases**, and **2-chance Montessori self-correction retries** (preserving first-try answers for honest teacher analytics).
- **Ms. Lin's Protected Teacher Dashboard:**
  - Entire Dashboard locked behind Ms. Lin's Supabase sign-in + browser-local **`● Ms. Lin (Signed In) [Sign Out]`** header pill (visible ONLY on browsers where Ms. Lin signed in; stays unlocked offline on her personal laptop).
  - **☁️ Cloud Roster & Sync:** Synced Class Student Roster (with per-class filter & 1-click **Move Class** transferring both roster + Gold Stars/grades), **Verified Public Users** (Email ✅ + Last Checked In + Assign to Class), and **Manage Class Join Codes** (`BASIS-2026`, `WEEKEND-2026`, `ADULT-2027`, `TRAD-2026`, `AP-2026`) with **30-day expiry / +30 Days / Pause** controls.
  - **✏️ Quiz Builder:** 100% offline `.xlsx` multi-sheet Excel importer (`Import ALL Sheets With Vocab`), custom Grammar Pyramid Builder, and Quiz CRUD.
  - **📈 Grades & Analytics:** College Board **AP 1–5** gradebook, CSV export, Quick Paper Grade Entry, and **Too Easy (100%) / Too Hard (<50%)** Question Difficulty Analyzer.
  - **🗂️ Teaching Materials & 💾 Offline Setup:** Montessori 5-Stage organizer, bulk folder scanner, portable `.json` backup/restore, and zero-admin Windows installer (`installer/Install-Go3Monkeys.bat`).
- **Documentation:** `AGENT_RULES.md`, `PROJECT_CONTEXT.md`, `docs/MIGRATIONS_RUN.md`, `docs/NEXT_SESSION.md`, `docs/user-guide/user-guide.md`, and `docs/user-guide/quick-reference.md`.

---

## 3. Upcoming To-Do / Feature Backlog (Pick What You Want Next!)

1. **In-App Guide Viewer Button (Like Daedalus):** Add a **📖 Guide / QRG** link in Ms. Lin's Dashboard (or top bar) so Ms. Lin and parents can open the User Guide & Quick Reference right inside Go3Monkeys — even offline.
2. **Auto-Import More Decks Directly from `materials/`:** Add a local script or more themed packs (e.g., `中文真棒` individual lessons 1–48, `口語初級` 11–23, `M3_美劳` craft vocab, or Taiwan Traditional textbooks) into Go3Monkeys.
3. **AP Chinese Practice Studio (Updated Rubric):** 3-minute prep / 3-minute Cultural Presentation timer (3 Ps: Products, Practices, Perspectives) + 4×40-second Q&A simulator based on Ms. Lin's `AP Prompt_1 AP classroom 表格2026.10.19.xlsx`.
4. **Measure Words (`量词`), Comic-Strip Story Builder & Riddles Corner:** Interactive modules drawn from Ms. Lin's 177 Measure Word PPTs, 547 Comic-Strip images, and Chinese riddles/jokes.
5. **K–12 Grade-Specific One-Time Class Codes (Optional):** Quick preset generator in Ms. Lin's Dashboard to spin up `K2027`, `G1-2027` … `G12-2027` with 30-day or semester expiry in one click.
6. **Future Languages / Dialects Bucket (Cantonese & Taiwanese Hokkien):** Optional Cantonese (`粤语` / `zh-HK`, built into browser TTS) and Taiwanese Hokkien (`台语` / `nan-TW`, via recorded clips from Ms. Lin, MoEDict audio, or cloud TTS).
