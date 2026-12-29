// Go3Monkeys Offline Data Store & Question Difficulty Analytics Engine
// Persists all quizzes, student submissions, and teaching materials locally in the browser
// with full JSON Backup/Restore for yearly school laptop transfers and CSV Grade Export.

window.Go3Store = (function () {
  const STORAGE_KEY = "go3monkeys_app_data_v1";
  const SCHEMA_VERSION = 1;

  function createSeedData() {
    return {
      version: SCHEMA_VERSION,
      updatedAt: new Date().toISOString(),
      settings: {
        tooEasyThreshold: 100, // 100% correct = every student got it right
        tooHardThreshold: 49,  // < 50% correct = most students got it wrong
        minAttemptsForFlag: 2,
      },
      quizzes: [
        {
          id: "quiz-greetings-1",
          title: "Unit 1: Everyday Greetings (问候)",
          program: "BASIS · Simplified",
          grade: "Grade 1–2",
          unit: "Unit 1 · Greetings",
          createdAt: "2026-09-10T09:00:00.000Z",
          questions: [
            {
              id: "q-g1",
              prompt: "How do you say 'Hello' in Chinese?",
              hanzi: "你好",
              pinyin: "Nǐ hǎo",
              audioText: "你好",
              options: ["你好 (Nǐ hǎo)", "再见 (Zàijiàn)", "谢谢 (Xièxie)", "老师 (Lǎoshī)"],
              correctIndex: 0,
            },
            {
              id: "q-g2",
              prompt: "What does 谢谢 (Xièxie) mean?",
              hanzi: "谢谢",
              pinyin: "Xièxie",
              audioText: "谢谢",
              options: ["Goodbye", "Thank you", "Teacher", "Monkey"],
              correctIndex: 1,
            },
            {
              id: "q-g3",
              prompt: "Which phrase means 'You're welcome'?",
              hanzi: "不客气",
              pinyin: "Bú kèqi",
              audioText: "不客气",
              options: ["对不起 (Duìbuqǐ)", "没关系 (Méi guānxi)", "不客气 (Bú kèqi)", "请坐 (Qǐng zuò)"],
              correctIndex: 2,
            },
            {
              id: "q-g4",
              prompt: "How do you say 'Teacher' in Chinese?",
              hanzi: "老师",
              pinyin: "Lǎoshī",
              audioText: "老师",
              options: ["学生 (Xuésheng)", "朋友 (Péngyou)", "老师 (Lǎoshī)", "同学 (Tóngxué)"],
              correctIndex: 2,
            },
          ],
        },
        {
          id: "quiz-numbers-1",
          title: "Unit 2: Numbers 1–10 (数字)",
          program: "Both Programs",
          grade: "Grade K–1",
          unit: "Unit 2 · Numbers",
          createdAt: "2026-09-24T09:00:00.000Z",
          questions: [
            {
              id: "q-n1",
              prompt: "Which character is the number 3?",
              hanzi: "三",
              pinyin: "Sān",
              audioText: "三",
              options: ["一 (Yī)", "二 (Èr)", "三 (Sān)", "十 (Shí)"],
              correctIndex: 2,
            },
            {
              id: "q-n2",
              prompt: "What number is 七 (Qī)?",
              hanzi: "七",
              pinyin: "Qī",
              audioText: "七",
              options: ["4", "6", "7", "9"],
              correctIndex: 2,
            },
            {
              id: "q-n3",
              prompt: "How do you write 10 in Chinese?",
              hanzi: "十",
              pinyin: "Shí",
              audioText: "十",
              options: ["八 (Bā)", "九 (Jiǔ)", "十 (Shí)", "四 (Sì)"],
              correctIndex: 2,
            },
          ],
        },
      ],
      submissions: [
        // Sample class results showing a Too Easy question (q-g1: 100% right)
        // and a Too Hard question (q-g3: only 1/5 right) so Ms. Lin sees analytics immediately!
        {
          id: "sub-1",
          quizId: "quiz-greetings-1",
          studentName: "Maya L.",
          date: "2026-10-02T14:20:00.000Z",
          answers: [0, 1, 1, 2],
          score: 3,
          total: 4,
          percent: 75,
        },
        {
          id: "sub-2",
          quizId: "quiz-greetings-1",
          studentName: "Leo T.",
          date: "2026-10-02T14:22:00.000Z",
          answers: [0, 1, 0, 2],
          score: 3,
          total: 4,
          percent: 75,
        },
        {
          id: "sub-3",
          quizId: "quiz-greetings-1",
          studentName: "Sofia R.",
          date: "2026-10-02T14:25:00.000Z",
          answers: [0, 1, 2, 2],
          score: 4,
          total: 4,
          percent: 100,
        },
        {
          id: "sub-4",
          quizId: "quiz-greetings-1",
          studentName: "Noah K.",
          date: "2026-10-02T14:28:00.000Z",
          answers: [0, 0, 1, 2],
          score: 2,
          total: 4,
          percent: 50,
        },
        {
          id: "sub-5",
          quizId: "quiz-greetings-1",
          studentName: "Chloe W.",
          date: "2026-10-02T14:31:00.000Z",
          answers: [0, 1, 1, 0],
          score: 2,
          total: 4,
          percent: 50,
        },
        {
          id: "sub-6",
          quizId: "quiz-numbers-1",
          studentName: "Maya L.",
          date: "2026-10-09T15:00:00.000Z",
          answers: [2, 2, 2],
          score: 3,
          total: 3,
          percent: 100,
        },
        {
          id: "sub-7",
          quizId: "quiz-numbers-1",
          studentName: "Leo T.",
          date: "2026-10-09T15:05:00.000Z",
          answers: [2, 1, 2],
          score: 2,
          total: 3,
          percent: 67,
        },
        {
          id: "sub-8",
          quizId: "quiz-numbers-1",
          studentName: "Noah K.",
          date: "2026-10-09T15:09:00.000Z",
          answers: [2, 3, 2],
          score: 2,
          total: 3,
          percent: 67,
        },
      ],
      materials: [
        {
          id: "mat-1",
          title: "Greetings Song & Hand Motions (你好歌)",
          program: "BASIS · Simplified",
          grade: "Grade K–1",
          unit: "Unit 1 · Greetings",
          type: "Lesson Plan",
          tags: ["greetings", "warm-up", "song"],
          location: "Classroom Folder / Unit 1 / NiHao_Song.pdf",
          notes: "Start every Monday with the 3-monkey hello wave. Kids love bowing when saying 老师好!",
          favorite: true,
          createdAt: "2026-09-02T08:00:00.000Z",
        },
        {
          id: "mat-2",
          title: "Polite Words Flashcards (请, 谢谢, 不客气, 对不起)",
          program: "BASIS · Simplified",
          grade: "Grade 1–2",
          unit: "Unit 1 · Greetings",
          type: "Vocabulary List",
          tags: ["polite", "flashcards", "review"],
          location: "Printable PDF / Unit 1 / Polite_Cards.pdf",
          notes: "Review 不客气 vs 没关系 — students often confuse these two on quizzes!",
          favorite: true,
          createdAt: "2026-09-12T08:00:00.000Z",
        },
        {
          id: "mat-3",
          title: "Chinese Hand Counting 1–10 Visual Chart",
          program: "Both Programs",
          grade: "Grade K–1",
          unit: "Unit 2 · Numbers",
          type: "Worksheet",
          tags: ["numbers", "hands", "visual"],
          location: "Classroom Folder / Unit 2 / Hand_Numbers.pptx",
          notes: "Great for travel teaching too — needs zero props, just fingers!",
          favorite: false,
          createdAt: "2026-09-20T08:00:00.000Z",
        },
        {
          id: "mat-4",
          title: "Four Tones Rollercoaster Slides (声调)",
          program: "Traditional Program",
          grade: "All Grades",
          unit: "Unit 0 · Pinyin & Tones",
          type: "Slides",
          tags: ["pinyin", "tones", "pronunciation"],
          location: "OneDrive / Chinese Class / Tones_Rollercoaster.pptx",
          notes: "Use voice pitch + hand gestures for 1st, 2nd, 3rd, and 4th tone.",
          favorite: true,
          createdAt: "2026-08-29T08:00:00.000Z",
        },
      ],
    };
  }

  let data = load();

  function load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.quizzes)) {
          return parsed;
        }
      }
    } catch (_) {
      // Fallback to seed data
    }
    const seeded = createSeedData();
    save(seeded);
    return seeded;
  }

  function save(nextData) {
    data = nextData || data;
    data.updatedAt = new Date().toISOString();
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (_) {
      // Ignore quota errors
    }
  }

  function uid(prefix) {
    return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
  }

  function getData() {
    return data;
  }

  function getQuizzes() {
    return data.quizzes;
  }

  function getQuizById(id) {
    return data.quizzes.find((q) => q.id === id) || null;
  }

  function upsertQuiz(quiz) {
    const cleanQuiz = {
      id: quiz.id || uid("quiz"),
      title: quiz.title.trim(),
      program: (quiz.program || "BASIS · Simplified").trim(),
      grade: quiz.grade.trim() || "All Grades",
      unit: quiz.unit.trim() || "General",
      createdAt: quiz.createdAt || new Date().toISOString(),
      questions: quiz.questions.map((q) => ({
        id: q.id || uid("q"),
        prompt: q.prompt.trim(),
        hanzi: (q.hanzi || "").trim(),
        pinyin: (q.pinyin || "").trim(),
        audioText: (q.audioText || q.hanzi || "").trim(),
        options: q.options.map((opt) => opt.trim()),
        correctIndex: Number(q.correctIndex) || 0,
      })),
    };

    const idx = data.quizzes.findIndex((item) => item.id === cleanQuiz.id);
    if (idx >= 0) {
      data.quizzes[idx] = cleanQuiz;
    } else {
      data.quizzes.unshift(cleanQuiz);
    }
    save();
    return cleanQuiz;
  }

  function deleteQuiz(quizId) {
    data.quizzes = data.quizzes.filter((q) => q.id !== quizId);
    data.submissions = data.submissions.filter((s) => s.quizId !== quizId);
    save();
  }

  function addSubmission({ quizId, studentName, answers, companion }) {
    const quiz = getQuizById(quizId);
    if (!quiz) return null;

    let score = 0;
    quiz.questions.forEach((q, idx) => {
      if (answers[idx] === q.correctIndex) score += 1;
    });

    const total = quiz.questions.length;
    const percent = total > 0 ? Math.round((score / total) * 100) : 0;

    const submission = {
      id: uid("sub"),
      quizId,
      studentName: studentName.trim() || "Student",
      companion: companion || "monkey1",
      date: new Date().toISOString(),
      answers,
      score,
      total,
      percent,
    };

    data.submissions.unshift(submission);
    save();
    return submission;
  }

  function deleteSubmission(subId) {
    data.submissions = data.submissions.filter((s) => s.id !== subId);
    save();
  }

  function getSubmissions(quizId) {
    if (!quizId || quizId === "all") return data.submissions;
    return data.submissions.filter((s) => s.quizId === quizId);
  }

  // Analyze every question to flag:
  //   - "too-easy": 100% of students got it right (with >= minAttempts)
  //   - "too-hard": most students (< 50%) got it right (with >= minAttempts)
  //   - "balanced": healthy middle range
  //   - "insufficient": not enough attempts yet
  function getQuestionAnalytics(quizIdFilter = "all") {
    const settings = data.settings || {
      tooEasyThreshold: 100,
      tooHardThreshold: 49,
      minAttemptsForFlag: 2,
    };

    const quizzes =
      quizIdFilter && quizIdFilter !== "all"
        ? data.quizzes.filter((q) => q.id === quizIdFilter)
        : data.quizzes;

    const results = [];

    quizzes.forEach((quiz) => {
      const subs = data.submissions.filter((s) => s.quizId === quiz.id);

      quiz.questions.forEach((question, qIndex) => {
        let attempts = 0;
        let correctCount = 0;
        const wrongChoices = {};

        subs.forEach((sub) => {
          if (!Array.isArray(sub.answers) || sub.answers[qIndex] === undefined) return;
          attempts += 1;
          const picked = sub.answers[qIndex];
          if (picked === question.correctIndex) {
            correctCount += 1;
          } else {
            const label = question.options[picked] || `Option ${picked + 1}`;
            wrongChoices[label] = (wrongChoices[label] || 0) + 1;
          }
        });

        const pctCorrect = attempts > 0 ? Math.round((correctCount / attempts) * 100) : null;
        let status = "insufficient";

        if (attempts >= settings.minAttemptsForFlag && pctCorrect !== null) {
          if (pctCorrect >= settings.tooEasyThreshold) {
            status = "too-easy";
          } else if (pctCorrect <= settings.tooHardThreshold) {
            status = "too-hard";
          } else {
            status = "balanced";
          }
        }

        // Most common wrong choice
        let topWrongAnswer = null;
        let topWrongCount = 0;
        Object.entries(wrongChoices).forEach(([label, count]) => {
          if (count > topWrongCount) {
            topWrongCount = count;
            topWrongAnswer = label;
          }
        });

        results.push({
          quizId: quiz.id,
          quizTitle: quiz.title,
          questionId: question.id,
          questionNumber: qIndex + 1,
          prompt: question.prompt,
          hanzi: question.hanzi,
          pinyin: question.pinyin,
          correctAnswer: question.options[question.correctIndex] || "",
          attempts,
          correctCount,
          wrongCount: attempts - correctCount,
          pctCorrect,
          status,
          topWrongAnswer,
          topWrongCount,
        });
      });
    });

    return results;
  }

  // Materials CRUD
  function getMaterials() {
    return data.materials;
  }

  function addMaterial(mat) {
    const item = {
      id: mat.id || uid("mat"),
      title: mat.title.trim(),
      program: mat.program || "BASIS · Simplified",
      grade: mat.grade || "All Grades",
      unit: mat.unit.trim() || "General",
      type: mat.type || "Lesson Plan",
      tags: Array.isArray(mat.tags)
        ? mat.tags
        : String(mat.tags || "")
            .split(",")
            .map((t) => t.trim())
            .filter(Boolean),
      location: (mat.location || "").trim(),
      notes: (mat.notes || "").trim(),
      favorite: Boolean(mat.favorite),
      createdAt: mat.createdAt || new Date().toISOString(),
    };
    data.materials.unshift(item);
    save();
    return item;
  }

  function addMaterialsBulk(items) {
    let added = 0;
    const existingLocs = new Set(data.materials.map((m) => (m.location || "").toLowerCase()));
    items.forEach((mat) => {
      const locKey = (mat.location || "").toLowerCase();
      if (locKey && existingLocs.has(locKey)) return;
      data.materials.unshift({
        id: uid("mat"),
        title: mat.title.trim(),
        program: mat.program || "BASIS · Simplified",
        grade: mat.grade || "All Grades",
        unit: (mat.unit || "Imported Folder").trim(),
        type: mat.type || "Lesson Plan",
        tags: Array.isArray(mat.tags) ? mat.tags : [],
        location: (mat.location || "").trim(),
        notes: (mat.notes || "").trim(),
        favorite: false,
        createdAt: new Date().toISOString(),
      });
      if (locKey) existingLocs.add(locKey);
      added += 1;
    });
    if (added > 0) save();
    return added;
  }

  function toggleMaterialFavorite(id) {
    const item = data.materials.find((m) => m.id === id);
    if (item) {
      item.favorite = !item.favorite;
      save();
    }
  }

  function deleteMaterial(id) {
    data.materials = data.materials.filter((m) => m.id !== id);
    save();
  }

  // Backup Export & Import (for yearly school laptop migration & travel)
  function exportBackupJson() {
    return JSON.stringify(
      {
        app: "Go3Monkeys - Learn Chinese with Ms. Lin",
        exportedAt: new Date().toISOString(),
        data,
      },
      null,
      2
    );
  }

  function importBackupJson(jsonString) {
    const parsed = JSON.parse(jsonString);
    const payload = parsed && parsed.data ? parsed.data : parsed;
    if (!payload || !Array.isArray(payload.quizzes) || !Array.isArray(payload.submissions)) {
      throw new Error("Invalid Go3Monkeys backup file.");
    }
    data = {
      version: SCHEMA_VERSION,
      updatedAt: new Date().toISOString(),
      settings: payload.settings || createSeedData().settings,
      quizzes: payload.quizzes,
      submissions: payload.submissions,
      materials: Array.isArray(payload.materials) ? payload.materials : [],
    };
    save();
    return data;
  }

  function exportGradesCsv(quizIdFilter = "all") {
    const subs = getSubmissions(quizIdFilter);
    const rows = [["Date", "Student Name", "Quiz", "Score", "Total", "Percentage"]];
    subs.forEach((s) => {
      const quiz = getQuizById(s.quizId);
      const quizTitle = quiz ? quiz.title : s.quizId;
      const dateStr = new Date(s.date).toLocaleDateString();
      rows.push([
        dateStr,
        s.studentName,
        quizTitle,
        String(s.score),
        String(s.total),
        `${s.percent}%`,
      ]);
    });
    return rows
      .map((r) => r.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(","))
      .join("\r\n");
  }

  function resetDemoData() {
    data = createSeedData();
    save();
    return data;
  }

  return {
    getData,
    getQuizzes,
    getQuizById,
    upsertQuiz,
    deleteQuiz,
    addSubmission,
    deleteSubmission,
    getSubmissions,
    getQuestionAnalytics,
    getMaterials,
    addMaterial,
    addMaterialsBulk,
    toggleMaterialFavorite,
    deleteMaterial,
    exportBackupJson,
    importBackupJson,
    exportGradesCsv,
    resetDemoData,
  };
})();
