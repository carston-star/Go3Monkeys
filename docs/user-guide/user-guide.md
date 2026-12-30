# Go3Monkeys User Guide

*Learn Chinese with Ms. Lin — Complete Guide for Students, Parents, Public Learners & Ms. Lin*

---

## Part 1: Getting Started (Students, Parents & Public Learners)

### 1. Opening the Schoolhouse Gate
When you open **Go3Monkeys** (`https://carston-star.github.io/Go3Monkeys/` or local `http://localhost:8080`), you arrive at **Ms. Lin's Chinese Schoolhouse (`林老师中文学校`)**:
- **Chinese Proverb on Learning:** Tap **`🔊`** to hear Ms. Lin read the proverb aloud in Mandarin, or **`↻`** to cycle through 6 classical proverbs.
- **Language & Script Toggle (Top Right):**
  - **`EN + 简体`** — English menus + Simplified Chinese (default for BASIS Pflugerville).
  - **`EN + 繁體`** — English menus + Traditional Chinese.
  - **`简体`** — Pure Simplified Chinese immersion (no English shown).
  - **`繁體`** — Pure Traditional Chinese immersion (no English shown).
- Tap **`🚪 Enter · 请进`** (or **`🔊`** beside it to hear *"Qǐng jìn"*) to open the schoolhouse doors, zoom into the courtyard, and hear Ms. Lin's spoken greeting automatically.

### 2. Checking In — Two Ways to Enter

#### Option A: Class Student (BASIS, Weekend, Adult, Traditional, AP)
1. Stay on the **`🎒 Class Student (Class Code)`** tab.
2. Enter **Your Name** (e.g., `Maya` or `Carston Buehler`), an optional **Chinese Name** (or let Go3Monkeys create one for you), and the **Class Code** Ms. Lin gave your class (for example `BASIS-2026`, `WEEKEND-2026`, `ADULT-2027`, `K2027`, etc.).
3. Click **`Meet Ms. Lin & Go to Class! 🚪✨`**.
4. **30-Day Device Pass & Privacy:** Once verified, your device remembers **only your own previous login** for 30 days as a 1-tap **`Your previous login:`** chip. Other students' names are never shown. Click **`× Forget`** on a shared computer to clear your saved chip.

#### Option B: Public Learner (Email Verification)
If you are visiting from outside Ms. Lin's classrooms (no Class Code):
1. Click the **`🌍 Public Learner (Email Verification)`** tab.
2. Enter **Your Name**, optional **Chinese Name**, and a valid **Email Address**, then click **`Send 6-Digit Code ✉️`**.
3. Check your email (and Spam folder just in case) for the **6-digit verification code**, type it into the box on the page, and click **`Verify & Enter Classroom ✨`**.
4. Your device remembers your verified sign-in so future visits check you in automatically and update your **Last Checked In** date. Click **`Sign Out`** anytime on a shared computer.

### 3. Exploring Ms. Lin's Classroom
After Ms. Lin greets you aloud by name, the classroom doors open to your personalized workspace:
- **Student Nameplate & Cast Bar:** Tap **`🔊 Hear My Name`** to hear your Chinese name, or tap **Ms. Lin**, **Momo (`一`)**, **Bobo (`二`)**, or **Kiki (`三`)** for encouraging Mandarin phrases.
- **4 Course Shelves:** Filter modules by **All Courses**, **Momo · Everyday**, **Bobo · Radicals**, **Kiki · Culture**, or **Ms. Lin · Fluency & AP**.
- **Study Year vs. Learner Pace (Curriculum ≠ Age):**
  - Pick your **Study Year** (`Year 1`–`Year 4` or `AP`) based on what you are learning.
  - Pick your **Learner Pace** (`K–2 Playful`, `3–5 Guided`, or `6–12 / AP Coach`) so an 8th-grade or Adult beginner can study Year 1 Foundations at a natural fluent pace while younger kids get slower, playful coaching.
- **Study Buddy Voice:** Choose **Momo** (energetic boy), **Bobo** (calm boy), **Kiki** (cheerful girl), or **Ms. Lin** (teacher voice) — all Mandarin-only neural voices.

### 4. The Four Montessori Work Stations
1. **📚 My Classroom Library:** Every module appears as an upright book binder on your wooden bookshelf. Earn **100%** on a quiz to put a **⭐ Gold Star** on that binder! Class students' Gold Stars sync automatically across PC, iPad, and phone whenever you sign in with the same Name + Class Code.
2. **🃏 Word Flashcards:** Tap a card to flip and reveal Pinyin, English meaning, and Montessori memory clues. Use the **Ms. Lin** or **Buddy** speaker buttons to hear clear Mandarin pronunciation.
3. **🔺 Grammar Pyramid (`语法金字塔`):** Tap **Reveal Next Step** to build a Chinese sentence step by step from a single word to a full sentence, with audio on every row.
4. **🎯 Monkey Quizzes:** Questions and answer choices shuffle randomly on every attempt. Completing a quiz updates your Classroom Library binder and sends your score to Ms. Lin's Gradebook (or queues it automatically if you're offline!).

---

## Part 2: Ms. Lin's Protected Teacher Dashboard

### 1. Signing In & Locking the Dashboard
The **entire Teacher Dashboard** is locked behind Ms. Lin's account so students and visitors cannot see grades, quiz answer keys, or teacher tools.
1. Click **`Ms. Lin's Dashboard`** in the top-right header.
2. Sign in with Ms. Lin's email and password (`go3monkeys@gmail.com`).
3. **Travelling Offline:** Once you sign in while online on your personal laptop, your dashboard stays unlocked offline while travelling.
4. **Shared Computers:** Always click **`🔒 Sign Out`** (top-right of the Dashboard header, visible on every tab) when stepping away from a shared classroom computer.

### 2. 📊 Overview Tab
- Shows live KPIs (**Active Quizzes**, **Student Submissions**, **Class Average**, **Teaching Materials**).
- **Question Difficulty Spotlight:** Automatically flags questions every student got right (**Too Easy · 100%**) and questions most students missed (**Too Hard · <50%**), showing the most common wrong answer so Ms. Lin knows exactly what to re-teach tomorrow.

### 3. ☁️ Cloud Roster & Sync Tab
- **Top Actions:**
  - **`↻ Refresh & Sync Grades`** — Pulls the latest check-ins, quiz scores, and verified public users from Supabase into your Gradebook and Difficulty Analyzer.
  - **`⬆ Publish Quizzes to Cloud`** — Pushes quizzes you built or imported from Excel out to all student devices.
- **🎒 Synced Class Student Roster:**
  - Filter by **All Classrooms** or a specific class (`BASIS-2026`, `WEEKEND-2026`, `ADULT-2027`, etc.).
  - Repeated check-ins are grouped neatly into one row per student (`×N` badge).
  - **Move Any Student Between Classes:** Pick the new class in the **Move Class** dropdown on that student's row and click **`Move`**. Both their roster history **and** their past quiz scores / Classroom Library Gold Stars transfer automatically to the new classroom!
- **🌍 Verified Public Users (Email Authenticated):**
  - Lists every public learner who verified their email via 6-digit OTP, showing **Email (`✅`)**, **Learner Name**, **Check-Ins (`×N`)**, **Last Checked In** date, and **Last Activity**.
  - **Assign to Class:** Choose a classroom from **Assign to Class** and click **`Add`** to enroll any verified public learner onto a class roster.
- **🏷️ Manage Class Join Codes:**
  - Class codes are private (students type their code rather than seeing a public dropdown).
  - Create new codes (e.g., `K2027` for Kindergarten 2027) with a **Code Duration** (`30 Days`, `90 Days`, `1 Year`, or `No Expiry`).
  - Use **`+30 Days`**, **`No Expiry`**, or **`Pause / Activate`** on any existing class code at any time.

### 4. ✏️ Quiz Builder & Offline Excel (`.xlsx`) Importer
- **Import Ms. Lin's Excel Workbooks (100% Offline):** Click **`Choose Excel File (.xlsx)...`** to load any multi-sheet spreadsheet (such as `M3_Newsletter`, `M8_筛选`, `中文真棒`, `Integrated`, `CP`). Choose one tab to build a **Flashcard Deck** or **Deck + 10-Question Quiz**, or click **`⚡ Import ALL Sheets With Vocab`** to convert an entire workbook at once.
- **Grammar Pyramid Builder:** Type 3–5 lines in `Chinese | Pinyin | English` format to add a custom expanding Montessori pyramid to any Character Shelf and Study Year.
- **Manual Quiz Editor:** Create, edit, or delete quizzes, assign Program (`BASIS · Simplified`, `Weekend Class`, `Adult Class`, `Traditional Program`, `Both Programs`), Study Year, and Unit, then click **Publish Quizzes to Cloud** in the Cloud tab so students receive them.

### 5. 📈 Grades & Analytics Tab
- **Question Difficulty Analyzer:** Filter by quiz and by difficulty (**All**, **Too Easy**, **Too Hard**, **Balanced**) to review exact class accuracy per question and the top distractor missed.
- **Student Gradebook (with AP 1–5):** Displays percentage alongside College Board **AP 1–5** score bands.
- **Quick Grade Entry:** Enter paper or whiteboard quiz answers so offline class tests feed the same analytics.
- **Export Grades (CSV):** Downloads a clean spreadsheet (with AP 1–5 scores) for school gradebooks.

### 6. 🗂️ Teaching Materials Organizer
- Catalog lesson plans, vocabulary lists, slides, worksheets, audio, and games by **Program**, **Study Year**, **Curriculum Series**, **Montessori 5-Stage Work Cycle**, **Unit**, and **Tags**.
- **Bulk Import Teaching Folder:** Select any local folder to index filenames, subfolders, and file types automatically into your searchable library.

### 7. 💾 Offline & Yearly New-Laptop Setup
- **Portable Backup (`.json`):** Click **`Download Backup (.json)`** to save all custom quizzes, grades, analytics, and materials into one file (keep a copy on OneDrive or USB).
- **New School Laptop Each Year:**
  1. Run `installer\Install-Go3Monkeys.bat` (zero admin rights required — installs to `%LOCALAPPDATA%\Go3Monkeys` with Desktop & Start Menu shortcuts).
  2. Open Go3Monkeys, sign into Ms. Lin's Dashboard, and click **`Restore From Backup (.json)`** (plus **`↻ Refresh & Sync Grades`** for cloud data).
- **Browser PWA Install:** Click **`Install App to Desktop`** (or Chrome/Edge's install icon in the address bar) to run Go3Monkeys as a standalone offline app on laptops, iPads, and phones.
