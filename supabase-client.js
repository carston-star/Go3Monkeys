// Go3Monkeys Offline-First Supabase Cloud Sync & Teacher Auth Client
// Uses ONLY Ms. Lin's public Project URL + Publishable Key (never any secret key).
// Security is strictly enforced by Postgres Row-Level Security (RLS) in supabase/schema.sql.

window.Go3Cloud = (function () {
  const SUPABASE_URL = "https://whjevkbfazfggfohhmqe.supabase.co";
  const PUBLISHABLE_KEY = "sb_publishable_RlLGAaQko9asjI5UUjX5MQ_xQfQCwoG";

  const SESSION_KEY = "go3monkeys_sb_teacher_session_v1";
  const PUBLIC_SESSION_KEY = "go3monkeys_sb_public_session_v1";
  const QUEUE_KEY = "go3monkeys_sb_offline_queue_v1";
  const CLASSES_CACHE_KEY = "go3monkeys_sb_classes_cache_v1";

  let session = loadSession();
  let publicSession = loadPublicSession();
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

  function loadPublicSession() {
    try {
      const raw = localStorage.getItem(PUBLIC_SESSION_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (_) {
      return null;
    }
  }

  function savePublicSession(nextSession) {
    publicSession = nextSession;
    try {
      if (nextSession) localStorage.setItem(PUBLIC_SESSION_KEY, JSON.stringify(nextSession));
      else localStorage.removeItem(PUBLIC_SESSION_KEY);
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

  function buildHeaders(useAuth = false, extra = {}, authTokenOverride = null) {
    const h = {
      apikey: PUBLISHABLE_KEY,
      "Content-Type": "application/json",
      ...extra,
    };
    if (authTokenOverride) {
      h.Authorization = `Bearer ${authTokenOverride}`;
    } else if (useAuth && session && session.access_token) {
      h.Authorization = `Bearer ${session.access_token}`;
    }
    return h;
  }

  async function apiRequest(path, { method = "GET", body, useAuth = false, prefer, authToken = null } = {}) {
    const extra = {};
    if (prefer) extra.Prefer = prefer;
    const opts = {
      method,
      headers: buildHeaders(useAuth, extra, authToken),
    };
    if (body !== undefined) opts.body = JSON.stringify(body);

    const resp = await fetch(`${SUPABASE_URL}${path}`, opts);
    if (!resp.ok) {
      let msg = `HTTP ${resp.status}`;
      let code = "";
      try {
        const errJson = await resp.json();
        msg = errJson.message || errJson.error_description || errJson.msg || msg;
        code = errJson.error_code || errJson.code || "";
      } catch (_) {}
      const err = new Error(msg);
      err.status = resp.status;
      err.code = code;
      throw err;
    }
    const text = await resp.text();
    return text ? JSON.parse(text) : null;
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test((email || "").trim());
  }

  // Verify ONE typed Class Join Code via privacy-safe RPC (never exposes the full class list!)
  async function verifyClassCode(code) {
    const norm = normalizeClassCode(code);
    if (!norm) return { valid: false, reason: "Please enter your Class Code." };

    if (!navigator.onLine) {
      const localMatch = cachedClasses.find((c) => c.code.toUpperCase() === norm);
      if (localMatch) return { valid: true, classInfo: localMatch, offline: true };
      return { valid: true, classInfo: { code: norm, name: norm, program: "" }, offline: true };
    }

    try {
      const rows = await apiRequest("/rest/v1/rpc/verify_class_code", {
        method: "POST",
        body: { p_code: norm },
      });
      if (Array.isArray(rows) && rows.length > 0) {
        return { valid: true, classInfo: rows[0] };
      }
      return {
        valid: false,
        reason: `Class code "${norm}" was not found or has expired. Ask Ms. Lin for your current class code!`,
      };
    } catch (err) {
      // Graceful fallback if verify_class_code RPC has not been applied to Supabase yet
      if (err.status === 404 || err.status === 400) {
        try {
          const rows = await apiRequest(
            `/rest/v1/classes?select=code,name,program&code=eq.${encodeURIComponent(norm)}&is_active=eq.true`
          );
          if (Array.isArray(rows) && rows.length > 0) {
            return { valid: true, classInfo: rows[0] };
          }
          return {
            valid: false,
            reason: `Class code "${norm}" was not found or is inactive. Ask Ms. Lin for your class code!`,
          };
        } catch (_) {}
      }
      // Network hiccup fallback
      const localMatch = cachedClasses.find((c) => c.code.toUpperCase() === norm);
      if (localMatch) return { valid: true, classInfo: localMatch, offline: true };
      return { valid: false, reason: "Could not verify class code right now. Check your connection and try again." };
    }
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

  // Check whether a learner (email, learnerUid, or name+class) is blocked via server-side RPC!
  async function checkLearnerAccess({ email = "", learnerUid = "", studentName = "", classCode = "" } = {}) {
    try {
      const rows = await apiRequest("/rest/v1/rpc/check_learner_access", {
        method: "POST",
        body: {
          p_email: (email || "").trim().toLowerCase(),
          p_learner_uid: (learnerUid || "").trim().toUpperCase(),
          p_student_name: (studentName || "").trim(),
          p_class_code: normalizeClassCode(classCode),
        },
      });
      if (Array.isArray(rows) && rows.length > 0 && rows[0].allowed === false) {
        return {
          allowed: false,
          reason:
            rows[0].reason ||
            "This account is not authorized to access Ms. Lin's classroom. Please contact your teacher if you believe this is a mistake.",
        };
      }
      return { allowed: true, reason: "" };
    } catch (_) {
      // Offline or Migration 004 not yet run -> allow gracefully
      return { allowed: true, reason: "" };
    }
  }

  // Record a student check-in (with Class Code -> students table) OR public visitor (no code -> public_visitors)
  async function recordCheckIn({
    classCode,
    englishName,
    chineseName,
    pinyin,
    learnerUid = "",
    country = "",
    region = "",
    studyYear,
    learnerPace,
    companion,
    langMode,
  }) {
    const cleanName = (englishName || "").trim();
    if (!cleanName) return { synced: false };

    const normCode = normalizeClassCode(classCode);
    const originHost = location.host || "local-file";

    if (normCode) {
      const basePayload = {
        class_code: normCode,
        english_name: cleanName,
        chinese_name: (chineseName || "").trim(),
        pinyin: (pinyin || "").trim(),
        study_year: studyYear || "Year 1 · Foundations",
        learner_pace: learnerPace || "explorer",
        companion: companion || "monkey1",
        origin_host: originHost,
        last_seen_at: new Date().toISOString(),
      };
      const extPayload = {
        ...basePayload,
        learner_uid: (learnerUid || "").trim().toUpperCase(),
        status: "active",
        country: (country || "").trim(),
        region: (region || "").trim(),
      };
      try {
        await sendTaskNow({ type: "student_checkin", payload: extPayload });
        return { synced: true };
      } catch (err) {
        // Fallback if Migration 004 columns aren't applied yet (400 schema error)
        if (err && err.status === 400) {
          return enqueueOrSend({ type: "student_checkin", payload: basePayload });
        }
        return enqueueOrSend({ type: "student_checkin", payload: extPayload });
      }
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
  async function recordQuizSubmission({
    classCode,
    quizId,
    studentName,
    chineseName,
    learnerUid = "",
    companion,
    answers,
    score,
    total,
    percent,
    apScore,
    langMode,
  }) {
    const normCode = normalizeClassCode(classCode);
    const originHost = location.host || "local-file";

    if (normCode) {
      const basePayload = {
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
      };
      const extPayload = {
        ...basePayload,
        learner_uid: (learnerUid || "").trim().toUpperCase(),
      };
      try {
        await sendTaskNow({ type: "quiz_submission", payload: extPayload });
        return { synced: true };
      } catch (err) {
        if (err && err.status === 400) {
          return enqueueOrSend({ type: "quiz_submission", payload: basePayload });
        }
        return enqueueOrSend({ type: "quiz_submission", payload: extPayload });
      }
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
  async function fetchStudentCloudLibrary(classCode, studentName, learnerUid = "") {
    const normCode = normalizeClassCode(classCode);
    const cleanName = (studentName || "").trim();
    const cleanUid = (learnerUid || "").trim().toUpperCase();
    if (!normCode || (!cleanName && !cleanUid)) return [];
    try {
      const body = cleanUid
        ? { p_class_code: normCode, p_student_name: cleanName, p_learner_uid: cleanUid }
        : { p_class_code: normCode, p_student_name: cleanName };
      const rows = await apiRequest("/rest/v1/rpc/get_student_cloud_library", {
        method: "POST",
        body,
      });
      return Array.isArray(rows) ? rows : [];
    } catch (_) {
      // Fallback to 2-arg RPC signature if Migration 004 hasn't been applied yet
      if (cleanUid && cleanName) {
        try {
          const rows = await apiRequest("/rest/v1/rpc/get_student_cloud_library", {
            method: "POST",
            body: { p_class_code: normCode, p_student_name: cleanName },
          });
          return Array.isArray(rows) ? rows : [];
        } catch (_) {}
      }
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
  // PUBLIC USER EMAIL OTP AUTHENTICATOR (6-Digit Verification)
  // =========================================================
  function getPublicSession() {
    return publicSession;
  }

  function isPublicSignedIn() {
    return Boolean(publicSession && publicSession.access_token && publicSession.user);
  }

  async function refreshPublicSessionIfNeeded() {
    if (!publicSession || !publicSession.refresh_token) return false;
    if (publicSession.expires_at && Date.now() < publicSession.expires_at - 60000) return true;
    try {
      const data = await apiRequest("/auth/v1/token?grant_type=refresh_token", {
        method: "POST",
        body: { refresh_token: publicSession.refresh_token },
      });
      if (data && data.access_token) {
        savePublicSession({
          ...publicSession,
          access_token: data.access_token,
          refresh_token: data.refresh_token,
          expires_at: Date.now() + (Number(data.expires_in) || 3600) * 1000,
          user: data.user || publicSession.user,
        });
        return true;
      }
    } catch (_) {
      savePublicSession(null);
    }
    return false;
  }

  async function sendPublicOtp(email) {
    const cleanEmail = (email || "").trim().toLowerCase();
    if (!isValidEmail(cleanEmail)) {
      throw new Error("Please enter a valid email address (e.g. name@example.com).");
    }
    try {
      await apiRequest("/auth/v1/otp", {
        method: "POST",
        body: {
          email: cleanEmail,
          create_user: true,
        },
      });
      return { sent: true, email: cleanEmail };
    } catch (err) {
      if (
        err.code === "email_address_not_authorized" ||
        /not authorized/i.test(err.message || "")
      ) {
        throw new Error(
          "Supabase's default mailer only emails project team members. Configure free Custom SMTP (e.g. Resend or Gmail App Password) in Supabase -> Authentication -> SMTP Settings to verify public emails."
        );
      }
      if (err.status === 429 || /rate limit/i.test(err.message || "")) {
        throw new Error("Please wait 60 seconds before requesting another verification code.");
      }
      throw err;
    }
  }

  async function verifyPublicOtp({ email, token, displayName, chineseName }) {
    const cleanEmail = (email || "").trim().toLowerCase();
    const cleanToken = (token || "").replace(/\s+/g, "").trim();
    const cleanName = (displayName || "").trim();
    if (!isValidEmail(cleanEmail)) throw new Error("Please enter a valid email address.");
    if (!/^\d{6,8}$/.test(cleanToken)) {
      throw new Error("Please enter the 6-digit verification code from your email.");
    }
    if (!cleanName) throw new Error("Please enter your name.");

    const data = await apiRequest("/auth/v1/verify", {
      method: "POST",
      body: {
        email: cleanEmail,
        token: cleanToken,
        type: "email",
      },
    });
    if (!data || !data.access_token || !data.user) {
      throw new Error("Invalid or expired verification code. Please try again.");
    }

    const nextPub = {
      access_token: data.access_token,
      refresh_token: data.refresh_token,
      expires_at: Date.now() + (Number(data.expires_in) || 3600) * 1000,
      user: data.user,
      displayName: cleanName,
      chineseName: (chineseName || "").trim(),
      email: cleanEmail,
    };
    savePublicSession(nextPub);

    await upsertPublicUserProfile({
      displayName: cleanName,
      chineseName: (chineseName || "").trim(),
      action: "verified_check_in",
      incrementCheckIn: true,
    });

    return nextPub;
  }

  async function upsertPublicUserProfile({
    displayName,
    chineseName,
    country,
    region,
    action = "verified_check_in",
    incrementCheckIn = false,
    incrementQuiz = false,
  } = {}) {
    if (!isPublicSignedIn()) return null;
    await refreshPublicSessionIfNeeded();
    if (!isPublicSignedIn()) return null;

    const uid = publicSession.user.id;
    const email = (publicSession.user.email || publicSession.email || "").trim().toLowerCase();
    const cleanName = (displayName || publicSession.displayName || email.split("@")[0] || "Learner").trim();
    const cleanZh = (chineseName !== undefined ? chineseName : publicSession.chineseName || "").trim();
    const cleanCountry = (country !== undefined ? country : publicSession.country || "").trim();
    const cleanRegion = (region !== undefined ? region : publicSession.region || "").trim();
    const nowIso = new Date().toISOString();
    const originHost = location.host || "local-file";

    try {
      const existingRows = await apiRequest(
        `/rest/v1/public_users?select=user_id,check_in_count,quizzes_completed,chinese_name&user_id=eq.${encodeURIComponent(uid)}`,
        { authToken: publicSession.access_token }
      );
      const existing = Array.isArray(existingRows) && existingRows.length > 0 ? existingRows[0] : null;

      if (existing) {
        const nextCheckIns = (Number(existing.check_in_count) || 1) + (incrementCheckIn ? 1 : 0);
        const nextQuizzes = (Number(existing.quizzes_completed) || 0) + (incrementQuiz ? 1 : 0);
        const baseBody = {
          display_name: cleanName,
          chinese_name: cleanZh || existing.chinese_name || "",
          email_verified: true,
          check_in_count: nextCheckIns,
          quizzes_completed: nextQuizzes,
          last_action: action,
          origin_host: originHost,
          last_checked_in_at: nowIso,
        };
        const extBody = {
          ...baseBody,
          status: "active",
          country: cleanCountry,
          region: cleanRegion,
        };
        try {
          await apiRequest(`/rest/v1/public_users?user_id=eq.${encodeURIComponent(uid)}`, {
            method: "PATCH",
            authToken: publicSession.access_token,
            prefer: "return=minimal",
            body: extBody,
          });
        } catch (err) {
          if (err && err.status === 400) {
            await apiRequest(`/rest/v1/public_users?user_id=eq.${encodeURIComponent(uid)}`, {
              method: "PATCH",
              authToken: publicSession.access_token,
              prefer: "return=minimal",
              body: baseBody,
            });
          } else {
            throw err;
          }
        }
      } else {
        const baseBody = {
          user_id: uid,
          email,
          display_name: cleanName,
          chinese_name: cleanZh,
          email_verified: true,
          check_in_count: 1,
          quizzes_completed: incrementQuiz ? 1 : 0,
          last_action: action,
          origin_host: originHost,
          last_checked_in_at: nowIso,
        };
        const extBody = {
          ...baseBody,
          status: "active",
          country: cleanCountry,
          region: cleanRegion,
        };
        try {
          await apiRequest("/rest/v1/public_users", {
            method: "POST",
            authToken: publicSession.access_token,
            prefer: "return=minimal",
            body: extBody,
          });
        } catch (err) {
          if (err && err.status === 400) {
            await apiRequest("/rest/v1/public_users", {
              method: "POST",
              authToken: publicSession.access_token,
              prefer: "return=minimal",
              body: baseBody,
            });
          } else {
            throw err;
          }
        }
      }

      savePublicSession({
        ...publicSession,
        displayName: cleanName,
        chineseName: cleanZh || publicSession.chineseName || "",
        country: cleanCountry,
        region: cleanRegion,
        lastCheckedInAt: nowIso,
      });
      return { synced: true, lastCheckedInAt: nowIso };
    } catch (_) {
      return { synced: false };
    }
  }

  async function signOutPublic() {
    try {
      if (publicSession && publicSession.access_token) {
        await apiRequest("/auth/v1/logout", {
          method: "POST",
          authToken: publicSession.access_token,
        });
      }
    } catch (_) {}
    savePublicSession(null);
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

    const [classes, students, submissions, visitors, publicUsers, blockedUsers, quizzes] = await Promise.all([
      apiRequest("/rest/v1/classes?select=*&order=created_at.desc", { useAuth: true }),
      apiRequest("/rest/v1/students?select=*&order=last_seen_at.desc&limit=300", { useAuth: true }),
      apiRequest("/rest/v1/quiz_submissions?select=*&order=created_at.desc&limit=600", { useAuth: true }),
      apiRequest("/rest/v1/public_visitors?select=*&order=created_at.desc&limit=100", { useAuth: true }),
      apiRequest("/rest/v1/public_users?select=*&order=last_checked_in_at.desc&limit=200", { useAuth: true }).catch(() => []),
      apiRequest("/rest/v1/blocked_users?select=*&order=created_at.desc&limit=200", { useAuth: true }).catch(() => []),
      apiRequest("/rest/v1/quizzes?select=*&order=created_at.desc", { useAuth: true }),
    ]);

    return {
      classes: classes || [],
      students: students || [],
      submissions: submissions || [],
      visitors: visitors || [],
      publicUsers: publicUsers || [],
      blockedUsers: blockedUsers || [],
      quizzes: quizzes || [],
    };
  }

  async function createClassCode({ code, name, program, expiresDays = 0 }) {
    await refreshSessionIfNeeded();
    const normCode = normalizeClassCode(code);
    if (!normCode) throw new Error("Please enter a class code (e.g. K2027).");
    const daysNum = Number(expiresDays) || 0;
    const payload = {
      code: normCode,
      name: name.trim() || normCode,
      program: program || "BASIS · Simplified",
      is_active: true,
    };
    if (daysNum > 0) {
      payload.expires_at = new Date(Date.now() + daysNum * 86400000).toISOString();
    }
    await apiRequest("/rest/v1/classes", {
      method: "POST",
      useAuth: true,
      prefer: "return=minimal",
      body: payload,
    });
  }

  async function updateClassCodeStatus({ code, expiresDays, isActive }) {
    await refreshSessionIfNeeded();
    const normCode = normalizeClassCode(code);
    if (!normCode) throw new Error("Missing class code.");
    const body = {};
    if (typeof isActive === "boolean") body.is_active = isActive;
    if (expiresDays === null) {
      body.expires_at = null;
    } else if (typeof expiresDays === "number" && expiresDays > 0) {
      body.expires_at = new Date(Date.now() + expiresDays * 86400000).toISOString();
      body.is_active = true;
    }
    await apiRequest(`/rest/v1/classes?code=eq.${encodeURIComponent(normCode)}`, {
      method: "PATCH",
      useAuth: true,
      prefer: "return=minimal",
      body,
    });
  }

  async function assignPublicUserToClass({ displayName, chineseName, toClassCode }) {
    await refreshSessionIfNeeded();
    if (!isTeacherSignedIn()) throw new Error("Sign in as Ms. Lin to assign learners.");
    const cleanName = (displayName || "").trim();
    const toCode = normalizeClassCode(toClassCode);
    if (!cleanName || !toCode) throw new Error("Please choose a destination class.");
    await apiRequest("/rest/v1/students", {
      method: "POST",
      useAuth: true,
      prefer: "return=minimal",
      body: {
        class_code: toCode,
        english_name: cleanName,
        chinese_name: (chineseName || "").trim(),
        origin_host: "verified-public-assigned",
        last_seen_at: new Date().toISOString(),
      },
    });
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

  async function setStudentStatus({ studentName, classCode, learnerUid = "", status, reason = "", toClassCode = "" }) {
    await refreshSessionIfNeeded();
    if (!isTeacherSignedIn()) throw new Error("Sign in as Ms. Lin to update student status.");
    const cleanName = (studentName || "").trim();
    const code = normalizeClassCode(classCode);
    const uid = (learnerUid || "").trim().toUpperCase();
    if (!cleanName || !code) throw new Error("Missing student name or class code.");

    const stuRows = await apiRequest(
      `/rest/v1/students?select=id,english_name,learner_uid&class_code=eq.${encodeURIComponent(code)}`,
      { useAuth: true }
    );
    const targetLower = cleanName.toLowerCase();
    const matchingStuIds = (stuRows || [])
      .filter((r) =>
        uid && r.learner_uid
          ? String(r.learner_uid).toUpperCase() === uid
          : (r.english_name || "").trim().toLowerCase() === targetLower
      )
      .map((r) => r.id);

    const patchBody = {
      status,
      status_note: (reason || "").trim(),
      archived_at: status === "active" ? null : new Date().toISOString(),
    };
    const nextClass = normalizeClassCode(toClassCode);
    if (status === "active" && nextClass && nextClass !== code) {
      patchBody.class_code = nextClass;
    }

    if (matchingStuIds.length > 0) {
      await apiRequest(`/rest/v1/students?id=in.(${matchingStuIds.join(",")})`, {
        method: "PATCH",
        useAuth: true,
        prefer: "return=minimal",
        body: patchBody,
      });
    }

    // If re-enrolling into a different class, move submissions too so Gold Stars follow!
    if (status === "active" && nextClass && nextClass !== code) {
      const subRows = await apiRequest(
        `/rest/v1/quiz_submissions?select=id,student_name,learner_uid&class_code=eq.${encodeURIComponent(code)}`,
        { useAuth: true }
      );
      const matchingSubIds = (subRows || [])
        .filter((r) =>
          uid && r.learner_uid
            ? String(r.learner_uid).toUpperCase() === uid
            : (r.student_name || "").trim().toLowerCase() === targetLower
        )
        .map((r) => r.id);
      if (matchingSubIds.length > 0) {
        await apiRequest(`/rest/v1/quiz_submissions?id=in.(${matchingSubIds.join(",")})`, {
          method: "PATCH",
          useAuth: true,
          prefer: "return=minimal",
          body: { class_code: nextClass },
        });
      }
    }

    // Sync server-side blocked_users table!
    if (status === "blocked") {
      await apiRequest("/rest/v1/blocked_users", {
        method: "POST",
        useAuth: true,
        prefer: "return=minimal",
        body: {
          learner_uid: uid,
          student_name: cleanName,
          class_code: code,
          reason: (reason || "Blocked by teacher").trim(),
        },
      });
    } else if (status === "active") {
      // Remove any matching blocklist entry on unblock/reactivate
      const bRows = await apiRequest("/rest/v1/blocked_users?select=id,learner_uid,student_name,class_code", { useAuth: true }).catch(() => []);
      const bIds = (bRows || [])
        .filter((b) =>
          (uid && b.learner_uid && String(b.learner_uid).toUpperCase() === uid) ||
          ((b.student_name || "").trim().toLowerCase() === targetLower &&
            (!b.class_code || normalizeClassCode(b.class_code) === code))
        )
        .map((b) => b.id);
      if (bIds.length > 0) {
        await apiRequest(`/rest/v1/blocked_users?id=in.(${bIds.join(",")})`, {
          method: "DELETE",
          useAuth: true,
          prefer: "return=minimal",
        });
      }
    }

    return { updatedRows: matchingStuIds.length };
  }

  async function setPublicUserStatus({ userId, email = "", displayName = "", status, reason = "" }) {
    await refreshSessionIfNeeded();
    if (!isTeacherSignedIn()) throw new Error("Sign in as Ms. Lin to update learner status.");
    if (!userId) throw new Error("Missing user ID.");

    await apiRequest(`/rest/v1/public_users?user_id=eq.${encodeURIComponent(userId)}`, {
      method: "PATCH",
      useAuth: true,
      prefer: "return=minimal",
      body: {
        status,
        status_note: (reason || "").trim(),
        archived_at: status === "active" ? null : new Date().toISOString(),
      },
    });

    const cleanEmail = (email || "").trim().toLowerCase();
    if (status === "blocked" && cleanEmail) {
      await apiRequest("/rest/v1/blocked_users", {
        method: "POST",
        useAuth: true,
        prefer: "return=minimal",
        body: {
          email: cleanEmail,
          student_name: (displayName || "").trim(),
          reason: (reason || "Blocked by teacher").trim(),
        },
      });
    } else if (status === "active" && cleanEmail) {
      await apiRequest(`/rest/v1/blocked_users?email=ilike.${encodeURIComponent(cleanEmail)}`, {
        method: "DELETE",
        useAuth: true,
        prefer: "return=minimal",
      }).catch(() => {});
    }
  }

  async function removeBlockedEntry(blockId) {
    await refreshSessionIfNeeded();
    if (!isTeacherSignedIn()) throw new Error("Sign in as Ms. Lin to unblock users.");
    if (!blockId) return;
    await apiRequest(`/rest/v1/blocked_users?id=eq.${encodeURIComponent(blockId)}`, {
      method: "DELETE",
      useAuth: true,
      prefer: "return=minimal",
    });
  }

  async function removeStudentFromClass({ studentName, classCode, learnerUid = "", deleteSubmissions = true }) {
    await refreshSessionIfNeeded();
    if (!isTeacherSignedIn()) throw new Error("Sign in as Ms. Lin to remove students.");
    const cleanName = (studentName || "").trim();
    const code = normalizeClassCode(classCode);
    const uid = (learnerUid || "").trim().toUpperCase();
    if (!cleanName || !code) {
      throw new Error("Missing student name or class code.");
    }
    const targetLower = cleanName.toLowerCase();

    // 1. Delete all check-in rows for this student in this class
    const stuRows = await apiRequest(
      `/rest/v1/students?select=id,english_name,learner_uid&class_code=eq.${encodeURIComponent(code)}`,
      { useAuth: true }
    );
    const matchingStuIds = (stuRows || [])
      .filter((r) =>
        uid && r.learner_uid
          ? String(r.learner_uid).toUpperCase() === uid
          : (r.english_name || "").trim().toLowerCase() === targetLower
      )
      .map((r) => r.id);

    if (matchingStuIds.length > 0) {
      await apiRequest(`/rest/v1/students?id=in.(${matchingStuIds.join(",")})`, {
        method: "DELETE",
        useAuth: true,
        prefer: "return=minimal",
      });
    }

    // 2. Optionally delete matching quiz submissions in this class so duplicate/test accounts don't linger
    let removedSubmissions = 0;
    if (deleteSubmissions) {
      const subRows = await apiRequest(
        `/rest/v1/quiz_submissions?select=id,student_name,learner_uid&class_code=eq.${encodeURIComponent(code)}`,
        { useAuth: true }
      );
      const matchingSubIds = (subRows || [])
        .filter((r) =>
          uid && r.learner_uid
            ? String(r.learner_uid).toUpperCase() === uid
            : (r.student_name || "").trim().toLowerCase() === targetLower
        )
        .map((r) => r.id);

      if (matchingSubIds.length > 0) {
        await apiRequest(`/rest/v1/quiz_submissions?id=in.(${matchingSubIds.join(",")})`, {
          method: "DELETE",
          useAuth: true,
          prefer: "return=minimal",
        });
        removedSubmissions = matchingSubIds.length;
      }
    }

    return {
      removedStudents: matchingStuIds.length,
      removedSubmissions,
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
    isValidEmail,
    verifyClassCode,
    checkLearnerAccess,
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
    getPublicSession,
    isPublicSignedIn,
    sendPublicOtp,
    verifyPublicOtp,
    upsertPublicUserProfile,
    signOutPublic,
    getTeacherSession,
    isTeacherSignedIn,
    signInTeacher,
    signOutTeacher,
    fetchTeacherCloudOverview,
    createClassCode,
    updateClassCodeStatus,
    publishQuizToCloud,
    moveStudentClass,
    setStudentStatus,
    setPublicUserStatus,
    removeBlockedEntry,
    removeStudentFromClass,
    assignVisitorToClass,
    assignPublicUserToClass,
  };
})();
