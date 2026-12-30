// Go3Monkeys Offline-First Supabase Cloud Sync & Teacher Auth Client
// Uses ONLY Ms. Lin's public Project URL + Publishable Key (never any secret key).
// Security is strictly enforced by Postgres Row-Level Security (RLS) in supabase/schema.sql.

window.Go3Cloud = (function () {
  const SUPABASE_URL = "https://whjevkbfazfggfohhmqe.supabase.co";
  const PUBLISHABLE_KEY = "sb_publishable_RlLGAaQko9asjI5UUjX5MQ_xQfQCwoG";

  const SESSION_KEY = "go3monkeys_sb_teacher_session_v1";
  const QUEUE_KEY = "go3monkeys_sb_offline_queue_v1";
  const CLASSES_CACHE_KEY = "go3monkeys_sb_classes_cache_v1";

  let session = loadSession();
  let cachedClasses = loadCachedClasses();

  function loadSession() {
    try {
      const raw = localStorage.getItem(SESSION_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (_) {
      return null;
    }
  }

  function saveSession(nextSession) {
    session = nextSession;
    try {
      if (nextSession) localStorage.setItem(SESSION_KEY, JSON.stringify(nextSession));
      else localStorage.removeItem(SESSION_KEY);
    } catch (_) {}
  }

  function loadCachedClasses() {
    try {
      const raw = localStorage.getItem(CLASSES_CACHE_KEY);
      if (raw) {
        const arr = JSON.parse(raw);
        if (Array.isArray(arr) && arr.length > 0) return arr;
      }
    } catch (_) {}
    return [
      { code: "BASIS-2026", name: "BASIS Pflugerville Chinese (Simplified)", program: "BASIS · Simplified" },
      { code: "WEEKEND-2026", name: "Weekend Chinese School", program: "Weekend Class" },
      { code: "ADULT-2027", name: "Adult Chinese Class", program: "Adult Class" },
      { code: "TRAD-2026", name: "Traditional Chinese Program", program: "Traditional Program" },
      { code: "AP-2026", name: "AP Chinese Language & Culture", program: "Both Programs" },
    ];
  }

  function loadQueue() {
    try {
      const raw = localStorage.getItem(QUEUE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (_) {
      return [];
    }
  }

  function saveQueue(q) {
    try {
      localStorage.setItem(QUEUE_KEY, JSON.stringify(q));
    } catch (_) {}
  }

  function buildHeaders(useAuth = false, extra = {}) {
    const h = {
      apikey: PUBLISHABLE_KEY,
      "Content-Type": "application/json",
      ...extra,
    };
    if (useAuth && session && session.access_token) {
      h.Authorization = `Bearer ${session.access_token}`;
    }
    return h;
  }

  async function apiRequest(path, { method = "GET", body, useAuth = false, prefer } = {}) {
    const extra = {};
    if (prefer) extra.Prefer = prefer;
    const opts = {
      method,
      headers: buildHeaders(useAuth, extra),
    };
    if (body !== undefined) opts.body = JSON.stringify(body);

    const resp = await fetch(`${SUPABASE_URL}${path}`, opts);
    if (!resp.ok) {
      let msg = `HTTP ${resp.status}`;
      try {
        const errJson = await resp.json();
        msg = errJson.message || errJson.error_description || errJson.msg || msg;
      } catch (_) {}
      const err = new Error(msg);
      err.status = resp.status;
      throw err;
    }
    const text = await resp.text();
    return text ? JSON.parse(text) : null;
  }

  // =========================================================
  // PUBLIC / STUDENT CLOUD OPERATIONS (Anon + RLS)
  // =========================================================
  async function fetchActiveClasses() {
    try {
      const rows = await apiRequest("/rest/v1/classes?select=code,name,program&is_active=eq.true&order=code.asc");
      if (Array.isArray(rows) && rows.length > 0) {
        cachedClasses = rows;
        try { localStorage.setItem(CLASSES_CACHE_KEY, JSON.stringify(rows)); } catch (_) {}
      }
    } catch (_) {
      // Offline fallback uses cachedClasses
    }
    return cachedClasses;
  }

  function getCachedClasses() {
    return cachedClasses;
  }

  function normalizeClassCode(code) {
    return (code || "").trim().toUpperCase();
  }

  function isKnownClassCode(code) {
    const norm = normalizeClassCode(code);
    if (!norm) return false;
    return cachedClasses.some((c) => c.code.toUpperCase() === norm);
  }

  async function enqueueOrSend(task) {
    try {
      await executeTask(task);
      return { synced: true };
    } catch (_) {
      const q = loadQueue();
      q.push({ ...task, queuedAt: new Date().toISOString() });
      saveQueue(q.slice(-100));
      return { synced: false, queued: true };
    }
  }

  async function executeTask(task) {
    if (task.type === "student_checkin") {
      await apiRequest("/rest/v1/students", {
        method: "POST",
        body: task.payload,
        prefer: "return=minimal",
      });
    } else if (task.type === "public_visitor") {
      await apiRequest("/rest/v1/public_visitors", {
        method: "POST",
        body: task.payload,
        prefer: "return=minimal",
      });
    } else if (task.type === "quiz_submission") {
      await apiRequest("/rest/v1/quiz_submissions", {
        method: "POST",
        body: task.payload,
        prefer: "return=minimal",
      });
    }
  }

  async function flushOfflineQueue() {
    if (!navigator.onLine) return 0;
    const q = loadQueue();
    if (q.length === 0) return 0;
    const remaining = [];
    let flushed = 0;
    for (const task of q) {
      try {
        await executeTask(task);
        flushed += 1;
      } catch (err) {
        // Drop invalid 4xx payloads so queue never blocks forever; keep network/5xx errors
        if (!err.status || err.status >= 500) remaining.push(task);
      }
    }
    saveQueue(remaining);
    return flushed;
  }

  function getQueueCount() {
    return loadQueue().length;
  }

  // Record a student check-in (with Class Code -> students table) OR public visitor (no code -> public_visitors)
  async function recordCheckIn({ classCode, englishName, chineseName, pinyin, studyYear, learnerPace, companion, langMode }) {
    const cleanName = (englishName || "").trim();
    if (!cleanName) return { synced: false };

    const normCode = normalizeClassCode(classCode);
    const originHost = location.host || "local-file";

    if (normCode) {
      return enqueueOrSend({
        type: "student_checkin",
        payload: {
          class_code: normCode,
          english_name: cleanName,
          chinese_name: (chineseName || "").trim(),
          pinyin: (pinyin || "").trim(),
          study_year: studyYear || "Year 1 · Foundations",
          learner_pace: learnerPace || "explorer",
          companion: companion || "monkey1",
          origin_host: originHost,
          last_seen_at: new Date().toISOString(),
        },
      });
    }

    return enqueueOrSend({
      type: "public_visitor",
      payload: {
        visitor_name: cleanName,
        chinese_name: (chineseName || "").trim(),
        lang_mode: langMode || "en-hans",
        origin_host: originHost,
        action: "check_in",
      },
    });
  }

  // Record a quiz submission to Supabase (Class Code -> quiz_submissions; Guest -> public_visitors)
  async function recordQuizSubmission({ classCode, quizId, studentName, chineseName, companion, answers, score, total, percent, apScore, langMode }) {
    const normCode = normalizeClassCode(classCode);
    const originHost = location.host || "local-file";

    if (normCode) {
      return enqueueOrSend({
        type: "quiz_submission",
        payload: {
          class_code: normCode,
          quiz_id: quizId,
          student_name: (studentName || "Student").trim(),
          chinese_name: (chineseName || "").trim(),
          companion: companion || "monkey1",
          answers: answers || [],
          score: Number(score) || 0,
          total: Math.max(1, Number(total) || 1),
          percent: Math.min(100, Math.max(0, Number(percent) || 0)),
          ap_score: Math.min(5, Math.max(1, Number(apScore) || 1)),
          origin_host: originHost,
        },
      });
    }

    return enqueueOrSend({
      type: "public_visitor",
      payload: {
        visitor_name: (studentName || "Guest").trim(),
        chinese_name: (chineseName || "").trim(),
        lang_mode: langMode || "en-hans",
        origin_host: originHost,
        action: `quiz:${quizId} (${percent}%)`,
      },
    });
  }

  // Fetch ONLY this student's own Gold Star Classroom Library progress across devices (privacy-safe RPC!)
  async function fetchStudentCloudLibrary(classCode, studentName) {
    const normCode = normalizeClassCode(classCode);
    const cleanName = (studentName || "").trim();
    if (!normCode || !cleanName) return [];
    try {
      const rows = await apiRequest("/rest/v1/rpc/get_student_cloud_library", {
        method: "POST",
        body: { p_class_code: normCode, p_student_name: cleanName },
      });
      return Array.isArray(rows) ? rows : [];
    } catch (_) {
      return [];
    }
  }

  // Fetch published cloud quizzes created by Ms. Lin
  async function fetchPublishedQuizzes() {
    try {
      const rows = await apiRequest("/rest/v1/quizzes?select=*&is_published=eq.true&order=created_at.desc");
      return Array.isArray(rows) ? rows : [];
    } catch (_) {
      return [];
    }
  }

  // =========================================================
  // MS. LIN'S TEACHER AUTH & DASHBOARD CLOUD OPERATIONS
  // =========================================================
  function getTeacherSession() {
    return session;
  }

  function isTeacherSignedIn() {
    return Boolean(session && session.access_token && session.user);
  }

  async function signInTeacher(email, password) {
    const data = await apiRequest("/auth/v1/token?grant_type=password", {
      method: "POST",
      body: { email: email.trim(), password },
    });
    if (!data || !data.access_token) {
      throw new Error("Invalid email or password.");
    }
    saveSession({
      access_token: data.access_token,
      refresh_token: data.refresh_token,
      expires_at: Date.now() + (Number(data.expires_in) || 3600) * 1000,
      user: data.user,
    });

    // Verify this user is actually listed in public.teacher_profiles!
    const profiles = await apiRequest("/rest/v1/teacher_profiles?select=user_id,display_name,email", {
      useAuth: true,
    });
    if (!Array.isArray(profiles) || profiles.length === 0) {
      saveSession(null);
      throw new Error(
        "Signed in, but this email is not yet registered in public.teacher_profiles. Run the 1-line INSERT at the bottom of supabase/schema.sql."
      );
    }
    return profiles[0];
  }

  async function refreshSessionIfNeeded() {
    if (!session || !session.refresh_token) return false;
    if (session.expires_at && Date.now() < session.expires_at - 60000) return true;
    try {
      const data = await apiRequest("/auth/v1/token?grant_type=refresh_token", {
        method: "POST",
        body: { refresh_token: session.refresh_token },
      });
      if (data && data.access_token) {
        saveSession({
          access_token: data.access_token,
          refresh_token: data.refresh_token,
          expires_at: Date.now() + (Number(data.expires_in) || 3600) * 1000,
          user: data.user || session.user,
        });
        return true;
      }
    } catch (_) {
      saveSession(null);
    }
    return false;
  }

  async function signOutTeacher() {
    try {
      if (session && session.access_token) {
        await apiRequest("/auth/v1/logout", { method: "POST", useAuth: true });
      }
    } catch (_) {}
    saveSession(null);
  }

  async function fetchTeacherCloudOverview() {
    await refreshSessionIfNeeded();
    if (!isTeacherSignedIn()) throw new Error("Teacher sign-in required.");

    const [classes, students, submissions, visitors, quizzes] = await Promise.all([
      apiRequest("/rest/v1/classes?select=*&order=created_at.desc", { useAuth: true }),
      apiRequest("/rest/v1/students?select=*&order=last_seen_at.desc&limit=200", { useAuth: true }),
      apiRequest("/rest/v1/quiz_submissions?select=*&order=created_at.desc&limit=500", { useAuth: true }),
      apiRequest("/rest/v1/public_visitors?select=*&order=created_at.desc&limit=100", { useAuth: true }),
      apiRequest("/rest/v1/quizzes?select=*&order=created_at.desc", { useAuth: true }),
    ]);

    return {
      classes: classes || [],
      students: students || [],
      submissions: submissions || [],
      visitors: visitors || [],
      quizzes: quizzes || [],
    };
  }

  async function createClassCode({ code, name, program }) {
    await refreshSessionIfNeeded();
    const normCode = normalizeClassCode(code);
    if (!normCode) throw new Error("Please enter a class code (e.g. BASIS-M3).");
    await apiRequest("/rest/v1/classes", {
      method: "POST",
      useAuth: true,
      prefer: "return=minimal",
      body: {
        code: normCode,
        name: name.trim() || normCode,
        program: program || "BASIS · Simplified",
        is_active: true,
      },
    });
    await fetchActiveClasses();
  }

  async function publishQuizToCloud(quiz) {
    await refreshSessionIfNeeded();
    if (!isTeacherSignedIn()) throw new Error("Sign in as Ms. Lin to publish quizzes to the cloud.");
    await apiRequest("/rest/v1/quizzes?on_conflict=id", {
      method: "POST",
      useAuth: true,
      prefer: "resolution=merge-duplicates,return=minimal",
      body: {
        id: quiz.id,
        title: quiz.title,
        shelf: quiz.shelf || "momo",
        program: quiz.program || "BASIS · Simplified",
        study_year: quiz.studyYear || "Year 1 · Foundations",
        series: quiz.series || "M1–M3 Early Foundations",
        unit: quiz.unit || "General",
        questions: quiz.questions || [],
        is_published: true,
        updated_at: new Date().toISOString(),
      },
    });
  }

  async function moveStudentClass({ studentName, fromClassCode, toClassCode }) {
    await refreshSessionIfNeeded();
    if (!isTeacherSignedIn()) throw new Error("Sign in as Ms. Lin to move students.");
    const cleanName = (studentName || "").trim();
    const fromCode = normalizeClassCode(fromClassCode);
    const toCode = normalizeClassCode(toClassCode);
    if (!cleanName || !fromCode || !toCode) {
      throw new Error("Missing student name or class code.");
    }
    if (fromCode === toCode) {
      return { movedStudents: 0, movedSubmissions: 0 };
    }
    const targetLower = cleanName.toLowerCase();

    // 1. Move all check-in rows for this student in fromCode -> toCode
    const stuRows = await apiRequest(
      `/rest/v1/students?select=id,english_name&class_code=eq.${encodeURIComponent(fromCode)}`,
      { useAuth: true }
    );
    const matchingStuIds = (stuRows || [])
      .filter((r) => (r.english_name || "").trim().toLowerCase() === targetLower)
      .map((r) => r.id);

    if (matchingStuIds.length > 0) {
      await apiRequest(`/rest/v1/students?id=in.(${matchingStuIds.join(",")})`, {
        method: "PATCH",
        useAuth: true,
        prefer: "return=minimal",
        body: { class_code: toCode },
      });
    }

    // 2. Move all quiz submissions for this student so Gold Stars & grades travel with them
    const subRows = await apiRequest(
      `/rest/v1/quiz_submissions?select=id,student_name&class_code=eq.${encodeURIComponent(fromCode)}`,
      { useAuth: true }
    );
    const matchingSubIds = (subRows || [])
      .filter((r) => (r.student_name || "").trim().toLowerCase() === targetLower)
      .map((r) => r.id);

    if (matchingSubIds.length > 0) {
      await apiRequest(`/rest/v1/quiz_submissions?id=in.(${matchingSubIds.join(",")})`, {
        method: "PATCH",
        useAuth: true,
        prefer: "return=minimal",
        body: { class_code: toCode },
      });
    }

    return {
      movedStudents: matchingStuIds.length,
      movedSubmissions: matchingSubIds.length,
    };
  }

  async function assignVisitorToClass({ visitorId, visitorName, chineseName, toClassCode, removeVisitor = true }) {
    await refreshSessionIfNeeded();
    if (!isTeacherSignedIn()) throw new Error("Sign in as Ms. Lin to assign visitors.");
    const cleanName = (visitorName || "").trim();
    const toCode = normalizeClassCode(toClassCode);
    if (!cleanName || !toCode) {
      throw new Error("Please choose a destination class.");
    }

    await apiRequest("/rest/v1/students", {
      method: "POST",
      useAuth: true,
      prefer: "return=minimal",
      body: {
        class_code: toCode,
        english_name: cleanName,
        chinese_name: (chineseName || "").trim(),
        origin_host: "teacher-assigned",
        last_seen_at: new Date().toISOString(),
      },
    });

    if (removeVisitor && visitorId) {
      await apiRequest(`/rest/v1/public_visitors?id=eq.${encodeURIComponent(visitorId)}`, {
        method: "DELETE",
        useAuth: true,
        prefer: "return=minimal",
      });
    }
  }

  window.addEventListener("online", () => {
    flushOfflineQueue();
  });

  return {
    SUPABASE_URL,
    fetchActiveClasses,
    getCachedClasses,
    normalizeClassCode,
    isKnownClassCode,
    recordCheckIn,
    recordQuizSubmission,
    fetchStudentCloudLibrary,
    fetchPublishedQuizzes,
    flushOfflineQueue,
    getQueueCount,
    getTeacherSession,
    isTeacherSignedIn,
    signInTeacher,
    signOutTeacher,
    fetchTeacherCloudOverview,
    createClassCode,
    publishQuizToCloud,
    moveStudentClass,
    assignVisitorToClass,
  };
})();
