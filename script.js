(function () {
  const I18n = window.Go3I18n;
  const Names = window.Go3Names;
  const Cloud = window.Go3Cloud;
  const Store = window.Go3Store;
  const Xlsx = window.Go3Xlsx;
  const TaiwanMap = window.Go3TaiwanMap;
  const TaiwanGeoQuiz = window.Go3TaiwanGeoQuiz;

  // 6 Classic Chinese Learning Proverbs (rotates automatically on every launch!)
  const PROVERB_IDX_KEY = "go3monkeys_proverb_idx";
  const learningProverbs = [
    {
      hans: "千里之行，始于足下",
      hant: "千里之行，始於足下",
      pinyin: "Qiānlǐ zhī xíng, shǐ yú zúxià",
      en: "“A journey of a thousand miles begins with a single step.”",
      authorEn: "Laozi · Tao Te Ching",
      authorHans: "—— 老子《道德经》",
      authorHant: "—— 老子《道德經》",
    },
    {
      hans: "温故知新",
      hant: "溫故知新",
      pinyin: "Wēn gù zhī xīn",
      en: "“By reviewing the old, we discover the new.”",
      authorEn: "Confucius · The Analects",
      authorHans: "—— 孔子《论语》",
      authorHant: "—— 孔子《論語》",
    },
    {
      hans: "学而时习之，不亦说乎",
      hant: "學而時習之，不亦說乎",
      pinyin: "Xué ér shí xí zhī, bú yì yuè hū",
      en: "“To learn and practice it often — isn't that a joy?”",
      authorEn: "Confucius · The Analects",
      authorHans: "—— 孔子《论语》",
      authorHant: "—— 孔子《論語》",
    },
    {
      hans: "三人行，必有我师焉",
      hant: "三人行，必有我師焉",
      pinyin: "Sān rén xíng, bì yǒu wǒ shī yān",
      en: "“When three walk together, there is always a teacher among them.”",
      authorEn: "Confucius · The Analects",
      authorHans: "—— 孔子《论语》",
      authorHant: "—— 孔子《論語》",
    },
    {
      hans: "学无止境",
      hant: "學無止境",
      pinyin: "Xué wú zhǐ jìng",
      en: "“Learning has no limits.”",
      authorEn: "Chinese Idiom · 成语",
      authorHans: "—— 中国成语",
      authorHant: "—— 中國成語",
    },
    {
      hans: "读书百遍，其义自见",
      hant: "讀書百遍，其義自見",
      pinyin: "Dú shū bǎi biàn, qí yì zì xiàn",
      en: "“Read a book a hundred times, and its meaning becomes clear.”",
      authorEn: "Classical Chinese Proverb",
      authorHans: "—— 中国古训",
      authorHant: "—— 中國古訓",
    },
  ];

  function getInitialProverbIndex() {
    try {
      const prev = Number(localStorage.getItem(PROVERB_IDX_KEY));
      const next = Number.isFinite(prev) ? (prev + 1) % learningProverbs.length : 0;
      localStorage.setItem(PROVERB_IDX_KEY, String(next));
      return next;
    } catch (_) {
      return 0;
    }
  }

  let currentProverbIndex = getInitialProverbIndex();

  function renderGateProverb() {
    const p = learningProverbs[currentProverbIndex] || learningProverbs[0];
    const zhEl = document.getElementById("gate-proverb-zh");
    const pyEl = document.getElementById("gate-proverb-py");
    const enEl = document.getElementById("gate-proverb-en");
    const authorEl = document.getElementById("gate-proverb-author");
    const pureZh = I18n.isPureChinese();

    if (zhEl) zhEl.textContent = I18n.scriptText(p.hans, p.hant);
    if (pyEl) pyEl.textContent = p.pinyin;
    if (enEl) enEl.textContent = p.en;
    if (authorEl) {
      authorEl.textContent = pureZh
        ? I18n.scriptText(p.authorHans, p.authorHant)
        : p.authorEn;
    }
  }

  // =========================================================
  // 1. CHARACTER DIALOGUES & STARTER FLASHCARDS (Simplified default, Traditional auto-mapped)
  // =========================================================
  const characterLines = {
    mslin: [
      {
        speaker: { "en-hans": "Ms. Lin", "zh-hans": "林老师", "zh-hant": "林老師" },
        hans: "你好！欢迎来到中文课！",
        hant: "你好！歡迎來到中文課！",
        pinyin: "Nǐ hǎo! Huānyíng lái dào Zhōngwén kè!",
        english: "Hello! Welcome to Chinese class!",
      },
      {
        speaker: { "en-hans": "Ms. Lin", "zh-hans": "林老师", "zh-hant": "林老師" },
        hans: "你准备好了吗？我们一起学中文！",
        hant: "你準備好了嗎？我們一起學中文！",
        pinyin: "Nǐ zhǔnbèi hǎo le ma? Wǒmen yìqǐ xué Zhōngwén!",
        english: "Are you ready? Let's learn Chinese together!",
      },
      {
        speaker: { "en-hans": "Ms. Lin", "zh-hans": "林老师", "zh-hant": "林老師" },
        hans: "太棒了！你做得很好！",
        hant: "太棒了！你做得很好！",
        pinyin: "Tài bàng le! Nǐ zuò de hěn hǎo!",
        english: "Awesome! You are doing a great job!",
      },
    ],
    monkey1: [
      {
        speaker: { "en-hans": "Momo (Monkey 1)", "zh-hans": "莫莫（小猴一）", "zh-hant": "莫莫（小猴一）" },
        hans: "一！你好，我是小猴子！",
        hant: "一！你好，我是小猴子！",
        pinyin: "Yī! Nǐ hǎo, wǒ shì xiǎo hóuzi!",
        english: "One! Hello, I'm a little monkey!",
      },
      {
        speaker: { "en-hans": "Momo (Monkey 1)", "zh-hans": "莫莫（小猴一）", "zh-hant": "莫莫（小猴一）" },
        hans: "谢谢老师！",
        hant: "謝謝老師！",
        pinyin: "Xièxie lǎoshī!",
        english: "Thank you, teacher!",
      },
    ],
    monkey2: [
      {
        speaker: { "en-hans": "Bobo (Monkey 2)", "zh-hans": "波波（小猴二）", "zh-hant": "波波（小猴二）" },
        hans: "二！我喜欢荡秋千！",
        hant: "二！我喜歡盪鞦韆！",
        pinyin: "Èr! Wǒ xǐhuan dàng qiūqiān!",
        english: "Two! I love to swing!",
      },
      {
        speaker: { "en-hans": "Bobo (Monkey 2)", "zh-hans": "波波（小猴二）", "zh-hant": "波波（小猴二）" },
        hans: "我们一起数一、二、三！",
        hant: "我們一起數一、二、三！",
        pinyin: "Wǒmen yìqǐ shǔ yī, èr, sān!",
        english: "Let's count 1, 2, 3 together!",
      },
    ],
    monkey3: [
      {
        speaker: { "en-hans": "Kiki (Monkey 3)", "zh-hans": "奇奇（小猴三）", "zh-hant": "奇奇（小猴三）" },
        hans: "三！学中文真好玩！",
        hant: "三！學中文真好玩！",
        pinyin: "Sān! Xué Zhōngwén zhēn hǎowán!",
        english: "Three! Learning Chinese is so much fun!",
      },
      {
        speaker: { "en-hans": "Kiki (Monkey 3)", "zh-hans": "奇奇（小猴三）", "zh-hant": "奇奇（小猴三）" },
        hans: "再见！明天见！",
        hant: "再見！明天見！",
        pinyin: "Zàijiàn! Míngtiān jiàn!",
        english: "Goodbye! See you tomorrow!",
      },
    ],
  };

  const vocabulary = [
    { emoji: "👋", hans: "你好", hant: "你好", pinyin: "Nǐ hǎo", meaning: "Hello" },
    { emoji: "🙏", hans: "谢谢", hant: "謝謝", pinyin: "Xièxie", meaning: "Thank you" },
    { emoji: "👩‍🏫", hans: "老师", hant: "老師", pinyin: "Lǎoshī", meaning: "Teacher" },
    { emoji: "🐒", hans: "猴子", hant: "猴子", pinyin: "Hóuzi", meaning: "Monkey" },
    { emoji: "🌟", hans: "太棒了", hant: "太棒了", pinyin: "Tài bàng le", meaning: "Awesome!" },
    { emoji: "👋", hans: "再见", hant: "再見", pinyin: "Zàijiàn", meaning: "Goodbye" },
  ];

  // Companion Monkey Profiles (Voice Gender + Pitch/Rate + Personality)
  const COMPANION_KEY = "go3monkeys_companion_monkey";
  const characterVoiceProfiles = {
    mslin: {
      gender: "female",
      // 晓伊 (Xiaoyi) has crisper Standard Mandarin retroflex ("lǎo shr") than softer 晓晓; calm adult teacher pitch/rate!
      preferredNames: ["晓伊", "xiaoyi", "晓晓", "xiaoxiao", "曉臻", "hsiaochen", "google 普通话", "meijia", "tingting", "ting-ting", "huihui"],
      pitch: 0.95,
      rate: 0.85,
      fallbackPitch: 0.98,
      fallbackRate: 0.85,
    },
    monkey1: {
      // Momo — energetic boy monkey (Standard Mandarin ONLY — 云夏 is Microsoft's boy neural voice!)
      gender: "male",
      preferredNames: ["云夏", "yunxia", "云希", "yunxi", "云健", "yunjian", "雲哲", "yunjhe", "kangkang", "zhiwei", "云扬", "yunyang"],
      pitch: 1.06,
      rate: 0.95,
      fallbackPitch: 0.88,
      fallbackRate: 0.95,
    },
    monkey2: {
      // Bobo — playful boy monkey (Standard Mandarin ONLY)
      gender: "male",
      preferredNames: ["云希", "yunxi", "云扬", "yunyang", "云健", "yunjian", "雲哲", "yunjhe", "zhiwei", "kangkang"],
      pitch: 0.92,
      rate: 0.9,
      fallbackPitch: 0.82,
      fallbackRate: 0.88,
    },
    monkey3: {
      // Kiki — bright, sweet girl monkey (distinct neural voice 晓晓 so Ms. Lin=晓伊 and Kiki=晓晓 never sound alike!)
      gender: "female",
      preferredNames: ["晓晓", "xiaoxiao", "曉雨", "hsiaoyu", "晓伊", "xiaoyi", "google 普通话", "yaoyao", "hanhan", "曉臻", "hsiaochen"],
      pitch: 1.15,
      rate: 1.02,
      fallbackPitch: 1.18,
      fallbackRate: 1.02,
    },
  };

  const companionMeta = {
    monkey1: {
      id: "monkey1",
      name: { "en-hans": "Momo", "en-hant": "Momo", "zh-hans": "莫莫", "zh-hant": "莫莫" },
      icon: "🐵🔴",
      badge: "一",
      greetHans: "太棒了！我是莫莫，我们一起学中文吧！",
      greetHant: "太棒了！我是莫莫，我們一起學中文吧！",
      greetEn: "Awesome! I'm Momo — let's learn Chinese together!",
    },
    monkey2: {
      id: "monkey2",
      name: { "en-hans": "Bobo", "en-hant": "Bobo", "zh-hans": "波波", "zh-hant": "波波" },
      icon: "🐵🟡",
      badge: "二",
      greetHans: "耶！我是波波，我们一起闯关吧！",
      greetHant: "耶！我是波波，我們一起闖關吧！",
      greetEn: "Yay! I'm Bobo — let's swing into learning!",
    },
    monkey3: {
      id: "monkey3",
      name: { "en-hans": "Kiki", "en-hant": "Kiki", "zh-hans": "奇奇", "zh-hant": "奇奇" },
      icon: "🐵🎀",
      badge: "三",
      greetHans: "你好呀！我是奇奇，一起收集星星吧！",
      greetHant: "你好呀！我是奇奇，一起收集星星吧！",
      greetEn: "Hi there! I'm Kiki — let's collect stars together!",
    },
    mslin: {
      id: "mslin",
      name: { "en-hans": "Ms. Lin", "en-hant": "Ms. Lin", "zh-hans": "林老师", "zh-hant": "林老師" },
      icon: "👩‍🏫",
      badge: "师",
      greetHans: "你好！我是林老师，我们一步一步一起学中文！",
      greetHant: "你好！我是林老師，我們一步一步一起學中文！",
      greetEn: "Hello! I'm Ms. Lin — let's learn Chinese step-by-step!",
    },
  };

  function loadCompanion() {
    try {
      const saved = localStorage.getItem(COMPANION_KEY);
      if (companionMeta[saved]) return saved;
    } catch (_) {}
    return "monkey1";
  }

  const PACE_KEY = "go3monkeys_learner_pace";
  const YEAR_KEY = "go3monkeys_study_year";
  const CE_MODE_KEY = "go3monkeys_ce_mode";
  const SPIRAL_MODE_KEY = "go3monkeys_spiral_review";
  const APP_VERSION = "v56 · Dec 31";
  const versionBadgeEl = document.getElementById("app-version-badge");
  if (versionBadgeEl) versionBadgeEl.textContent = APP_VERSION;

  const STUDY_YEAR_ORDER = [
    "Year 1 · Foundations",
    "Year 2 · Developing",
    "Year 3 · Connecting",
    "Year 4 · Intermediate",
    "AP Chinese · Advanced",
  ];

  function getYearOrderIndex(studyYear) {
    return STUDY_YEAR_ORDER.indexOf(studyYear || "");
  }

  function getCeMaxQuestions(studyYear) {
    return getYearOrderIndex(studyYear) === 0 ? 10 : 12;
  }

  function getYearShortLabel(studyYear) {
    const idx = getYearOrderIndex(studyYear);
    if (I18n.isPureChinese()) {
      const zh = [
        I18n.scriptText("一年级", "一年級"),
        I18n.scriptText("二年级", "二年級"),
        I18n.scriptText("三年级", "三年級"),
        I18n.scriptText("四年级", "四年級"),
        I18n.scriptText("AP高级", "AP高級"),
      ];
      return idx >= 0 ? zh[idx] : I18n.scriptText("全部年级", "全部年級");
    }
    const en = ["Year 1", "Year 2", "Year 3", "Year 4", "AP"];
    return idx >= 0 ? en[idx] : "All Years";
  }

  const SHELF_KEY = "go3monkeys_active_shelf";
  const STUDENT_KEY = "go3monkeys_active_student";
  const CLASS_CODE_KEY = "go3monkeys_class_code";
  const LEARNER_UID_KEY = "go3monkeys_learner_uid";
  const GEO_COUNTRY_KEY = "go3monkeys_geo_country";
  const GEO_REGION_KEY = "go3monkeys_geo_region";
  const LAST_PASS_KEY = "go3monkeys_last_pass_v1";
  const STUDY_PROGRESS_KEY = "go3monkeys_study_progress_v1";
  const DEVICE_PASS_TTL_MS = 30 * 24 * 60 * 60 * 1000; // 30-day remembered student pass on their own device

  function loadAllStudyProgress() {
    try {
      const raw = localStorage.getItem(STUDY_PROGRESS_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (_) {
      return {};
    }
  }

  function saveAllStudyProgress(map) {
    try { localStorage.setItem(STUDY_PROGRESS_KEY, JSON.stringify(map)); } catch (_) {}
  }

  function getStudentFirstName(fullName) {
    const clean = (fullName || "").trim();
    if (!clean) return "";
    return clean.split(/\s+/)[0];
  }

  function getProgressStudentKey() {
    return (activeLibraryStudent || "guest").trim().toLowerCase() || "guest";
  }

  function getStudentStudyProgress() {
    const all = loadAllStudyProgress();
    const key = getProgressStudentKey();
    if (!all[key]) all[key] = { decks: {}, pyramids: {}, ceLevels: {} };
    if (!all[key].decks) all[key].decks = {};
    if (!all[key].pyramids) all[key].pyramids = {};
    if (!all[key].ceLevels) all[key].ceLevels = {};
    return all[key];
  }

  function getQuizCeLevel(quizId) {
    if (!quizId) return 0;
    const levels = getStudentStudyProgress().ceLevels || {};
    return Math.max(0, Number(levels[quizId]) || 0);
  }

  function setQuizCeLevel(quizId, level) {
    if (!quizId) return 0;
    const all = loadAllStudyProgress();
    const key = getProgressStudentKey();
    if (!all[key]) all[key] = { decks: {}, pyramids: {}, ceLevels: {} };
    if (!all[key].ceLevels) all[key].ceLevels = {};
    all[key].ceLevels[quizId] = Math.max(0, Number(level) || 0);
    saveAllStudyProgress(all);
    return all[key].ceLevels[quizId];
  }

  function markFlashcardSeen(deckId, cardIdx, totalCards) {
    if (!deckId || totalCards <= 0) return false;
    const all = loadAllStudyProgress();
    const key = getProgressStudentKey();
    if (!all[key]) all[key] = { decks: {}, pyramids: {} };
    if (!all[key].decks) all[key].decks = {};
    const entry = all[key].decks[deckId] || { seen: [], total: totalCards, completed: false };
    entry.total = totalCards;
    if (!Array.isArray(entry.seen)) entry.seen = [];
    const wasDone = Boolean(entry.completed);
    if (!entry.seen.includes(cardIdx)) entry.seen.push(cardIdx);
    if (entry.seen.length >= totalCards) {
      entry.completed = true;
      entry.completedAt = entry.completedAt || new Date().toISOString();
    }
    all[key].decks[deckId] = entry;
    saveAllStudyProgress(all);
    return !wasDone && entry.completed;
  }

  function markPyramidCompleted(pyrId) {
    if (!pyrId) return;
    const all = loadAllStudyProgress();
    const key = getProgressStudentKey();
    if (!all[key]) all[key] = { decks: {}, pyramids: {} };
    if (!all[key].pyramids) all[key].pyramids = {};
    if (!all[key].pyramids[pyrId]) {
      all[key].pyramids[pyrId] = { completed: true, completedAt: new Date().toISOString() };
      saveAllStudyProgress(all);
    }
  }

  const DECK_QUIZ_ALIAS_MAP = {
    "deck-y1-greetings": "quiz-greetings-1",
    "deck-y1-numbers": "quiz-numbers-1",
    "deck-y2-radicals": "quiz-bobo-radicals",
    "deck-kiki-holidays": "quiz-kiki-festivals",
    "deck-ap-culture": "quiz-ap-culture-1",
    "deck-y1-weather-feelings": "quiz-y1-weather",
    "deck-y1-sports-hobbies": "quiz-y1-sports",
    "deck-y2-home-clothes": "quiz-y2-home",
    "deck-y4-travel-arch": "quiz-y4-travel-future",
    "deck-y4-future-career": "quiz-y4-travel-future",
    "deck-y4-traditional-arts": "quiz-y4-arts-idioms",
    "deck-y4-environment-idioms": "quiz-y4-arts-idioms",
    "deck-ap-connectors": "quiz-ap-3ps-frq",
    "deck-ap-3ps": "quiz-ap-3ps-frq",
    "deck-ap-society": "quiz-ap-3ps-frq",
  };

  function findMatchingQuizForDeck(deckId) {
    if (!deckId) return null;
    const directId = DECK_QUIZ_ALIAS_MAP[deckId] || `quiz-${deckId.replace(/^deck-/, "")}`;
    return Store.getQuizById(directId);
  }

  function findMatchingDeckForQuiz(quizId) {
    if (!quizId) return null;
    const decks = Store.getDecks();
    const directDeckId = `deck-${quizId.replace(/^quiz-/, "")}`;
    const direct = decks.find((d) => d.id === directDeckId);
    if (direct) return direct;
    const aliasDeckId = Object.keys(DECK_QUIZ_ALIAS_MAP).find((dk) => DECK_QUIZ_ALIAS_MAP[dk] === quizId);
    if (aliasDeckId) {
      const hit = decks.find((d) => d.id === aliasDeckId);
      if (hit) return hit;
    }
    return null;
  }

  const paceProfiles = {
    explorer: {
      label: "Playful Montessori (K–2)",
      rateDelta: -0.05,
      summary: "Monkeys speak slowly with playful cheers & picture cues — ideal for K–2 beginners!",
      correctMsg: (name) => `${name}: ${I18n.scriptText("太棒了！", "太棒了！")} ⭐ Awesome job!`,
      wrongMsg: (name) => `${name}: ${I18n.scriptText("没关系，加油！", "沒關係，加油！")} Let's keep trying!`,
    },
    builder: {
      label: "Guided Mastery (Grades 3–5)",
      rateDelta: 0,
      summary: "Monkeys highlight Montessori radicals & character patterns at a steady pace!",
      correctMsg: (name) => `${name}: ${I18n.scriptText("很棒！", "很棒！")} Notice the character pattern!`,
      wrongMsg: (name) => `${name}: ${I18n.scriptText("再想想！", "再想想！")} Check the radical clue next time.`,
    },
    accelerated: {
      label: "Accelerated / AP Coach (6–12 & AP)",
      rateDelta: 0.07,
      summary: "Smart study-coach mode — natural fluent pace, tone/grammar notes & AP theme insights (great for 1st-year 8th graders or AP students!).",
      correctMsg: (name) => `${name} (Coach): ${I18n.scriptText("准确！", "準確！")} Solid mastery — keep the momentum.`,
      wrongMsg: (name) => `${name} (Coach): ${I18n.scriptText("注意细节！", "注意細節！")} Review the structure and tone pair.`,
    },
  };

  function loadSetting(key, fallback) {
    try {
      return localStorage.getItem(key) || fallback;
    } catch (_) {
      return fallback;
    }
  }

  function detectDefaultGeo() {
    try {
      const tz = (Intl.DateTimeFormat().resolvedOptions().timeZone || "").toLowerCase();
      if (tz.includes("taipei")) return { country: "Taiwan", region: "Taipei" };
      if (tz.includes("chicago") || tz.includes("dallas")) return { country: "United States", region: "Texas" };
      if (tz.includes("los_angeles")) return { country: "United States", region: "California" };
      if (tz.includes("new_york")) return { country: "United States", region: "New York" };
      if (tz.includes("denver") || tz.includes("phoenix")) return { country: "United States", region: "" };
      if (tz.startsWith("america/toronto") || tz.startsWith("america/vancouver")) return { country: "Canada", region: "" };
      if (tz.includes("london")) return { country: "United Kingdom", region: "" };
      if (tz.includes("singapore")) return { country: "Singapore", region: "" };
      if (tz.includes("tokyo")) return { country: "Japan", region: "" };
      if (tz.includes("hong_kong")) return { country: "Hong Kong", region: "" };
      if (tz.includes("shanghai")) return { country: "China", region: "" };
      if (tz.startsWith("australia/")) return { country: "Australia", region: "" };
      if (tz.includes("berlin")) return { country: "Germany", region: "" };
      if (tz.includes("paris")) return { country: "France", region: "" };
    } catch (_) {}
    return { country: "", region: "" };
  }

  function generateLearnerUid(classCode, name) {
    // Deterministic 6-hex ID by default so existing single-name students keep their history,
    // while explicit Student IDs (G3M-XXXXXX) separate duplicate names in the same class!
    const seed = `${(classCode || "").trim().toUpperCase()}::${(name || "").trim().toLowerCase()}`;
    let h = 2166136261;
    for (let i = 0; i < seed.length; i++) {
      h ^= seed.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return `G3M-${(h >>> 0).toString(16).toUpperCase().padStart(6, "0").slice(0, 6)}`;
  }

  const defaultGeo = detectDefaultGeo();
  let selectedCompanion = loadCompanion();
  let selectedStudyYear = loadSetting(YEAR_KEY, "Year 1 · Foundations");
  let selectedShelf = loadSetting(SHELF_KEY, "all");
  let ceModeEnabled = loadSetting(CE_MODE_KEY, "false") === "true";
  let spiralReviewEnabled = loadSetting(SPIRAL_MODE_KEY, "true") !== "false";
  let activeLibraryStudent = loadSetting(STUDENT_KEY, "");
  let activeClassCode = loadSetting(CLASS_CODE_KEY, "");
  let activeLearnerUid = loadSetting(LEARNER_UID_KEY, "");
  let activeGeoCountry = loadSetting(GEO_COUNTRY_KEY, defaultGeo.country);
  let activeGeoRegion = loadSetting(GEO_REGION_KEY, defaultGeo.region);
  let activeCheckInMode = "class"; // "class" | "public"
  let pendingPublicEmail = "";
  let pendingPublicName = "";
  let pendingPublicZh = "";
  let pendingPublicCountry = "";
  let pendingPublicRegion = "";
  let cloudLibraryMap = {}; // quizId -> { bestPercent, bestScore, bestTotal, attempts }

  function loadDevicePass() {
    try {
      const raw = localStorage.getItem(LAST_PASS_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (!parsed || !parsed.name || !parsed.classCode) return null;
      if (parsed.expiresAt && Date.now() > parsed.expiresAt) {
        localStorage.removeItem(LAST_PASS_KEY);
        return null;
      }
      return parsed;
    } catch (_) {
      return null;
    }
  }

  function saveDevicePass({ name, chineseName, classCode }) {
    if (!name || !classCode) return;
    try {
      localStorage.setItem(
        LAST_PASS_KEY,
        JSON.stringify({
          name: name.trim(),
          chineseName: (chineseName || "").trim(),
          classCode: classCode.trim().toUpperCase(),
          savedAt: Date.now(),
          expiresAt: Date.now() + DEVICE_PASS_TTL_MS,
        })
      );
    } catch (_) {}
  }

  function clearDevicePass() {
    try { localStorage.removeItem(LAST_PASS_KEY); } catch (_) {}
  }
  let isEditingStudentName = !activeLibraryStudent;
  let selectedPace = paceProfiles[loadSetting(PACE_KEY, "explorer")] ? loadSetting(PACE_KEY, "explorer") : "explorer";
  let cachedVoices = [];

  // Flashcards & Grammar Pyramid state
  let activeDeckId = "";
  let currentCardIndex = 0;
  let isCardRevealed = false;
  let starsEarned = 0;
  const revealedCards = new Set();
  let activePyramidId = "";
  let pyramidRevealedSteps = 1;

  // Excel Importer state
  let loadedWorkbook = null;
  let loadedWorkbookName = "";
  let extractedSheetVocab = [];

  // App UI state
  let activeView = "gate"; // "gate" | "landing" | "classroom" | "dashboard"
  let activeStation = "library"; // "library" | "flashcards" | "pyramid" | "quizzes" | "taiwan"
  let activeTaiwanCategory = "all";
  let activeTaiwanPane = "map"; // "map" | "geoquiz"
  let taiwanMapLoaded = false;
  let taiwanGeoInitialized = false;
  let activeTab = "overview";
  let analyticsDiffFilter = "all";
  let soundEnabled = true;
  let introTimer = null;
  let classroomTransitionTimer = null;
  let lastLineObj = {
    speaker: { "en-hans": "Ms. Lin", "en-hant": "Ms. Lin", "zh-hans": "林老师", "zh-hant": "林老師" },
    hans: "你好！我是林老师！",
    hant: "你好！我是林老師！",
    pinyin: "Nǐ hǎo! Wǒ shì Lín lǎoshī!",
    english: "Hello! I'm Ms. Lin!",
  };
  let lastSpeakerKey = "mslin";
  const lineIndexByChar = { mslin: 0, monkey1: 0, monkey2: 0, monkey3: 0 };

  // Varied non-repeating Quiz Feedback Phrase Pools (Mandarin + English, pure Chinese in 简体/繁體!)
  const QUIZ_CORRECT_PHRASES = [
    { hans: "太棒了！", hant: "太棒了！", en: "Awesome!" },
    { hans: "答对了！", hant: "答對了！", en: "You got it right!" },
    { hans: "真厉害！", hant: "真厲害！", en: "Amazing!" },
    { hans: "好聪明！", hant: "好聰明！", en: "So clever!" },
    { hans: "做得好！", hant: "做得好！", en: "Well done!" },
    { hans: "完全正确！", hant: "完全正確！", en: "Spot on!" },
    { hans: "太出色了！", hant: "太出色了！", en: "Outstanding!" },
    { hans: "很棒哦！", hant: "很棒哦！", en: "Nicely done!" },
    { hans: "进步真大！", hant: "進步真大！", en: "Great progress!" },
    { hans: "太赞了！", hant: "太讚了！", en: "Brilliant!" },
    { hans: "学得真快！", hant: "學得真快！", en: "Fast learner!" },
    { hans: "了不起！", hant: "了不起！", en: "Terrific!" },
    { hans: "超级厉害！", hant: "超級厲害！", en: "Super impressive!" },
    { hans: "满分表现！", hant: "滿分表現！", en: "Gold-star work!" },
  ];

  const QUIZ_RETRY_PHRASES = [
    { hans: "差点儿就对了，再试一次！", hant: "差點兒就對了，再試一次！", en: "Almost! Try again!" },
    { hans: "很接近了，再选一次吧！", hant: "很接近了，再選一次吧！", en: "So close — pick another one!" },
    { hans: "没关系，再想想看！", hant: "沒關係，再想想看！", en: "No worries, think it over!" },
    { hans: "快对了，你可以的！", hant: "快對了，你可以的！", en: "Nearly there — you've got this!" },
    { hans: "别着急，再仔细看看！", hant: "別著急，再仔細看看！", en: "No rush — take another look!" },
    { hans: "换一个试试，加油！", hant: "換一個試試，加油！", en: "Try a different choice — keep going!" },
    { hans: "再听一次发音，再试试！", hant: "再聽一次發音，再試試！", en: "Tap Listen and give it another try!" },
    { hans: "好接近哦，再来一次！", hant: "好接近哦，再來一次！", en: "Getting warmer — try once more!" },
    { hans: "慢慢来，再想一想！", hant: "慢慢來，再想一想！", en: "Take your time and think again!" },
    { hans: "再挑一个吧，加油！", hant: "再挑一個吧，加油！", en: "Try another answer — you can do it!" },
    { hans: "不要放弃，再试一次！", hant: "不要放棄，再試一次！", en: "Don't give up — try again!" },
    { hans: "仔细看看字形，再试试！", hant: "仔細看看字形，再試試！", en: "Check the character clues and try again!" },
  ];

  const QUIZ_RECOVERED_PHRASES = [
    { hans: "对啦！这次答对了！", hant: "對啦！這次答對了！", en: "Yes! You got it on your retry!" },
    { hans: "太好了，你改正过来了！", hant: "太好了，你改正過來了！", en: "Great recovery — you nailed it!" },
    { hans: "你看，再试一次就对了！", hant: "你看，再試一次就對了！", en: "See? Trying again paid off!" },
    { hans: "真棒，自己找到答案了！", hant: "真棒，自己找到答案了！", en: "Awesome self-correction!" },
    { hans: "答对了，坚持真棒！", hant: "答對了，堅持真棒！", en: "Got it — great persistence!" },
    { hans: "这次完全正确！", hant: "這次完全正確！", en: "Spot on this time!" },
    { hans: "好厉害，立刻就改对了！", hant: "好厲害，立刻就改對了！", en: "Nice catch — right on!" },
    { hans: "加油成功，答对了！", hant: "加油成功，答對了！", en: "Way to stick with it — correct!" },
  ];

  const QUIZ_MISS_FINAL_PHRASES = [
    { hans: "没关系，记住正确答案哦！", hant: "沒關係，記住正確答案哦！", en: "No worries — remember the highlighted answer!" },
    { hans: "下次一定能答对，加油！", hant: "下次一定能答對，加油！", en: "You'll nail it next time — keep going!" },
    { hans: "现在学会了，我们看下一题！", hant: "現在學會了，我們看下一題！", en: "Now you know it — onward!" },
    { hans: "多练习一次就会记住啦！", hant: "多練習一次就會記住啦！", en: "One more practice and it'll stick!" },
    { hans: "记住它，下回拿金星！", hant: "記住它，下回拿金星！", en: "Remember this one for your Gold Star!" },
    { hans: "好机会学习这个词，加油！", hant: "好機會學習這個詞，加油！", en: "Great chance to learn this word!" },
  ];

  const QUIZ_FINISH_PHRASES = [
    { hans: "太棒了！你完成了这次测验！", hant: "太棒了！你完成了這次測驗！", en: "Awesome!" },
    { hans: "真厉害！你的中文越来越好了！", hant: "真厲害！你的中文越來越好了！", en: "Amazing!" },
    { hans: "做得真好！为你鼓掌！", hant: "做得真好！為你鼓掌！", en: "Well done!" },
    { hans: "太出色了！继续加油哦！", hant: "太出色了！繼續加油哦！", en: "Outstanding!" },
    { hans: "好样的！又多掌握了好多中文！", hant: "好樣的！又多掌握了好多中文！", en: "Terrific!" },
  ];

  const phraseBagState = {};
  function pickVariedPhrase(pool, bagKey) {
    if (!phraseBagState[bagKey] || phraseBagState[bagKey].length === 0) {
      phraseBagState[bagKey] = shuffleIndices(pool.length);
    }
    const idx = phraseBagState[bagKey].pop();
    return pool[idx] || pool[0];
  }

  function formatBuddyLine(buddyName, phraseObj, suffixEn = "") {
    const zh = I18n.scriptText(phraseObj.hans, phraseObj.hant);
    if (I18n.isPureChinese()) return `${buddyName}: ${zh}`;
    const tail = suffixEn ? ` ${suffixEn}` : "";
    return `${buddyName}: ${zh} ${phraseObj.en}${tail}`;
  }

  // Live Student Quiz Runner state (randomized question & option order + 2-chance Montessori retry + CE/Spiral/Pools!)
  let activeQuiz = null;
  let activeQuizMode = "standard"; // "standard" | "pool-completed" | "pool-all"
  let activeQuizRunTitle = "";
  let activeQuizCeBonusCount = 0;
  let activeQuizCeMaxBonus = 0;
  let activeQuizSpiralCount = 0;
  let quizRunItems = []; // [{ question, coreOrigIdx, badgeType, badgeLabel, optOrder }]
  let activeStudentName = "";
  let quizQIndex = 0;
  let quizAnswers = [];
  let quizFirstTryCorrect = 0;
  let quizOptionLocked = false;
  let quizQAttempts = 0;
  let quizRecoveredCount = 0;
  const MAX_QUIZ_TRIES = 2;

  function shuffleIndices(length) {
    const arr = Array.from({ length }, (_, i) => i);
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  // PWA install event
  let deferredInstallPrompt = null;

  // =========================================================
  // 2. MULTI-VOICE SPEECH SYNTHESIS (Female Ms. Lin + Boy/Girl Monkeys)
  // =========================================================
  function refreshVoices() {
    if ("speechSynthesis" in window) {
      cachedVoices = window.speechSynthesis.getVoices() || [];
    }
  }
  refreshVoices();
  if ("speechSynthesis" in window && typeof window.speechSynthesis.addEventListener === "function") {
    window.speechSynthesis.addEventListener("voiceschanged", refreshVoices);
  }

  function isMandarinVoice(voice) {
    const lang = (voice.lang || "").toLowerCase().replace("_", "-");
    const name = (voice.name || "").toLowerCase();

    // Strictly exclude Cantonese / Hong Kong / Macau AND non-standard regional dialects (Northeastern, Shaanxi, Sichuan, etc.)
    if (
      lang.includes("hk") ||
      lang.includes("mo") ||
      lang.includes("liaoning") ||
      lang.includes("shaanxi") ||
      lang.includes("sichuan") ||
      lang.includes("shandong") ||
      lang.includes("henan") ||
      lang.startsWith("yue") ||
      lang.startsWith("wuu") ||
      /cantonese|hong\s*kong|粤|粵|sinji|sin-ji|hiugaai|hiumaan|wanlung|danny|tracy|shanshan|northeastern|zhongyuan|shaanxi|liaoning|sichuan|xiaobei|xiaoni|晓北|晓妮/.test(name)
    ) {
      return false;
    }

    // Accept Mandarin locales (zh-CN, zh-TW, zh-SG, zh-Hans, zh-Hant, cmn, or generic zh)
    return (
      lang === "zh" ||
      lang.startsWith("zh-cn") ||
      lang.startsWith("zh-tw") ||
      lang.startsWith("zh-sg") ||
      lang.startsWith("zh-hans") ||
      lang.startsWith("zh-hant") ||
      lang.startsWith("cmn")
    );
  }

  function pickVoiceForCharacter(charKey) {
    refreshVoices();
    const profile = characterVoiceProfiles[charKey] || characterVoiceProfiles.mslin;
    const preferredLang = I18n.speechLang().toLowerCase(); // zh-cn or zh-tw

    const mandarinVoices = cachedVoices.filter(isMandarinVoice);
    if (mandarinVoices.length === 0) {
      return { voice: null, matchedGender: false };
    }

    // Prefer high-quality Natural/Online/Google neural voices over legacy robotic voices
    const rankNatural = (list) =>
      list.slice().sort((a, b) => {
        const score = (v) => {
          const n = (v.name || "").toLowerCase();
          if (n.includes("natural") || n.includes("online")) return 0;
          if (n.includes("google") || n.includes("siri")) return 1;
          return 2;
        };
        return score(a) - score(b);
      });

    // Prefer voices matching current script locale (zh-CN for Simplified, zh-TW for Traditional), then all Mandarin
    const localeVoices = rankNatural(
      mandarinVoices.filter((v) =>
        (v.lang || "").toLowerCase().replace("_", "-").startsWith(preferredLang)
      )
    );
    const allMandarinRanked = rankNatural(mandarinVoices);
    const orderedPools = localeVoices.length > 0 ? [localeVoices, allMandarinRanked] : [allMandarinRanked];

    for (const pool of orderedPools) {
      for (const kw of profile.preferredNames) {
        const hit = pool.find((v) => (v.name || "").toLowerCase().includes(kw));
        if (hit) {
          return { voice: hit, matchedGender: true };
        }
      }
    }

    // Secondary gender hint match in Mandarin voice name (English Pinyin + Chinese Hanzi names!)
    const genderRegex =
      profile.gender === "male"
        ? /\b(male|man|boy|yun|kang|zhiwei|li-mu|limu)\b|[云雲康伟偉]/i
        : /\b(female|woman|girl|xiao|hsiao|hui|yao|mei|ting|han|yu-shu)\b|[晓曉美婷慧瑶瑤]/i;

    for (const pool of orderedPools) {
      const hit = pool.find((v) => genderRegex.test(v.name || ""));
      if (hit) {
        return { voice: hit, matchedGender: true };
      }
    }

    // Fallback: use the best Mandarin voice for the active locale and differentiate cleanly via pitch/rate
    const pool = orderedPools[0];
    const indexMap = { mslin: 0, monkey1: 1, monkey2: 2, monkey3: 3 };
    const idx = (indexMap[charKey] || 0) % pool.length;
    return { voice: pool[idx], matchedGender: false };
  }

  // =========================================================
  // 2B. LIVE WAVE / DOCK-MAGNIFICATION CHARACTER READING TRACKER
  // =========================================================
  let activeWaveState = null;

  function stopReadingWave() {
    if (!activeWaveState) return;
    const { el, container, timers, origText } = activeWaveState;
    (timers || []).forEach((t) => clearTimeout(t));
    if (container) container.classList.remove("is-speaking");
    if (el && el.dataset.ttsWrapped === "1") {
      // Only restore plain text if the wrapped spans are still inside el
      if (el.querySelector(".tts-char")) {
        el.textContent = origText;
      }
      delete el.dataset.ttsWrapped;
      el.classList.remove("tts-reading-active");
    }
    activeWaveState = null;
  }

  function normalizeTtsMatch(str) {
    return String(str || "")
      .replace(/[\s，。！？、,.!?；;：:"'“”‘’（）()·\-🔊]/g, "")
      .trim();
  }

  function resolveAutoHighlightEl(spokenText) {
    const cleanSpoken = normalizeTtsMatch(spokenText);
    if (!cleanSpoken) return null;

    const candidates = [];
    if (activeView === "gate") {
      candidates.push(document.getElementById("gate-proverb-zh"));
    } else if (activeView === "landing") {
      candidates.push(document.getElementById("speech-hanzi"));
    } else if (activeView === "classroom") {
      if (activeStation === "flashcards") {
        candidates.push(document.getElementById("card-hanzi"));
      } else if (activeStation === "quizzes") {
        candidates.push(document.getElementById("quiz-question-hanzi"));
      } else if (activeStation === "pyramid") {
        document.querySelectorAll("#pyramid-tiers .pyramid-tier-hanzi").forEach((el) => candidates.push(el));
      } else if (activeStation === "taiwan") {
        document.querySelectorAll("#taiwan-phrases-row .taiwan-phrase-zh, #taiwan-spots-grid .taiwan-spot-zh").forEach((el) => candidates.push(el));
      }
    }

    for (const el of candidates) {
      if (!el || el.offsetParent === null) continue;
      const cleanEl = normalizeTtsMatch(el.textContent);
      if (!cleanEl) continue;
      if (cleanEl === cleanSpoken || cleanEl.includes(cleanSpoken) || cleanSpoken.includes(cleanEl)) {
        return el;
      }
    }
    return null;
  }

  function startReadingWave(el, spokenText, rate = 0.9) {
    stopReadingWave();
    if (!el) return null;

    const origText = el.textContent || "";
    const chars = Array.from(origText);
    if (chars.length === 0) return null;

    const container = el.closest(
      ".speech-banner, .gate-proverb-card, .flashcard, .quiz-question-card, .pyramid-tier-btn, .taiwan-phrase-btn, .taiwan-spot-card"
    );

    // Build per-character spans for the smooth Dock-magnification / sand-burrow wave!
    const frag = document.createDocumentFragment();
    const spans = chars.map((ch) => {
      const sp = document.createElement("span");
      const isSpace = /\s/.test(ch);
      sp.className = isSpace ? "tts-char tts-space" : "tts-char";
      sp.textContent = isSpace ? "\u00A0" : ch;
      frag.appendChild(sp);
      return sp;
    });

    el.textContent = "";
    el.appendChild(frag);
    el.dataset.ttsWrapped = "1";
    el.classList.add("tts-reading-active");
    if (container) container.classList.add("is-speaking");

    // Compute starting offset if spokenText is a suffix/substring of origText (e.g. Beat 2 "你叫什么名字？")
    let startOffset = 0;
    const cleanOrig = origText;
    const cleanSub = String(spokenText || "").trim();
    if (cleanSub && cleanOrig.includes(cleanSub)) {
      startOffset = cleanOrig.indexOf(cleanSub);
    }
    const endOffset = cleanSub && cleanOrig.includes(cleanSub)
      ? Math.min(chars.length, startOffset + Array.from(cleanSub).length)
      : chars.length;

    const state = {
      el,
      container,
      spans,
      origText,
      timers: [],
      usingBoundary: false,
      startOffset,
    };
    activeWaveState = state;

    // Ms. Lin's Pedagogical Rule:
    // 1) Schoolhouse Entrance Gate Proverb (#gate-proverb-zh) keeps full Dock Magnification wave so newcomers see how highlighting works.
    // 2) Everywhere else (including Ms. Lin's greeting, Flashcards, Pyramids, Quizzes, Taiwan spots):
    //    - Words / clauses of <= 4 characters (e.g. 你好, 畢海濤, 谢谢, 洗手间) get full Dock Magnification!
    //    - Longer phrases of > 4 characters (e.g. 欢迎回到林老师的中文教室!) get a clean moving underscore only!
    const isGateProverb = el.id === "gate-proverb-zh";
    const segIdByIdx = new Array(chars.length).fill(-1);
    const segModeByIdx = new Array(chars.length).fill("underline");
    const isDelim = (ch) => /[，。！？、,.!?；;：:…—·\s]/.test(ch);

    let segCounter = 0;
    let idxCursor = 0;
    while (idxCursor < chars.length) {
      if (isDelim(chars[idxCursor])) {
        idxCursor += 1;
        continue;
      }
      const segStart = idxCursor;
      while (idxCursor < chars.length && !isDelim(chars[idxCursor])) {
        idxCursor += 1;
      }
      const segEnd = idxCursor;
      const segLen = segEnd - segStart;
      // Allow Dock Magnification on School Gate proverb, OR any word/clause <= 4 chars (or single short Latin first name after 你好)
      const isLatinWord = /^[A-Za-z\-']+$/.test(chars.slice(segStart, segEnd).join(""));
      const useDock = isGateProverb || segLen <= 4 || (isLatinWord && segStart > 0 && segStart <= 5);
      const segMode = useDock ? "dock" : "underline";
      for (let k = segStart; k < segEnd; k++) {
        segIdByIdx[k] = segCounter;
        segModeByIdx[k] = segMode;
      }
      segCounter += 1;
    }

    const paintWaveAt = (activeIdx) => {
      if (activeWaveState !== state) return;
      const activeMode = segModeByIdx[activeIdx] || "underline";
      const activeSeg = segIdByIdx[activeIdx];

      for (let i = 0; i < spans.length; i++) {
        const sp = spans[i];
        sp.classList.remove("tts-peak", "tts-near", "tts-edge", "tts-read", "tts-under-peak");
        if (i === activeIdx) {
          sp.classList.add(activeMode === "dock" ? "tts-peak" : "tts-under-peak");
        } else if (activeMode === "dock" && (isGateProverb || segIdByIdx[i] === activeSeg)) {
          const dist = Math.abs(i - activeIdx);
          if (dist === 1) sp.classList.add("tts-near");
          else if (dist === 2) sp.classList.add("tts-edge");
          else if (i < activeIdx && i >= startOffset) sp.classList.add("tts-read");
        } else if (i < activeIdx && i >= startOffset) {
          sp.classList.add("tts-read");
        }
      }
    };

    // Weighted timing fallback tuned to Mandarin neural TTS cadence (pauses naturally on commas/periods!)
    const baseMs = Math.round(230 / Math.max(0.7, rate || 0.9));
    let elapsed = 40;
    for (let i = startOffset; i < endOffset; i++) {
      const ch = chars[i];
      const isPunct = /[，。！？、,.!?；;：:…—]/.test(ch);
      const isSpace = /\s/.test(ch);
      if (!isPunct && !isSpace) {
        const idx = i;
        const tid = setTimeout(() => {
          if (activeWaveState === state && !state.usingBoundary) {
            paintWaveAt(idx);
          }
        }, elapsed);
        state.timers.push(tid);
      }
      if (/[。！？!?]/.test(ch)) elapsed += Math.round(baseMs * 1.45);
      else if (/[，、,；;：:]/.test(ch)) elapsed += Math.round(baseMs * 1.05);
      else if (isSpace) elapsed += Math.round(baseMs * 0.2);
      else if (/[A-Za-z0-9]/.test(ch)) elapsed += Math.round(baseMs * 0.5);
      else elapsed += baseMs;
    }

    return {
      onBoundary: (charIndex) => {
        if (activeWaveState !== state || typeof charIndex !== "number") return;
        state.usingBoundary = true;
        const mapped = Math.min(spans.length - 1, Math.max(0, startOffset + charIndex));
        paintWaveAt(mapped);
      },
      finish: () => {
        if (activeWaveState === state) stopReadingWave();
      },
    };
  }

  function speakMandarin(text, force = false, charKey = "mslin", callbacks = {}) {
    if ((!soundEnabled && !force) || !text || !("speechSynthesis" in window)) {
      if (callbacks.onBlocked) callbacks.onBlocked();
      return;
    }
    stopReadingWave();

    const profile = characterVoiceProfiles[charKey] || characterVoiceProfiles.mslin;
    const { voice, matchedGender } = pickVoiceForCharacter(charKey);

    const utterance = new SpeechSynthesisUtterance(text);
    if (voice) {
      utterance.voice = voice;
      utterance.lang = voice.lang;
    } else {
      utterance.lang = I18n.speechLang();
    }

    const paceDelta = (paceProfiles[selectedPace] && paceProfiles[selectedPace].rateDelta) || 0;
    utterance.pitch = matchedGender ? profile.pitch : profile.fallbackPitch;
    utterance.rate = Math.min(1.2, Math.max(0.72, (matchedGender ? profile.rate : profile.fallbackRate) + paceDelta));

    const highlightTarget = callbacks.highlightEl || resolveAutoHighlightEl(text);
    let waveHandle = null;

    let started = false;
    utterance.onstart = () => {
      started = true;
      if (highlightTarget) {
        waveHandle = startReadingWave(highlightTarget, text, utterance.rate);
      }
      if (callbacks.onStart) callbacks.onStart();
    };
    utterance.onboundary = (ev) => {
      if (waveHandle && ev && typeof ev.charIndex === "number") {
        waveHandle.onBoundary(ev.charIndex);
      }
    };
    utterance.onend = () => {
      if (waveHandle) waveHandle.finish();
      else stopReadingWave();
      if (callbacks.onEnd) callbacks.onEnd();
    };
    utterance.onerror = () => {
      if (waveHandle) waveHandle.finish();
      else stopReadingWave();
      if (!started && callbacks.onBlocked) callbacks.onBlocked();
    };

    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utterance);

    // Detect silent browser autoplay block (Chrome/Safari often don't fire onerror when blocked)
    if (callbacks.onBlocked) {
      setTimeout(() => {
        if (!started) callbacks.onBlocked();
      }, 650);
    }
  }

  function updateCeSpiralControlsUI() {
    const ceBox = document.getElementById("ce-mode-checkbox");
    const spiralBox = document.getElementById("spiral-review-checkbox");
    const spiralLbl = document.getElementById("spiral-review-label");
    if (ceBox) ceBox.checked = ceModeEnabled;
    if (spiralBox) spiralBox.checked = spiralReviewEnabled;

    const yrIdx = getYearOrderIndex(selectedStudyYear);
    const spiralApplicable = yrIdx > 0; // Active on Year 2, Year 3, Year 4, and AP!
    if (spiralBox) spiralBox.disabled = !spiralApplicable;
    if (spiralLbl) {
      spiralLbl.classList.toggle("is-disabled", !spiralApplicable);
      spiralLbl.title = spiralApplicable
        ? "Mix 2–3 review questions from earlier Study Years into Year 2–4 & AP quizzes"
        : "Spiral Review automatically activates on Year 2, Year 3, Year 4, and AP!";
    }
  }

  function updateLearningPathUI(syncContent = false) {
    document.querySelectorAll("#study-year-pills .path-pill").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.year === selectedStudyYear);
    });
    document.querySelectorAll("#shelf-filter-pills [data-shelf]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.shelf === selectedShelf);
    });
    document.querySelectorAll("#learner-pace-pills .path-pill").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.pace === selectedPace);
    });
    updateCeSpiralControlsUI();

    const summaryEl = document.getElementById("path-summary-bar");
    const pInfo = paceProfiles[selectedPace] || paceProfiles.explorer;
    const shelfEnMap = {
      all: "All Topics",
      momo: "Everyday & Core",
      bobo: "Radicals & Grammar",
      kiki: "Culture & Stories",
      mslin: "Fluency & AP",
    };
    const shelfName = shelfEnMap[selectedShelf] || "All Topics";
    if (summaryEl) {
      if (I18n.isPureChinese()) {
        const yearZhMap = {
          "Year 1 · Foundations": I18n.scriptText("一年级基础", "一年級基礎"),
          "Year 2 · Developing": I18n.scriptText("二年级进阶", "二年級進階"),
          "Year 3 · Connecting": I18n.scriptText("三年级衔接", "三年級銜接"),
          "Year 4 · Intermediate": I18n.scriptText("四年级中级", "四年級中級"),
          "AP Chinese · Advanced": I18n.scriptText("AP高级中文", "AP高級中文"),
          all: I18n.scriptText("全部年级", "全部年級"),
        };
        const shelfZhMap = {
          all: I18n.scriptText("全部主题", "全部主題"),
          momo: I18n.scriptText("日常基础", "日常基礎"),
          bobo: I18n.scriptText("部首与语法", "部首與語法"),
          kiki: I18n.scriptText("文化与故事", "文化與故事"),
          mslin: I18n.scriptText("流利与AP", "流利與AP"),
        };
        const paceZhMap = {
          explorer: I18n.scriptText("启蒙趣味", "啟蒙趣味"),
          builder: I18n.scriptText("引导进阶", "引導進階"),
          accelerated: I18n.scriptText("高效教练", "高效教練"),
        };
        summaryEl.innerHTML = `<strong>${I18n.scriptText("当前路径：", "當前路徑：")}</strong> ${yearZhMap[selectedStudyYear] || ""} · ${shelfZhMap[selectedShelf] || ""} · ${paceZhMap[selectedPace] || ""}`;
      } else {
        const yrLabel = selectedStudyYear === "all" ? "All Study Years" : selectedStudyYear;
        summaryEl.innerHTML = `<strong>Active Path:</strong> ${escapeHtml(yrLabel)} · ${escapeHtml(shelfName)} · ${escapeHtml(pInfo.label)} — ${escapeHtml(pInfo.summary)}`;
      }
    }

    if (syncContent) {
      const decks = getFilteredDecks();
      const matchingDeck = decks.find((d) => d.studyYear === selectedStudyYear) || decks[0];
      if (matchingDeck) {
        activeDeckId = matchingDeck.id;
        currentCardIndex = 0;
        isCardRevealed = false;
      }
      const pyrs = getFilteredPyramids();
      const matchingPyr = pyrs.find((p) => p.studyYear === selectedStudyYear) || pyrs[0];
      if (matchingPyr) {
        activePyramidId = matchingPyr.id;
        pyramidRevealedSteps = selectedPace === "accelerated" ? matchingPyr.steps.length : 1;
      }
      const quizzes = getFilteredQuizzes();
      const matchingQuiz = quizzes.find((q) => (q.studyYear || q.grade) === selectedStudyYear) || quizzes[0];
      renderDeckSelector();
      renderCard();
      renderPyramidSelector();
      renderPyramid();
      renderStudentQuizSelector(matchingQuiz ? matchingQuiz.id : undefined);
      renderClassroomLibrary();
    } else {
      renderCard();
    }
  }

  function matchesSelectedYear(itemYear) {
    if (!selectedStudyYear || selectedStudyYear === "all") return true;
    return (itemYear || "") === selectedStudyYear;
  }

  function getFilteredDecks() {
    const all = Store.getDecks();
    let list = all.filter((d) => matchesSelectedYear(d.studyYear));
    if (selectedShelf !== "all") {
      list = list.filter((d) => (d.shelf || Store.inferShelf(d.series, d.studyYear)) === selectedShelf);
    }
    if (list.length > 0) return list;
    const byYear = all.filter((d) => matchesSelectedYear(d.studyYear));
    return byYear.length > 0 ? byYear : all;
  }

  function getFilteredPyramids() {
    const all = Store.getPyramids();
    let list = all.filter((p) => matchesSelectedYear(p.studyYear));
    if (selectedShelf !== "all") {
      list = list.filter((p) => (p.shelf || Store.inferShelf(p.series, p.studyYear)) === selectedShelf);
    }
    if (list.length > 0) return list;
    const byYear = all.filter((p) => matchesSelectedYear(p.studyYear));
    return byYear.length > 0 ? byYear : all;
  }

  function getFilteredQuizzes() {
    const all = Store.getQuizzes();
    let list = all.filter((q) => matchesSelectedYear(q.studyYear || q.grade));
    if (selectedShelf !== "all") {
      list = list.filter((q) => (q.shelf || Store.inferShelf(q.series, q.studyYear)) === selectedShelf);
    }
    if (list.length > 0) return list;
    const byYear = all.filter((q) => matchesSelectedYear(q.studyYear || q.grade));
    return byYear.length > 0 ? byYear : all;
  }

  function getCompanionName(key = selectedCompanion) {
    const meta = companionMeta[key] || companionMeta.monkey1;
    return meta.name[I18n.getMode()] || meta.name["en-hans"];
  }

  function updateCompanionUI(customMessage) {
    const meta = companionMeta[selectedCompanion] || companionMeta.monkey1;
    const buddyName = getCompanionName(selectedCompanion);

    // Update Picker Cards
    document.querySelectorAll(".companion-card").forEach((card) => {
      const isSelected = card.dataset.companion === selectedCompanion;
      card.classList.toggle("active", isSelected);
      card.setAttribute("aria-checked", String(isSelected));
      const pill = card.querySelector("[data-companion-status]");
      if (pill) {
        pill.textContent = isSelected ? I18n.t("companionSelected") : I18n.t("companionPickBtn");
      }
    });

    // Update Classroom Buddy Pills
    document.querySelectorAll("#classroom-buddy-pills [data-companion-pill]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.companionPill === selectedCompanion);
    });

    // Sync Quiz Companion Dropdown
    const qCompSelect = document.getElementById("student-companion-select");
    if (qCompSelect) qCompSelect.value = selectedCompanion;

    // Update Flashcard Buddy Banner
    const flashIcon = document.getElementById("flash-buddy-icon");
    const flashMsg = document.getElementById("flash-buddy-msg");
    if (flashIcon) flashIcon.textContent = meta.icon;
    if (flashMsg) {
      flashMsg.textContent =
        customMessage || `${buddyName} (${meta.badge}) is studying with you!`;
    }

    // Update Flashcard Buddy Listen Button
    const buddySpeakBtn = document.getElementById("speak-buddy-btn");
    if (buddySpeakBtn) {
      buddySpeakBtn.textContent = `🐵 ${buddyName}`;
    }

    // Update Quiz Buddy Banner
    const quizIcon = document.getElementById("quiz-buddy-icon");
    const quizMsg = document.getElementById("quiz-buddy-msg");
    if (quizIcon) quizIcon.textContent = meta.icon;
    if (quizMsg && !customMessage) {
      quizMsg.textContent = `${buddyName} (${meta.badge}): ${I18n.scriptText("加油！你能行！", "加油！你能行！")}`;
    }
  }

  function popBanner(id, message) {
    const banner = document.getElementById(id);
    if (!banner) return;
    const msgEl = banner.querySelector(".buddy-banner-text");
    if (msgEl && message) msgEl.textContent = message;
    banner.classList.remove("buddy-pop");
    void banner.offsetWidth;
    banner.classList.add("buddy-pop");
    setTimeout(() => banner.classList.remove("buddy-pop"), 450);
  }

  function selectCompanion(monkeyKey, speakGreeting = true) {
    if (!companionMeta[monkeyKey]) return;
    selectedCompanion = monkeyKey;
    try {
      localStorage.setItem(COMPANION_KEY, monkeyKey);
    } catch (_) {}

    const meta = companionMeta[monkeyKey];
    const greetText = I18n.scriptText(meta.greetHans, meta.greetHant);
    updateCompanionUI(`${getCompanionName(monkeyKey)}: ${greetText}`);
    popBanner("flashcard-buddy-banner");
    popCharacter(monkeyKey);

    if (speakGreeting) {
      speakMandarin(greetText, false, monkeyKey);
    }
  }

  // =========================================================
  // 3. LANGUAGE & VIEW SWITCHING
  // =========================================================
  function applyLanguage() {
    const mode = I18n.getMode();
    const pureZh = I18n.isPureChinese();
    document.body.classList.toggle("lang-pure-zh", pureZh);

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.lang === mode);
    });

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.dataset.i18n;
      el.textContent = I18n.t(key);
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.dataset.i18nPlaceholder;
      el.placeholder = I18n.t(key);
    });

    // Pure Chinese brand badge vs Go3Monkeys
    const brandBadge = document.querySelector(".brand-badge");
    if (brandBadge) {
      brandBadge.textContent = pureZh ? I18n.scriptText("三只猴子", "三隻猴子") : "Go3Monkeys";
    }

    // Update Study Year & Learner Pace pills for Pure Chinese vs Bilingual
    const yearLabels = pureZh
      ? [
          I18n.scriptText("一年级", "一年級"),
          I18n.scriptText("二年级", "二年級"),
          I18n.scriptText("三年级", "三年級"),
          I18n.scriptText("四年级", "四年級"),
          I18n.scriptText("🎓 高级", "🎓 高級"),
          I18n.scriptText("全部", "全部"),
        ]
      : ["Year 1", "Year 2", "Year 3", "Year 4", "🎓 AP", "All Years"];
    document.querySelectorAll("#study-year-pills .path-pill").forEach((btn, idx) => {
      if (yearLabels[idx]) btn.textContent = yearLabels[idx];
    });

    const paceLabels = pureZh
      ? [
          I18n.scriptText("🌱 启蒙趣味", "🌱 啟蒙趣味"),
          I18n.scriptText("🧭 引导进阶", "🧭 引導進階"),
          I18n.scriptText("🚀 高效教练", "🚀 高效教練"),
        ]
      : ["🌱 K–2 Playful", "🧭 3–5 Guided", "🚀 6–12 / AP Coach"];
    document.querySelectorAll("#learner-pace-pills .path-pill").forEach((btn, idx) => {
      if (paceLabels[idx]) btn.textContent = paceLabels[idx];
    });

    // Update Schoolhouse Gate plaque, lanterns & rotating proverb!
    const gatePlaque = document.getElementById("gate-plaque-text");
    const gateLanternL = document.getElementById("gate-lantern-l");
    const gateLanternR = document.getElementById("gate-lantern-r");
    if (gatePlaque) gatePlaque.textContent = I18n.t("gatePlaque");
    if (gateLanternL) gateLanternL.textContent = I18n.scriptText("学", "學");
    if (gateLanternR) gateLanternR.textContent = I18n.scriptText("乐", "樂");
    renderGateProverb();

    // Update SVG chalkboard & lantern text (personalized if student checked in!)
    const boardTitle = document.getElementById("svg-board-title");
    const boardSub = document.getElementById("svg-board-sub");
    const boardClub = document.getElementById("svg-board-club");
    const lanternLeft = document.getElementById("svg-lantern-left");
    const lanternRight = document.getElementById("svg-lantern-right");
    if (boardTitle) boardTitle.textContent = I18n.t("boardTitle");
    if (boardSub) {
      if (activeLibraryStudent) {
        const cn = getStudentChineseInfo(activeLibraryStudent);
        const welcomeWord = I18n.scriptText("欢迎", "歡迎");
        boardSub.textContent = `${welcomeWord} ${cn.hanzi || activeLibraryStudent}!`;
      } else {
        boardSub.textContent = I18n.t("boardSub");
      }
    }
    if (boardClub) {
      if (pureZh) {
        boardClub.textContent = I18n.scriptText("林老师中文学校", "林老師中文學校");
      } else {
        const firstName = getStudentFirstName(activeLibraryStudent);
        boardClub.textContent = firstName
          ? `Welcome, ${firstName}!`
          : I18n.t("boardClub");
      }
    }
    if (lanternLeft) lanternLeft.textContent = I18n.t("lanternLeft");
    if (lanternRight) lanternRight.textContent = I18n.t("lanternRight");

    // Update dynamic placeholders
    const heroNameInp = document.getElementById("hero-student-name");
    const heroZhInp = document.getElementById("hero-chinese-name");
    if (heroNameInp) heroNameInp.placeholder = I18n.t("checkinPlaceholderEn");
    if (heroZhInp) heroZhInp.placeholder = I18n.t("checkinPlaceholderZh");
    const nameInput = document.getElementById("student-name-input");
    if (nameInput) nameInput.placeholder = I18n.t("placeholderStudentName");
    const matSearch = document.getElementById("mat-search");
    if (matSearch) matSearch.placeholder = I18n.t("matSearchPlaceholder");

    const castBubble = document.getElementById("classroom-cast-bubble");
    if (castBubble) {
      castBubble.textContent = pureZh
        ? I18n.scriptText("👩‍🏫 准备好上课了吗？", "👩‍🏫 準備好上課了嗎？")
        : "👩‍🏫 Ready to learn!";
    }

    updateSoundButtonLabel();
    updateDashboardAuthGate();
    renderSpeechBanner(lastLineObj);
    renderStudentCheckInUI();
    renderPublicAuthPanel();
    renderClassroomLibrary();
    renderDeckSelector();
    renderCard();
    renderPyramidSelector();
    renderPyramid();
    renderStudentQuizSelector();
    updateCompanionUI();
    updateLearningPathUI(false);
    renderDeckSelector();
    renderCard();
    renderPyramidSelector();
    renderPyramid();
    renderStudentQuizSelector();
    renderClassroomLibrary();
    if (activeStation === "taiwan") {
      renderTaiwanExplorer();
      if (TaiwanGeoQuiz && taiwanGeoInitialized) TaiwanGeoQuiz.refreshLanguage();
    }
    if (quizRunItems.length > 0 && !document.getElementById("quiz-active-panel").classList.contains("hidden")) {
      renderActiveQuizQuestion();
    }
    renderDashboard();
  }

  function updateSoundButtonLabel() {
    const btn = document.getElementById("sound-toggle-btn");
    if (!btn) return;
    btn.textContent = soundEnabled ? I18n.t("soundOn") : I18n.t("soundOff");
    btn.setAttribute("aria-pressed", String(soundEnabled));
  }

  function setView(viewName) {
    stopReadingWave();
    if (classroomTransitionTimer) {
      clearTimeout(classroomTransitionTimer);
      classroomTransitionTimer = null;
    }
    if (introTimer) {
      clearTimeout(introTimer);
      introTimer = null;
    }
    activeView = viewName;
    const gateView = document.getElementById("library-gate-view");
    const landingView = document.getElementById("landing-view");
    const classroomView = document.getElementById("classroom-view");
    const dashView = document.getElementById("dashboard-view");
    const landingNavBtn = document.getElementById("landing-nav-btn");
    const studentBtn = document.getElementById("student-view-btn");
    const dashBtn = document.getElementById("dashboard-view-btn");

    const isGate = viewName === "gate";
    const isLanding = viewName === "landing";
    const isClassroom = viewName === "classroom";
    const isDash = viewName === "dashboard";

    if (gateView) gateView.classList.toggle("hidden", !isGate);
    if (landingView) landingView.classList.toggle("hidden", !isLanding);
    if (classroomView) classroomView.classList.toggle("hidden", !isClassroom);
    if (dashView) dashView.classList.toggle("hidden", !isDash);

    if (landingNavBtn) landingNavBtn.classList.toggle("hidden", isGate || isLanding);
    if (studentBtn) studentBtn.classList.toggle("hidden", isClassroom || ((isGate || isLanding) && !activeLibraryStudent));
    if (dashBtn) dashBtn.classList.toggle("hidden", isDash);

    if (isGate) {
      const stageEl = document.getElementById("gate-stage-full");
      if (stageEl) stageEl.classList.remove("is-entering");
      renderGateProverb();
    } else if (isLanding) {
      const shellEl = document.getElementById("landing-checkin-shell");
      const transEl = document.getElementById("landing-transition-card");
      if (shellEl) shellEl.classList.remove("hidden");
      if (transEl) transEl.classList.add("hidden");
      renderStudentCheckInUI();
      renderPublicAuthPanel();
    } else if (isClassroom) {
      renderStudentCheckInUI();
      renderClassroomLibrary();
      renderDeckSelector();
      renderCard();
      renderPyramidSelector();
      renderPyramid();
      renderStudentQuizSelector();
    } else if (isDash) {
      renderDashboard();
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function setStation(stationName) {
    activeStation = stationName;
    document.querySelectorAll(".station-tab[data-station]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.station === stationName);
    });
    document.querySelectorAll(".station-panel[data-station-panel]").forEach((panel) => {
      panel.classList.toggle("hidden", panel.dataset.stationPanel !== stationName);
    });
    if (stationName === "library") renderClassroomLibrary();
    if (stationName === "flashcards") { renderDeckSelector(); renderCard(); }
    if (stationName === "pyramid") { renderPyramidSelector(); renderPyramid(); }
    if (stationName === "quizzes") renderStudentQuizSelector();
    if (stationName === "taiwan") renderTaiwanExplorer();
  }

  // =========================================================
  // 5C. BONUS STATION 5: EXPLORE TAIWAN INTERACTIVE MAP & 85-SPOT GUIDE
  // =========================================================
  const TAIWAN_REGION_ZH = {
    Taipei: ["台北", "台北"],
    "New Taipei": ["新北", "新北"],
    Taoyuan: ["桃园", "桃園"],
    Yilan: ["宜兰", "宜蘭"],
    Hualien: ["花莲", "花蓮"],
    "Sun Moon Lake": ["日月潭", "日月潭"],
    Nantou: ["南投", "南投"],
    Taichung: ["台中", "台中"],
    Tainan: ["台南", "台南"],
    Kaohsiung: ["高雄", "高雄"],
    Penghu: ["澎湖", "澎湖"],
    Taiwan: ["台湾", "台灣"],
  };

  function setTaiwanPane(paneName) {
    activeTaiwanPane = paneName === "geoquiz" ? "geoquiz" : "map";
    document.querySelectorAll("#taiwan-subtabs [data-taiwan-pane]").forEach((btn) => {
      const isAct = btn.dataset.taiwanPane === activeTaiwanPane;
      btn.classList.toggle("active", isAct);
      btn.setAttribute("aria-selected", String(isAct));
    });
    const mapPane = document.getElementById("taiwan-pane-map");
    const geoPane = document.getElementById("taiwan-pane-geoquiz");
    if (mapPane) mapPane.classList.toggle("hidden", activeTaiwanPane !== "map");
    if (geoPane) geoPane.classList.toggle("hidden", activeTaiwanPane !== "geoquiz");

    if (activeTaiwanPane === "geoquiz" && TaiwanGeoQuiz) {
      if (!taiwanGeoInitialized) {
        TaiwanGeoQuiz.init({
          speak: (txt, force, charKey) => speakMandarin(txt, force, charKey || "mslin"),
          isPureChinese: () => I18n.isPureChinese(),
          scriptText: (hans, hant) => I18n.scriptText(hans, hant),
        });
        taiwanGeoInitialized = true;
      } else {
        TaiwanGeoQuiz.render();
      }
    }
  }

  function renderTaiwanExplorer() {
    if (!TaiwanMap) return;
    const pureZh = I18n.isPureChinese();

    // Lazy-load the live Google My Map iframe on first visit to keep startup fast
    const iframe = document.getElementById("taiwan-map-iframe");
    if (iframe && !taiwanMapLoaded) {
      const src = iframe.dataset.src || TaiwanMap.EMBED_URL;
      if (src) {
        iframe.src = src;
        taiwanMapLoaded = true;
      }
    }

    // Render 4 Practical Taiwan Travel Phrases (Tap to Hear Ms. Lin!)
    const phrasesRow = document.getElementById("taiwan-phrases-row");
    if (phrasesRow) {
      phrasesRow.innerHTML = "";
      (TaiwanMap.TRAVEL_PHRASES || []).forEach((ph) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "taiwan-phrase-btn";
        const zhTxt = I18n.scriptText(ph.hans, ph.hant);
        btn.innerHTML = `
          <span class="taiwan-phrase-zh">🔊 ${escapeHtml(zhTxt)}</span>
          <span class="taiwan-phrase-py">${escapeHtml(ph.pinyin)}</span>
          ${pureZh ? "" : `<span class="taiwan-phrase-en">${escapeHtml(ph.en)}</span>`}
        `;
        btn.addEventListener("click", () => speakMandarin(zhTxt, true, "mslin"));
        phrasesRow.appendChild(btn);
      });
    }

    // Render Category Filter Pills
    const catRow = document.getElementById("taiwan-category-pills");
    if (catRow) {
      catRow.innerHTML = "";
      const allBtn = document.createElement("button");
      allBtn.type = "button";
      allBtn.className = `path-pill ${activeTaiwanCategory === "all" ? "active" : ""}`;
      allBtn.textContent = `${I18n.t("taiwanAllSpots")} (${TaiwanMap.SPOTS.length})`;
      allBtn.addEventListener("click", () => {
        activeTaiwanCategory = "all";
        renderTaiwanExplorer();
      });
      catRow.appendChild(allBtn);

      (TaiwanMap.CATEGORIES || []).forEach((cat) => {
        const count = TaiwanMap.SPOTS.filter((s) => s.category === cat.id).length;
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `path-pill ${activeTaiwanCategory === cat.id ? "active" : ""}`;
        const label = pureZh ? I18n.scriptText(cat.hans, cat.hant) : cat.en;
        btn.textContent = `${cat.icon} ${label} (${count})`;
        btn.addEventListener("click", () => {
          activeTaiwanCategory = cat.id;
          renderTaiwanExplorer();
        });
        catRow.appendChild(btn);
      });
    }

    // Filter Spots by Category + Search Query
    const searchEl = document.getElementById("taiwan-search-input");
    const q = (searchEl ? searchEl.value : "").trim().toLowerCase();
    const catLookup = {};
    (TaiwanMap.CATEGORIES || []).forEach((c) => { catLookup[c.id] = c; });

    const filtered = TaiwanMap.SPOTS.filter((spot) => {
      if (activeTaiwanCategory !== "all" && spot.category !== activeTaiwanCategory) return false;
      if (q) {
        const hay = `${spot.name} ${spot.hans} ${spot.hant} ${spot.pinyin} ${spot.region} ${spot.note}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const countEl = document.getElementById("taiwan-spot-count");
    if (countEl) {
      countEl.textContent = pureZh
        ? `${filtered.length} ${I18n.scriptText("个景点", "個景點")}`
        : `${filtered.length} ${filtered.length === 1 ? "spot" : "spots"}`;
    }

    const grid = document.getElementById("taiwan-spots-grid");
    if (!grid) return;
    grid.innerHTML = "";

    if (filtered.length === 0) {
      grid.innerHTML = `<p class="muted" style="padding:1rem;">${
        pureZh
          ? I18n.scriptText("没有找到匹配的台湾景点，试试换个关键词吧！", "沒有找到符合的台灣景點，試試換個關鍵詞吧！")
          : "No matching Taiwan spots found — try a different keyword or select All Spots!"
      }</p>`;
      return;
    }

    const listenLabel = I18n.t("taiwanListenBtn");
    const dirLabel = I18n.t("taiwanDirectionsBtn");

    filtered.forEach((spot) => {
      const cat = catLookup[spot.category] || { icon: "📍", en: "Taiwan", hans: "台湾", hant: "台灣" };
      const catLabel = pureZh ? I18n.scriptText(cat.hans, cat.hant) : cat.en;
      const regPair = TAIWAN_REGION_ZH[spot.region] || [spot.region, spot.region];
      const regLabel = pureZh ? I18n.scriptText(regPair[0], regPair[1]) : spot.region;
      const zhName = I18n.scriptText(spot.hans, spot.hant);
      const mapsUrl =
        spot.lat !== null && spot.lng !== null
          ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${spot.name} ${spot.lat},${spot.lng}`)}`
          : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${spot.name}, Taiwan`)}`;

      const card = document.createElement("article");
      card.className = "taiwan-spot-card";
      card.innerHTML = `
        <div>
          <div class="taiwan-spot-top">
            <span class="taiwan-cat-pill">${escapeHtml(cat.icon)} ${escapeHtml(catLabel)}</span>
            <span class="taiwan-region-pill">${escapeHtml(regLabel)}</span>
          </div>
          <h3 class="taiwan-spot-zh">${escapeHtml(zhName)}</h3>
          ${spot.pinyin ? `<p class="taiwan-spot-py">${escapeHtml(spot.pinyin)}</p>` : ""}
          ${!pureZh ? `<p class="taiwan-spot-en">${escapeHtml(spot.name)}</p>` : ""}
          ${!pureZh && spot.note ? `<p class="taiwan-spot-note">${escapeHtml(spot.note)}</p>` : ""}
        </div>
        <div class="taiwan-spot-actions">
          <button type="button" class="btn btn-sunny btn-xs taiwan-speak-btn">${escapeHtml(listenLabel)}</button>
          <a href="${escapeHtml(mapsUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-white btn-xs">${escapeHtml(dirLabel)}</a>
          ${spot.url ? `<a href="${escapeHtml(spot.url)}" target="_blank" rel="noopener noreferrer" class="btn btn-white btn-xs">🌐 ${pureZh ? I18n.scriptText("官网", "官網") : "Info"}</a>` : ""}
        </div>
      `;
      const speakBtn = card.querySelector(".taiwan-speak-btn");
      if (speakBtn) {
        speakBtn.addEventListener("click", () => speakMandarin(zhName, true, "mslin"));
      }
      grid.appendChild(card);
    });
  }

  let introSpokenOnce = false;

  function playFullMsLinIntro(forceAudio = false) {
    if (introTimer) clearTimeout(introTimer);
    const promptEl = document.getElementById("intro-audio-prompt");

    // If student is ALREADY signed in on this device, greet them warmly by name instead of asking who they are!
    const hasSignedIn = Boolean(activeLibraryStudent && activeLibraryStudent.trim());
    if (hasSignedIn) {
      const firstName = getStudentFirstName(activeLibraryStudent);
      const cn = getStudentChineseInfo(activeLibraryStudent);
      const displayZh = cn.hanzi || firstName;
      const pyWho = cn.pinyin ? `, ${cn.pinyin}` : (I18n.isPureChinese() ? "" : `, ${firstName}`);
      const welcomeBackLine = {
        speaker: { "en-hans": "Ms. Lin", "en-hant": "Ms. Lin", "zh-hans": "林老师", "zh-hant": "林老師" },
        hans: `你好，${displayZh}！欢迎回到林老师的中文教室！`,
        hant: `你好，${displayZh}！歡迎回到林老師的中文教室！`,
        pinyin: `Nǐ hǎo${pyWho}! Huānyíng huídào Lín lǎoshī de Zhōngwén jiàoshì!`,
        english: `Hello, ${firstName}! Welcome back to Ms. Lin's Chinese classroom!`,
      };
      lastSpeakerKey = "mslin";
      renderSpeechBanner(welcomeBackLine);
      popCharacter("mslin");
      speakMandarin(I18n.scriptText(welcomeBackLine.hans, welcomeBackLine.hant), forceAudio, "mslin", {
        onStart: () => {
          introSpokenOnce = true;
          if (promptEl) promptEl.classList.add("hidden");
        },
        onBlocked: () => {
          if (promptEl && soundEnabled) promptEl.classList.remove("hidden");
        },
      });
      return;
    }

    const introLine = {
      speaker: { "en-hans": "Ms. Lin", "en-hant": "Ms. Lin", "zh-hans": "林老师", "zh-hant": "林老師" },
      hans: "你好！我是林老师！",
      hant: "你好！我是林老師！",
      pinyin: "Nǐ hǎo! Wǒ shì Lín lǎoshī!",
      english: "Hello! I'm Ms. Lin!",
    };
    const askNameLine = {
      speaker: { "en-hans": "Ms. Lin", "en-hant": "Ms. Lin", "zh-hans": "林老师", "zh-hant": "林老師" },
      hans: "你好！我是林老师！你叫什么名字？",
      hant: "你好！我是林老師！你叫什麼名字？",
      pinyin: "Nǐ hǎo! Wǒ shì Lín lǎoshī! Nǐ jiào shénme míngzi?",
      english: "Hello! I'm Ms. Lin! What is your name?",
    };

    lastSpeakerKey = "mslin";
    renderSpeechBanner(introLine);
    popCharacter("mslin");

    const showAskLine = (alsoSpeakAsk) => {
      if (activeView !== "landing") return;
      lastSpeakerKey = "mslin";
      renderSpeechBanner(askNameLine);
      popCharacter("mslin");
      if (alsoSpeakAsk) {
        speakMandarin(I18n.scriptText("你叫什么名字？", "你叫什麼名字？"), forceAudio, "mslin");
      }
    };

    // Try speaking Beat 1 ("Hello! I'm Ms. Lin!"), then calm pause before Beat 2 ("What is your name?")
    speakMandarin(I18n.scriptText(introLine.hans, introLine.hant), forceAudio, "mslin", {
      onStart: () => {
        introSpokenOnce = true;
        if (promptEl) promptEl.classList.add("hidden");
      },
      onEnd: () => {
        introTimer = setTimeout(() => showAskLine(true), 650);
      },
      onBlocked: () => {
        // Browser blocked autoplay before first tap — show friendly tap button & still advance text gently
        if (promptEl && soundEnabled) promptEl.classList.remove("hidden");
        introTimer = setTimeout(() => showAskLine(false), 1600);
      },
    });
  }

  function runLandingIntroSequence() {
    introSpokenOnce = false;
    // Brief calm delay so voices finish initializing & page fades in gently
    setTimeout(() => {
      if (activeView === "landing") playFullMsLinIntro(false);
    }, 350);
  }

  function welcomeAndEnterClassroom(nameVal, customZh, classCodeOverride) {
    if (introTimer) clearTimeout(introTimer);
    if (classCodeOverride !== undefined) {
      activeClassCode = (classCodeOverride || "").trim().toUpperCase();
      try { localStorage.setItem(CLASS_CODE_KEY, activeClassCode); } catch (_) {}
    }
    setActiveStudent(nameVal, { customChinese: customZh, greet: false, collapseForm: true });

    const firstName = getStudentFirstName(activeLibraryStudent);
    const cn = getStudentChineseInfo(activeLibraryStudent);
    const displayZh = cn.hanzi || firstName;

    // Sync student check-in (Class Code) OR verified Public Learner check-in (updates Last Checked In date!)
    if (Cloud && activeLibraryStudent) {
      if (activeClassCode) {
        if (!activeLearnerUid) {
          activeLearnerUid = generateLearnerUid(activeClassCode, activeLibraryStudent);
          try { localStorage.setItem(LEARNER_UID_KEY, activeLearnerUid); } catch (_) {}
        }
        Cloud.recordCheckIn({
          classCode: activeClassCode,
          englishName: activeLibraryStudent,
          chineseName: cn.hanzi || "",
          pinyin: cn.pinyin || "",
          learnerUid: activeLearnerUid,
          country: activeGeoCountry,
          region: activeGeoRegion,
          studyYear: selectedStudyYear,
          learnerPace: selectedPace,
          companion: selectedCompanion,
          langMode: I18n.getMode(),
        });
        syncStudentLibraryFromCloud();
      } else if (Cloud.isPublicSignedIn()) {
        Cloud.upsertPublicUserProfile({
          displayName: activeLibraryStudent,
          chineseName: cn.hanzi || "",
          country: activeGeoCountry,
          region: activeGeoRegion,
          action: "verified_check_in",
          incrementCheckIn: true,
        });
      }
    }
    const welcomeLine = {
      speaker: { "en-hans": "Ms. Lin", "en-hant": "Ms. Lin", "zh-hans": "林老师", "zh-hant": "林老師" },
      hans: `你好，${displayZh}！欢迎！我们一起去教室吧！`,
      hant: `你好，${displayZh}！歡迎！我們一起去教室吧！`,
      pinyin: `Nǐ hǎo, ${cn.pinyin || firstName}! Huānyíng! Wǒmen yìqǐ qù jiàoshì ba!`,
      english: `Welcome, ${firstName} (${displayZh})! Let's go to the classroom!`,
    };
    lastSpeakerKey = "mslin";
    renderSpeechBanner(welcomeLine);

    // Celebratory animation + spoken welcome by Ms. Lin!
    ["mslin", "monkey1", "monkey2", "monkey3"].forEach((k, idx) => {
      setTimeout(() => popCharacter(k), idx * 100);
    });
    triggerSparkles();
    speakMandarin(I18n.scriptText(welcomeLine.hans, welcomeLine.hant), true, "mslin");

    // Show smooth Classroom Door transition card
    const shellEl = document.getElementById("landing-checkin-shell");
    const transEl = document.getElementById("landing-transition-card");
    const titleEl = document.getElementById("transition-greeting-title");
    const subEl = document.getElementById("transition-greeting-sub");
    const barEl = document.getElementById("transition-progress-bar");

    if (shellEl) shellEl.classList.add("hidden");
    if (transEl) transEl.classList.remove("hidden");
    if (titleEl) {
      titleEl.textContent = I18n.isPureChinese()
        ? I18n.scriptText(`欢迎，${displayZh}！我们一起去教室吧！`, `歡迎，${displayZh}！我們一起去教室吧！`)
        : `Welcome, ${firstName} (${displayZh})! Let's go to the classroom!`;
    }
    if (subEl) {
      subEl.textContent = I18n.scriptText(welcomeLine.hans, welcomeLine.hant);
    }
    if (barEl) {
      barEl.style.width = "0%";
      requestAnimationFrame(() => {
        barEl.style.width = "100%";
      });
    }

    if (classroomTransitionTimer) clearTimeout(classroomTransitionTimer);
    classroomTransitionTimer = setTimeout(() => {
      setView("classroom");
    }, 2600);
  }

  function setDashboardTab(tabName) {
    activeTab = tabName;
    document.querySelectorAll(".dash-tab").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.tab === tabName);
    });
    document.querySelectorAll(".dash-panel").forEach((panel) => {
      panel.classList.toggle("hidden", panel.id !== `tab-${tabName}`);
    });
    renderDashboard();
  }

  // =========================================================
  // 4. ANIMATED CLASSROOM STAGE INTERACTIONS
  // =========================================================
  function renderSpeechBanner(lineObj) {
    stopReadingWave();
    lastLineObj = lineObj;
    const mode = I18n.getMode();
    const speaker =
      typeof lineObj.speaker === "string"
        ? lineObj.speaker
        : lineObj.speaker[mode] || lineObj.speaker["en-hans"];
    document.getElementById("speech-speaker").textContent = speaker;
    document.getElementById("speech-hanzi").textContent = I18n.scriptText(
      lineObj.hans,
      lineObj.hant
    );
    document.getElementById("speech-pinyin").textContent = lineObj.pinyin;
    document.getElementById("speech-english").textContent = lineObj.english;
  }

  function triggerSparkles() {
    const sparklesEl = document.getElementById("scene-sparkles");
    if (!sparklesEl) return;
    sparklesEl.classList.remove("sparkles-show");
    void sparklesEl.offsetWidth;
    sparklesEl.classList.add("sparkles-show");
  }

  function popCharacter(charKey) {
    const map = {
      mslin: document.querySelector(".mslin-body"),
      monkey1: document.querySelector(".monkey-1-body"),
      monkey2: document.querySelector(".monkey-2-swing"),
      monkey3: document.querySelector(".monkey-3-body"),
    };
    const el = map[charKey];
    if (!el) return;
    el.classList.remove("is-cheering");
    void el.offsetWidth;
    el.classList.add("is-cheering");
    setTimeout(() => el.classList.remove("is-cheering"), 600);
  }

  function interactWithCharacter(charKey) {
    const lines = characterLines[charKey];
    if (!lines) return;
    const idx = lineIndexByChar[charKey] % lines.length;
    const line = lines[idx];
    lineIndexByChar[charKey] = (idx + 1) % lines.length;
    lastSpeakerKey = charKey;
    renderSpeechBanner(line);
    popCharacter(charKey);
    triggerSparkles();
    speakMandarin(I18n.scriptText(line.hans, line.hant), false, charKey);
  }

  function cheerTogether() {
    ["mslin", "monkey1", "monkey2", "monkey3"].forEach((key, idx) => {
      setTimeout(() => popCharacter(key), idx * 90);
    });
    triggerSparkles();
    const cheerLine = {
      speaker: {
        "en-hans": "Ms. Lin & Go3Monkeys",
        "en-hant": "Ms. Lin & Go3Monkeys",
        "zh-hans": "林老师和三只小猴子",
        "zh-hant": "林老師和三隻小猴子",
      },
      hans: "一、二、三，加油！",
      hant: "一、二、三，加油！",
      pinyin: "Yī, èr, sān, jiāyóu!",
      english: "1, 2, 3 — You can do it!",
    };
    lastSpeakerKey = selectedCompanion;
    renderSpeechBanner(cheerLine);
    speakMandarin(cheerLine.hans, false, selectedCompanion);
  }

  // =========================================================
  // 5. FLASHCARDS (Powered by Study-Year Decks + Imported Excel Decks) & GRAMMAR PYRAMID
  // =========================================================
  function getActiveDeck() {
    const decks = getFilteredDecks();
    if (!decks || decks.length === 0) return { id: "fallback", title: "Starter", cards: vocabulary };
    const found = decks.find((d) => d.id === activeDeckId) || decks[0];
    activeDeckId = found.id;
    return found;
  }

  function renderDeckSelector() {
    const select = document.getElementById("flashcard-deck-select");
    if (!select) return;
    const decks = getFilteredDecks();
    const prog = getStudentStudyProgress().decks || {};
    select.innerHTML = "";

    const formatDeckOption = (d) => {
      const p = prog[d.id];
      const total = (d.cards || []).length;
      const seenCount = p && Array.isArray(p.seen) ? Math.min(total, p.seen.length) : 0;
      const isDone = Boolean((p && p.completed) || (total > 0 && seenCount >= total));
      const prefix = isDone ? "✅ ⭐ " : seenCount > 0 ? `📘 ${seenCount}/${total} · ` : "⬜ ";
      return `${prefix}${I18n.scriptText(d.title)} (${total})`;
    };

    const applyDeckOptStyle = (opt, d) => {
      const p = prog[d.id];
      const total = (d.cards || []).length;
      const seenCount = p && Array.isArray(p.seen) ? Math.min(total, p.seen.length) : 0;
      const isDone = Boolean((p && p.completed) || (total > 0 && seenCount >= total));
      opt.textContent = formatDeckOption(d);
      if (isDone) opt.className = "opt-status-done";
      else if (seenCount > 0) opt.className = "opt-status-progress";
    };

    if (selectedShelf === "all") {
      Store.SHELVES.forEach((shelf) => {
        const groupDecks = decks.filter((d) => (d.shelf || Store.inferShelf(d.series, d.studyYear)) === shelf.id);
        if (groupDecks.length === 0) return;
        const optgroup = document.createElement("optgroup");
        optgroup.label = shelf.label;
        groupDecks.forEach((d) => {
          const opt = document.createElement("option");
          opt.value = d.id;
          applyDeckOptStyle(opt, d);
          optgroup.appendChild(opt);
        });
        select.appendChild(optgroup);
      });
    } else {
      decks.forEach((d) => {
        const opt = document.createElement("option");
        opt.value = d.id;
        applyDeckOptStyle(opt, d);
        select.appendChild(opt);
      });
    }

    if (decks.some((d) => d.id === activeDeckId)) {
      select.value = activeDeckId;
    } else if (decks[0]) {
      activeDeckId = decks[0].id;
      select.value = activeDeckId;
    }
  }

  // Automatic Pinyin Pronunciation Coach for English-Speaking Learners!
  // Beginner (explorer): Full tongue/mouth cue  |  Novice (builder): Compact icon reminder ONLY  |  Advanced (accelerated): Nothing
  function detectPinyinPronunciationTips(pinyinStr) {
    if (!pinyinStr) return [];
    const tokens = String(pinyinStr)
      .split(/[\s\/,，。！？!?·\-]+/)
      .map((t) => t.trim())
      .filter(Boolean);

    const seenRule = new Set();
    const tips = [];
    const addTip = (ruleKey, icon, syl, fullPhrase) => {
      if (seenRule.has(ruleKey) || tips.length >= 2) return;
      seenRule.add(ruleKey);
      tips.push({ ruleKey, icon, syl, fullPhrase });
    };

    tokens.forEach((rawTok) => {
      const plain = rawTok
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");

      if (/^(zh|ch|sh|r)i$/.test(plain)) {
        const exampleMap = { shi: '"shr" (like "shirt")', chi: '"chr"', zhi: '"jr"', ri: '"rr"' };
        addTip(
          "retroflex_i",
          "👅",
          rawTok,
          `Curl tongue back: "${rawTok}" sounds like ${exampleMap[plain] || '"shr"'}, NOT "-ee"!`
        );
      } else if (/^[zcs]i$/.test(plain)) {
        addTip(
          "buzz_i",
          "🐝",
          rawTok,
          `Flat tongue behind teeth: "${rawTok}" is a soft buzz ("sz/dz/ts"), NOT "-ee"!`
        );
      } else if (/^q/.test(plain)) {
        addTip(
          "initial_q",
          "💨",
          rawTok,
          `Smile with tongue flat: "${rawTok}" starts with a light airy "ch"!`
        );
      } else if (/^x/.test(plain)) {
        addTip(
          "initial_x",
          "😁",
          rawTok,
          `Wide smile, tongue flat: "${rawTok}" starts with a soft "sh" (not "z")!`
        );
      } else if (/^c[^h]/.test(plain)) {
        addTip(
          "initial_c",
          "🎯",
          rawTok,
          `Crisp "ts" (like in "cats"): "${rawTok}"!`
        );
      } else if (rawTok.toLowerCase().includes("ü") || /^[jqxy]u/.test(plain)) {
        addTip(
          "rounded_u",
          "😗",
          rawTok,
          `Say "ee" while rounding lips like "oo" (fish lips!) for "${rawTok}"!`
        );
      }
    });

    return tips;
  }

  function renderCard() {
    const deck = getActiveDeck();
    const cards = deck.cards && deck.cards.length > 0 ? deck.cards : vocabulary;
    if (currentCardIndex >= cards.length) currentCardIndex = 0;
    const item = cards[currentCardIndex];

    const hanziText = I18n.scriptText(item.hanzi || item.hans, item.hant);
    document.getElementById("card-emoji").textContent = item.emoji || "🀄";
    document.getElementById("card-hanzi").textContent = hanziText;
    document.getElementById("card-pinyin").textContent = item.pinyin || "";

    // 3-Tier Pronunciation Cue (Beginner: full cue | Novice: icon-only reminder | Advanced / Pure Zh: hidden)
    const pronEl = document.getElementById("card-pron-tip");
    if (pronEl) {
      const showPron = !I18n.isPureChinese() && selectedPace !== "accelerated";
      const pronTips = showPron ? detectPinyinPronunciationTips(item.pinyin) : [];
      if (pronTips.length === 0) {
        pronEl.className = "card-pron-tip hidden";
        pronEl.textContent = "";
        pronEl.removeAttribute("title");
      } else if (selectedPace === "explorer") {
        pronEl.className = "card-pron-tip pron-beginner";
        pronEl.textContent = pronTips.map((t) => `${t.icon} ${t.fullPhrase}`).join(" · ");
        pronEl.title = "Beginner Pronunciation Tip";
      } else {
        // Novice (Guided 3-5): crisp icon reminder ONLY — no phrases!
        pronEl.className = "card-pron-tip pron-novice";
        pronEl.textContent = pronTips.map((t) => `${t.icon} ${t.syl}`).join("  ");
        pronEl.title = pronTips.map((t) => `${t.icon} ${t.fullPhrase}`).join(" · ");
      }
    }

    const meaningEl = document.getElementById("card-meaning");
    meaningEl.textContent = item.meaning || item.english || "";
    meaningEl.classList.toggle("hidden", !isCardRevealed);

    // Adaptive Monkey Coaching Tip (shown for Guided 3-5 and Accelerated/AP paces!)
    const tipEl = document.getElementById("card-coach-tip");
    if (tipEl) {
      const hasTip = Boolean(item.hint) && (selectedPace !== "explorer" || isCardRevealed);
      tipEl.textContent = item.hint ? `🐵 ${getCompanionName(selectedCompanion)}'s Tip: ${I18n.scriptText(item.hint)}` : "";
      tipEl.classList.toggle("hidden", !(isCardRevealed && hasTip));
    }

    document.getElementById("card-hint").textContent = isCardRevealed
      ? I18n.t("tapHide")
      : I18n.t("tapReveal");
    document.getElementById("card-counter").textContent = `${currentCardIndex + 1} / ${cards.length}`;

    // Update persistent per-deck progress pill & Deck Complete action bar!
    const prog = (getStudentStudyProgress().decks || {})[deck.id];
    const seenCount = prog && Array.isArray(prog.seen) ? Math.min(cards.length, prog.seen.length) : 0;
    const isDone = Boolean((prog && prog.completed) || (cards.length > 0 && seenCount >= cards.length));
    const pillEl = document.getElementById("deck-progress-pill");
    if (pillEl) {
      pillEl.classList.toggle("is-done", isDone);
      if (I18n.isPureChinese()) {
        pillEl.textContent = isDone
          ? `✅ ${I18n.scriptText("已完成", "已完成")} (${cards.length}/${cards.length})`
          : `📘 ${seenCount} / ${cards.length}`;
      } else {
        pillEl.textContent = isDone
          ? `✅ Completed (${cards.length}/${cards.length})`
          : `📘 ${seenCount} / ${cards.length} studied`;
      }
    }

    const completeBar = document.getElementById("deck-complete-bar");
    const matchQuizBtn = document.getElementById("take-matching-quiz-btn");
    if (completeBar) {
      completeBar.classList.toggle("hidden", !isDone);
      if (isDone && matchQuizBtn) {
        const matchedQuiz = findMatchingQuizForDeck(deck.id);
        matchQuizBtn.classList.toggle("hidden", !matchedQuiz);
        matchQuizBtn.dataset.quizId = matchedQuiz ? matchedQuiz.id : "";
      }
    }
  }

  function getActivePyramid() {
    const pyrs = getFilteredPyramids();
    if (!pyrs || pyrs.length === 0) return null;
    const found = pyrs.find((p) => p.id === activePyramidId) || pyrs[0];
    activePyramidId = found.id;
    return found;
  }

  function renderPyramidSelector() {
    const select = document.getElementById("pyramid-select");
    if (!select) return;
    const pyrs = getFilteredPyramids();
    const pyrProg = getStudentStudyProgress().pyramids || {};
    select.innerHTML = "";

    const formatPyrOption = (p) => {
      const done = Boolean(pyrProg[p.id] && pyrProg[p.id].completed);
      return `${done ? "✅ " : "⬜ "}${I18n.scriptText(p.title)}`;
    };

    const applyPyrOptStyle = (opt, p) => {
      const done = Boolean(pyrProg[p.id] && pyrProg[p.id].completed);
      opt.textContent = formatPyrOption(p);
      if (done) opt.className = "opt-status-done";
    };

    if (selectedShelf === "all") {
      Store.SHELVES.forEach((shelf) => {
        const groupPyrs = pyrs.filter((p) => (p.shelf || Store.inferShelf(p.series, p.studyYear)) === shelf.id);
        if (groupPyrs.length === 0) return;
        const optgroup = document.createElement("optgroup");
        optgroup.label = shelf.label;
        groupPyrs.forEach((p) => {
          const opt = document.createElement("option");
          opt.value = p.id;
          applyPyrOptStyle(opt, p);
          optgroup.appendChild(opt);
        });
        select.appendChild(optgroup);
      });
    } else {
      pyrs.forEach((p) => {
        const opt = document.createElement("option");
        opt.value = p.id;
        applyPyrOptStyle(opt, p);
        select.appendChild(opt);
      });
    }

    if (pyrs.some((p) => p.id === activePyramidId)) select.value = activePyramidId;
    else if (pyrs[0]) {
      activePyramidId = pyrs[0].id;
      select.value = activePyramidId;
    }
  }

  function renderPyramid() {
    const container = document.getElementById("pyramid-tiers");
    const pyr = getActivePyramid();
    if (!container || !pyr) return;

    const total = pyr.steps.length;
    container.innerHTML = "";
    pyr.steps.forEach((step, idx) => {
      const isVisible = idx < pyramidRevealedSteps;
      const widthPct = Math.round(46 + ((idx + 1) / total) * 54);
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `pyramid-tier-btn ${isVisible ? "" : "tier-locked"}`;
      btn.style.width = `${widthPct}%`;

      if (isVisible) {
        const hanzi = I18n.scriptText(step.hanzi);
        btn.innerHTML = `
          <span class="pyramid-tier-hanzi">${escapeHtml(hanzi)}</span>
          <span class="pyramid-tier-pinyin">${escapeHtml(step.pinyin)}</span>
          <span class="pyramid-tier-en">${escapeHtml(step.english)}</span>
        `;
        btn.addEventListener("click", () => speakMandarin(hanzi, true, "mslin"));
      } else {
        btn.innerHTML = `<span class="pyramid-tier-en">🔒 Tap to expand Step ${idx + 1}</span>`;
        btn.addEventListener("click", () => {
          pyramidRevealedSteps = idx + 1;
          renderPyramid();
          speakMandarin(I18n.scriptText(step.hanzi), true, selectedCompanion);
        });
      }

      container.appendChild(btn);
    });

    if (pyr.steps && pyramidRevealedSteps >= pyr.steps.length) {
      markPyramidCompleted(pyr.id);
      renderPyramidSelector();
    }
  }

  // =========================================================
  // 5B. STUDENT CHECK-IN, CHINESE NAME & PERSONAL CLASSROOM LIBRARY
  // =========================================================
  function getStudentChineseInfo(name) {
    if (!name || !Names) return { hanzi: "", pinyin: "", isCustom: false };
    const raw = Names.resolveChineseName(name);
    return {
      hanzi: I18n.scriptText(raw.hanzi),
      pinyin: raw.pinyin,
      isCustom: raw.isCustom,
    };
  }

  function renderStudentCheckInUI() {
    const enEl = document.getElementById("welcome-en-name");
    const zhEl = document.getElementById("welcome-zh-name");
    const pyEl = document.getElementById("welcome-py-name");
    const classBadgeEl = document.getElementById("welcome-class-badge");
    const heroNameInput = document.getElementById("hero-student-name");
    const heroZhInput = document.getElementById("hero-chinese-name");
    const heroClassSelect = document.getElementById("hero-class-code");
    const retChipsEl = document.getElementById("landing-returning-chips");

    if (heroClassSelect && document.activeElement !== heroClassSelect) {
      const pass = loadDevicePass();
      if (activeClassCode) {
        heroClassSelect.value = activeClassCode;
      } else if (pass && pass.classCode) {
        heroClassSelect.value = pass.classCode;
      }
    }
    if (classBadgeEl) {
      if (activeClassCode) {
        classBadgeEl.textContent = `☁️ ${activeClassCode}`;
      } else if (Cloud && Cloud.isPublicSignedIn()) {
        classBadgeEl.textContent = I18n.isPureChinese()
          ? I18n.scriptText("✅ 邮箱已验证", "✅ 信箱已驗證")
          : "✅ Verified Public";
      } else {
        classBadgeEl.textContent = I18n.isPureChinese()
          ? I18n.scriptText("公开访客", "公開訪客")
          : "Public";
      }
    }

    const hasName = Boolean(activeLibraryStudent && activeLibraryStudent.trim());
    const firstName = getStudentFirstName(activeLibraryStudent);

    const pureZh = I18n.isPureChinese();
    if (hasName) {
      const cn = getStudentChineseInfo(activeLibraryStudent);
      if (enEl) {
        enEl.textContent = pureZh ? (cn.hanzi || firstName) : firstName;
      }
      if (zhEl) zhEl.textContent = pureZh ? "" : cn.hanzi;
      if (pyEl) pyEl.textContent = cn.pinyin ? `(${cn.pinyin})` : "";
      if (heroNameInput && document.activeElement !== heroNameInput) {
        heroNameInput.value = activeLibraryStudent;
      }
      if (heroZhInput && document.activeElement !== heroZhInput) {
        heroZhInput.value = cn.isCustom ? cn.hanzi : "";
      }
    } else {
      if (enEl) enEl.textContent = pureZh ? I18n.scriptText("新同学", "新同學") : "Guest Student";
      if (zhEl) zhEl.textContent = "";
      if (pyEl) pyEl.textContent = "";
    }

    // Collapse the Check-In form when the student is ALREADY signed in on this device!
    const signedInBar = document.getElementById("landing-signedin-bar");
    const checkinForms = document.getElementById("landing-checkin-forms");
    const signedInNameEl = document.getElementById("landing-signedin-name");
    const signedInMetaEl = document.getElementById("landing-signedin-meta");
    const isAlreadySignedIn = hasName && (Boolean(activeClassCode) || Boolean(Cloud && Cloud.isPublicSignedIn()));
    if (signedInBar && checkinForms) {
      signedInBar.classList.toggle("hidden", !isAlreadySignedIn);
      checkinForms.classList.toggle("hidden", isAlreadySignedIn);
      if (isAlreadySignedIn) {
        const cn = getStudentChineseInfo(activeLibraryStudent);
        if (signedInNameEl) {
          signedInNameEl.textContent = pureZh
            ? (cn.hanzi || firstName)
            : `${firstName}${cn.hanzi ? ` (${cn.hanzi})` : ""}`;
        }
        if (signedInMetaEl) {
          signedInMetaEl.textContent = activeClassCode
            ? `· ☁️ ${activeClassCode}`
            : (pureZh
                ? I18n.scriptText("· ✅ 邮箱已验证学习者", "· ✅ 信箱已驗證學習者")
                : "· ✅ Verified Public Learner");
        }
      }
    }

    // Privacy-first returning login bar: shows ONLY this device's own last login (never other students!)
    if (retChipsEl) {
      retChipsEl.innerHTML = "";
      const pass = loadDevicePass();
      const pubSess = Cloud && Cloud.isPublicSignedIn() ? Cloud.getPublicSession() : null;

      if (pass || pubSess) {
        const lbl = document.createElement("span");
        lbl.className = "returning-label";
        lbl.textContent = pureZh ? I18n.scriptText("上次登录：", "上次登入：") : "Your previous login:";
        retChipsEl.appendChild(lbl);
      }

      if (pass) {
        const cn = getStudentChineseInfo(pass.name);
        const passFirst = getStudentFirstName(pass.name);
        const chip = document.createElement("button");
        chip.type = "button";
        chip.className = "student-chip-btn active";
        chip.textContent = pureZh
          ? `${cn.hanzi || passFirst} · ${pass.classCode}`
          : `${passFirst}${cn.hanzi ? ` (${cn.hanzi})` : ""} · ${pass.classCode}`;
        chip.addEventListener("click", async () => {
          const statusEl = document.getElementById("class-checkin-status");
          if (Cloud) {
            const check = await Cloud.verifyClassCode(pass.classCode);
            if (!check.valid) {
              clearDevicePass();
              if (statusEl) statusEl.textContent = check.reason;
              renderStudentCheckInUI();
              return;
            }
          }
          welcomeAndEnterClassroom(pass.name, pass.chineseName || undefined, pass.classCode);
        });
        retChipsEl.appendChild(chip);

        const clearBtn = document.createElement("button");
        clearBtn.type = "button";
        clearBtn.className = "student-chip-btn";
        clearBtn.textContent = "× Forget";
        clearBtn.title = "Remove saved login from this browser";
        clearBtn.addEventListener("click", () => {
          clearDevicePass();
          activeLibraryStudent = "";
          activeClassCode = "";
          try {
            localStorage.removeItem(STUDENT_KEY);
            localStorage.removeItem(CLASS_CODE_KEY);
          } catch (_) {}
          if (heroNameInput) heroNameInput.value = "";
          if (heroZhInput) heroZhInput.value = "";
          if (heroClassSelect) heroClassSelect.value = "";
          renderStudentCheckInUI();
        });
        retChipsEl.appendChild(clearBtn);
      }

      if (pubSess) {
        const pubName = pubSess.displayName || (pubSess.email ? pubSess.email.split("@")[0] : "Learner");
        const pubChip = document.createElement("button");
        pubChip.type = "button";
        pubChip.className = "student-chip-btn";
        pubChip.textContent = `✅ ${pubName} (${pubSess.email || "Verified"})`;
        pubChip.addEventListener("click", () => {
          welcomeAndEnterClassroom(pubName, pubSess.chineseName || undefined, "");
        });
        retChipsEl.appendChild(pubChip);
      }
    }

    // Update SVG Chalkboard live whenever name changes
    const boardSub = document.getElementById("svg-board-sub");
    const boardClub = document.getElementById("svg-board-club");
    if (boardSub) {
      if (hasName) {
        const cn = getStudentChineseInfo(activeLibraryStudent);
        boardSub.textContent = `${I18n.scriptText("欢迎", "歡迎")} ${cn.hanzi || activeLibraryStudent}!`;
      } else {
        boardSub.textContent = I18n.t("boardSub");
      }
    }
    if (boardClub) {
      if (pureZh) {
        boardClub.textContent = I18n.scriptText("林老师中文学校", "林老師中文學校");
      } else {
        boardClub.textContent = hasName
          ? `Welcome, ${firstName}!`
          : I18n.t("boardClub");
      }
    }
  }

  function setActiveStudent(name, { customChinese, greet = false, collapseForm = false } = {}) {
    activeLibraryStudent = (name || "").trim();
    try { localStorage.setItem(STUDENT_KEY, activeLibraryStudent); } catch (_) {}

    if (Names && activeLibraryStudent && customChinese !== undefined) {
      Names.saveCustomName(activeLibraryStudent, customChinese, "");
    }
    if (collapseForm && activeLibraryStudent) {
      isEditingStudentName = false;
    }

    const libInput = document.getElementById("library-student-input");
    const quizInput = document.getElementById("student-name-input");
    if (libInput && document.activeElement !== libInput) libInput.value = activeLibraryStudent;
    if (quizInput && document.activeElement !== quizInput) quizInput.value = activeLibraryStudent;

    renderStudentCheckInUI();
    renderDeckSelector();
    renderPyramidSelector();
    renderClassroomLibrary();
    renderStudentQuizSelector();

    if (greet && activeLibraryStudent) {
      const cn = getStudentChineseInfo(activeLibraryStudent);
      const displayZh = cn.hanzi || activeLibraryStudent;
      const greetLine = {
        speaker: { "en-hans": "Ms. Lin", "en-hant": "Ms. Lin", "zh-hans": "林老师", "zh-hant": "林老師" },
        hans: `你好，${displayZh}！欢迎来到中文课！`,
        hant: `你好，${displayZh}！歡迎來到中文課！`,
        pinyin: `Nǐ hǎo, ${cn.pinyin || activeLibraryStudent}! Huānyíng lái dào Zhōngwén kè!`,
        english: `Hello, ${activeLibraryStudent}! Welcome to Chinese class!`,
      };
      lastSpeakerKey = "mslin";
      renderSpeechBanner(greetLine);
      popCharacter("mslin");
      triggerSparkles();
      speakMandarin(I18n.scriptText(greetLine.hans, greetLine.hant), false, "mslin");
    }
  }

  async function syncStudentLibraryFromCloud() {
    cloudLibraryMap = {};
    if (!Cloud || !activeClassCode || !activeLibraryStudent) return;
    const rows = await Cloud.fetchStudentCloudLibrary(activeClassCode, activeLibraryStudent, activeLearnerUid);
    if (!Array.isArray(rows) || rows.length === 0) return;

    let cloudChineseName = "";
    rows.forEach((r) => {
      cloudLibraryMap[r.quiz_id] = {
        bestPercent: Number(r.best_percent) || 0,
        bestScore: Number(r.best_score) || 0,
        bestTotal: Number(r.best_total) || 1,
        attempts: Number(r.attempts) || 1,
      };
      if (r.latest_chinese_name) cloudChineseName = r.latest_chinese_name;
    });

    // If the student saved a custom Chinese name on another device (e.g. Carston -> 畢海濤), sync it here too!
    if (cloudChineseName && Names) {
      const localCn = Names.resolveChineseName(activeLibraryStudent);
      if (!localCn.isCustom && cloudChineseName !== localCn.hanzi) {
        Names.saveCustomName(activeLibraryStudent, cloudChineseName, "");
      }
    }

    renderStudentCheckInUI();
    renderDeckSelector();
    renderPyramidSelector();
    renderClassroomLibrary();
    renderStudentQuizSelector();
  }

  function getMergedStudentLibrary(studentName) {
    const localBooks = Store.getStudentLibrary(studentName);
    const isCurrentStudent =
      (studentName || "").trim().toLowerCase() === (activeLibraryStudent || "").trim().toLowerCase();
    if (!isCurrentStudent) return localBooks;

    return localBooks.map((book) => {
      const cloud = cloudLibraryMap[book.quizId];
      if (!cloud) return book;
      const mergedPercent =
        book.bestPercent === null ? cloud.bestPercent : Math.max(book.bestPercent, cloud.bestPercent);
      const useCloud = book.bestPercent === null || cloud.bestPercent > book.bestPercent;
      return {
        ...book,
        taken: true,
        attempts: Math.max(book.attempts, cloud.attempts),
        bestPercent: mergedPercent,
        bestScore: useCloud ? cloud.bestScore : book.bestScore,
        bestTotal: useCloud ? cloud.bestTotal : book.bestTotal,
        goldStar: mergedPercent === 100,
      };
    });
  }

  function renderClassroomLibrary() {
    const shelfEl = document.getElementById("library-bookshelf");
    const chipsEl = document.getElementById("library-student-chips");
    const summaryEl = document.getElementById("library-star-summary");
    const meterEl = document.getElementById("library-meter-fill");
    const libInput = document.getElementById("library-student-input");
    const headingEl = document.getElementById("library-heading");
    if (!shelfEl) return;

    const firstName = getStudentFirstName(activeLibraryStudent);
    if (libInput && document.activeElement !== libInput) {
      libInput.value = firstName;
    }

    // Personalize the Classroom Library Title (Pure Chinese in 简体/繁體, Bilingual in EN+x!)
    const pureZh = I18n.isPureChinese();
    if (headingEl) {
      if (activeLibraryStudent) {
        const cn = getStudentChineseInfo(activeLibraryStudent);
        const shelfZh = I18n.scriptText("的中文书架", "的中文書架");
        const zhPart = cn.hanzi ? `${cn.hanzi}${shelfZh}` : "";
        if (pureZh) {
          headingEl.textContent = zhPart || I18n.t("libraryTitle");
        } else {
          headingEl.textContent = zhPart
            ? `${firstName}'s Classroom Library · ${zhPart}${cn.pinyin ? ` (${cn.pinyin})` : ""}`
            : `${firstName}'s Classroom Library`;
        }
      } else {
        headingEl.textContent = pureZh
          ? I18n.scriptText("我的中文书架", "我的中文書架")
          : I18n.t("libraryTitle");
      }
    }

    // Privacy-first chip bar: shows ONLY the active checked-in learner (first name only!)
    if (chipsEl) {
      chipsEl.innerHTML = "";
      if (activeLibraryStudent) {
        const chip = document.createElement("span");
        chip.className = "student-chip-btn active";
        const cn = getStudentChineseInfo(activeLibraryStudent);
        const tag = activeClassCode ? ` · ${activeClassCode}` : (Cloud && Cloud.isPublicSignedIn() ? " · ✅ Verified" : "");
        chip.textContent = pureZh
          ? `${cn.hanzi || firstName}${tag}`
          : `${firstName}${cn.hanzi ? ` (${cn.hanzi})` : ""}${tag}`;
        chipsEl.appendChild(chip);
      }
    }

    const allBooks = getMergedStudentLibrary(activeLibraryStudent);
    const searchEl = document.getElementById("library-search-input");
    const searchQ = (searchEl ? searchEl.value : "").trim().toLowerCase();
    const books = allBooks.filter((b) => {
      if (selectedShelf !== "all" && b.shelf !== selectedShelf) return false;
      if (!searchQ && !matchesSelectedYear(b.studyYear)) return false;
      if (searchQ) {
        const hay = `${b.title} ${b.series} ${b.studyYear}`.toLowerCase();
        if (!hay.includes(searchQ)) return false;
      }
      return true;
    });

    const goldCount = books.filter((b) => b.goldStar).length;
    const totalCount = books.length;
    const goldPct = totalCount > 0 ? Math.round((goldCount / totalCount) * 100) : 0;

    // Count how many binders in this view have reached full 🏆 Master status!
    let masterCount = 0;
    const bookMasterInfo = books.map((book) => {
      const quizObj = Store.getQuizById(book.quizId);
      const maxBonus = quizObj ? getQuizCeMaxBonus(quizObj) : 0;
      const ceLv = getQuizCeLevel(book.quizId);
      const isMaster = Boolean(book.goldStar && maxBonus > 0 && ceLv >= maxBonus);
      if (isMaster) masterCount += 1;
      const maxTotalQs = quizObj ? quizObj.questions.length + maxBonus : 0;
      return { book, maxBonus, ceLv, isMaster, maxTotalQs };
    });

    if (summaryEl) {
      const cn = activeLibraryStudent ? getStudentChineseInfo(activeLibraryStudent) : null;
      if (pureZh) {
        const whoZh = activeLibraryStudent ? `${(cn && cn.hanzi) || activeLibraryStudent}：` : "";
        const masterZh = ` · 🏆 ${masterCount} ${I18n.scriptText("大师", "大師")}`;
        summaryEl.textContent = `${whoZh}⭐ ${goldCount} / ${totalCount} ${I18n.scriptText("满分金星", "滿分金星")}${masterZh}`;
      } else {
        const who = activeLibraryStudent
          ? `${firstName}${cn && cn.hanzi ? ` (${cn.hanzi})` : ""}: `
          : "";
        summaryEl.textContent = `${who}⭐ ${goldCount} / ${totalCount} Gold Stars · 🏆 ${masterCount} Master`;
      }
    }
    if (meterEl) meterEl.style.width = `${goldPct}%`;

    shelfEl.innerHTML = "";
    if (books.length === 0) {
      shelfEl.innerHTML = `<p class="muted" style="padding:1rem;">No modules on this shelf yet. Try "All Shelves" or import a workbook in Ms. Lin's Dashboard!</p>`;
      return;
    }

    const shelfIcons = { momo: "💬", bobo: "🧩", kiki: "🏮", mslin: "🎓" };
    bookMasterInfo.forEach(({ book, maxBonus, ceLv, isMaster, maxTotalQs }) => {
      const btn = document.createElement("button");
      btn.type = "button";
      const stateCls = isMaster
        ? `binder-shelf-${book.shelf} binder-gold binder-master`
        : book.goldStar
        ? `binder-shelf-${book.shelf} binder-gold`
        : book.taken
        ? `binder-shelf-${book.shelf}`
        : "binder-unstarted";
      btn.className = `book-binder ${stateCls}`;

      const topBadge = isMaster
        ? (pureZh ? I18n.scriptText("🏆 大师", "🏆 大師") : "🏆 Master")
        : book.goldStar
        ? (ceLv > 0 ? `⭐ CE+${ceLv}` : "⭐ 100%")
        : book.taken
        ? `${book.bestPercent}%`
        : (pureZh ? I18n.scriptText("未开始", "未開始") : "New");
      const footerText = isMaster
        ? `🏆 ${maxTotalQs}/${maxTotalQs}`
        : book.goldStar
        ? (ceLv > 0
            ? (pureZh ? `${I18n.scriptText("进阶", "進階")} Lv.${ceLv} → 🏆` : `CE Lv.${ceLv} → 🏆`)
            : maxBonus > 0
            ? (pureZh ? I18n.scriptText("金星 → 冲🏆", "金星 → 衝🏆") : "Gold Star → 🏆")
            : (pureZh ? I18n.scriptText("满分金星！", "滿分金星！") : "Gold Star!"))
        : book.taken
        ? (pureZh ? `${book.bestScore}/${book.bestTotal} · ${I18n.scriptText("再挑战", "再挑戰")}` : `${book.bestScore}/${book.bestTotal} · Retry`)
        : `${shelfIcons[book.shelf] || "📚"} ${pureZh ? I18n.scriptText("开始", "開始") : "Start"}`;

      btn.innerHTML = `
        <span class="binder-top-badge">${escapeHtml(topBadge)}</span>
        <span class="binder-label-plate">${escapeHtml(I18n.scriptText(book.title))}</span>
        <span class="binder-footer-meta">${escapeHtml(footerText)}</span>
      `;
      btn.title = `${book.title} — Click to launch module`;
      btn.addEventListener("click", () => {
        setStation("quizzes");
        renderStudentQuizSelector(book.quizId);
        startStudentQuiz(book.quizId);
      });
      shelfEl.appendChild(btn);
    });
  }

  // =========================================================
  // 6. STUDENT QUIZ RUNNER (With Dropdown Completion Badges!)
  // =========================================================
  function renderStudentQuizSelector(preselectId) {
    const select = document.getElementById("student-quiz-select");
    if (!select) return;
    const quizzes = getFilteredQuizzes();
    const libMap = {};
    getMergedStudentLibrary(activeLibraryStudent).forEach((b) => {
      libMap[b.quizId] = b;
    });

    const currentVal = preselectId || select.value;
    select.innerHTML = "";

    const formatQuizLabel = (quiz) => {
      const b = libMap[quiz.id];
      const ceLv = ceModeEnabled ? getQuizCeLevel(quiz.id) : 0;
      const effBonus = ceModeEnabled && b && b.goldStar ? Math.max(1, ceLv) : ceLv;
      const prefix = b && b.goldStar ? "⭐ 100% · " : b && b.taken ? `📘 ${b.bestPercent}% · ` : "⬜ ";
      const ceNote = effBonus > 0 ? ` +${effBonus} CE` : "";
      return `${prefix}${I18n.scriptText(quiz.title)} (${quiz.questions.length}${ceNote} Qs)`;
    };

    const applyQuizOptStyle = (opt, quiz) => {
      const b = libMap[quiz.id];
      opt.textContent = formatQuizLabel(quiz);
      if (b && b.goldStar) opt.className = "opt-status-done";
      else if (b && b.taken) opt.className = "opt-status-progress";
    };

    if (selectedShelf === "all") {
      Store.SHELVES.forEach((shelf) => {
        const groupQuizzes = quizzes.filter((q) => (q.shelf || Store.inferShelf(q.series, q.studyYear)) === shelf.id);
        if (groupQuizzes.length === 0) return;
        const optgroup = document.createElement("optgroup");
        optgroup.label = shelf.label;
        groupQuizzes.forEach((quiz) => {
          const opt = document.createElement("option");
          opt.value = quiz.id;
          applyQuizOptStyle(opt, quiz);
          optgroup.appendChild(opt);
        });
        select.appendChild(optgroup);
      });
    } else {
      quizzes.forEach((quiz) => {
        const opt = document.createElement("option");
        opt.value = quiz.id;
        applyQuizOptStyle(opt, quiz);
        select.appendChild(opt);
      });
    }

    if (currentVal && quizzes.some((q) => q.id === currentVal)) {
      select.value = currentVal;
    }
  }

  function getQuizCeMaxBonus(quiz) {
    if (!quiz || !Array.isArray(quiz.questions)) return 0;
    const baseLen = quiz.questions.length;
    const maxCap = getCeMaxQuestions(quiz.studyYear || quiz.grade);
    const reserveCount = getReserveQuestionsForQuiz(quiz).length;
    return Math.max(0, Math.min(reserveCount, maxCap - baseLen));
  }

  function getReserveQuestionsForQuiz(quiz) {
    if (!quiz) return [];
    const pack = window.Go3CurriculumPack;
    const curated = (pack && pack.CE_RESERVE_QUESTIONS && pack.CE_RESERVE_QUESTIONS[quiz.id]) || [];

    const usedHanzi = new Set();
    const registerUsed = (q) => {
      if (q && q.hanzi) usedHanzi.add(String(q.hanzi).trim());
      if (q && q.audioText) usedHanzi.add(String(q.audioText).trim());
    };
    (quiz.questions || []).forEach(registerUsed);
    curated.forEach(registerUsed);

    const results = curated.slice();
    const deck = findMatchingDeckForQuiz(quiz.id);
    if (!deck || !Array.isArray(deck.cards) || deck.cards.length < 4) return results;

    const validCards = deck.cards.filter((c) => c && (c.hanzi || c.hans) && (c.meaning || c.english));
    const unusedCards = validCards.filter((c) => {
      const h = String(c.hanzi || c.hans).trim();
      return h && !usedHanzi.has(h);
    });
    const pureZh = I18n.isPureChinese();

    unusedCards.forEach((card, idx) => {
      const h = String(card.hanzi || card.hans).trim();
      const meaning = String(card.meaning || card.english).trim();
      if (!h || !meaning) return;

      const distractors = validCards
        .filter((other) => {
          const oh = String(other.hanzi || other.hans).trim();
          const om = String(other.meaning || other.english).trim();
          return oh !== h && om && om.toLowerCase() !== meaning.toLowerCase();
        });
      if (distractors.length < 3) return;

      const pickedDist = shuffleIndices(distractors.length)
        .slice(0, 3)
        .map((di) => distractors[di]);

      if (pureZh) {
        const opts = [h, ...pickedDist.map((d) => String(d.hanzi || d.hans).trim())];
        results.push({
          id: `ce-${quiz.id}-${idx}`,
          prompt: I18n.scriptText("听发音，选出正确的词语：", "聽發音，選出正確的詞語："),
          hanzi: "",
          pinyin: "",
          audioText: h,
          options: opts,
          correctIndex: 0,
        });
      } else {
        const opts = [meaning, ...pickedDist.map((d) => String(d.meaning || d.english).trim())];
        results.push({
          id: `ce-${quiz.id}-${idx}`,
          prompt: "What does this Chinese word mean?",
          hanzi: h,
          pinyin: card.pinyin || "",
          audioText: h,
          options: opts,
          correctIndex: 0,
        });
      }
      usedHanzi.add(h);
    });

    return results;
  }

  function getStudentCompletedQuizIds() {
    const completed = new Set();
    getMergedStudentLibrary(activeLibraryStudent).forEach((b) => {
      if (b.taken) completed.add(b.quizId);
    });
    const deckProg = getStudentStudyProgress().decks || {};
    Object.keys(deckProg).forEach((deckId) => {
      if (deckProg[deckId] && deckProg[deckId].completed) {
        const mq = findMatchingQuizForDeck(deckId);
        if (mq) completed.add(mq.id);
      }
    });
    return completed;
  }

  function pickSpiralQuestionsForYear(targetYear, count, completedOnly = false, excludeKeys = new Set()) {
    const targetIdx = getYearOrderIndex(targetYear);
    if (!spiralReviewEnabled || targetIdx <= 0 || count <= 0) return [];

    const completedIds = completedOnly ? getStudentCompletedQuizIds() : null;
    const priorQuizzes = Store.getQuizzes().filter((q) => {
      const qYr = q.studyYear || q.grade || "";
      const qIdx = getYearOrderIndex(qYr);
      if (qIdx < 0 || qIdx >= targetIdx) return false;
      if (completedOnly && completedIds && !completedIds.has(q.id)) return false;
      return Array.isArray(q.questions) && q.questions.length > 0;
    });
    if (priorQuizzes.length === 0) return [];

    const candidates = [];
    priorQuizzes.forEach((q) => {
      const qYr = q.studyYear || q.grade || "";
      const yrShort = getYearShortLabel(qYr);
      const badgeLabel = I18n.isPureChinese()
        ? `🔁 ${yrShort}${I18n.scriptText("复习", "複習")}`
        : `🔁 ${yrShort} Review`;
      q.questions.forEach((question) => {
        const dedupKey = `${question.hanzi || ""}|${question.prompt || ""}`;
        if (!excludeKeys.has(dedupKey)) {
          candidates.push({ question, dedupKey, badgeLabel });
        }
      });
    });

    const picked = [];
    const order = shuffleIndices(candidates.length);
    for (let i = 0; i < order.length && picked.length < count; i++) {
      const cand = candidates[order[i]];
      if (excludeKeys.has(cand.dedupKey)) continue;
      excludeKeys.add(cand.dedupKey);
      picked.push({
        question: cand.question,
        coreOrigIdx: null,
        badgeType: "spiral",
        badgeLabel: cand.badgeLabel,
        optOrder: shuffleIndices(cand.question.options.length),
      });
    }
    return picked;
  }

  function startStudentQuiz(quizIdOverride) {
    const select = document.getElementById("student-quiz-select");
    const chosenId = quizIdOverride || (select && select.value);
    const quiz = Store.getQuizById(chosenId);
    const poolStatus = document.getElementById("quiz-pool-status");
    if (poolStatus) poolStatus.textContent = "";
    if (!quiz || quiz.questions.length === 0) {
      alert("Please select a quiz with at least one question.");
      return;
    }

    const nameInput = document.getElementById("student-name-input");
    const companionSelect = document.getElementById("student-companion-select");
    if (companionSelect && companionMeta[companionSelect.value]) {
      selectCompanion(companionSelect.value, false);
    }
    activeStudentName = (nameInput.value || "").trim() || activeLibraryStudent || "Guest Student";
    activeQuiz = quiz;
    activeQuizMode = "standard";

    const baseLen = quiz.questions.length;
    const quizYear = quiz.studyYear || quiz.grade || selectedStudyYear;
    const maxCap = getCeMaxQuestions(quizYear);
    const reserveQs = getReserveQuestionsForQuiz(quiz);
    const maxBonus = Math.max(0, Math.min(reserveQs.length, maxCap - baseLen));

    // Check whether student already earned a Gold Star (100%) on this topic so CE immediately adds +1!
    const libBook = getMergedStudentLibrary(activeStudentName).find((b) => b.quizId === quiz.id);
    const hasGoldStar = Boolean(libBook && libBook.goldStar);
    const storedCeLv = getQuizCeLevel(quiz.id);
    let bonusCount = 0;
    if (ceModeEnabled && maxBonus > 0) {
      const effectiveLv = hasGoldStar ? Math.max(1, storedCeLv) : storedCeLv;
      bonusCount = Math.min(maxBonus, effectiveLv);
    }

    activeQuizCeBonusCount = bonusCount;
    activeQuizCeMaxBonus = maxBonus;

    const excludeKeys = new Set();
    const runItems = [];

    // 1) Core questions (shuffled, preserving coreOrigIdx for honest Gradebook/Difficulty analytics!)
    quiz.questions.forEach((q, idx) => {
      excludeKeys.add(`${q.hanzi || ""}|${q.prompt || ""}`);
      runItems.push({
        question: q,
        coreOrigIdx: idx,
        badgeType: "",
        badgeLabel: "",
        optOrder: shuffleIndices(q.options.length),
      });
    });

    // 2) CE Progressive Level-Up Bonus Questions (+1 per Gold Star up to 10 in Year 1 / 12 in Year 2-4 & AP)
    if (bonusCount > 0) {
      const ceLabel = I18n.isPureChinese()
        ? I18n.scriptText(`🌱 进阶加题 (Lv.${bonusCount})`, `🌱 進階加題 (Lv.${bonusCount})`)
        : `🌱 CE Level-Up Bonus (Lv.${bonusCount})`;
      reserveQs.slice(0, bonusCount).forEach((q) => {
        excludeKeys.add(`${q.hanzi || ""}|${q.prompt || ""}`);
        runItems.push({
          question: q,
          coreOrigIdx: null,
          badgeType: "ce",
          badgeLabel: ceLabel,
          optOrder: shuffleIndices(q.options.length),
        });
      });
    }

    // 3) Spiral Review Throwback Questions (2 prior-year Qs on Year 2–4 & AP when enabled!)
    const spiralItems = pickSpiralQuestionsForYear(quizYear, 2, false, excludeKeys);
    activeQuizSpiralCount = spiralItems.length;
    spiralItems.forEach((item) => runItems.push(item));

    // Randomize full question order!
    const fullOrder = shuffleIndices(runItems.length);
    quizRunItems = fullOrder.map((i) => runItems[i]);

    const extrasTag = [];
    if (bonusCount > 0) extrasTag.push(I18n.isPureChinese() ? `进阶+${bonusCount}` : `CE +${bonusCount}`);
    if (spiralItems.length > 0) extrasTag.push(I18n.isPureChinese() ? `复习+${spiralItems.length}` : `Spiral +${spiralItems.length}`);
    activeQuizRunTitle =
      I18n.scriptText(quiz.title) + (extrasTag.length > 0 ? ` · ${extrasTag.join(" · ")}` : "");

    quizQIndex = 0;
    quizAnswers = new Array(quiz.questions.length);
    quizFirstTryCorrect = 0;
    quizOptionLocked = false;
    quizQAttempts = 0;
    quizRecoveredCount = 0;

    document.getElementById("quiz-start-panel").classList.add("hidden");
    document.getElementById("quiz-result-panel").classList.add("hidden");
    document.getElementById("quiz-active-panel").classList.remove("hidden");

    updateCompanionUI();
    renderActiveQuizQuestion();
  }

  function startPoolQuiz(poolType) {
    setStation("quizzes");
    const statusEl = document.getElementById("quiz-pool-status");
    if (statusEl) statusEl.textContent = "";

    const pureZh = I18n.isPureChinese();
    const yrShort = getYearShortLabel(selectedStudyYear);
    const yrIdx = getYearOrderIndex(selectedStudyYear);
    const targetTotal = yrIdx === 0 ? 10 : 12;

    // Candidate quizzes in the active Study Year (all shelves for rich variety, or filtered shelf if plenty)
    const yearQuizzes = Store.getQuizzes().filter((q) => matchesSelectedYear(q.studyYear || q.grade));
    let sourceQuizzes = yearQuizzes;
    if (poolType === "completed") {
      const completedIds = getStudentCompletedQuizIds();
      sourceQuizzes = yearQuizzes.filter((q) => completedIds.has(q.id));
      if (sourceQuizzes.length === 0) {
        document.getElementById("quiz-active-panel").classList.add("hidden");
        document.getElementById("quiz-result-panel").classList.add("hidden");
        document.getElementById("quiz-start-panel").classList.remove("hidden");
        if (statusEl) {
          statusEl.textContent = pureZh
            ? I18n.scriptText(
                `你在${yrShort}还没有已完成的主题哦！先完成任意一个测验或词卡，或者试试“全部主题综合测验”！`,
                `你在${yrShort}還沒有已完成的主題哦！先完成任意一個測驗或詞卡，或者試試「全部主題綜合測驗」！`
              )
            : `You haven't completed any topics in ${yrShort} yet! Finish at least 1 quiz or flashcard deck first — or try "Across ALL Topics"!`;
        }
        return;
      }
    }

    if (sourceQuizzes.length === 0) {
      if (statusEl) statusEl.textContent = "No quizzes available for this Study Year yet.";
      return;
    }

    const excludeKeys = new Set();
    const spiralTarget = spiralReviewEnabled && yrIdx > 0 ? Math.min(3, Math.floor(targetTotal / 4)) : 0;
    const spiralItems = pickSpiralQuestionsForYear(
      selectedStudyYear,
      spiralTarget,
      poolType === "completed",
      excludeKeys
    );
    const mainTarget = Math.max(1, targetTotal - spiralItems.length);

    // Gather all questions from sourceQuizzes (round-robin shuffled across topics for balanced coverage!)
    const buckets = shuffleIndices(sourceQuizzes.length).map((qi) => {
      const qz = sourceQuizzes[qi];
      const shortTitle = I18n.scriptText(qz.title).replace(/^Year \d+\s*·\s*/i, "").slice(0, 34);
      const qOrder = shuffleIndices(qz.questions.length);
      return { qz, shortTitle, qOrder, cursor: 0 };
    });

    const mainItems = [];
    let madeProgress = true;
    while (mainItems.length < mainTarget && madeProgress) {
      madeProgress = false;
      for (let bi = 0; bi < buckets.length && mainItems.length < mainTarget; bi++) {
        const b = buckets[bi];
        while (b.cursor < b.qOrder.length) {
          const question = b.qz.questions[b.qOrder[b.cursor++]];
          const dedupKey = `${question.hanzi || ""}|${question.prompt || ""}`;
          if (excludeKeys.has(dedupKey)) continue;
          excludeKeys.add(dedupKey);
          mainItems.push({
            question,
            coreOrigIdx: null,
            badgeType: "pool",
            badgeLabel: `${poolType === "completed" ? "⭐" : "🎲"} ${b.shortTitle}`,
            optOrder: shuffleIndices(question.options.length),
          });
          madeProgress = true;
          break;
        }
      }
    }

    const combined = [...mainItems, ...spiralItems];
    if (combined.length === 0) {
      if (statusEl) statusEl.textContent = "Could not build a question pool right now.";
      return;
    }

    const nameInput = document.getElementById("student-name-input");
    const companionSelect = document.getElementById("student-companion-select");
    if (companionSelect && companionMeta[companionSelect.value]) {
      selectCompanion(companionSelect.value, false);
    }
    activeStudentName = (nameInput && nameInput.value.trim()) || activeLibraryStudent || "Guest Student";
    activeQuiz = null;
    activeQuizMode = poolType === "completed" ? "pool-completed" : "pool-all";
    activeQuizCeBonusCount = 0;
    activeQuizCeMaxBonus = 0;
    activeQuizSpiralCount = spiralItems.length;

    const fullOrder = shuffleIndices(combined.length);
    quizRunItems = fullOrder.map((i) => combined[i]);

    const spiralNote = spiralItems.length > 0
      ? (pureZh ? ` · 含${spiralItems.length}道复习题` : ` · +${spiralItems.length} Spiral`)
      : "";
    if (poolType === "completed") {
      activeQuizRunTitle = pureZh
        ? `${yrShort} · ${I18n.scriptText("已完成主题综合测验", "已完成主題綜合測驗")}${spiralNote}`
        : `⭐ ${yrShort} · Completed Topics Mix (${sourceQuizzes.length} Topics)${spiralNote}`;
    } else {
      activeQuizRunTitle = pureZh
        ? `${yrShort} · ${I18n.scriptText("全部主题综合测验", "全部主題綜合測驗")}${spiralNote}`
        : `🎲 ${yrShort} · Across ALL Topics Mix${spiralNote}`;
    }

    quizQIndex = 0;
    quizAnswers = [];
    quizFirstTryCorrect = 0;
    quizOptionLocked = false;
    quizQAttempts = 0;
    quizRecoveredCount = 0;

    document.getElementById("quiz-start-panel").classList.add("hidden");
    document.getElementById("quiz-result-panel").classList.add("hidden");
    document.getElementById("quiz-active-panel").classList.remove("hidden");

    updateCompanionUI();
    renderActiveQuizQuestion();
  }

  function renderActiveQuizQuestion() {
    const item = quizRunItems[quizQIndex];
    if (!item || !item.question) return;
    quizQAttempts = 0;
    const q = item.question;
    const optOrder = item.optOrder || q.options.map((_, i) => i);

    document.getElementById("quiz-active-title").textContent = activeQuizRunTitle;
    document.getElementById("quiz-progress-text").textContent = `${quizQIndex + 1} / ${quizRunItems.length}`;

    const tagEl = document.getElementById("quiz-question-tag");
    if (tagEl) {
      if (item.badgeLabel) {
        tagEl.textContent = item.badgeLabel;
        tagEl.className = `quiz-question-tag ${item.badgeType ? `tag-${item.badgeType}` : ""}`;
      } else {
        tagEl.className = "quiz-question-tag hidden";
        tagEl.textContent = "";
      }
    }

    const correctOptText = (q.options && q.options[q.correctIndex]) || "";
    const rawHanzi = (q.hanzi || "").trim();
    // Auto-Spoiler Guard: if the Chinese word on the card already appears inside the correct answer button
    // (e.g. from older localStorage or cloud quizzes), hide Hanzi & Pinyin on the prompt so it never gives away the answer!
    const isSpoiler = Boolean(
      rawHanzi &&
        (correctOptText.includes(rawHanzi) ||
          I18n.scriptText(correctOptText).includes(I18n.scriptText(rawHanzi)))
    );

    document.getElementById("quiz-question-prompt").textContent = I18n.scriptText(q.prompt);
    document.getElementById("quiz-question-hanzi").textContent = isSpoiler ? "" : I18n.scriptText(rawHanzi);
    document.getElementById("quiz-question-pinyin").textContent = isSpoiler ? "" : (q.pinyin || "");

    const audioBtn = document.getElementById("quiz-audio-btn");
    audioBtn.classList.toggle("hidden", !(q.audioText || q.hanzi));

    const grid = document.getElementById("quiz-options-grid");
    grid.innerHTML = "";
    optOrder.forEach((origOptIdx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "quiz-option-btn";
      btn.dataset.origOpt = String(origOptIdx);
      btn.textContent = I18n.scriptText(q.options[origOptIdx]);
      btn.addEventListener("click", () => handleQuizAnswer(item, origOptIdx, btn));
      grid.appendChild(btn);
    });
  }

  function handleQuizAnswer(runItem, pickedOrigOptIdx, clickedBtn) {
    if (quizOptionLocked || !runItem || !runItem.question || clickedBtn.disabled) return;
    const q = runItem.question;
    const buddyName = getCompanionName(selectedCompanion);
    const isCorrect = pickedOrigOptIdx === q.correctIndex;

    // Record the student's FIRST attempt for honest Gradebook & Too Easy/Too Hard analytics!
    if (quizQAttempts === 0) {
      if (runItem.coreOrigIdx !== null && runItem.coreOrigIdx !== undefined) {
        quizAnswers[runItem.coreOrigIdx] = pickedOrigOptIdx;
      }
      if (isCorrect) quizFirstTryCorrect += 1;
    }
    quizQAttempts += 1;

    // Wrong on Try 1 -> Montessori Self-Correction! Give them another chance instead of all-or-nothing!
    if (!isCorrect && quizQAttempts < MAX_QUIZ_TRIES) {
      clickedBtn.classList.add("opt-wrong-try");
      clickedBtn.disabled = true;
      const retryPhrase = pickVariedPhrase(QUIZ_RETRY_PHRASES, "retry");
      const leftHint = I18n.isPureChinese() ? "" : "(1 more try!)";
      popBanner("quiz-buddy-banner", formatBuddyLine(buddyName, retryPhrase, leftHint));
      speakMandarin(I18n.scriptText(retryPhrase.hans, retryPhrase.hant), true, selectedCompanion);
      return;
    }

    // Question resolved (either Correct on Try 1, Recovered on Try 2, or final try missed)
    quizOptionLocked = true;
    const allBtns = document.querySelectorAll("#quiz-options-grid .quiz-option-btn");
    allBtns.forEach((btn) => {
      if (Number(btn.dataset.origOpt) === q.correctIndex) btn.classList.add("opt-correct");
    });

    let advanceDelayMs = 1050;
    if (isCorrect && quizQAttempts === 1) {
      const praise = pickVariedPhrase(QUIZ_CORRECT_PHRASES, "correct");
      popBanner("quiz-buddy-banner", formatBuddyLine(buddyName, praise, "⭐"));
      speakMandarin(I18n.scriptText(praise.hans, praise.hant), true, selectedCompanion);
    } else if (isCorrect) {
      quizRecoveredCount += 1;
      const rec = pickVariedPhrase(QUIZ_RECOVERED_PHRASES, "recovered");
      popBanner("quiz-buddy-banner", formatBuddyLine(buddyName, rec, "💪"));
      speakMandarin(I18n.scriptText(rec.hans, rec.hant), true, selectedCompanion);
      advanceDelayMs = 1200;
    } else {
      clickedBtn.classList.add("opt-wrong");
      const miss = pickVariedPhrase(QUIZ_MISS_FINAL_PHRASES, "miss");
      popBanner("quiz-buddy-banner", formatBuddyLine(buddyName, miss));
      speakMandarin(I18n.scriptText(miss.hans, miss.hant), true, selectedCompanion);
      advanceDelayMs = 1550;
    }

    setTimeout(() => {
      quizQIndex += 1;
      quizOptionLocked = false;
      if (quizQIndex < quizRunItems.length) {
        renderActiveQuizQuestion();
      } else {
        finishStudentQuiz();
      }
    }, advanceDelayMs);
  }

  function finishStudentQuiz() {
    const pureZh = I18n.isPureChinese();
    const buddyName = getCompanionName(selectedCompanion);
    const meta = companionMeta[selectedCompanion] || companionMeta.monkey1;
    const runTotal = quizRunItems.length || 1;
    const runPercent = Math.round((quizFirstTryCorrect / runTotal) * 100);
    const studentFirst = getStudentFirstName(activeStudentName);

    // POOL QUIZ RESULTS (Completed Topics Mix / Across ALL Topics Mix)
    if (activeQuizMode !== "standard" || !activeQuiz) {
      if (Cloud && Cloud.isPublicSignedIn()) {
        const cn = getStudentChineseInfo(activeStudentName);
        Cloud.upsertPublicUserProfile({
          displayName: activeStudentName,
          chineseName: cn.hanzi || "",
          action: `${activeQuizMode} (${runPercent}%)`,
          incrementQuiz: true,
        });
      }

      document.getElementById("quiz-active-panel").classList.add("hidden");
      document.getElementById("quiz-result-panel").classList.remove("hidden");

      const retryNote =
        quizRecoveredCount > 0
          ? (pureZh ? `（重试答对 +${quizRecoveredCount}）` : ` (+${quizRecoveredCount} fixed on retry!)`)
          : "";
      const spiralTag =
        activeQuizSpiralCount > 0
          ? (pureZh
              ? I18n.scriptText(`包含 ${activeQuizSpiralCount} 道跨年级复习题！`, `包含 ${activeQuizSpiralCount} 道跨年級複習題！`)
              : `Included ${activeQuizSpiralCount} Spiral Review questions from earlier Study Years!`)
          : "";
      const poolNote =
        runPercent === 100
          ? (pureZh
              ? I18n.scriptText(`⭐ 满分通关！${spiralTag}`, `⭐ 滿分通關！${spiralTag}`)
              : `⭐ PERFECT MIX! Every single question right on the first try! ${spiralTag}`)
          : (pureZh
              ? I18n.scriptText(`很棒的综合练习！随时可以再来一轮随机出题！${spiralTag}`, `很棒的綜合練習！隨時可以再來一輪隨機出題！${spiralTag}`)
              : `Awesome mixed-topic workout! Take another random mix anytime to keep sharpening your skills! ${spiralTag}`);

      document.getElementById("quiz-result-heading").textContent = `${I18n.t("quizDoneTitle")} ${studentFirst} & ${buddyName}!`;
      document.getElementById("quiz-result-score").textContent = `${meta.icon} ${quizFirstTryCorrect} / ${runTotal} (${runPercent}%)${retryNote}`;
      document.getElementById("quiz-result-note").textContent = poolNote;
      const finishLine = pickVariedPhrase(QUIZ_FINISH_PHRASES, "finish");
      speakMandarin(I18n.scriptText(finishLine.hans, finishLine.hant), true, selectedCompanion);
      return;
    }

    // STANDARD TOPIC QUIZ RESULTS (Saves core answers to Gradebook/Supabase + handles CE Level-Up!)
    const sub = Store.addSubmission({
      quizId: activeQuiz.id,
      studentName: activeStudentName,
      companion: selectedCompanion,
      answers: quizAnswers,
    });

    // Also sync this quiz score to Ms. Lin's Supabase cloud (or update verified public learner's Last Checked In!)
    if (Cloud && sub) {
      const cn = getStudentChineseInfo(sub.studentName);
      if (activeClassCode) {
        Cloud.recordQuizSubmission({
          classCode: activeClassCode,
          quizId: sub.quizId,
          studentName: sub.studentName,
          chineseName: cn.hanzi || "",
          learnerUid: activeLearnerUid || generateLearnerUid(activeClassCode, sub.studentName),
          companion: sub.companion,
          answers: sub.answers,
          score: sub.score,
          total: sub.total,
          percent: sub.percent,
          apScore: sub.apScore || Store.getApScore(sub.percent).score,
          langMode: I18n.getMode(),
        });
      } else if (Cloud.isPublicSignedIn()) {
        Cloud.upsertPublicUserProfile({
          displayName: sub.studentName,
          chineseName: cn.hanzi || "",
          action: `quiz:${sub.quizId} (${sub.percent}%)`,
          incrementQuiz: true,
        });
      }
    }

    // CE Progressive Level-Up: if student aced 100% of this run with CE enabled, unlock +1 more question next time!
    let ceUnlockMsg = "";
    if (ceModeEnabled && runPercent === 100 && activeQuizCeMaxBonus > 0) {
      const nextLv = Math.min(activeQuizCeMaxBonus, activeQuizCeBonusCount + 1);
      if (nextLv > getQuizCeLevel(activeQuiz.id)) {
        setQuizCeLevel(activeQuiz.id, nextLv);
      }
      const baseLen = activeQuiz.questions.length;
      if (activeQuizCeBonusCount >= activeQuizCeMaxBonus) {
        ceUnlockMsg = pureZh
          ? I18n.scriptText(` 🏆 进阶满级达成（共 ${baseLen + activeQuizCeMaxBonus} 题）！`, ` 🏆 進階滿級達成（共 ${baseLen + activeQuizCeMaxBonus} 題）！`)
          : ` 🏆 CE MASTERED! You aced all ${baseLen + activeQuizCeMaxBonus} questions in this topic!`;
      } else {
        ceUnlockMsg = pureZh
          ? I18n.scriptText(` 🌱 进阶升级！下次挑战将增加1道新题（共 ${baseLen + nextLv} 题）！`, ` 🌱 進階升級！下次挑戰將增加1道新題（共 ${baseLen + nextLv} 題）！`)
          : ` 🌱 CE LEVEL UP! Next time you play this topic, +1 new question will be added (${baseLen + nextLv} Qs total)!`;
      }
    }

    setActiveStudent(sub.studentName, { collapseForm: true });

    document.getElementById("quiz-active-panel").classList.add("hidden");
    document.getElementById("quiz-result-panel").classList.remove("hidden");

    const retryNote =
      quizRecoveredCount > 0
        ? (pureZh ? `（重试答对 +${quizRecoveredCount}）` : ` (+${quizRecoveredCount} fixed on retry!)`)
        : "";
    const goldMsg =
      runPercent === 100
        ? (pureZh
            ? I18n.scriptText("⭐ 获得满分金星！书架上的这本练习册闪闪发光！", "⭐ 獲得滿分金星！書架上的這本練習冊閃閃發光！")
            : "⭐ GOLD STAR EARNED! Every answer right on the first try — this binder is shining in your Classroom Library!") + ceUnlockMsg
        : quizRecoveredCount > 0
        ? (pureZh
            ? I18n.scriptText(`真棒！你通过重试改正了 ${quizRecoveredCount} 道题！再试一次就能拿满分金星！`, `真棒！你透過重試改正了 ${quizRecoveredCount} 道題！再試一次就能拿滿分金星！`)
            : `Great persistence fixing ${quizRecoveredCount} question${quizRecoveredCount === 1 ? "" : "s"} on retry! Try once more for a clean ⭐ Gold Star (100% first try)!`)
        : (pureZh
            ? I18n.scriptText("已加入你的中文书架！随时可以再挑战满分金星！", "已加入你的中文書架！隨時可以再挑戰滿分金星！")
            : "Book binder added to your Classroom Library! Retry anytime to earn a ⭐ Gold Star (100%)!");

    document.getElementById("quiz-result-heading").textContent = `${I18n.t("quizDoneTitle")} ${studentFirst} & ${buddyName}!`;
    document.getElementById("quiz-result-score").textContent = `${meta.icon} ${quizFirstTryCorrect} / ${runTotal} (${runPercent}%)${retryNote}`;
    document.getElementById("quiz-result-note").textContent = goldMsg;
    const finishLine = pickVariedPhrase(QUIZ_FINISH_PHRASES, "finish");
    speakMandarin(I18n.scriptText(finishLine.hans, finishLine.hant), true, selectedCompanion);
  }

  // =========================================================
  // 7. MS. LIN'S TEACHER DASHBOARD
  // =========================================================
  function updateDashboardAuthGate() {
    const signedIn = Cloud ? Cloud.isTeacherSignedIn() : false;
    const authGate = document.getElementById("dashboard-auth-gate");
    const protectedContent = document.getElementById("dashboard-protected-content");
    const headerSignOutBtn = document.getElementById("header-teacher-signout-btn");
    const globalPill = document.getElementById("global-teacher-pill");
    const globalLabel = document.getElementById("global-teacher-label");

    if (authGate) authGate.classList.toggle("hidden", signedIn);
    if (protectedContent) protectedContent.classList.toggle("hidden", !signedIn);
    if (headerSignOutBtn) headerSignOutBtn.classList.toggle("hidden", !signedIn);
    if (globalPill) {
      globalPill.classList.toggle("hidden", !signedIn);
      if (signedIn && globalLabel) {
        const sess = Cloud.getTeacherSession();
        const email = sess && sess.user && sess.user.email ? sess.user.email : "";
        globalPill.title = email
          ? `Ms. Lin is signed in (${email}) on this browser`
          : "Ms. Lin is signed in on this browser";
        globalLabel.textContent = I18n.isPureChinese()
          ? I18n.scriptText("林老师已登录", "林老師已登入")
          : "Ms. Lin (Signed In)";
      }
    }
    return signedIn;
  }

  function renderDashboard() {
    if (activeView !== "dashboard") return;
    const signedIn = updateDashboardAuthGate();
    if (!signedIn) return;
    renderOverview();
    renderCloudTab(!lastCloudOverview);
    renderQuizList();
    renderGradesAndAnalytics();
    renderMaterials();
  }

  // TAB 1B: SUPABASE CLOUD ROSTER, VISITOR LOG & TEACHER AUTH
  async function renderCloudTab(forceFetch = false) {
    if (!Cloud) return;
    const signedIn = updateDashboardAuthGate();
    if (!signedIn) return;
    const emailEl = document.getElementById("cloud-teacher-email");
    const sess = Cloud.getTeacherSession();
    if (emailEl && sess && sess.user) {
      emailEl.textContent = `Signed in as ${sess.user.email} · Synced with ${Cloud.SUPABASE_URL}`;
    }

    if (forceFetch || activeTab === "cloud") {
      await loadCloudTeacherData();
    }
  }

  let cloudLoading = false;
  let lastCloudOverview = null;
  let activeRosterStatusFilter = "active"; // "active" | "former" | "blocked"

  function renderCloudRosterRows() {
    const stBody = document.getElementById("cloud-students-tbody");
    const filterEl = document.getElementById("cloud-roster-class-filter");
    if (!stBody || !lastCloudOverview) return;

    const filterCode = filterEl ? filterEl.value : "all";
    const classFiltered =
      filterCode === "all"
        ? lastCloudOverview.students
        : lastCloudOverview.students.filter((st) => st.class_code === filterCode);

    // Group repeated check-ins by (learner_uid || class_code::name) so duplicate names with distinct IDs stay separate!
    const groupedMap = new Map();
    classFiltered.forEach((st) => {
      const cleanName = (st.english_name || "").trim();
      const uid = (st.learner_uid || "").trim().toUpperCase();
      const key = uid ? `${st.class_code}::${uid}` : `${st.class_code}::${cleanName.toLowerCase()}`;
      const existing = groupedMap.get(key);
      if (!existing) {
        groupedMap.set(key, {
          ...st,
          english_name: cleanName,
          learner_uid: uid || generateLearnerUid(st.class_code, cleanName),
          status: st.status || "active",
          status_note: st.status_note || "",
          country: st.country || "",
          region: st.region || "",
          checkInCount: 1,
        });
      } else {
        existing.checkInCount += 1;
        if (!existing.chinese_name && st.chinese_name) existing.chinese_name = st.chinese_name;
        if (!existing.country && st.country) existing.country = st.country;
        if (!existing.region && st.region) existing.region = st.region;
        // Prefer blocked > former > active if any historical row carries status
        if (st.status === "blocked") { existing.status = "blocked"; existing.status_note = st.status_note || existing.status_note; }
        else if (st.status === "former" && existing.status === "active") { existing.status = "former"; existing.status_note = st.status_note || existing.status_note; }
      }
    });
    const allGrouped = Array.from(groupedMap.values());

    // Update Active / Former / Blocked tab counters
    const cntActive = allGrouped.filter((r) => r.status === "active").length;
    const cntFormer = allGrouped.filter((r) => r.status === "former").length;
    const cntBlocked = allGrouped.filter((r) => r.status === "blocked").length;
    document.querySelectorAll("#cloud-roster-status-tabs [data-roster-status]").forEach((btn) => {
      const stKey = btn.dataset.rosterStatus;
      btn.classList.toggle("active", stKey === activeRosterStatusFilter);
      if (stKey === "active") btn.textContent = `✅ Active (${cntActive})`;
      if (stKey === "former") btn.textContent = `📦 Former (${cntFormer})`;
      if (stKey === "blocked") btn.textContent = `🚫 Blocked (${cntBlocked})`;
    });

    const rows = allGrouped.filter((r) => r.status === activeRosterStatusFilter);
    if (rows.length === 0) {
      stBody.innerHTML = `<tr><td colspan="6" class="muted">No ${escapeHtml(activeRosterStatusFilter)} students in this view.</td></tr>`;
      return;
    }

    const classes = lastCloudOverview.classes || [];
    stBody.innerHTML = rows
      .slice(0, 120)
      .map((st) => {
        const dt = new Date(st.last_seen_at || st.created_at).toLocaleDateString();
        const countBadge =
          st.checkInCount > 1
            ? ` <span class="checkin-count-pill" title="${st.checkInCount} check-ins">×${st.checkInCount}</span>`
            : "";
        const locParts = [st.region, st.country].filter(Boolean);
        const locStr = locParts.length > 0 ? locParts.join(", ") : "—";
        const noteHtml = st.status_note
          ? `<div class="muted" style="font-size:0.74rem;">Note: ${escapeHtml(st.status_note)}</div>`
          : "";
        const classOpts = classes
          .map(
            (c) =>
              `<option value="${escapeHtml(c.code)}"${c.code === st.class_code ? " selected" : ""}>${escapeHtml(c.code)}</option>`
          )
          .join("");

        let actionsHtml = "";
        if (st.status === "active") {
          actionsHtml = `
            <select class="roster-move-select" data-from-class="${escapeHtml(st.class_code)}" aria-label="Move ${escapeHtml(st.english_name)} to another class">${classOpts}</select>
            <button type="button" class="btn btn-coral btn-xs roster-move-btn" data-student-name="${escapeHtml(st.english_name)}" data-from-class="${escapeHtml(st.class_code)}" disabled>Move</button>
            <button type="button" class="btn btn-white btn-xs roster-status-btn" data-next-status="former" data-student-name="${escapeHtml(st.english_name)}" data-class-code="${escapeHtml(st.class_code)}" data-learner-uid="${escapeHtml(st.learner_uid)}" title="Archive as Former Student (keeps Gold Stars & can return)">📦 Former</button>
            <button type="button" class="btn btn-white btn-xs btn-danger-outline roster-status-btn" data-next-status="blocked" data-student-name="${escapeHtml(st.english_name)}" data-class-code="${escapeHtml(st.class_code)}" data-learner-uid="${escapeHtml(st.learner_uid)}" title="Block student from returning">🚫 Block</button>
            <button type="button" class="btn btn-white btn-xs btn-danger-outline roster-remove-btn" data-student-name="${escapeHtml(st.english_name)}" data-class-code="${escapeHtml(st.class_code)}" data-learner-uid="${escapeHtml(st.learner_uid)}" title="Permanently delete typo/test account">🗑️</button>
          `;
        } else if (st.status === "former") {
          actionsHtml = `
            <select class="roster-move-select" data-from-class="${escapeHtml(st.class_code)}" aria-label="Re-enroll ${escapeHtml(st.english_name)} into class">${classOpts}</select>
            <button type="button" class="btn btn-jade btn-xs roster-status-btn" data-next-status="active" data-student-name="${escapeHtml(st.english_name)}" data-class-code="${escapeHtml(st.class_code)}" data-learner-uid="${escapeHtml(st.learner_uid)}" title="Re-enroll student with their Gold Stars intact">↩️ Re-Enroll</button>
            <button type="button" class="btn btn-white btn-xs btn-danger-outline roster-status-btn" data-next-status="blocked" data-student-name="${escapeHtml(st.english_name)}" data-class-code="${escapeHtml(st.class_code)}" data-learner-uid="${escapeHtml(st.learner_uid)}">🚫 Block</button>
            <button type="button" class="btn btn-white btn-xs btn-danger-outline roster-remove-btn" data-student-name="${escapeHtml(st.english_name)}" data-class-code="${escapeHtml(st.class_code)}" data-learner-uid="${escapeHtml(st.learner_uid)}" title="Permanently delete">🗑️</button>
          `;
        } else {
          actionsHtml = `
            <button type="button" class="btn btn-jade btn-xs roster-status-btn" data-next-status="active" data-student-name="${escapeHtml(st.english_name)}" data-class-code="${escapeHtml(st.class_code)}" data-learner-uid="${escapeHtml(st.learner_uid)}">✅ Unblock</button>
            <button type="button" class="btn btn-white btn-xs btn-danger-outline roster-remove-btn" data-student-name="${escapeHtml(st.english_name)}" data-class-code="${escapeHtml(st.class_code)}" data-learner-uid="${escapeHtml(st.learner_uid)}" title="Permanently delete">🗑️</button>
          `;
        }

        return `
          <tr>
            <td>
              <span class="mat-badge mat-badge-program">${escapeHtml(st.class_code)}</span>
              <div style="margin-top:0.2rem;"><span class="uid-pill">${escapeHtml(st.learner_uid)}</span></div>
            </td>
            <td><strong>${escapeHtml(st.english_name)}</strong>${countBadge}${noteHtml}</td>
            <td>${escapeHtml(st.chinese_name || "—")}</td>
            <td>${escapeHtml(locStr)}</td>
            <td>${escapeHtml(dt)}</td>
            <td>
              <div class="roster-move-cell">${actionsHtml}</div>
            </td>
          </tr>
        `;
      })
      .join("");
  }

  async function loadCloudTeacherData() {
    if (!Cloud || !Cloud.isTeacherSignedIn() || cloudLoading) return;
    cloudLoading = true;
    const statusEl = document.getElementById("cloud-sync-status");
    try {
      if (statusEl) statusEl.textContent = "Syncing live data from Supabase...";
      const overview = await Cloud.fetchTeacherCloudOverview();
      lastCloudOverview = overview;

      // Merge cloud quiz submissions into Ms. Lin's local Gradebook & Question Difficulty Analyzer!
      const mergedSubs = Store.mergeCloudSubmissions(overview.submissions);

      document.getElementById("cloud-kpi-students").textContent = String(overview.students.length);
      document.getElementById("cloud-kpi-submissions").textContent = String(overview.submissions.length);
      document.getElementById("cloud-kpi-visitors").textContent = String((overview.publicUsers || []).length);
      document.getElementById("cloud-kpi-classes").textContent = String(overview.classes.length);

      // Populate per-classroom roster filter dropdown
      const rosterFilter = document.getElementById("cloud-roster-class-filter");
      if (rosterFilter) {
        const prev = rosterFilter.value || "all";
        rosterFilter.innerHTML = `<option value="all">All Classrooms</option>`;
        overview.classes.forEach((c) => {
          const opt = document.createElement("option");
          opt.value = c.code;
          opt.textContent = `${c.code} · ${c.name}`;
          rosterFilter.appendChild(opt);
        });
        if (prev === "all" || overview.classes.some((c) => c.code === prev)) {
          rosterFilter.value = prev;
        }
      }

      renderCloudRosterRows();

      const assignClassOpts = [
        `<option value="">Choose class...</option>`,
        ...overview.classes.map(
          (c) => `<option value="${escapeHtml(c.code)}">${escapeHtml(c.code)}</option>`
        ),
      ].join("");

      // Render Verified Public Users (Email Authenticated + Location + Status + Actions!)
      const pubUsersBody = document.getElementById("cloud-public-users-tbody");
      if (pubUsersBody) {
        const pubUsers = overview.publicUsers || [];
        if (pubUsers.length === 0) {
          pubUsersBody.innerHTML = `<tr><td colspan="6" class="muted">No email-verified public learners yet.</td></tr>`;
        } else {
          pubUsersBody.innerHTML = pubUsers
            .slice(0, 100)
            .map((u) => {
              const lastChecked = new Date(u.last_checked_in_at || u.created_at).toLocaleDateString();
              const zhPart = u.chinese_name ? ` (${escapeHtml(u.chinese_name)})` : "";
              const locParts = [u.region, u.country].filter(Boolean);
              const locStr = locParts.length > 0 ? locParts.join(", ") : "—";
              const stVal = u.status || "active";
              const stBadge =
                stVal === "blocked"
                  ? `<span class="status-pill-blocked">🚫 Blocked</span>`
                  : stVal === "former"
                  ? `<span class="status-pill-former">📦 Former</span>`
                  : `<span class="verified-email-pill">✅</span>`;
              const statusActionBtn =
                stVal === "blocked" || stVal === "former"
                  ? `<button type="button" class="btn btn-jade btn-xs pubuser-status-btn" data-user-id="${escapeHtml(u.user_id)}" data-email="${escapeHtml(u.email)}" data-display-name="${escapeHtml(u.display_name)}" data-next-status="active">✅ Restore</button>`
                  : `<button type="button" class="btn btn-white btn-xs pubuser-status-btn" data-user-id="${escapeHtml(u.user_id)}" data-email="${escapeHtml(u.email)}" data-display-name="${escapeHtml(u.display_name)}" data-next-status="former" title="Archive as Former Learner">📦</button>
                     <button type="button" class="btn btn-white btn-xs btn-danger-outline pubuser-status-btn" data-user-id="${escapeHtml(u.user_id)}" data-email="${escapeHtml(u.email)}" data-display-name="${escapeHtml(u.display_name)}" data-next-status="blocked" title="Block email from returning">🚫</button>`;
              return `
                <tr>
                  <td>
                    ${stBadge}
                    <span>${escapeHtml(u.email)}</span>
                    ${u.status_note ? `<div class="muted" style="font-size:0.73rem;">Note: ${escapeHtml(u.status_note)}</div>` : ""}
                  </td>
                  <td><strong>${escapeHtml(u.display_name)}</strong>${zhPart}</td>
                  <td>${escapeHtml(locStr)}</td>
                  <td><span class="checkin-count-pill">×${Number(u.check_in_count) || 1}</span></td>
                  <td>${escapeHtml(lastChecked)}</td>
                  <td>
                    <div class="roster-move-cell">
                      <select class="roster-move-select pubuser-assign-select" aria-label="Assign ${escapeHtml(u.display_name)} to a class">
                        ${assignClassOpts}
                      </select>
                      <button
                        type="button"
                        class="btn btn-jade btn-xs pubuser-assign-btn"
                        data-display-name="${escapeHtml(u.display_name)}"
                        data-chinese-name="${escapeHtml(u.chinese_name || "")}"
                        disabled
                      >Add</button>
                      ${statusActionBtn}
                    </div>
                  </td>
                </tr>
              `;
            })
            .join("");
        }
      }

      // Render Server-Enforced Blocked Users Card (Hidden when empty)
      const blockedCard = document.getElementById("cloud-blocked-card");
      const blockedBody = document.getElementById("cloud-blocked-tbody");
      const blockedList = overview.blockedUsers || [];
      if (blockedCard) blockedCard.classList.toggle("hidden", blockedList.length === 0);
      if (blockedBody) {
        blockedBody.innerHTML = blockedList
          .map((b) => {
            const ident = [
              b.email ? `✉️ ${b.email}` : "",
              b.student_name ? `👤 ${b.student_name}` : "",
              b.learner_uid ? `[${b.learner_uid}]` : "",
            ].filter(Boolean).join(" · ");
            const dt = new Date(b.created_at).toLocaleDateString();
            return `
              <tr>
                <td><strong>${escapeHtml(ident || "Blocked entry")}</strong></td>
                <td>${escapeHtml(b.class_code || "All")}</td>
                <td>${escapeHtml(b.reason || "Blocked by teacher")}</td>
                <td>${escapeHtml(dt)}</td>
                <td>
                  <button type="button" class="btn btn-jade btn-xs blocked-unblock-btn" data-block-id="${escapeHtml(b.id)}">✅ Unblock</button>
                </td>
              </tr>
            `;
          })
          .join("");
      }

      // Render Legacy Public Website Visitors Log (hide card automatically when empty!)
      const legacyCard = document.getElementById("cloud-legacy-visitors-card");
      const visBody = document.getElementById("cloud-visitors-tbody");
      if (legacyCard) {
        legacyCard.classList.toggle("hidden", overview.visitors.length === 0);
      }
      if (visBody) {
        if (overview.visitors.length === 0) {
          visBody.innerHTML = `<tr><td colspan="5" class="muted">No unverified guest visits logged.</td></tr>`;
        } else {
          visBody.innerHTML = overview.visitors
            .slice(0, 80)
            .map((v) => {
              const dt = new Date(v.created_at).toLocaleString();
              return `
                <tr>
                  <td>${escapeHtml(dt)}</td>
                  <td><strong>${escapeHtml(v.visitor_name)}</strong> ${v.chinese_name ? `(${escapeHtml(v.chinese_name)})` : ""}</td>
                  <td>${escapeHtml(v.action || "check_in")}</td>
                  <td>${escapeHtml(v.origin_host || "web")}</td>
                  <td>
                    <div class="roster-move-cell">
                      <select class="roster-move-select visitor-assign-select" aria-label="Assign ${escapeHtml(v.visitor_name)} to a class">
                        ${assignClassOpts}
                      </select>
                      <button
                        type="button"
                        class="btn btn-jade btn-xs visitor-assign-btn"
                        data-visitor-id="${escapeHtml(v.id)}"
                        data-visitor-name="${escapeHtml(v.visitor_name)}"
                        data-chinese-name="${escapeHtml(v.chinese_name || "")}"
                        disabled
                      >Add</button>
                    </div>
                  </td>
                </tr>
              `;
            })
            .join("");
        }
      }

      // Render Active Class Codes with Expiry & Quick +30d / Pause Controls
      const clsList = document.getElementById("cloud-classes-list");
      if (clsList) {
        const nowMs = Date.now();
        clsList.innerHTML = overview.classes
          .map((c) => {
            const expMs = c.expires_at ? new Date(c.expires_at).getTime() : null;
            const isExpired = expMs !== null && expMs <= nowMs;
            const isInactive = c.is_active === false;
            let expLabel = "No Expiry";
            if (isInactive) expLabel = "Paused";
            else if (isExpired) expLabel = "Expired";
            else if (expMs !== null) {
              const daysLeft = Math.max(1, Math.ceil((expMs - nowMs) / 86400000));
              expLabel = `Valid ${daysLeft}d (until ${new Date(expMs).toLocaleDateString()})`;
            }
            return `
              <div class="class-code-row ${isExpired || isInactive ? "class-expired" : ""}">
                <div class="class-code-meta">
                  <span class="mat-badge mat-badge-program">🏷️ ${escapeHtml(c.code)}</span>
                  <strong>${escapeHtml(c.name)}</strong>
                  <span class="muted" style="font-size:0.82rem;">(${escapeHtml(c.program || "")})</span>
                  <span class="class-expiry-pill ${isExpired || isInactive ? "expired" : ""}">${escapeHtml(expLabel)}</span>
                </div>
                <div class="toolbar-actions">
                  <button type="button" class="btn btn-white btn-xs class-extend-btn" data-code="${escapeHtml(c.code)}" title="Set valid for 30 days from today">+30 Days</button>
                  <button type="button" class="btn btn-white btn-xs class-noexpiry-btn" data-code="${escapeHtml(c.code)}" title="Remove expiration date">No Expiry</button>
                  <button type="button" class="btn btn-white btn-xs class-toggle-btn" data-code="${escapeHtml(c.code)}" data-active="${isInactive ? "false" : "true"}">${isInactive ? "Activate" : "Pause"}</button>
                </div>
              </div>
            `;
          })
          .join("");
      }

      if (statusEl) {
        statusEl.textContent =
          mergedSubs > 0
            ? `Synced! Imported ${mergedSubs} new cloud quiz score(s) into your Gradebook & Difficulty Analyzer.`
            : `Up to date (${overview.students.length} check-ins, ${overview.submissions.length} quiz scores, ${(overview.publicUsers || []).length} verified public users).`;
      }

      renderOverview();
      renderGradesAndAnalytics();
    } catch (err) {
      if (statusEl) statusEl.textContent = `Sync error: ${err.message}`;
    } finally {
      cloudLoading = false;
    }
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function statusBadgeMeta(status) {
    if (status === "too-easy") return { label: I18n.t("badgeTooEasy"), cls: "diff-too-easy", bar: "bar-too-easy" };
    if (status === "too-hard") return { label: I18n.t("badgeTooHard"), cls: "diff-too-hard", bar: "bar-too-hard" };
    if (status === "balanced") return { label: I18n.t("badgeJustRight"), cls: "diff-balanced", bar: "bar-balanced" };
    return { label: I18n.t("badgeNeedData"), cls: "diff-insufficient", bar: "bar-insufficient" };
  }

  function renderAnalyticsCardHtml(item) {
    const meta = statusBadgeMeta(item.status);
    const pct = item.pctCorrect !== null ? item.pctCorrect : 0;
    const wrongNote =
      item.topWrongAnswer && item.wrongCount > 0
        ? `<span class="wrong-callout">Most common miss: "${escapeHtml(I18n.scriptText(item.topWrongAnswer))}" (${item.topWrongCount}x)</span>`
        : `<span>Correct answer: ${escapeHtml(I18n.scriptText(item.correctAnswer))}</span>`;

    return `
      <div class="analytics-item status-${item.status}">
        <div class="analytics-top">
          <div>
            <div class="analytics-q-title">Q${item.questionNumber}. ${escapeHtml(I18n.scriptText(item.prompt))} ${item.hanzi ? `· <span>${escapeHtml(I18n.scriptText(item.hanzi))}</span>` : ""}</div>
            <div class="analytics-quiz-name">${escapeHtml(I18n.scriptText(item.quizTitle))}</div>
          </div>
          <span class="diff-badge ${meta.cls}">${escapeHtml(meta.label)}</span>
        </div>
        <div class="bar-track">
          <div class="bar-fill ${meta.bar}" style="width: ${pct}%"></div>
        </div>
        <div class="analytics-stats">
          <span><strong>${item.pctCorrect !== null ? `${item.pctCorrect}% right` : "No attempts yet"}</strong> (${item.correctCount} / ${item.attempts} students)</span>
          ${wrongNote}
        </div>
      </div>
    `;
  }

  // TAB 1: OVERVIEW (User Counters, Category Breakdown, GitHub Daily Heatmap & Frequency Table!)
  let usageFilterCategory = "all";
  let usageFilterUserId = "all";
  let usageSelectedDate = "";

  function toLocalDayKey(dateInput) {
    const d = dateInput instanceof Date ? dateInput : new Date(dateInput);
    if (Number.isNaN(d.getTime())) return "";
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }

  function makeShortHashId(prefix, seedStr) {
    const str = String(seedStr || "").toLowerCase().trim();
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return `${prefix}-${(h >>> 0).toString(16).toUpperCase().padStart(6, "0").slice(0, 6)}`;
  }

  function classifyClassCategory(classCode, classMap) {
    const code = String(classCode || "").toUpperCase();
    if (!code || code === "PUBLIC") return "public";
    const meta = classMap && classMap[code];
    const hay = `${code} ${(meta && meta.name) || ""} ${(meta && meta.program) || ""}`.toUpperCase();
    if (hay.includes("ADULT")) return "adult";
    if (hay.includes("WEEKEND")) return "weekend";
    if (code.startsWith("AP-") || code === "AP" || hay.includes("AP CHINESE")) return "ap";
    return "classroom";
  }

  const USAGE_CATEGORY_META = {
    classroom: { label: "🏫 School / BASIS", short: "Classroom" },
    weekend: { label: "🗓️ Weekend Class", short: "Weekend" },
    adult: { label: "🧑‍🎓 Adult Class", short: "Adult" },
    ap: { label: "🎓 AP Chinese", short: "AP" },
    public: { label: "🌍 Public Learners", short: "Public" },
  };

  function buildUsageAnalytics() {
    const hasCloud = Boolean(lastCloudOverview);
    const classMap = {};
    if (hasCloud && Array.isArray(lastCloudOverview.classes)) {
      lastCloudOverview.classes.forEach((c) => {
        if (c && c.code) classMap[String(c.code).toUpperCase()] = c;
      });
    }

    const usersMap = new Map();
    const ensureUser = ({ key, uid, name, chineseName, email, groupType, category, classCode, country = "", region = "", status = "active" }) => {
      let u = usersMap.get(key);
      if (!u) {
        u = {
          key,
          uid,
          name: (name || "Student").trim(),
          chineseName: (chineseName || "").trim(),
          email: (email || "").trim(),
          groupType, // "classroom" | "public"
          category,  // "classroom" | "weekend" | "adult" | "ap" | "public"
          classCode: classCode || (groupType === "public" ? "Public" : ""),
          country: (country || "").trim(),
          region: (region || "").trim(),
          status: status || "active",
          eventsByDay: {},
          totalEvents: 0,
          checkInCount: 0,
          quizCount: 0,
          firstSeenMs: null,
          lastSeenMs: null,
        };
        usersMap.set(key, u);
      } else {
        if (!u.chineseName && chineseName) u.chineseName = chineseName.trim();
        if (!u.email && email) u.email = email.trim();
        if (!u.country && country) u.country = country.trim();
        if (!u.region && region) u.region = region.trim();
        if (status === "blocked") u.status = "blocked";
        else if (status === "former" && u.status === "active") u.status = "former";
      }
      return u;
    };

    const recordEvent = (user, tsInput, kind, weight = 1) => {
      if (!user || !tsInput) return;
      const ms = new Date(tsInput).getTime();
      if (!Number.isFinite(ms)) return;
      const dayKey = toLocalDayKey(ms);
      if (!dayKey) return;
      const w = Math.max(1, Number(weight) || 1);
      user.eventsByDay[dayKey] = (user.eventsByDay[dayKey] || 0) + w;
      user.totalEvents += w;
      if (kind === "quiz") user.quizCount += w;
      else user.checkInCount += w;
      if (user.firstSeenMs === null || ms < user.firstSeenMs) user.firstSeenMs = ms;
      if (user.lastSeenMs === null || ms > user.lastSeenMs) user.lastSeenMs = ms;
    };

    if (hasCloud) {
      // 1. Enrolled Class Students (keyed by learner_uid when present so duplicate names never merge!)
      (lastCloudOverview.students || []).forEach((st) => {
        const name = (st.english_name || "").trim();
        const code = String(st.class_code || "CLASS").toUpperCase();
        if (!name) return;
        const dbUid = (st.learner_uid || "").trim().toUpperCase();
        const uid = dbUid || generateLearnerUid(code, name);
        const key = `cls::${code}::${uid}`;
        const u = ensureUser({
          key,
          uid,
          name,
          chineseName: st.chinese_name || "",
          email: "",
          groupType: "classroom",
          category: classifyClassCategory(code, classMap),
          classCode: code,
          country: st.country || "",
          region: st.region || "",
          status: st.status || "active",
        });
        recordEvent(u, st.last_seen_at || st.created_at, "checkin", 1);
        if (st.created_at && st.last_seen_at && toLocalDayKey(st.created_at) !== toLocalDayKey(st.last_seen_at)) {
          recordEvent(u, st.created_at, "checkin", 1);
        }
      });

      // 2. Cloud Quiz Submissions (adds exact daily quiz activity per student!)
      (lastCloudOverview.submissions || []).forEach((sub) => {
        const name = (sub.student_name || "").trim();
        const code = String(sub.class_code || "CLASS").toUpperCase();
        if (!name) return;
        const dbUid = (sub.learner_uid || "").trim().toUpperCase();
        const uid = dbUid || generateLearnerUid(code, name);
        const key = `cls::${code}::${uid}`;
        const u = ensureUser({
          key,
          uid,
          name,
          chineseName: sub.chinese_name || "",
          email: "",
          groupType: "classroom",
          category: classifyClassCategory(code, classMap),
          classCode: code,
        });
        recordEvent(u, sub.created_at, "quiz", 1);
      });

      // 3. Verified Public Users (Email OTP authenticated — uses real Supabase user_id prefix!)
      (lastCloudOverview.publicUsers || []).forEach((pu) => {
        const email = (pu.email || "").trim().toLowerCase();
        const name = (pu.display_name || email.split("@")[0] || "Public Learner").trim();
        const key = `pub::${pu.user_id || email || name.toLowerCase()}`;
        const rawUid = pu.user_id ? `PUB-${String(pu.user_id).replace(/-/g, "").slice(0, 6).toUpperCase()}` : makeShortHashId("PUB", email || name);
        const u = ensureUser({
          key,
          uid: rawUid,
          name,
          chineseName: pu.chinese_name || "",
          email,
          groupType: "public",
          category: "public",
          classCode: "Public (Verified)",
          country: pu.country || "",
          region: pu.region || "",
          status: pu.status || "active",
        });
        const totalRecorded = Math.max(1, (Number(pu.check_in_count) || 0) + (Number(pu.quiz_count) || 0));
        recordEvent(u, pu.last_checked_in_at || pu.created_at, "checkin", 1);
        if (pu.created_at && pu.last_checked_in_at && toLocalDayKey(pu.created_at) !== toLocalDayKey(pu.last_checked_in_at)) {
          recordEvent(u, pu.created_at, "checkin", 1);
        }
        // Preserve full check-in/quiz count even if Supabase stores aggregate counter
        if (totalRecorded > u.totalEvents) {
          u.totalEvents = totalRecorded;
        }
      });

      // 4. Legacy Public Visitors (if any exist)
      (lastCloudOverview.visitors || []).forEach((v) => {
        const name = (v.visitor_name || "").trim();
        if (!name) return;
        const key = `vis::${name.toLowerCase()}`;
        const uid = makeShortHashId("VIS", name.toLowerCase());
        const u = ensureUser({
          key,
          uid,
          name,
          chineseName: v.chinese_name || "",
          email: "",
          groupType: "public",
          category: "public",
          classCode: "Public (Guest)",
        });
        recordEvent(u, v.created_at, "checkin", 1);
      });
    } else {
      // Offline fallback: build from local Store submissions so Ms. Lin still sees local usage offline!
      (Store.getSubmissions("all") || []).forEach((sub) => {
        const name = (sub.studentName || "").trim();
        if (!name) return;
        const key = `loc::${name.toLowerCase()}`;
        const uid = makeShortHashId("STU", name.toLowerCase());
        const u = ensureUser({
          key,
          uid,
          name,
          chineseName: "",
          email: "",
          groupType: "classroom",
          category: "classroom",
          classCode: "Local Offline",
        });
        recordEvent(u, sub.date || new Date().toISOString(), "quiz", 1);
      });
    }

    const nowMs = Date.now();
    const todayKey = toLocalDayKey(nowMs);
    const users = Array.from(usersMap.values()).map((u) => {
      const activeDays = Object.keys(u.eventsByDay).length;
      const spanDays =
        u.firstSeenMs && u.lastSeenMs
          ? Math.max(1, Math.ceil((nowMs - u.firstSeenMs) / 86400000))
          : 1;
      const weeks = Math.max(1, spanDays / 7);
      const perWeek = activeDays / weeks;
      let frequencyLabel = "1 day";
      if (activeDays >= 5 && perWeek >= 4.5) frequencyLabel = `Daily (${perWeek.toFixed(1)}d/wk)`;
      else if (activeDays >= 2) frequencyLabel = `${perWeek.toFixed(1)} days/wk`;
      else if (u.totalEvents > 1) frequencyLabel = `${u.totalEvents}× (1 day)`;
      return { ...u, activeDays, frequencyLabel };
    });

    users.sort((a, b) => (b.lastSeenMs || 0) - (a.lastSeenMs || 0) || b.totalEvents - a.totalEvents);

    // Aggregate totals & daily active users
    const classroomStudents = users.filter((u) => u.groupType === "classroom").length;
    const publicStudents = users.filter((u) => u.groupType === "public").length;
    const totalUniqueUsers = users.length;

    const byCategory = {
      classroom: { users: 0, events: 0 },
      weekend: { users: 0, events: 0 },
      adult: { users: 0, events: 0 },
      ap: { users: 0, events: 0 },
      public: { users: 0, events: 0 },
    };
    const byClassCode = {};
    const allDaysUserSet = {};

    users.forEach((u) => {
      if (byCategory[u.category]) {
        byCategory[u.category].users += 1;
        byCategory[u.category].events += u.totalEvents;
      }
      if (u.groupType === "classroom" && u.classCode) {
        byClassCode[u.classCode] = (byClassCode[u.classCode] || 0) + 1;
      }
      Object.keys(u.eventsByDay).forEach((dayKey) => {
        if (!allDaysUserSet[dayKey]) allDaysUserSet[dayKey] = new Set();
        allDaysUserSet[dayKey].add(u.uid);
      });
    });

    const activeTodayUsers = allDaysUserSet[todayKey] ? allDaysUserSet[todayKey].size : 0;
    const activeDayKeys = Object.keys(allDaysUserSet);
    const avgDailyUsers =
      activeDayKeys.length > 0
        ? (activeDayKeys.reduce((sum, dk) => sum + allDaysUserSet[dk].size, 0) / activeDayKeys.length).toFixed(1)
        : "0";

    return {
      hasCloud,
      users,
      classroomStudents,
      publicStudents,
      totalUniqueUsers,
      activeTodayUsers,
      avgDailyUsers,
      byCategory,
      byClassCode,
    };
  }

  function renderUsageAnalyticsDashboard() {
    const analytics = buildUsageAnalytics();

    const setTxt = (id, val) => {
      const el = document.getElementById(id);
      if (el) el.textContent = String(val);
    };

    setTxt("kpi-classroom-users", analytics.classroomStudents);
    setTxt("kpi-public-users", analytics.publicStudents);
    setTxt("kpi-unique-users", analytics.totalUniqueUsers);
    setTxt("kpi-daily-users", analytics.activeTodayUsers);
    setTxt("kpi-daily-sub", `Avg ${analytics.avgDailyUsers} unique users / active day`);

    const srcPill = document.getElementById("usage-data-source-pill");
    if (srcPill) {
      srcPill.textContent = analytics.hasCloud
        ? "● Live Supabase Cloud Data"
        : "● Local Offline Data (Sign in online to sync)";
    }

    // 1. Category Breakdown Cards
    const catGrid = document.getElementById("usage-category-grid");
    if (catGrid) {
      catGrid.innerHTML = "";
      Object.keys(USAGE_CATEGORY_META).forEach((catKey) => {
        const meta = USAGE_CATEGORY_META[catKey];
        const stat = analytics.byCategory[catKey] || { users: 0, events: 0 };
        const card = document.createElement("button");
        card.type = "button";
        card.className = `usage-cat-card ${usageFilterCategory === catKey ? "active" : ""}`;
        card.innerHTML = `
          <span class="usage-cat-name">${escapeHtml(meta.label)}</span>
          <strong class="usage-cat-count">${stat.users}</strong>
          <span class="usage-cat-meta">${stat.users === 1 ? "unique user" : "unique users"} · ${stat.events} ${stat.events === 1 ? "use" : "uses"}</span>
        `;
        card.addEventListener("click", () => {
          usageFilterCategory = usageFilterCategory === catKey ? "all" : catKey;
          usageFilterUserId = "all";
          usageSelectedDate = "";
          renderUsageAnalyticsDashboard();
        });
        catGrid.appendChild(card);
      });
    }

    // Per-Class-Code breakdown chips
    const clsChips = document.getElementById("usage-class-chips");
    if (clsChips) {
      const entries = Object.entries(analytics.byClassCode).sort((a, b) => b[1] - a[1]);
      if (entries.length === 0) {
        clsChips.innerHTML = `<span class="muted" style="font-size:0.82rem;">No classroom check-ins synced yet.</span>`;
      } else {
        clsChips.innerHTML =
          `<span class="muted" style="font-size:0.8rem;font-weight:800;">By Class Code:</span>` +
          entries
            .map(([code, cnt]) => `<span class="usage-class-chip">🏷️ ${escapeHtml(code)}: <strong>${cnt}</strong></span>`)
            .join("");
      }
    }

    // Worldwide Reach (Country & State / Province) breakdown chips!
    const geoChips = document.getElementById("usage-geo-chips");
    if (geoChips) {
      const geoMap = {};
      analytics.users.forEach((u) => {
        if (!u.country && !u.region) return;
        const label = u.country && u.region ? `${u.country} · ${u.region}` : (u.country || u.region);
        geoMap[label] = (geoMap[label] || 0) + 1;
      });
      const geoEntries = Object.entries(geoMap).sort((a, b) => b[1] - a[1]);
      if (geoEntries.length === 0) {
        geoChips.innerHTML = `<span class="muted" style="font-size:0.8rem;">🌍 <strong>Worldwide Reach:</strong> Country &amp; State metrics will appear here as learners check in!</span>`;
      } else {
        geoChips.innerHTML =
          `<span class="muted" style="font-size:0.8rem;font-weight:800;">🌍 Learners Worldwide:</span>` +
          geoEntries
            .map(([loc, cnt]) => `<span class="usage-class-chip">📍 ${escapeHtml(loc)}: <strong>${cnt}</strong></span>`)
            .join("");
      }
    }

    // 2. Sync Filter Dropdowns
    const catSelect = document.getElementById("usage-heatmap-cat-filter");
    if (catSelect) catSelect.value = usageFilterCategory;

    const userSelect = document.getElementById("usage-heatmap-user-filter");
    if (userSelect) {
      userSelect.innerHTML = `<option value="all">All Unique Users (${analytics.users.length})</option>`;
      analytics.users.forEach((u) => {
        const opt = document.createElement("option");
        opt.value = u.uid;
        opt.textContent = `${u.uid} · ${u.name}${u.chineseName ? ` (${u.chineseName})` : ""} · ${u.classCode}`;
        userSelect.appendChild(opt);
      });
      if (usageFilterUserId !== "all" && !analytics.users.some((u) => u.uid === usageFilterUserId)) {
        usageFilterUserId = "all";
      }
      userSelect.value = usageFilterUserId;
    }

    // Filter users for Heatmap + Frequency Table
    const filteredUsers = analytics.users.filter((u) => {
      if (usageFilterUserId !== "all") return u.uid === usageFilterUserId;
      if (usageFilterCategory !== "all") return u.category === usageFilterCategory;
      return true;
    });

    // 3. Render GitHub-Style 26-Week Daily Activity Heatmap
    const gridEl = document.getElementById("usage-heatmap-grid");
    const monthsEl = document.getElementById("usage-heatmap-months");
    const statsEl = document.getElementById("usage-heatmap-stats");
    const detailEl = document.getElementById("usage-heatmap-day-detail");

    if (gridEl && monthsEl) {
      // Build dayMap: YYYY-MM-DD -> { events: number, users: Array<{uid,name,classCode,events}> }
      const dayMap = {};
      filteredUsers.forEach((u) => {
        Object.entries(u.eventsByDay).forEach(([dk, cnt]) => {
          if (!dayMap[dk]) dayMap[dk] = { events: 0, users: [] };
          dayMap[dk].events += cnt;
          dayMap[dk].users.push({ uid: u.uid, name: u.name, chineseName: u.chineseName, classCode: u.classCode, events: cnt });
        });
      });

      const WEEKS = 26;
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const todayKey = toLocalDayKey(today);
      // End Saturday of current week
      const endSat = new Date(today);
      endSat.setDate(today.getDate() + (6 - today.getDay()));
      const startSun = new Date(endSat);
      startSun.setDate(endSat.getDate() - (WEEKS * 7 - 1));

      let totalWindowEvents = 0;
      let activeDaysInWindow = 0;
      let maxEventsOnDay = 0;
      let peakUsersOnDay = 0;

      const columns = [];
      const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
      const monthHeaders = [];
      let lastMonthSeen = -1;

      for (let w = 0; w < WEEKS; w++) {
        const weekDays = [];
        let weekMonthLabel = "";
        for (let d = 0; d < 7; d++) {
          const cur = new Date(startSun);
          cur.setDate(startSun.getDate() + w * 7 + d);
          const key = toLocalDayKey(cur);
          const isFuture = cur.getTime() > today.getTime();
          if (d === 0 && cur.getMonth() !== lastMonthSeen) {
            weekMonthLabel = monthNames[cur.getMonth()];
            lastMonthSeen = cur.getMonth();
          }
          const info = (!isFuture && dayMap[key]) || null;
          const evCount = info ? info.events : 0;
          const usrCount = info ? info.users.length : 0;
          if (evCount > 0) {
            totalWindowEvents += evCount;
            activeDaysInWindow += 1;
            if (evCount > maxEventsOnDay) maxEventsOnDay = evCount;
            if (usrCount > peakUsersOnDay) peakUsersOnDay = usrCount;
          }
          weekDays.push({ key, isFuture, evCount, usrCount, info, isToday: key === todayKey });
        }
        monthHeaders.push(weekMonthLabel);
        columns.push(weekDays);
      }

      monthsEl.innerHTML = monthHeaders.map((m) => `<span>${escapeHtml(m)}</span>`).join("");

      const levelForCount = (cnt) => {
        if (cnt <= 0) return 0;
        if (maxEventsOnDay <= 4) return Math.min(4, cnt);
        const ratio = cnt / maxEventsOnDay;
        if (ratio <= 0.25) return 1;
        if (ratio <= 0.5) return 2;
        if (ratio <= 0.75) return 3;
        return 4;
      };

      gridEl.innerHTML = "";
      columns.forEach((weekDays) => {
        const colDiv = document.createElement("div");
        colDiv.className = "gh-week-col";
        weekDays.forEach((cell) => {
          const btn = document.createElement("button");
          btn.type = "button";
          const lv = levelForCount(cell.evCount);
          btn.className = `gh-cell gh-lv-${lv}${cell.isFuture ? " gh-future" : ""}${usageSelectedDate === cell.key ? " is-selected" : ""}`;
          btn.title = cell.isFuture
            ? cell.key
            : `${cell.key}: ${cell.usrCount} unique ${cell.usrCount === 1 ? "user" : "users"} · ${cell.evCount} ${cell.evCount === 1 ? "activity" : "activities"}`;
          btn.setAttribute("aria-label", btn.title);
          if (!cell.isFuture) {
            btn.addEventListener("click", () => {
              usageSelectedDate = cell.key;
              renderUsageAnalyticsDashboard();
            });
          }
          colDiv.appendChild(btn);
        });
        gridEl.appendChild(colDiv);
      });

      if (statsEl) {
        const scopeLabel =
          usageFilterUserId !== "all"
            ? (() => {
                const hit = analytics.users.find((u) => u.uid === usageFilterUserId);
                return hit ? `${hit.name} (${hit.uid})` : usageFilterUserId;
              })()
            : usageFilterCategory !== "all"
            ? (USAGE_CATEGORY_META[usageFilterCategory] && USAGE_CATEGORY_META[usageFilterCategory].label) || usageFilterCategory
            : "All Users";
        statsEl.textContent = `${scopeLabel} · ${totalWindowEvents} total uses across ${activeDaysInWindow} active ${activeDaysInWindow === 1 ? "day" : "days"} (last 26 weeks) · Peak: ${peakUsersOnDay} unique ${peakUsersOnDay === 1 ? "user" : "users"}/day`;
      }

      if (detailEl) {
        if (usageSelectedDate && dayMap[usageSelectedDate]) {
          const info = dayMap[usageSelectedDate];
          const names = info.users
            .map((u) => `${u.name}${u.chineseName ? ` (${u.chineseName})` : ""} [${u.uid} · ${u.events}×]`)
            .join(", ");
          detailEl.textContent = `📅 ${usageSelectedDate} — ${info.users.length} unique ${info.users.length === 1 ? "user" : "users"} (${info.events} total uses): ${names}`;
        } else if (usageSelectedDate) {
          detailEl.textContent = `📅 ${usageSelectedDate} — No recorded activity for this filter.`;
        } else {
          detailEl.textContent = "Click any square above to inspect which unique users were active on that day.";
        }
      }
    }

    // 4. Render Usage & Frequency by Unique User Table
    const freqBody = document.getElementById("usage-frequency-tbody");
    if (freqBody) {
      if (filteredUsers.length === 0) {
        freqBody.innerHTML = `<tr><td colspan="8" class="muted">No users found for this filter yet.</td></tr>`;
      } else {
        freqBody.innerHTML = filteredUsers
          .slice(0, 120)
          .map((u) => {
            const catMeta = USAGE_CATEGORY_META[u.category] || { label: u.category };
            const lastStr = u.lastSeenMs ? new Date(u.lastSeenMs).toLocaleDateString() : "—";
            const zhPart = u.chineseName ? ` <span class="muted">(${escapeHtml(u.chineseName)})</span>` : "";
            const emailPart = u.email ? `<div class="muted" style="font-size:0.75rem;">${escapeHtml(u.email)}</div>` : "";
            const isFocused = usageFilterUserId === u.uid;
            return `
              <tr>
                <td><span class="uid-pill">${escapeHtml(u.uid)}</span></td>
                <td><strong>${escapeHtml(u.name)}</strong>${zhPart}${emailPart}</td>
                <td><span class="mat-badge mat-badge-program">${escapeHtml(catMeta.label)} · ${escapeHtml(u.classCode)}</span></td>
                <td><strong>${u.activeDays}</strong> ${u.activeDays === 1 ? "day" : "days"}</td>
                <td><strong>${u.totalEvents}</strong> <span class="muted" style="font-size:0.76rem;">(${u.quizCount}q / ${u.checkInCount}c)</span></td>
                <td><span class="freq-pill">${escapeHtml(u.frequencyLabel)}</span></td>
                <td>${escapeHtml(lastStr)}</td>
                <td>
                  <button type="button" class="btn ${isFocused ? "btn-coral" : "btn-white"} btn-xs usage-focus-user-btn" data-uid="${escapeHtml(u.uid)}">
                    ${isFocused ? "✓ Viewing" : "🟩 Heatmap"}
                  </button>
                </td>
              </tr>
            `;
          })
          .join("");
      }
    }
  }

  function renderOverview() {
    const quizzes = Store.getQuizzes();
    const subs = Store.getSubmissions("all");
    const mats = Store.getMaterials();

    document.getElementById("kpi-quizzes").textContent = String(quizzes.length);
    document.getElementById("kpi-submissions").textContent = String(subs.length);
    document.getElementById("kpi-materials").textContent = String(mats.length);

    if (subs.length > 0) {
      const avg = Math.round(subs.reduce((sum, s) => sum + s.percent, 0) / subs.length);
      document.getElementById("kpi-average").textContent = `${avg}%`;
    } else {
      document.getElementById("kpi-average").textContent = "—";
    }

    renderUsageAnalyticsDashboard();

    const flagged = Store.getQuestionAnalytics("all").filter(
      (a) => a.status === "too-hard" || a.status === "too-easy"
    );
    const container = document.getElementById("overview-spotlight-list");
    if (flagged.length === 0) {
      container.innerHTML = `<p class="muted">No questions flagged yet. Once at least 2 students submit a quiz, 100%-right (Too Easy) and &lt;50%-right (Too Hard) questions appear here automatically.</p>`;
      return;
    }
    // Show Too Hard first so Ms. Lin sees trouble spots immediately
    flagged.sort((a, b) => (a.status === "too-hard" ? -1 : 1));
    container.innerHTML = flagged.map(renderAnalyticsCardHtml).join("");
  }

  // TAB 2: QUIZ BUILDER
  function renderQuizList() {
    const container = document.getElementById("quiz-list-container");
    const quizzes = Store.getQuizzes();
    if (quizzes.length === 0) {
      container.innerHTML = `<p class="muted">No quizzes yet. Click "+ New Quiz" to create one.</p>`;
      return;
    }

    container.innerHTML = quizzes
      .map((q) => {
        const subCount = Store.getSubmissions(q.id).length;
        const prog = q.program || "BASIS · Simplified";
        return `
          <div class="quiz-list-item">
            <h3>${escapeHtml(I18n.scriptText(q.title))}</h3>
            <div class="quiz-meta">${escapeHtml(prog)} · ${escapeHtml(q.grade)} · ${escapeHtml(I18n.scriptText(q.unit))} · ${q.questions.length} Qs · ${subCount} submissions</div>
            <div class="quiz-item-actions">
              <button type="button" class="btn btn-white btn-xs" data-edit-quiz="${q.id}">Edit</button>
              <button type="button" class="btn btn-sunny btn-xs" data-launch-quiz="${q.id}">${escapeHtml(I18n.t("qbLaunchStudent"))}</button>
              <button type="button" class="btn btn-danger btn-xs" data-delete-quiz="${q.id}">Delete</button>
            </div>
          </div>
        `;
      })
      .join("");

    container.querySelectorAll("[data-edit-quiz]").forEach((btn) => {
      btn.addEventListener("click", () => loadQuizIntoEditor(btn.dataset.editQuiz));
    });
    container.querySelectorAll("[data-launch-quiz]").forEach((btn) => {
      btn.addEventListener("click", () => {
        setView("classroom");
        setStation("quizzes");
        renderStudentQuizSelector(btn.dataset.launchQuiz);
      });
    });
    container.querySelectorAll("[data-delete-quiz]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (confirm("Delete this quiz and its saved submissions?")) {
          Store.deleteQuiz(btn.dataset.deleteQuiz);
          resetQuizEditor();
          renderDashboard();
        }
      });
    });
  }

  function addQuestionEditorRow(qData) {
    const list = document.getElementById("questions-editor-list");
    const index = list.children.length + 1;
    const q = qData || {
      prompt: "",
      hanzi: "",
      pinyin: "",
      options: ["", "", "", ""],
      correctIndex: 0,
    };

    const box = document.createElement("div");
    box.className = "q-editor-box";
    box.dataset.questionId = q.id || "";
    box.innerHTML = `
      <div class="q-editor-top">
        <strong>Question ${index}</strong>
        <button type="button" class="btn btn-danger btn-xs remove-q-btn">Remove</button>
      </div>
      <input type="text" class="q-prompt" placeholder="Question prompt (e.g. How do you say 'Good morning'?)" value="${escapeHtml(q.prompt)}" required>
      <div class="form-row">
        <input type="text" class="q-hanzi" placeholder="Simplified Chinese (e.g. 早上好)" value="${escapeHtml(q.hanzi)}">
        <input type="text" class="q-pinyin" placeholder="Pinyin (e.g. Zǎoshang hǎo)" value="${escapeHtml(q.pinyin)}">
      </div>
      <div class="options-edit-grid">
        <input type="text" class="q-opt" placeholder="Option A" value="${escapeHtml(q.options[0] || "")}" required>
        <input type="text" class="q-opt" placeholder="Option B" value="${escapeHtml(q.options[1] || "")}" required>
        <input type="text" class="q-opt" placeholder="Option C" value="${escapeHtml(q.options[2] || "")}" required>
        <input type="text" class="q-opt" placeholder="Option D" value="${escapeHtml(q.options[3] || "")}" required>
      </div>
      <label class="inline-field">
        <span>Correct Answer:</span>
        <select class="q-correct">
          <option value="0" ${Number(q.correctIndex) === 0 ? "selected" : ""}>Option A</option>
          <option value="1" ${Number(q.correctIndex) === 1 ? "selected" : ""}>Option B</option>
          <option value="2" ${Number(q.correctIndex) === 2 ? "selected" : ""}>Option C</option>
          <option value="3" ${Number(q.correctIndex) === 3 ? "selected" : ""}>Option D</option>
        </select>
      </label>
    `;

    box.querySelector(".remove-q-btn").addEventListener("click", () => {
      box.remove();
      renumberQuestionEditors();
    });

    list.appendChild(box);
  }

  function renumberQuestionEditors() {
    document.querySelectorAll("#questions-editor-list .q-editor-box").forEach((box, idx) => {
      const strong = box.querySelector(".q-editor-top strong");
      if (strong) strong.textContent = `Question ${idx + 1}`;
    });
  }

  function resetQuizEditor() {
    document.getElementById("edit-quiz-id").value = "";
    document.getElementById("edit-quiz-title").value = "";
    document.getElementById("edit-quiz-program").value = "BASIS · Simplified";
    document.getElementById("edit-quiz-grade").value = "Year 1 · Foundations";
    document.getElementById("edit-quiz-unit").value = "";
    document.getElementById("questions-editor-list").innerHTML = "";
    addQuestionEditorRow();
  }

  function loadQuizIntoEditor(quizId) {
    const quiz = Store.getQuizById(quizId);
    if (!quiz) return;
    document.getElementById("edit-quiz-id").value = quiz.id;
    document.getElementById("edit-quiz-title").value = quiz.title;
    document.getElementById("edit-quiz-program").value = quiz.program || "BASIS · Simplified";
    document.getElementById("edit-quiz-grade").value = quiz.studyYear || "Year 1 · Foundations";
    document.getElementById("edit-quiz-unit").value = quiz.unit;
    const list = document.getElementById("questions-editor-list");
    list.innerHTML = "";
    quiz.questions.forEach((q) => addQuestionEditorRow(q));
  }

  // TAB 3: GRADES & QUESTION DIFFICULTY ANALYTICS
  function renderGradesAndAnalytics() {
    const filterEl = document.getElementById("grades-quiz-filter");
    const prevVal = filterEl.value || "all";
    const quizzes = Store.getQuizzes();

    filterEl.innerHTML = `<option value="all">${escapeHtml(I18n.t("gradesAllQuizzes"))}</option>`;
    quizzes.forEach((q) => {
      const opt = document.createElement("option");
      opt.value = q.id;
      opt.textContent = I18n.scriptText(q.title);
      filterEl.appendChild(opt);
    });
    if (prevVal === "all" || quizzes.some((q) => q.id === prevVal)) {
      filterEl.value = prevVal;
    }

    const selectedQuizId = filterEl.value;

    // Render Question Difficulty Analyzer
    let analytics = Store.getQuestionAnalytics(selectedQuizId);
    if (analyticsDiffFilter !== "all") {
      analytics = analytics.filter((a) => a.status === analyticsDiffFilter);
    }

    const analyticsList = document.getElementById("analytics-list");
    if (analytics.length === 0) {
      analyticsList.innerHTML = `<p class="muted">No questions match this filter yet.</p>`;
    } else {
      analyticsList.innerHTML = analytics.map(renderAnalyticsCardHtml).join("");
    }

    // Render Gradebook Table
    const subs = Store.getSubmissions(selectedQuizId);
    const tbody = document.getElementById("gradebook-tbody");
    if (subs.length === 0) {
      tbody.innerHTML = `<tr><td colspan="7" class="muted">No student grades recorded yet for this selection.</td></tr>`;
      return;
    }

    tbody.innerHTML = subs
      .map((s) => {
        const quiz = Store.getQuizById(s.quizId);
        const quizTitle = quiz ? I18n.scriptText(quiz.title) : s.quizId;
        const dateStr = new Date(s.date).toLocaleDateString();
        const ap = Store.getApScore(s.percent);
        const buddyIcon = (companionMeta[s.companion] && companionMeta[s.companion].icon) || "";
        return `
          <tr>
            <td>${escapeHtml(dateStr)}</td>
            <td><strong>${escapeHtml(s.studentName)}</strong> ${buddyIcon}</td>
            <td>${escapeHtml(quizTitle)}</td>
            <td>${s.score} / ${s.total}</td>
            <td><strong>${s.percent}%</strong></td>
            <td><span class="ap-badge ${ap.cls}" title="${escapeHtml(ap.label)}">AP ${ap.score}</span></td>
            <td><button type="button" class="btn btn-danger btn-xs" data-del-sub="${s.id}">Delete</button></td>
          </tr>
        `;
      })
      .join("");

    tbody.querySelectorAll("[data-del-sub]").forEach((btn) => {
      btn.addEventListener("click", () => {
        Store.deleteSubmission(btn.dataset.delSub);
        renderDashboard();
      });
    });
  }

  // Quick Paper Grade Entry Modal
  function openQuickGradeModal() {
    const modal = document.getElementById("quick-grade-modal");
    const select = document.getElementById("qg-quiz-select");
    const quizzes = Store.getQuizzes();
    select.innerHTML = "";
    quizzes.forEach((q) => {
      const opt = document.createElement("option");
      opt.value = q.id;
      opt.textContent = I18n.scriptText(q.title);
      select.appendChild(opt);
    });
    renderQuickGradeQuestions();
    modal.classList.remove("hidden");
  }

  function renderQuickGradeQuestions() {
    const select = document.getElementById("qg-quiz-select");
    const quiz = Store.getQuizById(select.value);
    const container = document.getElementById("qg-questions-list");
    if (!quiz) {
      container.innerHTML = `<p class="muted">Create a quiz first.</p>`;
      return;
    }
    container.innerHTML = quiz.questions
      .map(
        (q, idx) => `
          <div class="qg-row">
            <label class="field">
              <span>Q${idx + 1}: ${escapeHtml(I18n.scriptText(q.prompt))}</span>
              <select class="qg-answer-select" data-qidx="${idx}">
                ${q.options
                  .map(
                    (opt, oIdx) =>
                      `<option value="${oIdx}" ${oIdx === q.correctIndex ? "selected" : ""}>${
                        oIdx === q.correctIndex ? "✓ " : ""
                      }${escapeHtml(I18n.scriptText(opt))}</option>`
                  )
                  .join("")}
              </select>
            </label>
          </div>
        `
      )
      .join("");
  }

  // TAB 4: TEACHING MATERIALS ORGANIZER
  function inferMaterialType(filename) {
    const ext = (filename.split(".").pop() || "").toLowerCase();
    if (["ppt", "pptx", "key", "odp"].includes(ext)) return "Slides";
    if (["mp3", "wav", "m4a", "ogg", "mp4", "mov"].includes(ext)) return "Audio / Song";
    if (["pdf", "doc", "docx", "rtf", "txt"].includes(ext)) return "Worksheet";
    if (["xls", "xlsx", "csv"].includes(ext)) return "Vocabulary List";
    return "Lesson Plan";
  }

  function renderMaterials() {
    const search = (document.getElementById("mat-search").value || "").trim().toLowerCase();
    const programFilter = document.getElementById("mat-filter-program").value;
    const gradeFilter = document.getElementById("mat-filter-grade").value;
    const typeFilter = document.getElementById("mat-filter-type").value;

    let mats = Store.getMaterials().slice();
    mats.sort((a, b) => Number(b.favorite) - Number(a.favorite));

    mats = mats.filter((m) => {
      const mProg = m.program || "BASIS · Simplified";
      const mYear = m.studyYear || m.grade || "";
      const mStage = m.stage || "";
      if (programFilter !== "all" && mProg !== programFilter) return false;
      if (gradeFilter !== "all" && mYear !== gradeFilter) return false;
      if (typeFilter !== "all" && mStage !== typeFilter) return false;
      if (search) {
        const blob = `${m.title} ${mProg} ${mYear} ${m.series || ""} ${mStage} ${m.unit} ${m.type} ${m.location} ${m.notes} ${(m.tags || []).join(" ")}`.toLowerCase();
        if (!blob.includes(search)) return false;
      }
      return true;
    });

    const container = document.getElementById("materials-list");
    if (mats.length === 0) {
      container.innerHTML = `<p class="muted">No matching teaching materials found.</p>`;
      return;
    }

    container.innerHTML = mats
      .slice(0, 200)
      .map((m) => {
        const prog = m.program || "BASIS · Simplified";
        const progCls = prog.includes("Traditional") ? "mat-badge-trad" : "mat-badge-program";
        const locHtml = m.location
          ? m.location.startsWith("http")
            ? `<div class="mat-location">🔗 <a href="${escapeHtml(m.location)}" target="_blank" rel="noopener">${escapeHtml(m.location)}</a></div>`
            : `<div class="mat-location">📁 ${escapeHtml(m.location)}</div>`
          : "";

        return `
          <article class="material-item">
            <div class="material-head">
              <h3>${escapeHtml(I18n.scriptText(m.title))}</h3>
              <div>
                <button type="button" class="star-btn" data-fav-mat="${m.id}" title="Pin favorite">${m.favorite ? "⭐" : "☆"}</button>
                <button type="button" class="btn btn-danger btn-xs" data-del-mat="${m.id}">Delete</button>
              </div>
            </div>
            <div class="material-badges">
              <span class="mat-badge ${progCls}">${escapeHtml(prog)}</span>
              ${m.studyYear ? `<span class="mat-badge">${escapeHtml(m.studyYear)}</span>` : ""}
              ${m.series ? `<span class="mat-badge mat-badge-program">${escapeHtml(m.series)}</span>` : ""}
              ${m.stage ? `<span class="mat-badge mat-badge-trad">${escapeHtml(m.stage)}</span>` : ""}
              <span class="mat-badge mat-badge-unit">${escapeHtml(I18n.scriptText(m.unit))}</span>
              <span class="mat-badge">${escapeHtml(m.type)}</span>
              ${(m.tags || []).map((tag) => `<span class="mat-badge">#${escapeHtml(tag)}</span>`).join("")}
            </div>
            ${locHtml}
            ${m.notes ? `<p class="mat-notes">${escapeHtml(I18n.scriptText(m.notes))}</p>` : ""}
          </article>
        `;
      })
      .join("");

    if (mats.length > 200) {
      container.insertAdjacentHTML(
        "beforeend",
        `<p class="muted">Showing first 200 of ${mats.length} matching materials. Use search or filters above to narrow down.</p>`
      );
    }

    container.querySelectorAll("[data-fav-mat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        Store.toggleMaterialFavorite(btn.dataset.favMat);
        renderMaterials();
      });
    });
    container.querySelectorAll("[data-del-mat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        Store.deleteMaterial(btn.dataset.delMat);
        renderDashboard();
      });
    });
  }

  // =========================================================
  // 8. DOWNLOAD HELPERS & BACKUP / RESTORE
  // =========================================================
  function downloadTextFile(filename, content, mimeType) {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  // =========================================================
  // 9. EVENT WIRING
  // =========================================================
  // Language toggle
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      I18n.setMode(btn.dataset.lang);
      applyLanguage();
    });
  });

  // Scene 0 Schoolhouse Gate: Proverb Audio, Next Proverb, Enter Audio & Door-Open Zoom!
  function speakCurrentProverb() {
    const p = learningProverbs[currentProverbIndex] || learningProverbs[0];
    speakMandarin(I18n.scriptText(p.hans, p.hant), true, "mslin");
  }

  const speakProverbBtn = document.getElementById("speak-proverb-btn");
  if (speakProverbBtn) {
    speakProverbBtn.addEventListener("click", speakCurrentProverb);
  }
  const proverbZhEl = document.getElementById("gate-proverb-zh");
  if (proverbZhEl) {
    proverbZhEl.addEventListener("click", speakCurrentProverb);
  }

  const speakEnterBtn = document.getElementById("speak-enter-btn");
  if (speakEnterBtn) {
    speakEnterBtn.addEventListener("click", () => {
      speakMandarin(I18n.scriptText("请进！", "請進！"), true, "mslin");
    });
  }

  const nextProverbBtn = document.getElementById("next-proverb-btn");
  if (nextProverbBtn) {
    nextProverbBtn.addEventListener("click", () => {
      currentProverbIndex = (currentProverbIndex + 1) % learningProverbs.length;
      try { localStorage.setItem(PROVERB_IDX_KEY, String(currentProverbIndex)); } catch (_) {}
      renderGateProverb();
    });
  }

  const gateEnterBtn = document.getElementById("enter-library-gate-btn");
  if (gateEnterBtn) {
    gateEnterBtn.addEventListener("click", () => {
      const stageEl = document.getElementById("gate-stage-full");
      if (stageEl && stageEl.classList.contains("is-entering")) return;

      // 1. Unlock browser speech synchronously inside click with a warm "请进!" ("Please come in!")
      speakMandarin(I18n.scriptText("请进！", "請進！"), true, "mslin");

      // 2. Swing open the schoolhouse double doors and zoom smoothly into the glowing classroom!
      if (stageEl) stageEl.classList.add("is-entering");

      // 3. Reveal Ms. Lin & the 3 Monkeys calmly as the doors finish zooming, then pause so "请进!" finishes before Ms. Lin speaks!
      setTimeout(() => {
        setView("landing");
        if (introTimer) clearTimeout(introTimer);
        introTimer = setTimeout(() => {
          if (activeView === "landing") playFullMsLinIntro(true);
        }, 1100);
      }, 1150);
    });
  }

  // Student Sign Out (For shared school tablets & computers — clears saved student/public login completely!)
  async function handleStudentSignOut() {
    if (introTimer) clearTimeout(introTimer);
    clearDevicePass();
    activeLibraryStudent = "";
    activeClassCode = "";
    cloudLibraryMap = {};
    pendingPublicEmail = "";
    try {
      localStorage.removeItem(STUDENT_KEY);
      localStorage.removeItem(CLASS_CODE_KEY);
    } catch (_) {}
    if (Cloud && Cloud.isPublicSignedIn()) {
      await Cloud.signOutPublic();
    }
    const heroNameInput = document.getElementById("hero-student-name");
    const heroZhInput = document.getElementById("hero-chinese-name");
    const heroClassInput = document.getElementById("hero-class-code");
    const classStatus = document.getElementById("class-checkin-status");
    if (heroNameInput) heroNameInput.value = "";
    if (heroZhInput) heroZhInput.value = "";
    if (heroClassInput) heroClassInput.value = "";
    if (classStatus) classStatus.textContent = "";

    setView("landing");
    renderStudentCheckInUI();
    renderPublicAuthPanel();
    renderClassroomLibrary();
    renderDeckSelector();
    renderPyramidSelector();
    renderStudentQuizSelector();
    if (heroNameInput) heroNameInput.focus();
  }

  const landingGoClassBtn = document.getElementById("landing-go-classroom-btn");
  if (landingGoClassBtn) {
    landingGoClassBtn.addEventListener("click", () => {
      if (!activeLibraryStudent) return;
      // Already greeted on the Landing page! Go straight into the Classroom with zero redundant flash!
      if ("speechSynthesis" in window) window.speechSynthesis.cancel();
      stopReadingWave();
      const cn = getStudentChineseInfo(activeLibraryStudent);
      if (Cloud && activeLibraryStudent) {
        if (activeClassCode) {
          Cloud.recordCheckIn({
            classCode: activeClassCode,
            englishName: activeLibraryStudent,
            chineseName: cn.hanzi || "",
            pinyin: cn.pinyin || "",
            studyYear: selectedStudyYear,
            learnerPace: selectedPace,
            companion: selectedCompanion,
            langMode: I18n.getMode(),
          });
          syncStudentLibraryFromCloud();
        } else if (Cloud.isPublicSignedIn()) {
          Cloud.upsertPublicUserProfile({
            displayName: activeLibraryStudent,
            chineseName: cn.hanzi || "",
            action: "verified_check_in",
            incrementCheckIn: true,
          });
        }
      }
      setView("classroom");
    });
  }

  const landingStudentSignOutBtn = document.getElementById("landing-student-signout-btn");
  if (landingStudentSignOutBtn) {
    landingStudentSignOutBtn.addEventListener("click", handleStudentSignOut);
  }

  const classroomStudentSignOutBtn = document.getElementById("classroom-student-signout-btn");
  if (classroomStudentSignOutBtn) {
    classroomStudentSignOutBtn.addEventListener("click", handleStudentSignOut);
  }

  // View navigation (Gate <-> Landing <-> Classroom <-> Dashboard)
  document.getElementById("dashboard-view-btn").addEventListener("click", () => setView("dashboard"));
  document.getElementById("student-view-btn").addEventListener("click", () => setView("classroom"));
  const landingNavBtn = document.getElementById("landing-nav-btn");
  if (landingNavBtn) {
    landingNavBtn.addEventListener("click", () => {
      setView("landing");
      playFullMsLinIntro(false);
    });
  }
  document.getElementById("brand-home-link").addEventListener("click", (e) => {
    e.preventDefault();
    setView("gate");
  });

  // Classroom Work Station Tabs
  document.querySelectorAll(".station-tab[data-station]").forEach((btn) => {
    btn.addEventListener("click", () => setStation(btn.dataset.station));
  });

  // Mini Ms. Lin & 3 Monkeys Dock inside the Classroom!
  document.querySelectorAll("[data-mini-char]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.dataset.miniChar;
      const lines = characterLines[key];
      if (!lines) return;
      const idx = lineIndexByChar[key] % lines.length;
      const line = lines[idx];
      lineIndexByChar[key] = (idx + 1) % lines.length;
      const text = I18n.scriptText(line.hans, line.hant);
      const bubble = document.getElementById("classroom-cast-bubble");
      if (bubble) bubble.textContent = `${btn.textContent}: ${text}`;
      speakMandarin(text, true, key);
    });
  });

  // Dashboard tabs
  document.querySelectorAll(".dash-tab").forEach((btn) => {
    btn.addEventListener("click", () => setDashboardTab(btn.dataset.tab));
  });
  document.getElementById("goto-analytics-btn").addEventListener("click", () => setDashboardTab("grades"));

  // Usage Analytics & GitHub Heatmap Filter Listeners
  const usageCatSel = document.getElementById("usage-heatmap-cat-filter");
  if (usageCatSel) {
    usageCatSel.addEventListener("change", () => {
      usageFilterCategory = usageCatSel.value || "all";
      usageFilterUserId = "all";
      usageSelectedDate = "";
      renderUsageAnalyticsDashboard();
    });
  }
  const usageUserSel = document.getElementById("usage-heatmap-user-filter");
  if (usageUserSel) {
    usageUserSel.addEventListener("change", () => {
      usageFilterUserId = usageUserSel.value || "all";
      usageSelectedDate = "";
      renderUsageAnalyticsDashboard();
    });
  }
  const usageResetBtn = document.getElementById("usage-heatmap-reset-btn");
  if (usageResetBtn) {
    usageResetBtn.addEventListener("click", () => {
      usageFilterCategory = "all";
      usageFilterUserId = "all";
      usageSelectedDate = "";
      renderUsageAnalyticsDashboard();
    });
  }
  const usageFreqTbody = document.getElementById("usage-frequency-tbody");
  if (usageFreqTbody) {
    usageFreqTbody.addEventListener("click", (e) => {
      const btn = e.target.closest(".usage-focus-user-btn");
      if (!btn) return;
      const uid = btn.dataset.uid || "all";
      usageFilterUserId = usageFilterUserId === uid ? "all" : uid;
      usageSelectedDate = "";
      renderUsageAnalyticsDashboard();
      const hmCard = document.getElementById("usage-heatmap-card");
      if (hmCard && usageFilterUserId !== "all") {
        hmCard.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    });
  }

  // Classroom scene clicks & keyboard
  ["mslin", "monkey1", "monkey2", "monkey3"].forEach((charKey) => {
    const svgEl = document.getElementById(`char-${charKey}`);
    if (svgEl) {
      svgEl.addEventListener("click", () => interactWithCharacter(charKey));
      svgEl.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          interactWithCharacter(charKey);
        }
      });
    }
  });
  document.querySelectorAll(".char-chip[data-char]").forEach((btn) => {
    btn.addEventListener("click", () => interactWithCharacter(btn.dataset.char));
  });
  document.getElementById("cheer-btn").addEventListener("click", cheerTogether);
  document.getElementById("replay-speech-btn").addEventListener("click", () => {
    speakMandarin(I18n.scriptText(lastLineObj.hans, lastLineObj.hant), true, lastSpeakerKey);
  });
  document.getElementById("sound-toggle-btn").addEventListener("click", () => {
    soundEnabled = !soundEnabled;
    updateSoundButtonLabel();
    if (!soundEnabled && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      stopReadingWave();
    }
  });

  // Learning Path Pills (Study Year + 4 Character Shelves + Learner Pace)
  document.querySelectorAll("#study-year-pills .path-pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      selectedStudyYear = btn.dataset.year;
      try { localStorage.setItem(YEAR_KEY, selectedStudyYear); } catch (_) {}
      updateLearningPathUI(true);
    });
  });

  document.querySelectorAll("#shelf-filter-pills [data-shelf]").forEach((btn) => {
    btn.addEventListener("click", () => {
      selectedShelf = btn.dataset.shelf;
      try { localStorage.setItem(SHELF_KEY, selectedShelf); } catch (_) {}
      updateLearningPathUI(true);
    });
  });

  const librarySearchInput = document.getElementById("library-search-input");
  if (librarySearchInput) {
    librarySearchInput.addEventListener("input", () => renderClassroomLibrary());
  }

  const taiwanSearchInput = document.getElementById("taiwan-search-input");
  if (taiwanSearchInput) {
    taiwanSearchInput.addEventListener("input", () => renderTaiwanExplorer());
  }

  document.querySelectorAll("#taiwan-subtabs [data-taiwan-pane]").forEach((btn) => {
    btn.addEventListener("click", () => setTaiwanPane(btn.dataset.taiwanPane));
  });

  const openTwMcqBtn = document.getElementById("twgeo-open-mcq-btn");
  if (openTwMcqBtn) {
    openTwMcqBtn.addEventListener("click", () => {
      setStation("quizzes");
      const targetId = Store.getQuizById("quiz-y1-taiwan-geo") ? "quiz-y1-taiwan-geo" : undefined;
      renderStudentQuizSelector(targetId);
      if (targetId) startStudentQuiz(targetId);
    });
  }

  document.querySelectorAll("#classroom-buddy-pills [data-companion-pill]").forEach((btn) => {
    btn.addEventListener("click", () => {
      selectCompanion(btn.dataset.companionPill, true);
    });
  });

  document.querySelectorAll("#learner-pace-pills .path-pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      selectedPace = btn.dataset.pace;
      try { localStorage.setItem(PACE_KEY, selectedPace); } catch (_) {}
      updateLearningPathUI(false);
    });
  });

  // Check-In Mode Toggle (Class Student vs. Public Learner Email OTP Authenticator)
  function setCheckInMode(mode) {
    activeCheckInMode = mode === "public" ? "public" : "class";
    document.querySelectorAll(".checkin-mode-tab[data-checkin-mode]").forEach((btn) => {
      const isAct = btn.dataset.checkinMode === activeCheckInMode;
      btn.classList.toggle("active", isAct);
      btn.setAttribute("aria-selected", String(isAct));
    });
    const classForm = document.getElementById("student-checkin-form");
    const pubPanel = document.getElementById("public-auth-panel");
    if (classForm) classForm.classList.toggle("hidden", activeCheckInMode !== "class");
    if (pubPanel) pubPanel.classList.toggle("hidden", activeCheckInMode !== "public");
    if (activeCheckInMode === "public") renderPublicAuthPanel();
  }

  function renderPublicAuthPanel() {
    const verifiedBox = document.getElementById("public-verified-box");
    const reqForm = document.getElementById("public-otp-request-form");
    const verForm = document.getElementById("public-otp-verify-form");
    const summaryEl = document.getElementById("public-verified-summary");
    const lastSeenEl = document.getElementById("public-verified-lastseen");
    if (!verifiedBox || !reqForm || !verForm) return;

    const pubSess = Cloud && Cloud.isPublicSignedIn() ? Cloud.getPublicSession() : null;
    if (pubSess) {
      verifiedBox.classList.remove("hidden");
      reqForm.classList.add("hidden");
      verForm.classList.add("hidden");
      if (summaryEl) {
        const zh = pubSess.chineseName ? ` (${pubSess.chineseName})` : "";
        summaryEl.textContent = `${pubSess.displayName || "Learner"}${zh} · ${pubSess.email || ""}`;
      }
      if (lastSeenEl) {
        lastSeenEl.textContent = pubSess.lastCheckedInAt
          ? `Last checked in: ${new Date(pubSess.lastCheckedInAt).toLocaleString()}`
          : "Ready to enter classroom";
      }
    } else {
      verifiedBox.classList.add("hidden");
      const waitingForOtp = Boolean(pendingPublicEmail);
      reqForm.classList.toggle("hidden", waitingForOtp);
      verForm.classList.toggle("hidden", !waitingForOtp);
    }
  }

  document.querySelectorAll(".checkin-mode-tab[data-checkin-mode]").forEach((btn) => {
    btn.addEventListener("click", () => setCheckInMode(btn.dataset.checkinMode));
  });

  // Pre-fill smart Country & State defaults on Check-In forms (timezone-based, editable anytime!)
  const prefillGeoInputs = () => {
    ["hero-country", "pub-country"].forEach((id) => {
      const el = document.getElementById(id);
      if (el && !el.value && activeGeoCountry) el.value = activeGeoCountry;
    });
    ["hero-region", "pub-region"].forEach((id) => {
      const el = document.getElementById(id);
      if (el && !el.value && activeGeoRegion) el.value = activeGeoRegion;
    });
    const uidEl = document.getElementById("hero-learner-uid");
    if (uidEl && !uidEl.value && activeLearnerUid) uidEl.value = activeLearnerUid;
  };
  prefillGeoInputs();

  // Immediate Landing Page Class Student Check-In (Verifies Class Code, Blocklist, Unique ID & Country/State!)
  const checkinForm = document.getElementById("student-checkin-form");
  if (checkinForm) {
    checkinForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const nameVal = (document.getElementById("hero-student-name").value || "").trim();
      const zhVal = (document.getElementById("hero-chinese-name").value || "").trim();
      const classInput = document.getElementById("hero-class-code");
      const classCodeVal = (classInput ? classInput.value : "").trim().toUpperCase();
      const countryVal = (document.getElementById("hero-country") ? document.getElementById("hero-country").value : "").trim();
      const regionVal = (document.getElementById("hero-region") ? document.getElementById("hero-region").value : "").trim();
      const explicitUid = (document.getElementById("hero-learner-uid") ? document.getElementById("hero-learner-uid").value : "").trim().toUpperCase();
      const statusEl = document.getElementById("class-checkin-status");
      const submitBtn = document.getElementById("class-checkin-submit-btn");

      if (!nameVal) {
        document.getElementById("hero-student-name").focus();
        return;
      }
      if (!classCodeVal) {
        if (statusEl) statusEl.textContent = "Please type your Class Code (or switch to Public Learner to verify with email).";
        if (classInput) classInput.focus();
        return;
      }

      const resolvedUid = explicitUid || generateLearnerUid(classCodeVal, nameVal);

      if (Cloud) {
        if (submitBtn) submitBtn.disabled = true;
        if (statusEl) statusEl.textContent = `Checking class code ${classCodeVal}...`;
        try {
          const check = await Cloud.verifyClassCode(classCodeVal);
          if (!check.valid) {
            if (statusEl) statusEl.textContent = check.reason;
            if (submitBtn) submitBtn.disabled = false;
            return;
          }
          const access = await Cloud.checkLearnerAccess({
            learnerUid: resolvedUid,
            studentName: nameVal,
            classCode: check.classInfo.code || classCodeVal,
          });
          if (!access.allowed) {
            if (statusEl) statusEl.textContent = access.reason;
            if (submitBtn) submitBtn.disabled = false;
            return;
          }
          if (statusEl) statusEl.textContent = "";
          activeLearnerUid = resolvedUid;
          activeGeoCountry = countryVal;
          activeGeoRegion = regionVal;
          try {
            localStorage.setItem(LEARNER_UID_KEY, activeLearnerUid);
            localStorage.setItem(GEO_COUNTRY_KEY, activeGeoCountry);
            localStorage.setItem(GEO_REGION_KEY, activeGeoRegion);
          } catch (_) {}
          saveDevicePass({ name: nameVal, chineseName: zhVal, classCode: check.classInfo.code || classCodeVal });
        } finally {
          if (submitBtn) submitBtn.disabled = false;
        }
      } else {
        activeLearnerUid = resolvedUid;
        activeGeoCountry = countryVal;
        activeGeoRegion = regionVal;
        saveDevicePass({ name: nameVal, chineseName: zhVal, classCode: classCodeVal });
      }

      welcomeAndEnterClassroom(nameVal, zhVal, classCodeVal);
    });
  }

  // Public Learner Step 1: Validate Email, Check Blocklist & Send 6-Digit OTP Code
  const pubReqForm = document.getElementById("public-otp-request-form");
  if (pubReqForm && Cloud) {
    pubReqForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const nameVal = (document.getElementById("pub-student-name").value || "").trim();
      const zhVal = (document.getElementById("pub-chinese-name").value || "").trim();
      const emailVal = (document.getElementById("pub-email-input").value || "").trim().toLowerCase();
      const countryVal = (document.getElementById("pub-country") ? document.getElementById("pub-country").value : "").trim();
      const regionVal = (document.getElementById("pub-region") ? document.getElementById("pub-region").value : "").trim();
      const statusEl = document.getElementById("public-auth-status");
      const sendBtn = document.getElementById("pub-send-otp-btn");

      if (!nameVal) {
        if (statusEl) statusEl.textContent = "Please enter your name.";
        return;
      }
      if (!Cloud.isValidEmail(emailVal)) {
        if (statusEl) statusEl.textContent = "Please enter a valid email address (e.g. name@example.com).";
        return;
      }

      if (sendBtn) sendBtn.disabled = true;
      if (statusEl) statusEl.textContent = `Checking access & sending 6-digit code to ${emailVal}...`;
      try {
        const access = await Cloud.checkLearnerAccess({ email: emailVal, studentName: nameVal });
        if (!access.allowed) {
          if (statusEl) statusEl.textContent = access.reason;
          return;
        }
        await Cloud.sendPublicOtp(emailVal);
        pendingPublicEmail = emailVal;
        pendingPublicName = nameVal;
        pendingPublicZh = zhVal;
        pendingPublicCountry = countryVal;
        pendingPublicRegion = regionVal;
        activeGeoCountry = countryVal;
        activeGeoRegion = regionVal;
        try {
          localStorage.setItem(GEO_COUNTRY_KEY, activeGeoCountry);
          localStorage.setItem(GEO_REGION_KEY, activeGeoRegion);
        } catch (_) {}
        const sentLbl = document.getElementById("pub-otp-sent-label");
        if (sentLbl) {
          sentLbl.textContent = `🔑 Enter the 6-digit code sent to ${emailVal} (check Spam if needed):`;
        }
        if (statusEl) statusEl.textContent = `Code sent! Check ${emailVal} and enter your 6-digit code above.`;
        renderPublicAuthPanel();
        const otpInp = document.getElementById("pub-otp-input");
        if (otpInp) otpInp.focus();
      } catch (err) {
        if (statusEl) statusEl.textContent = err.message;
      } finally {
        if (sendBtn) sendBtn.disabled = false;
      }
    });
  }

  // Public Learner Step 2: Verify 6-Digit OTP Code & Enter Classroom
  const pubVerForm = document.getElementById("public-otp-verify-form");
  if (pubVerForm && Cloud) {
    pubVerForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const tokenVal = (document.getElementById("pub-otp-input").value || "").trim();
      const statusEl = document.getElementById("public-auth-status");
      const verBtn = document.getElementById("pub-verify-otp-btn");
      if (verBtn) verBtn.disabled = true;
      if (statusEl) statusEl.textContent = "Verifying code...";
      try {
        const pubSess = await Cloud.verifyPublicOtp({
          email: pendingPublicEmail,
          token: tokenVal,
          displayName: pendingPublicName,
          chineseName: pendingPublicZh,
        });
        pendingPublicEmail = "";
        document.getElementById("pub-otp-input").value = "";
        if (statusEl) statusEl.textContent = "";
        renderPublicAuthPanel();
        welcomeAndEnterClassroom(pubSess.displayName, pubSess.chineseName || undefined, "");
      } catch (err) {
        if (statusEl) statusEl.textContent = `Verification failed: ${err.message}`;
      } finally {
        if (verBtn) verBtn.disabled = false;
      }
    });
  }

  const pubBackEmailBtn = document.getElementById("pub-back-email-btn");
  if (pubBackEmailBtn) {
    pubBackEmailBtn.addEventListener("click", () => {
      pendingPublicEmail = "";
      const statusEl = document.getElementById("public-auth-status");
      if (statusEl) statusEl.textContent = "";
      renderPublicAuthPanel();
    });
  }

  const pubContinueBtn = document.getElementById("public-continue-btn");
  if (pubContinueBtn && Cloud) {
    pubContinueBtn.addEventListener("click", () => {
      const pubSess = Cloud.getPublicSession();
      if (!pubSess) return;
      const nameVal = pubSess.displayName || (pubSess.email ? pubSess.email.split("@")[0] : "Learner");
      welcomeAndEnterClassroom(nameVal, pubSess.chineseName || undefined, "");
    });
  }

  const pubSignOutBtn = document.getElementById("public-signout-btn");
  if (pubSignOutBtn && Cloud) {
    pubSignOutBtn.addEventListener("click", async () => {
      await Cloud.signOutPublic();
      pendingPublicEmail = "";
      renderPublicAuthPanel();
      renderStudentCheckInUI();
    });
  }

  const playIntroBtn = document.getElementById("play-mslin-intro-btn");
  if (playIntroBtn) {
    playIntroBtn.addEventListener("click", () => {
      playFullMsLinIntro(true);
    });
  }

  // Also unlock Ms. Lin's spoken intro if student clicks into the name box first while prompt is showing
  const heroNameBox = document.getElementById("hero-student-name");
  if (heroNameBox) {
    heroNameBox.addEventListener("focus", () => {
      if (!introSpokenOnce && soundEnabled && activeView === "landing") {
        introSpokenOnce = true;
        const promptEl = document.getElementById("intro-audio-prompt");
        if (promptEl) promptEl.classList.add("hidden");
        speakMandarin(
          I18n.scriptText("你好！我是林老师！你叫什么名字？", "你好！我是林老師！你叫什麼名字？"),
          false,
          "mslin"
        );
      }
    });
  }

  const enterNowBtn = document.getElementById("enter-classroom-now-btn");
  if (enterNowBtn) {
    enterNowBtn.addEventListener("click", () => setView("classroom"));
  }

  const hearMyNameBtn = document.getElementById("hear-my-name-btn");
  if (hearMyNameBtn) {
    hearMyNameBtn.addEventListener("click", () => {
      if (!activeLibraryStudent) return;
      const cn = getStudentChineseInfo(activeLibraryStudent);
      const phrase = I18n.scriptText(`你好，${cn.hanzi || activeLibraryStudent}！`, `你好，${cn.hanzi || activeLibraryStudent}！`);
      speakMandarin(phrase, true, "mslin");
    });
  }

  const editNameBtn = document.getElementById("edit-student-name-btn");
  if (editNameBtn) {
    editNameBtn.addEventListener("click", () => {
      setView("landing");
      runLandingIntroSequence();
      const inp = document.getElementById("hero-student-name");
      if (inp) {
        setTimeout(() => { inp.focus(); inp.select(); }, 150);
      }
    });
  }

  // Sync Library Student Name & Quiz Student Name inputs
  const libStudentInput = document.getElementById("library-student-input");
  const quizStudentInput = document.getElementById("student-name-input");
  if (libStudentInput) {
    libStudentInput.addEventListener("input", () => setActiveStudent(libStudentInput.value, { collapseForm: true }));
  }
  if (quizStudentInput) {
    quizStudentInput.value = activeLibraryStudent;
    quizStudentInput.addEventListener("input", () => setActiveStudent(quizStudentInput.value, { collapseForm: true }));
  }

  // Grammar Pyramid Controls
  const pyrSelect = document.getElementById("pyramid-select");
  if (pyrSelect) {
    pyrSelect.addEventListener("change", () => {
      activePyramidId = pyrSelect.value;
      pyramidRevealedSteps = 1;
      renderPyramid();
    });
  }
  const pyrNextBtn = document.getElementById("pyramid-reveal-next");
  if (pyrNextBtn) {
    pyrNextBtn.addEventListener("click", () => {
      const pyr = getActivePyramid();
      if (!pyr) return;
      pyramidRevealedSteps = Math.min(pyr.steps.length, pyramidRevealedSteps + 1);
      renderPyramid();
      const step = pyr.steps[pyramidRevealedSteps - 1];
      if (step) speakMandarin(I18n.scriptText(step.hanzi), true, "mslin");
    });
  }
  const pyrAllBtn = document.getElementById("pyramid-reveal-all");
  if (pyrAllBtn) {
    pyrAllBtn.addEventListener("click", () => {
      const pyr = getActivePyramid();
      if (!pyr) return;
      pyramidRevealedSteps = pyr.steps.length;
      renderPyramid();
    });
  }

  // Companion Monkey Picker Events
  document.querySelectorAll(".companion-card").forEach((card) => {
    card.addEventListener("click", () => selectCompanion(card.dataset.companion, true));
  });
  const quizCompSelect = document.getElementById("student-companion-select");
  if (quizCompSelect) {
    quizCompSelect.addEventListener("change", () => selectCompanion(quizCompSelect.value, true));
  }

  // Flashcards (Dynamic Decks!)
  const deckSelect = document.getElementById("flashcard-deck-select");
  if (deckSelect) {
    deckSelect.addEventListener("change", () => {
      activeDeckId = deckSelect.value;
      currentCardIndex = 0;
      isCardRevealed = false;
      renderCard();
    });
  }

  const nextUnfinishedDeckBtn = document.getElementById("next-unfinished-deck-btn");
  if (nextUnfinishedDeckBtn) {
    nextUnfinishedDeckBtn.addEventListener("click", () => {
      const decks = getFilteredDecks();
      const prog = getStudentStudyProgress().decks || {};
      const nextDeck =
        decks.find((d) => d.id !== activeDeckId && !(prog[d.id] && prog[d.id].completed)) ||
        decks.find((d) => d.id !== activeDeckId) ||
        decks[0];
      if (!nextDeck) return;
      activeDeckId = nextDeck.id;
      currentCardIndex = 0;
      isCardRevealed = false;
      renderDeckSelector();
      renderCard();
    });
  }

  const takeMatchingQuizBtn = document.getElementById("take-matching-quiz-btn");
  if (takeMatchingQuizBtn) {
    takeMatchingQuizBtn.addEventListener("click", () => {
      const qid = takeMatchingQuizBtn.dataset.quizId;
      if (!qid) return;
      setStation("quizzes");
      renderStudentQuizSelector(qid);
      startStudentQuiz(qid);
    });
  }

  document.getElementById("flashcard").addEventListener("click", () => {
    isCardRevealed = !isCardRevealed;
    const deck = getActiveDeck();
    const totalCards = deck && deck.cards ? deck.cards.length : vocabulary.length;
    const cardKey = `${activeDeckId}:${currentCardIndex}`;
    if (isCardRevealed && !revealedCards.has(cardKey)) {
      revealedCards.add(cardKey);
      starsEarned += 1;
      document.getElementById("stars-count").textContent = String(starsEarned);
      const justFinishedDeck = markFlashcardSeen(activeDeckId, currentCardIndex, totalCards);
      const buddyName = getCompanionName(selectedCompanion);
      const praise = justFinishedDeck
        ? pickVariedPhrase(QUIZ_FINISH_PHRASES, "finish")
        : pickVariedPhrase(QUIZ_CORRECT_PHRASES, "flashcard");
      popBanner("flashcard-buddy-banner", formatBuddyLine(buddyName, praise, "⭐"));
      speakMandarin(I18n.scriptText(praise.hans, praise.hant), true, selectedCompanion);
      renderDeckSelector();
    } else if (isCardRevealed) {
      markFlashcardSeen(activeDeckId, currentCardIndex, totalCards);
      renderDeckSelector();
    }
    renderCard();
  });
  document.getElementById("prev-btn").addEventListener("click", () => {
    const cards = getActiveDeck().cards;
    currentCardIndex = (currentCardIndex - 1 + cards.length) % cards.length;
    isCardRevealed = false;
    renderCard();
  });
  document.getElementById("next-btn").addEventListener("click", () => {
    const cards = getActiveDeck().cards;
    currentCardIndex = (currentCardIndex + 1) % cards.length;
    isCardRevealed = false;
    renderCard();
  });
  document.getElementById("speak-btn").addEventListener("click", () => {
    const item = getActiveDeck().cards[currentCardIndex];
    speakMandarin(I18n.scriptText(item.hanzi || item.hans, item.hant), true, "mslin");
  });
  document.getElementById("speak-buddy-btn").addEventListener("click", () => {
    const item = getActiveDeck().cards[currentCardIndex];
    const txt = I18n.scriptText(item.hanzi || item.hans, item.hant);
    popBanner("flashcard-buddy-banner", `${getCompanionName(selectedCompanion)}: ${txt}!`);
    speakMandarin(txt, true, selectedCompanion);
  });

  // Live Offline Excel (.xlsx) Workbook Importer
  function renderXlsxSheetPreview() {
    if (!loadedWorkbook) return;
    const sheetSelect = document.getElementById("xlsx-sheet-select");
    const sheetIdx = Number(sheetSelect.value) || 0;
    const sheet = loadedWorkbook.sheets[sheetIdx];
    const summaryEl = document.getElementById("xlsx-vocab-summary");
    if (!sheet) return;

    extractedSheetVocab = Xlsx.extractVocabFromRows(sheet.rows);
    if (extractedSheetVocab.length === 0) {
      summaryEl.innerHTML = `<strong>Sheet "${escapeHtml(sheet.name)}":</strong> Found ${sheet.rows.length} rows, but no standard Chinese + English vocabulary pairs detected on this tab. Try another sheet tab!`;
    } else {
      const sample = extractedSheetVocab
        .slice(0, 6)
        .map((v) => `${escapeHtml(v.hanzi)} (${escapeHtml(v.pinyin || "—")}) = ${escapeHtml(v.english)}`)
        .join(" · ");
      summaryEl.innerHTML = `<strong>Sheet "${escapeHtml(sheet.name)}":</strong> Detected <strong>${extractedSheetVocab.length}</strong> Chinese vocabulary items! <br><span class="muted">Preview: ${sample}</span>`;
    }
  }

  const xlsxInput = document.getElementById("xlsx-file-input");
  if (xlsxInput && Xlsx) {
    xlsxInput.addEventListener("change", async (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const statusEl = document.getElementById("xlsx-status-msg");
      try {
        statusEl.textContent = "Reading Excel workbook offline...";
        const buf = await file.arrayBuffer();
        loadedWorkbook = await Xlsx.parseWorkbook(buf);
        loadedWorkbookName = file.name.replace(/\.xlsx$/i, "");

        const sheetSelect = document.getElementById("xlsx-sheet-select");
        sheetSelect.innerHTML = "";
        loadedWorkbook.sheets.forEach((s, idx) => {
          const opt = document.createElement("option");
          opt.value = String(idx);
          opt.textContent = `${s.name} (${s.rows.length} rows)`;
          sheetSelect.appendChild(opt);
        });

        document.getElementById("xlsx-preview-panel").classList.remove("hidden");
        renderXlsxSheetPreview();
        statusEl.textContent = `Loaded "${file.name}" (${loadedWorkbook.sheets.length} sheets) — pick a sheet tab above!`;
      } catch (err) {
        statusEl.textContent = `Could not parse .xlsx: ${err.message}`;
      }
      e.target.value = "";
    });

    document.getElementById("xlsx-sheet-select").addEventListener("change", renderXlsxSheetPreview);

    function importExcelSelection(alsoCreateQuiz) {
      if (!loadedWorkbook || extractedSheetVocab.length === 0) {
        alert("Select a sheet tab that has detected Chinese vocabulary items first.");
        return;
      }
      const sheetIdx = Number(document.getElementById("xlsx-sheet-select").value) || 0;
      const sheetName = loadedWorkbook.sheets[sheetIdx].name;
      const studyYear = document.getElementById("xlsx-year-select").value;
      const series = document.getElementById("xlsx-series-select").value;
      const shelf = document.getElementById("xlsx-shelf-select").value;
      const program = document.getElementById("xlsx-program-select").value;
      const deckTitle = `${loadedWorkbookName} · ${sheetName}`;

      const deck = Store.upsertDeck({
        title: deckTitle,
        shelf,
        studyYear,
        series,
        program,
        cards: extractedSheetVocab.map((v) => ({
          emoji: "🀄",
          hanzi: v.hanzi,
          pinyin: v.pinyin,
          meaning: v.english,
          hint: `${series} · ${studyYear}`,
        })),
      });

      let msg = `Imported "${deckTitle}" (${deck.cards.length} flashcards)!`;
      if (alsoCreateQuiz && extractedSheetVocab.length >= 2) {
        const quiz = Store.createQuizFromVocab({
          title: `${deckTitle} Quiz`,
          shelf,
          studyYear,
          series,
          program,
          vocabItems: extractedSheetVocab,
          maxQuestions: Math.min(10, extractedSheetVocab.length),
        });
        if (quiz) msg += ` Plus generated a ${quiz.questions.length}-question quiz!`;
      }

      document.getElementById("xlsx-status-msg").textContent = msg;
      renderDeckSelector();
      renderStudentQuizSelector();
      renderClassroomLibrary();
      renderDashboard();
    }

    document.getElementById("xlsx-import-deck-btn").addEventListener("click", () => importExcelSelection(false));
    document.getElementById("xlsx-import-both-btn").addEventListener("click", () => importExcelSelection(true));
    document.getElementById("xlsx-import-all-btn").addEventListener("click", () => {
      if (!loadedWorkbook) return;
      const studyYear = document.getElementById("xlsx-year-select").value;
      const series = document.getElementById("xlsx-series-select").value;
      const shelf = document.getElementById("xlsx-shelf-select").value;
      const program = document.getElementById("xlsx-program-select").value;

      let decksAdded = 0;
      let quizzesAdded = 0;
      loadedWorkbook.sheets.forEach((sheet) => {
        const vocab = Xlsx.extractVocabFromRows(sheet.rows);
        if (vocab.length < 2) return;
        const deckTitle = `${loadedWorkbookName} · ${sheet.name}`;
        Store.upsertDeck({
          title: deckTitle,
          shelf,
          studyYear,
          series,
          program,
          cards: vocab.map((v) => ({
            emoji: "🀄",
            hanzi: v.hanzi,
            pinyin: v.pinyin,
            meaning: v.english,
            hint: `${series} · ${studyYear}`,
          })),
        });
        decksAdded += 1;
        const quiz = Store.createQuizFromVocab({
          title: `${deckTitle} Quiz`,
          shelf,
          studyYear,
          series,
          program,
          vocabItems: vocab,
          maxQuestions: Math.min(10, vocab.length),
        });
        if (quiz) quizzesAdded += 1;
      });

      document.getElementById("xlsx-status-msg").textContent =
        `Batch import complete! Added ${decksAdded} Flashcard Deck(s) and ${quizzesAdded} Quiz(zes) to your selected shelf!`;
      renderDeckSelector();
      renderStudentQuizSelector();
      renderClassroomLibrary();
      renderDashboard();
    });
  }

  // Grammar Pyramid Builder Form
  const pyrForm = document.getElementById("pyramid-builder-form");
  if (pyrForm) {
    pyrForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const title = document.getElementById("pyr-title-input").value.trim();
      const shelf = document.getElementById("pyr-shelf-input").value;
      const studyYear = document.getElementById("pyr-year-input").value;
      const rawLines = document.getElementById("pyr-steps-input").value.split(/\r?\n/);

      const steps = rawLines
        .map((line) => line.split("|").map((p) => p.trim()))
        .filter((parts) => parts[0])
        .map((parts) => ({
          hanzi: parts[0] || "",
          pinyin: parts[1] || "",
          english: parts[2] || "",
        }));

      if (steps.length < 2) {
        alert("Please enter at least 2 pyramid steps (one per line).");
        return;
      }

      Store.upsertPyramid({ title, shelf, studyYear, steps });
      pyrForm.reset();
      document.getElementById("pyr-builder-status").textContent = ` Saved "${title}" (${steps.length} steps)!`;
      renderPyramidSelector();
      renderPyramid();
    });
  }

  // CE Progressive Level-Up & Spiral Review Toggles + Year Quiz Pool Buttons
  const ceCheckbox = document.getElementById("ce-mode-checkbox");
  if (ceCheckbox) {
    ceCheckbox.checked = ceModeEnabled;
    ceCheckbox.addEventListener("change", () => {
      ceModeEnabled = ceCheckbox.checked;
      try { localStorage.setItem(CE_MODE_KEY, String(ceModeEnabled)); } catch (_) {}
      renderClassroomLibrary();
      renderStudentQuizSelector();
    });
  }

  const spiralCheckbox = document.getElementById("spiral-review-checkbox");
  if (spiralCheckbox) {
    spiralCheckbox.checked = spiralReviewEnabled;
    spiralCheckbox.addEventListener("change", () => {
      spiralReviewEnabled = spiralCheckbox.checked;
      try { localStorage.setItem(SPIRAL_MODE_KEY, String(spiralReviewEnabled)); } catch (_) {}
    });
  }

  ["hub-pool-completed-btn", "quiz-pool-completed-btn"].forEach((id) => {
    const btn = document.getElementById(id);
    if (btn) btn.addEventListener("click", () => startPoolQuiz("completed"));
  });

  ["hub-pool-all-btn", "quiz-pool-all-btn"].forEach((id) => {
    const btn = document.getElementById(id);
    if (btn) btn.addEventListener("click", () => startPoolQuiz("all"));
  });

  // Student Quiz Runner
  document.getElementById("start-quiz-btn").addEventListener("click", () => startStudentQuiz());
  document.getElementById("quiz-audio-btn").addEventListener("click", () => {
    const item = quizRunItems[quizQIndex];
    const q = item && item.question;
    if (q) speakMandarin(I18n.scriptText(q.audioText || q.hanzi), true, "mslin");
  });
  document.getElementById("restart-quiz-btn").addEventListener("click", () => {
    document.getElementById("quiz-result-panel").classList.add("hidden");
    document.getElementById("quiz-start-panel").classList.remove("hidden");
    renderStudentQuizSelector();
  });

  // Quiz Builder Form
  document.getElementById("new-quiz-btn").addEventListener("click", resetQuizEditor);
  document.getElementById("add-question-btn").addEventListener("click", () => addQuestionEditorRow());
  document.getElementById("quiz-editor-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const title = document.getElementById("edit-quiz-title").value.trim();
    const program = document.getElementById("edit-quiz-program").value;
    const grade = document.getElementById("edit-quiz-grade").value;
    const unit = document.getElementById("edit-quiz-unit").value.trim();
    const id = document.getElementById("edit-quiz-id").value || undefined;

    const qBoxes = Array.from(document.querySelectorAll("#questions-editor-list .q-editor-box"));
    if (qBoxes.length === 0) {
      alert("Please add at least one question.");
      return;
    }

    const questions = qBoxes.map((box) => {
      const opts = Array.from(box.querySelectorAll(".q-opt")).map((inp) => inp.value.trim());
      return {
        id: box.dataset.questionId || undefined,
        prompt: box.querySelector(".q-prompt").value.trim(),
        hanzi: box.querySelector(".q-hanzi").value.trim(),
        pinyin: box.querySelector(".q-pinyin").value.trim(),
        options: opts,
        correctIndex: Number(box.querySelector(".q-correct").value),
      };
    });

    Store.upsertQuiz({ id, title, program, studyYear: grade, grade, unit, questions });
    resetQuizEditor();
    renderDashboard();
    renderStudentQuizSelector();
    alert("Quiz saved! Ready for students and offline use.");
  });

  // Grades & Analytics controls
  document.getElementById("grades-quiz-filter").addEventListener("change", renderGradesAndAnalytics);
  document.querySelectorAll("#analytics-filter-pills .pill-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      analyticsDiffFilter = btn.dataset.diff;
      document.querySelectorAll("#analytics-filter-pills .pill-btn").forEach((b) => {
        b.classList.toggle("active", b === btn);
      });
      renderGradesAndAnalytics();
    });
  });

  document.getElementById("export-csv-btn").addEventListener("click", () => {
    const filterId = document.getElementById("grades-quiz-filter").value;
    const csv = Store.exportGradesCsv(filterId);
    const stamp = new Date().toISOString().slice(0, 10);
    downloadTextFile(`Go3Monkeys-Grades-${stamp}.csv`, csv, "text/csv;charset=utf-8");
  });

  // Quick Grade Modal
  const qgModal = document.getElementById("quick-grade-modal");
  document.getElementById("quick-grade-modal-btn").addEventListener("click", openQuickGradeModal);
  document.getElementById("close-qg-modal").addEventListener("click", () => qgModal.classList.add("hidden"));
  qgModal.addEventListener("click", (e) => {
    if (e.target === qgModal) qgModal.classList.add("hidden");
  });
  document.getElementById("qg-quiz-select").addEventListener("change", renderQuickGradeQuestions);
  document.getElementById("quick-grade-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const studentName = document.getElementById("qg-student-name").value.trim();
    const quizId = document.getElementById("qg-quiz-select").value;
    const answers = Array.from(document.querySelectorAll(".qg-answer-select")).map((sel) =>
      Number(sel.value)
    );
    Store.addSubmission({ quizId, studentName, answers });
    document.getElementById("qg-student-name").value = "";
    qgModal.classList.add("hidden");
    renderDashboard();
  });

  // Materials Organizer
  document.getElementById("material-form").addEventListener("submit", (e) => {
    e.preventDefault();
    Store.addMaterial({
      title: document.getElementById("mat-title").value,
      program: document.getElementById("mat-program").value,
      studyYear: document.getElementById("mat-grade").value,
      series: document.getElementById("mat-series").value,
      stage: document.getElementById("mat-stage").value,
      grade: document.getElementById("mat-grade").value,
      type: document.getElementById("mat-type").value,
      unit: document.getElementById("mat-unit").value,
      location: document.getElementById("mat-location").value,
      tags: document.getElementById("mat-tags").value,
      notes: document.getElementById("mat-notes").value,
    });
    e.target.reset();
    renderDashboard();
  });
  document.getElementById("mat-search").addEventListener("input", renderMaterials);
  document.getElementById("mat-filter-program").addEventListener("change", renderMaterials);
  document.getElementById("mat-filter-grade").addEventListener("change", renderMaterials);
  document.getElementById("mat-filter-type").addEventListener("change", renderMaterials);

  // Bulk folder indexer for Ms. Lin's existing teaching files
  document.getElementById("bulk-folder-input").addEventListener("change", (e) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;

    const defaultProgram = document.getElementById("mat-program").value || "BASIS · Simplified";
    const defaultGrade = document.getElementById("mat-grade").value || "All Grades";

    const items = files
      .filter((f) => !f.name.startsWith(".") && f.name !== "Thumbs.db" && f.name !== "desktop.ini")
      .map((f) => {
        const relPath = f.webkitRelativePath || f.name;
        const parts = relPath.split("/");
        const unitFolder = parts.length > 2 ? parts[parts.length - 2] : parts[0] || "Imported Folder";
        const cleanTitle = f.name.replace(/\.[^.]+$/, "");
        const ext = (f.name.split(".").pop() || "").toLowerCase();
        return {
          title: cleanTitle,
          program: defaultProgram,
          grade: defaultGrade,
          unit: unitFolder,
          type: inferMaterialType(f.name),
          tags: ext ? [ext, "imported"] : ["imported"],
          location: relPath,
          notes: `Imported from folder (${Math.max(1, Math.round(f.size / 1024))} KB)`,
        };
      });

    const addedCount = Store.addMaterialsBulk(items);
    document.getElementById("bulk-import-status").textContent =
      `Indexed ${addedCount} new file(s) from folder (${items.length - addedCount} already existed).`;
    renderDashboard();
    e.target.value = "";
  });

  // Backup Export / Import / Reset
  document.getElementById("export-backup-btn").addEventListener("click", () => {
    const json = Store.exportBackupJson();
    const stamp = new Date().toISOString().slice(0, 10);
    downloadTextFile(`Go3Monkeys-Backup-${stamp}.json`, json, "application/json");
    document.getElementById("backup-status-msg").textContent = "Backup downloaded! Keep it on OneDrive or a USB drive for new laptops.";
  });

  document.getElementById("import-backup-input").addEventListener("change", (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        Store.importBackupJson(String(reader.result));
        renderDashboard();
        renderStudentQuizSelector();
        document.getElementById("backup-status-msg").textContent =
          "Backup restored successfully! All quizzes, grades, and materials are loaded.";
      } catch (err) {
        document.getElementById("backup-status-msg").textContent = `Could not restore file: ${err.message}`;
      }
    };
    reader.readAsText(file);
    e.target.value = "";
  });

  document.getElementById("reset-demo-btn").addEventListener("click", () => {
    if (confirm("Reset all quizzes, grades, and materials back to the starter demo data?")) {
      Store.resetDemoData();
      resetQuizEditor();
      renderDashboard();
      renderStudentQuizSelector();
      document.getElementById("backup-status-msg").textContent = "Starter demo data restored.";
    }
  });

  // Offline status indicator & PWA registration
  function updateOnlineStatus() {
    const pill = document.getElementById("offline-status-pill");
    if (!pill) return;
    pill.textContent = navigator.onLine
      ? "● Online · Saved Locally (Offline Ready)"
      : "● Offline Mode Active · All Data Local";
  }
  window.addEventListener("online", updateOnlineStatus);
  window.addEventListener("offline", updateOnlineStatus);
  updateOnlineStatus();

  // Register Service Worker cleanly when served via http/https (skip silently on file://)
  if ("serviceWorker" in navigator && (location.protocol === "https:" || location.protocol === "http:")) {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  }

  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    deferredInstallPrompt = e;
    const btn = document.getElementById("pwa-install-btn");
    if (btn) btn.classList.remove("hidden");
  });

  const pwaInstallBtn = document.getElementById("pwa-install-btn");
  if (pwaInstallBtn) {
    pwaInstallBtn.addEventListener("click", async () => {
      if (!deferredInstallPrompt) return;
      deferredInstallPrompt.prompt();
      await deferredInstallPrompt.userChoice;
      deferredInstallPrompt = null;
      pwaInstallBtn.classList.add("hidden");
    });
  }

  // Supabase Teacher Auth & Full-Dashboard Lock Controls
  const teacherLoginForm = document.getElementById("teacher-login-form");
  if (teacherLoginForm && Cloud) {
    teacherLoginForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const email = document.getElementById("teacher-email-input").value.trim();
      const pwd = document.getElementById("teacher-password-input").value;
      const authStatus = document.getElementById("teacher-auth-status");
      try {
        if (authStatus) authStatus.textContent = "Signing in...";
        await Cloud.signInTeacher(email, pwd);
        document.getElementById("teacher-password-input").value = "";
        if (authStatus) authStatus.textContent = "";
        lastCloudOverview = null;
        renderDashboard();
      } catch (err) {
        if (authStatus) authStatus.textContent = `Sign-in failed: ${err.message}`;
      }
    });
  }

  async function handleTeacherSignOut() {
    if (!Cloud) return;
    await Cloud.signOutTeacher();
    lastCloudOverview = null;
    updateDashboardAuthGate();
  }

  const teacherSignOutBtn = document.getElementById("teacher-signout-btn");
  if (teacherSignOutBtn && Cloud) {
    teacherSignOutBtn.addEventListener("click", handleTeacherSignOut);
  }

  const headerTeacherSignOutBtn = document.getElementById("header-teacher-signout-btn");
  if (headerTeacherSignOutBtn && Cloud) {
    headerTeacherSignOutBtn.addEventListener("click", handleTeacherSignOut);
  }

  const globalTeacherSignOutBtn = document.getElementById("global-teacher-signout-btn");
  if (globalTeacherSignOutBtn && Cloud) {
    globalTeacherSignOutBtn.addEventListener("click", handleTeacherSignOut);
  }

  const dashBackToStudentBtn = document.getElementById("dash-back-to-student-btn");
  if (dashBackToStudentBtn) {
    dashBackToStudentBtn.addEventListener("click", () => {
      setView(activeLibraryStudent ? "classroom" : "landing");
    });
  }

  const cloudRosterFilter = document.getElementById("cloud-roster-class-filter");
  if (cloudRosterFilter) {
    cloudRosterFilter.addEventListener("change", renderCloudRosterRows);
  }

  // Move student from one classroom to another (transfers roster rows + quiz scores/Gold Stars)
  const cloudStudentsTbody = document.getElementById("cloud-students-tbody");
  if (cloudStudentsTbody && Cloud) {
    cloudStudentsTbody.addEventListener("change", (e) => {
      const sel = e.target.closest(".roster-move-select");
      if (!sel) return;
      const cell = sel.closest(".roster-move-cell");
      const btn = cell ? cell.querySelector(".roster-move-btn") : null;
      if (btn) {
        btn.disabled = !sel.value || sel.value === sel.dataset.fromClass;
      }
    });

    cloudStudentsTbody.addEventListener("click", async (e) => {
      // Handle Archive (Former) / Re-Enroll / Block / Unblock status transitions!
      const stBtn = e.target.closest(".roster-status-btn");
      if (stBtn && !stBtn.disabled) {
        const studentName = stBtn.dataset.studentName || "";
        const classCode = stBtn.dataset.classCode || "";
        const learnerUid = stBtn.dataset.learnerUid || "";
        const nextStatus = stBtn.dataset.nextStatus || "active";
        if (!studentName || !classCode) return;

        let reason = "";
        let toClassCode = "";
        if (nextStatus === "former") {
          reason = window.prompt(
            `Archive "${studentName}" (${classCode}) to Former Students?\nTheir Gold Stars & quiz history will be preserved so they can return anytime.\n\nOptional note (e.g. Graduated, Moved away):`,
            "Left class (eligible to return)"
          );
          if (reason === null) return;
        } else if (nextStatus === "blocked") {
          reason = window.prompt(
            `🚫 BLOCK "${studentName}" (${classCode})?\nThey will be added to the server-enforced Blocked List and prevented from returning.\n\nPrivate teacher note (reason):`,
            "Removed by teacher"
          );
          if (reason === null) return;
        } else if (nextStatus === "active") {
          const cell = stBtn.closest(".roster-move-cell");
          const sel = cell ? cell.querySelector(".roster-move-select") : null;
          toClassCode = sel ? sel.value : classCode;
        }

        const statusEl = document.getElementById("cloud-sync-status");
        stBtn.disabled = true;
        try {
          await Cloud.setStudentStatus({
            studentName,
            classCode,
            learnerUid,
            status: nextStatus,
            reason,
            toClassCode,
          });
          await loadCloudTeacherData();
          if (statusEl) {
            statusEl.textContent =
              nextStatus === "former"
                ? `Archived ${studentName} to 📦 Former Students (Gold Stars preserved).`
                : nextStatus === "blocked"
                ? `Blocked ${studentName} — added to 🚫 Blocked Users list.`
                : `Restored / Re-enrolled ${studentName}${toClassCode && toClassCode !== classCode ? ` into ${toClassCode}` : ""}!`;
          }
        } catch (err) {
          stBtn.disabled = false;
          if (statusEl) statusEl.textContent = `Could not update status (have you run Migration 004 in Supabase?): ${err.message}`;
        }
        return;
      }

      // Handle Permanent Remove Student button (for typos & test accounts)
      const remBtn = e.target.closest(".roster-remove-btn");
      if (remBtn && !remBtn.disabled) {
        const studentName = remBtn.dataset.studentName || "";
        const classCode = remBtn.dataset.classCode || "";
        const learnerUid = remBtn.dataset.learnerUid || "";
        if (!studentName || !classCode) return;
        const ok = window.confirm(
          `Permanently DELETE "${studentName}" (${learnerUid || classCode}) from ${classCode}?\n\nTip: Use "📦 Former" instead if this is a good student who might return later.`
        );
        if (!ok) return;

        const statusEl = document.getElementById("cloud-sync-status");
        remBtn.disabled = true;
        remBtn.textContent = "Deleting...";
        try {
          const res = await Cloud.removeStudentFromClass({
            studentName,
            classCode,
            learnerUid,
            deleteSubmissions: true,
          });
          await loadCloudTeacherData();
          if (statusEl) {
            const subNote =
              res.removedSubmissions > 0
                ? ` and ${res.removedSubmissions} quiz score${res.removedSubmissions === 1 ? "" : "s"}`
                : "";
            statusEl.textContent = `Deleted ${studentName} from ${classCode} (${res.removedStudents} check-in${res.removedStudents === 1 ? "" : "s"}${subNote}).`;
          }
        } catch (err) {
          remBtn.disabled = false;
          remBtn.textContent = "🗑️";
          if (statusEl) statusEl.textContent = `Could not delete ${studentName}: ${err.message}`;
        }
        return;
      }

      const btn = e.target.closest(".roster-move-btn");
      if (!btn || btn.disabled) return;
      const cell = btn.closest(".roster-move-cell");
      const sel = cell ? cell.querySelector(".roster-move-select") : null;
      const toClass = sel ? sel.value : "";
      const fromClass = btn.dataset.fromClass || "";
      const studentName = btn.dataset.studentName || "";
      if (!toClass || toClass === fromClass || !studentName) return;

      const statusEl = document.getElementById("cloud-sync-status");
      btn.disabled = true;
      btn.textContent = "Moving...";
      try {
        const res = await Cloud.moveStudentClass({
          studentName,
          fromClassCode: fromClass,
          toClassCode: toClass,
        });
        await loadCloudTeacherData();
        if (statusEl) {
          const subNote =
            res.movedSubmissions > 0
              ? ` (including ${res.movedSubmissions} quiz score${res.movedSubmissions === 1 ? "" : "s"})`
              : "";
          statusEl.textContent = `Moved ${studentName} from ${fromClass} → ${toClass}${subNote}!`;
        }
      } catch (err) {
        btn.disabled = false;
        btn.textContent = "Move";
        if (statusEl) statusEl.textContent = `Could not move ${studentName}: ${err.message}`;
      }
    });
  }

  // Assign a Public Website Visitor directly into a classroom
  const cloudVisitorsTbody = document.getElementById("cloud-visitors-tbody");
  if (cloudVisitorsTbody && Cloud) {
    cloudVisitorsTbody.addEventListener("change", (e) => {
      const sel = e.target.closest(".visitor-assign-select");
      if (!sel) return;
      const cell = sel.closest(".roster-move-cell");
      const btn = cell ? cell.querySelector(".visitor-assign-btn") : null;
      if (btn) btn.disabled = !sel.value;
    });

    cloudVisitorsTbody.addEventListener("click", async (e) => {
      const btn = e.target.closest(".visitor-assign-btn");
      if (!btn || btn.disabled) return;
      const cell = btn.closest(".roster-move-cell");
      const sel = cell ? cell.querySelector(".visitor-assign-select") : null;
      const toClass = sel ? sel.value : "";
      const visitorId = btn.dataset.visitorId || "";
      const visitorName = btn.dataset.visitorName || "";
      const chineseName = btn.dataset.chineseName || "";
      if (!toClass || !visitorName) return;

      const statusEl = document.getElementById("cloud-sync-status");
      btn.disabled = true;
      btn.textContent = "Adding...";
      try {
        await Cloud.assignVisitorToClass({
          visitorId,
          visitorName,
          chineseName,
          toClassCode: toClass,
          removeVisitor: true,
        });
        await loadCloudTeacherData();
        if (statusEl) {
          statusEl.textContent = `Assigned ${visitorName} to class ${toClass}!`;
        }
      } catch (err) {
        btn.disabled = false;
        btn.textContent = "Add";
        if (statusEl) statusEl.textContent = `Could not assign ${visitorName}: ${err.message}`;
      }
    });
  }

  const cloudRefreshBtn = document.getElementById("cloud-refresh-btn");
  if (cloudRefreshBtn && Cloud) {
    cloudRefreshBtn.addEventListener("click", () => loadCloudTeacherData());
  }

  const cloudPublishQuizzesBtn = document.getElementById("cloud-publish-quizzes-btn");
  if (cloudPublishQuizzesBtn && Cloud) {
    cloudPublishQuizzesBtn.addEventListener("click", async () => {
      const statusEl = document.getElementById("cloud-sync-status");
      try {
        if (statusEl) statusEl.textContent = "Publishing quizzes to Supabase...";
        const quizzes = Store.getQuizzes();
        for (const q of quizzes) {
          await Cloud.publishQuizToCloud(q);
        }
        if (statusEl) statusEl.textContent = `Published ${quizzes.length} quiz(zes) to the cloud — all student devices will receive them!`;
      } catch (err) {
        if (statusEl) statusEl.textContent = `Publish error: ${err.message}`;
      }
    });
  }

  // Assign a Verified Public User directly into a classroom
  const cloudPubUsersTbody = document.getElementById("cloud-public-users-tbody");
  if (cloudPubUsersTbody && Cloud) {
    cloudPubUsersTbody.addEventListener("change", (e) => {
      const sel = e.target.closest(".pubuser-assign-select");
      if (!sel) return;
      const cell = sel.closest(".roster-move-cell");
      const btn = cell ? cell.querySelector(".pubuser-assign-btn") : null;
      if (btn) btn.disabled = !sel.value;
    });

    cloudPubUsersTbody.addEventListener("click", async (e) => {
      const puStBtn = e.target.closest(".pubuser-status-btn");
      if (puStBtn && !puStBtn.disabled) {
        const userId = puStBtn.dataset.userId || "";
        const email = puStBtn.dataset.email || "";
        const displayName = puStBtn.dataset.displayName || "";
        const nextStatus = puStBtn.dataset.nextStatus || "active";
        let reason = "";
        if (nextStatus === "former") {
          reason = window.prompt(`Archive public learner "${displayName}" (${email}) to Former?\n\nOptional note:`, "Archived by teacher");
          if (reason === null) return;
        } else if (nextStatus === "blocked") {
          reason = window.prompt(`🚫 BLOCK "${displayName}" (${email})?\nThis email will be blocked at the Supabase database level.\n\nPrivate teacher note:`, "Blocked by teacher");
          if (reason === null) return;
        }
        const statusEl = document.getElementById("cloud-sync-status");
        puStBtn.disabled = true;
        try {
          await Cloud.setPublicUserStatus({ userId, email, displayName, status: nextStatus, reason });
          await loadCloudTeacherData();
          if (statusEl) statusEl.textContent = `Updated ${displayName} (${email}) → ${nextStatus}.`;
        } catch (err) {
          puStBtn.disabled = false;
          if (statusEl) statusEl.textContent = `Could not update ${displayName}: ${err.message}`;
        }
        return;
      }

      const btn = e.target.closest(".pubuser-assign-btn");
      if (!btn || btn.disabled) return;
      const cell = btn.closest(".roster-move-cell");
      const sel = cell ? cell.querySelector(".pubuser-assign-select") : null;
      const toClass = sel ? sel.value : "";
      const displayName = btn.dataset.displayName || "";
      const chineseName = btn.dataset.chineseName || "";
      if (!toClass || !displayName) return;

      const statusEl = document.getElementById("cloud-sync-status");
      btn.disabled = true;
      btn.textContent = "Adding...";
      try {
        await Cloud.assignPublicUserToClass({ displayName, chineseName, toClassCode: toClass });
        await loadCloudTeacherData();
        if (statusEl) statusEl.textContent = `Added verified learner ${displayName} to class ${toClass}!`;
      } catch (err) {
        btn.disabled = false;
        btn.textContent = "Add";
        if (statusEl) statusEl.textContent = `Could not assign ${displayName}: ${err.message}`;
      }
    });
  }

  // Active / Former / Blocked Roster Status Filter Tabs
  document.querySelectorAll("#cloud-roster-status-tabs [data-roster-status]").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeRosterStatusFilter = btn.dataset.rosterStatus || "active";
      renderCloudRosterRows();
    });
  });

  // Unblock button in Blocked Users Card
  const cloudBlockedTbody = document.getElementById("cloud-blocked-tbody");
  if (cloudBlockedTbody && Cloud) {
    cloudBlockedTbody.addEventListener("click", async (e) => {
      const btn = e.target.closest(".blocked-unblock-btn");
      if (!btn || btn.disabled) return;
      const blockId = btn.dataset.blockId || "";
      if (!blockId) return;
      const statusEl = document.getElementById("cloud-sync-status");
      btn.disabled = true;
      btn.textContent = "Unblocking...";
      try {
        await Cloud.removeBlockedEntry(blockId);
        await loadCloudTeacherData();
        if (statusEl) statusEl.textContent = "Removed entry from Blocked Users list.";
      } catch (err) {
        btn.disabled = false;
        btn.textContent = "✅ Unblock";
        if (statusEl) statusEl.textContent = `Could not unblock: ${err.message}`;
      }
    });
  }

  // Class Join Code Quick Actions (+30 Days / No Expiry / Pause-Activate)
  const cloudClassesListEl = document.getElementById("cloud-classes-list");
  if (cloudClassesListEl && Cloud) {
    cloudClassesListEl.addEventListener("click", async (e) => {
      const statusEl = document.getElementById("cloud-sync-status");
      const extBtn = e.target.closest(".class-extend-btn");
      const noExpBtn = e.target.closest(".class-noexpiry-btn");
      const togBtn = e.target.closest(".class-toggle-btn");
      try {
        if (extBtn) {
          await Cloud.updateClassCodeStatus({ code: extBtn.dataset.code, expiresDays: 30 });
          await loadCloudTeacherData();
          if (statusEl) statusEl.textContent = `Class ${extBtn.dataset.code} is now valid for 30 days from today!`;
        } else if (noExpBtn) {
          await Cloud.updateClassCodeStatus({ code: noExpBtn.dataset.code, expiresDays: null, isActive: true });
          await loadCloudTeacherData();
          if (statusEl) statusEl.textContent = `Removed expiration date for class ${noExpBtn.dataset.code}.`;
        } else if (togBtn) {
          const currentlyActive = togBtn.dataset.active === "true";
          await Cloud.updateClassCodeStatus({ code: togBtn.dataset.code, isActive: !currentlyActive });
          await loadCloudTeacherData();
          if (statusEl) statusEl.textContent = `${currentlyActive ? "Paused" : "Activated"} class ${togBtn.dataset.code}.`;
        }
      } catch (err) {
        if (statusEl) statusEl.textContent = `Could not update class: ${err.message}`;
      }
    });
  }

  const createClassForm = document.getElementById("create-class-form");
  if (createClassForm && Cloud) {
    createClassForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const statusEl = document.getElementById("cloud-sync-status");
      try {
        const expEl = document.getElementById("new-class-expiry");
        const expDays = expEl ? Number(expEl.value) || 0 : 0;
        await Cloud.createClassCode({
          code: document.getElementById("new-class-code").value,
          name: document.getElementById("new-class-name").value,
          program: document.getElementById("new-class-program").value,
          expiresDays: expDays,
        });
        createClassForm.reset();
        await loadCloudTeacherData();
        if (statusEl) statusEl.textContent = "New private class code created and ready for students!";
      } catch (err) {
        if (statusEl) statusEl.textContent = `Could not add class: ${err.message}`;
      }
    });
  }

  // Initial cloud bootstrap (non-blocking, works offline seamlessly!)
  if (Cloud) {
    updateDashboardAuthGate();
    renderPublicAuthPanel();
    Cloud.flushOfflineQueue();
    Cloud.fetchPublishedQuizzes().then((rows) => {
      if (rows && rows.length > 0) {
        Store.mergeCloudQuizzes(rows);
        renderStudentQuizSelector();
        renderClassroomLibrary();
      }
    });
    if (activeLibraryStudent && activeClassCode) {
      syncStudentLibraryFromCloud();
    }
  }

  // Initial startup (Scene 0: Beautiful Chinese Library Entrance Gate with Learning Proverb!)
  document.getElementById("year").textContent = String(new Date().getFullYear());
  resetQuizEditor();
  applyLanguage();
  setView("gate");
  setStation("library");
})();
