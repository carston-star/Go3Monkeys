# Go3Monkeys — Learn Chinese with Ms. Lin

An elementary-school Mandarin Chinese learning app and offline classroom dashboard built for **Ms. Lin**.

## Features

- **Fun Elementary Landing Page & Animation**
  - Custom animated classroom scene featuring **Ms. Lin** (black-haired Taiwanese teacher with glasses) and **3 playful monkeys** (**Momo**, **Bobo**, and **Kiki**).
  - Click any character to hear Mandarin speech pronunciation and view Simplified Chinese, Pinyin, and English.
  - Interactive starter flashcards with star rewards.
- **3-Way Language & Script Toggle**
  - **`EN + 简体`** (Default): English interface with **Simplified Chinese** lessons (matches what students learn, and easy for English-speaking developers/parents to navigate).
  - **`简体`**: Full Simplified Chinese interface and lessons.
  - **`繁體`**: Bonus Traditional Chinese toggle.
- **Ms. Lin's Teacher Dashboard**
  - **Quiz Builder**: Create, edit, and launch multiple-choice Mandarin quizzes with audio pronunciation.
  - **Student Quiz Mode & Quick Paper Grade Entry**: Students can take quizzes on-screen, or Ms. Lin can log paper quiz answers directly.
  - **Gradebook & Question Difficulty Analytics**: Automatically flags questions that were **Too Easy** (100% right) or **Too Hard** (most students missed), shows the most commonly chosen wrong answer, and exports grades to CSV.
  - **Teaching Materials Organizer**: Organize lesson plans, vocabulary lists, worksheets, slides, and notes by Grade, Unit, Type, Tags, and Favorites.
- **100% Offline & New-Laptop Friendly**
  - Works completely offline with zero external dependencies (PWA Service Worker + local storage).
  - One-click **Backup / Restore (`.json`)** makes transferring all quizzes, grades, and materials to a new school laptop effortless.
  - Includes a zero-admin Windows installer in `installer/Install-Go3Monkeys.bat`.

## Quick Start

1. **Open directly (offline):** Double-click `index.html` in any modern browser (Edge, Chrome, Safari, Firefox).
2. **Run in Docker Desktop:**
   ```powershell
   docker compose up -d --build
   ```
   Then open **http://localhost:8080** (also enables full PWA desktop installation and offline Service Worker caching).
3. **Pull pre-built image from GitHub Container Registry:**
   ```powershell
   docker pull ghcr.io/carston-star/go3monkeys:latest
   docker run -d -p 8080:80 --name go3monkeys ghcr.io/carston-star/go3monkeys:latest
   ```
4. **Windows Laptop Installer (No Admin Rights Needed):** Run `installer/Install-Go3Monkeys.bat` on Windows to install into `%LOCALAPPDATA%\Go3Monkeys` and add Desktop & Start Menu shortcuts.

## Live Website (GitHub Pages)

- **Live URL:** https://carston-star.github.io/Go3Monkeys/
- **Repository:** https://github.com/carston-star/Go3Monkeys

## Yearly School Laptop Transfer Workflow

1. On the old laptop: open **Ms. Lin's Dashboard → Offline & Laptop Setup → Download Backup (.json)** and save the file to OneDrive or a USB drive.
2. On the new laptop: run `installer/Install-Go3Monkeys.bat`.
3. Open **Ms. Lin's Dashboard → Offline & Laptop Setup → Restore From Backup (.json)** and select your backup file.
