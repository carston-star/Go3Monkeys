// Go3Monkeys Offline Data Store, Montessori Curriculum Model & AP 1-5 Analytics Engine
// Persists quizzes, flashcard decks, grammar pyramids, submissions, and teaching materials locally
// with full JSON Backup/Restore for yearly laptop transfers and CSV Grade Export (with AP 1-5).

window.Go3Store = (function () {
  const STORAGE_KEY = "go3monkeys_app_data_v1";
  const SCHEMA_VERSION = 6;

  const STUDY_YEARS = [
    "Year 1 · Foundations",
    "Year 2 · Developing",
    "Year 3 · Connecting",
    "Year 4 · Intermediate",
    "AP Chinese · Advanced",
  ];

  const CURRICULUM_SERIES = [
    "M1–M3 Early Foundations",
    "Montessori Radicals & Pyramids",
    "M8 Thematic Core",
    "中文真棒 (Amazing Chinese)",
    "Integrated Chinese",
    "CP Culture & Stories",
    "M10 Speaking & Listening",
    "AP Chinese (6 Themes)",
  ];

  const AP_THEMES = [
    "Families in Different Societies (家庭与社区)",
    "Language & Culture in Identity (个人与公共认同)",
    "Influences of Beauty & Art (美学)",
    "Science & Technology (科学技术)",
    "Quality of Life (当代生活)",
    "Global & Environmental Challenges (全球挑战)",
  ];

  const MONTESSORI_STAGES = [
    "1 · Explore & Concrete",
    "2 · Daily Check-In",
    "3 · Independent Practice",
    "4 · Grammar & Transfer",
    "5 · Mastery Quiz",
  ];

  const SHELVES = [
    { id: "momo", label: "💬 Everyday & Core", color: "#d92d20" },
    { id: "bobo", label: "🧩 Radicals & Grammar", color: "#1b56a8" },
    { id: "kiki", label: "🏮 Culture & Stories", color: "#1f9d8b" },
    { id: "mslin", label: "🎓 Fluency & AP", color: "#173c73" },
  ];

  function inferShelf(series, studyYear) {
    const s = `${series || ""} ${studyYear || ""}`.toLowerCase();
    if (s.includes("ap") || s.includes("integrated") || s.includes("m10") || s.includes("year 4")) return "mslin";
    if (s.includes("cp") || s.includes("culture") || s.includes("holiday") || s.includes("story")) return "kiki";
    if (s.includes("radical") || s.includes("pyramid") || s.includes("真棒") || s.includes("grammar")) return "bobo";
    return "momo";
  }

  function createDefaultDecks() {
    return [
      {
        id: "deck-y1-greetings",
        title: "Year 1 · Greetings & Classroom (你好)",
        shelf: "momo",
        studyYear: "Year 1 · Foundations",
        series: "M1–M3 Early Foundations",
        program: "BASIS · Simplified",
        cards: [
          { emoji: "👋", hanzi: "你好", pinyin: "nǐ hǎo", meaning: "Hello", hint: "Look at 女 + 子 inside 好 — mother & child together means 'good'!" },
          { emoji: "🙏", hanzi: "谢谢", pinyin: "xiè xie", meaning: "Thank you", hint: "Uses the speech radical 讠 (言) — words of gratitude." },
          { emoji: "👩‍🏫", hanzi: "老师", pinyin: "lǎo shī", meaning: "Teacher", hint: "老 (experienced) + 师 (master/teacher)." },
          { emoji: "☀️", hanzi: "早上好", pinyin: "zǎo shàng hǎo", meaning: "Good morning", hint: "早 shows the sun 日 rising over grass/horizon!" },
          { emoji: "😊", hanzi: "不客气", pinyin: "bú kè qi", meaning: "You're welcome", hint: "Tone sandhi tip: 不 shifts from 4th tone to 2nd tone (bú) before 4th-tone 客!" },
          { emoji: "👋", hanzi: "再见", pinyin: "zài jiàn", meaning: "Goodbye", hint: "再 (again) + 见 (see) = 'See you again!'" },
        ],
      },
      {
        id: "deck-y1-numbers",
        title: "Year 1 · Numbers 1–10 (数字一到十)",
        shelf: "momo",
        studyYear: "Year 1 · Foundations",
        series: "M1–M3 Early Foundations",
        program: "Both Programs",
        cards: [
          { emoji: "1️⃣", hanzi: "一", pinyin: "yī", meaning: "One (1)", hint: "One single horizontal stroke!" },
          { emoji: "2️⃣", hanzi: "二", pinyin: "èr", meaning: "Two (2)", hint: "Two horizontal strokes — top shorter, bottom longer." },
          { emoji: "3️⃣", hanzi: "三", pinyin: "sān", meaning: "Three (3)", hint: "Three horizontal strokes stacked cleanly!" },
          { emoji: "4️⃣", hanzi: "四", pinyin: "sì", meaning: "Four (4)", hint: "Looks like a window box with two little curtains inside." },
          { emoji: "5️⃣", hanzi: "五", pinyin: "wǔ", meaning: "Five (5)", hint: "Four crisp strokes — practice counting with one hand!" },
          { emoji: "6️⃣", hanzi: "六", pinyin: "liù", meaning: "Six (6)", hint: "Chinese hand sign for 6: thumb + pinky out (like 'hang loose' 🤙)!" },
          { emoji: "7️⃣", hanzi: "七", pinyin: "qī", meaning: "Seven (7)", hint: "Chinese hand sign for 7: pinch thumb, index & middle fingers together!" },
          { emoji: "8️⃣", hanzi: "八", pinyin: "bā", meaning: "Eight (8)", hint: "Lucky number in Chinese! Sounds like 发 (fā — prosper)." },
          { emoji: "9️⃣", hanzi: "九", pinyin: "jiǔ", meaning: "Nine (9)", hint: "Chinese hand sign for 9: curl your index finger like a hook!" },
          { emoji: "🔟", hanzi: "十", pinyin: "shí", meaning: "Ten (10)", hint: "Looks like a crisp plus sign (+) — cross two index fingers!" },
        ],
      },
      {
        id: "deck-y2-radicals",
        title: "Year 2 · Montessori 虫 Radical Family (昆虫)",
        shelf: "bobo",
        studyYear: "Year 2 · Developing",
        series: "Montessori Radicals & Pyramids",
        program: "Both Programs",
        cards: [
          { emoji: "🦋", hanzi: "蝴蝶", pinyin: "hú dié", meaning: "Butterfly", hint: "Both characters share the 虫 radical (insects & small creatures)!" },
          { emoji: "🐝", hanzi: "蜜蜂", pinyin: "mì fēng", meaning: "Honeybee", hint: "Notice 蜜蜂 (honeybee) vs 蜂蜜 (honey) — inverted compound pair!" },
          { emoji: "🐸", hanzi: "青蛙", pinyin: "qīng wā", meaning: "Frog", hint: "青 (green/blue) + 蛙 (虫 radical + 土土 phonetic)." },
          { emoji: "🐜", hanzi: "蚂蚁", pinyin: "mǎ yǐ", meaning: "Ant", hint: "虫 tells meaning (insect), 马 & 义 hint at the sounds mǎ / yǐ!" },
          { emoji: "🐌", hanzi: "蜗牛", pinyin: "wō niú", meaning: "Snail", hint: "虫 (creature) + 牛 (ox/horns) = 'little horned creature'!" },
          { emoji: "🦐", hanzi: "龙虾", pinyin: "lóng xiā", meaning: "Lobster", hint: "龙 (dragon) + 虾 (shrimp, with 虫 radical) = lobster!" },
        ],
      },
      {
        id: "deck-kiki-holidays",
        title: "Year 1–2 · Chinese Festivals & Culture (节日文化)",
        shelf: "kiki",
        studyYear: "Year 2 · Developing",
        series: "CP Culture & Stories",
        program: "Both Programs",
        cards: [
          { emoji: "🧧", hanzi: "春节", pinyin: "chūn jié", meaning: "Chinese New Year", hint: "春 (spring) + 节 (festival) — also called 过年!" },
          { emoji: "🥟", hanzi: "饺子", pinyin: "jiǎo zi", meaning: "Dumplings", hint: "Shaped like ancient gold ingots (元宝) for good luck!" },
          { emoji: "🥮", hanzi: "中秋节", pinyin: "zhōng qiū jié", meaning: "Mid-Autumn Festival", hint: "Celebrated under the full moon with mooncakes (月饼)." },
          { emoji: "🐉", hanzi: "中国龙", pinyin: "zhōng guó lóng", meaning: "Chinese Dragon", hint: "A symbol of wisdom, rain, and good fortune!" },
          { emoji: "🍵", hanzi: "中国茶", pinyin: "zhōng guó chá", meaning: "Chinese Tea", hint: "Notice the grass radical 艹 on top of 茶 — tea comes from leaves!" },
        ],
      },
      {
        id: "deck-y3-integrated",
        title: "Year 3 · Daily Life & Travel (日常生活)",
        shelf: "mslin",
        studyYear: "Year 3 · Connecting",
        series: "Integrated Chinese",
        program: "BASIS · Simplified",
        cards: [
          { emoji: "📅", hanzi: "周末", pinyin: "zhōu mò", meaning: "Weekend", hint: "周 (week) + 末 (end) = end of the week." },
          { emoji: "📖", hanzi: "复习", pinyin: "fù xí", meaning: "To review", hint: "Common exam verb — pair with 预习 (preview)!" },
          { emoji: "🚌", hanzi: "交通", pinyin: "jiāo tōng", meaning: "Transportation", hint: "交 (intersect) + 通 (pass through) = traffic/transit." },
          { emoji: "🍜", hanzi: "饭馆", pinyin: "fàn guǎn", meaning: "Restaurant", hint: "Both characters use the food radical 饣 (食)!" },
          { emoji: "🧳", hanzi: "行李", pinyin: "xíng li", meaning: "Luggage", hint: "Essential travel word — 你的行李收好了吗？" },
        ],
      },
      {
        id: "deck-ap-culture",
        title: "AP Chinese · Science, Culture & Global Themes",
        shelf: "mslin",
        studyYear: "AP Chinese · Advanced",
        series: "AP Chinese (6 Themes)",
        program: "Both Programs",
        cards: [
          { emoji: "🤖", hanzi: "人工智能", pinyin: "rén gōng zhì néng", meaning: "Artificial Intelligence", hint: "AP Theme: Science & Technology (科学技术)." },
          { emoji: "🌱", hanzi: "低碳生活", pinyin: "dī tàn shēng huó", meaning: "Low-carbon lifestyle", hint: "AP Theme: Global & Environmental Challenges (全球挑战)." },
          { emoji: "📱", hanzi: "行动支付", pinyin: "xíng dòng zhī fù", meaning: "Mobile payment", hint: "AP Theme: Science & Technology — great for Cultural Comparison!" },
          { emoji: "🖌️", hanzi: "书法", pinyin: "shū fǎ", meaning: "Calligraphy", hint: "AP Theme: Influences of Beauty & Art (美学)." },
          { emoji: "🏮", hanzi: "天人合一", pinyin: "tiān rén hé yī", meaning: "Harmony between nature and humanity", hint: "4-character idiom (成语) — elevates AP essays & presentations!" },
        ],
      },
      ...((window.Go3CurriculumPack && window.Go3CurriculumPack.EXTRA_DECKS) || []),
    ];
  }

  function createDefaultPyramids() {
    return [
      {
        id: "pyr-y1-family",
        title: "Year 1 · Family Pyramid (家人金字塔)",
        shelf: "momo",
        studyYear: "Year 1 · Foundations",
        series: "M1–M3 Early Foundations",
        steps: [
          { hanzi: "家", pinyin: "jiā", english: "home / family" },
          { hanzi: "我家", pinyin: "wǒ jiā", english: "my family" },
          { hanzi: "我家有五口人", pinyin: "wǒ jiā yǒu wǔ kǒu rén", english: "My family has five people" },
          { hanzi: "我家有五口人，我很爱我的家人。", pinyin: "wǒ jiā yǒu wǔ kǒu rén, wǒ hěn ài wǒ de jiā rén.", english: "My family has five people, and I love my family very much." },
        ],
      },
      {
        id: "pyr-y2-insect",
        title: "Year 2 · Montessori 虫 Radical Pyramid",
        shelf: "bobo",
        studyYear: "Year 2 · Developing",
        series: "Montessori Radicals & Pyramids",
        steps: [
          { hanzi: "虫", pinyin: "chóng", english: "insect / creature (radical)" },
          { hanzi: "蝴蝶", pinyin: "hú dié", english: "butterfly" },
          { hanzi: "美丽的蝴蝶", pinyin: "měi lì de hú dié", english: "a beautiful butterfly" },
          { hanzi: "花园里有一只美丽的蝴蝶。", pinyin: "huā yuán lǐ yǒu yì zhī měi lì de hú dié.", english: "There is a beautiful butterfly in the garden." },
        ],
      },
      {
        id: "pyr-kiki-festival",
        title: "Year 2 · Chinese New Year Pyramid (春节金字塔)",
        shelf: "kiki",
        studyYear: "Year 2 · Developing",
        series: "CP Culture & Stories",
        steps: [
          { hanzi: "春节", pinyin: "chūn jié", english: "Chinese New Year" },
          { hanzi: "包饺子", pinyin: "bāo jiǎo zi", english: "make dumplings" },
          { hanzi: "春节的时候我们包饺子", pinyin: "chūn jié de shí hou wǒ men bāo jiǎo zi", english: "During Chinese New Year we make dumplings" },
          { hanzi: "春节的时候，全家人一起包饺子，真开心！", pinyin: "chūn jié de shí hou, quán jiā rén yì qǐ bāo jiǎo zi, zhēn kāi xīn!", english: "During Chinese New Year, the whole family makes dumplings together — so happy!" },
        ],
      },
      {
        id: "pyr-y3-weekend",
        title: "Year 3 · Cause & Plan Pyramid (周末计划)",
        shelf: "bobo",
        studyYear: "Year 3 · Connecting",
        series: "中文真棒 (Amazing Chinese)",
        steps: [
          { hanzi: "周末", pinyin: "zhōu mò", english: "weekend" },
          { hanzi: "我周末想去中国城", pinyin: "wǒ zhōu mò xiǎng qù zhōng guó chéng", english: "I want to go to Chinatown this weekend" },
          { hanzi: "因为我喜欢吃中餐，所以我周末想去中国城。", pinyin: "yīn wèi wǒ xǐ huan chī zhōng cān, suǒ yǐ wǒ zhōu mò xiǎng qù zhōng guó chéng.", english: "Because I love Chinese food, I want to go to Chinatown this weekend." },
        ],
      },
      {
        id: "pyr-ap-tech",
        title: "AP Chinese · Science & Tech Argument Pyramid",
        shelf: "mslin",
        studyYear: "AP Chinese · Advanced",
        series: "AP Chinese (6 Themes)",
        steps: [
          { hanzi: "科技", pinyin: "kē jì", english: "science & technology" },
          { hanzi: "人工智能", pinyin: "rén gōng zhì néng", english: "artificial intelligence" },
          { hanzi: "人工智能改变了我们的学习方式", pinyin: "rén gōng zhì néng gǎi biàn le wǒ men de xué xí fāng shì", english: "AI has changed the way we learn" },
          { hanzi: "随着科技的发展，人工智能不仅提高了效率，也带来了新的挑战。", pinyin: "suí zhe kē jì de fā zhǎn, rén gōng zhì néng bù jǐn tí gāo le xiào lǜ, yě dài lái le xīn de tiǎo zhàn.", english: "With the development of technology, AI not only improves efficiency, but also brings new challenges." },
        ],
      },
      ...((window.Go3CurriculumPack && window.Go3CurriculumPack.EXTRA_PYRAMIDS) || []),
    ];
  }

  function createSeedData() {
    return {
      version: SCHEMA_VERSION,
      updatedAt: new Date().toISOString(),
      settings: {
        tooEasyThreshold: 100, // 100% correct = every student got it right
        tooHardThreshold: 49,  // < 50% correct = most students got it wrong
        minAttemptsForFlag: 2,
        showApScores: true,
      },
      decks: createDefaultDecks(),
      pyramids: createDefaultPyramids(),
      quizzes: [
        {
          id: "quiz-greetings-1",
          title: "Unit 1: Everyday Greetings (问候)",
          shelf: "momo",
          program: "BASIS · Simplified",
          studyYear: "Year 1 · Foundations",
          series: "M1–M3 Early Foundations",
          grade: "Year 1 (K–8 Beginners)",
          unit: "Unit 1 · Greetings",
          createdAt: "2026-09-10T09:00:00.000Z",
          questions: [
            {
              id: "q-g1",
              prompt: "How do you say 'Hello' in Chinese?",
              hanzi: "",
              pinyin: "",
              audioText: "你好",
              options: ["你好 (Nǐ hǎo)", "再见 (Zàijiàn)", "谢谢 (Xièxie)", "老师 (Lǎoshī)"],
              correctIndex: 0,
            },
            {
              id: "q-g2",
              prompt: "What does 谢谢 mean?",
              hanzi: "谢谢",
              pinyin: "Xièxie",
              audioText: "谢谢",
              options: ["Goodbye", "Thank you", "Teacher", "Monkey"],
              correctIndex: 1,
            },
            {
              id: "q-g3",
              prompt: "Which phrase means 'You're welcome'?",
              hanzi: "",
              pinyin: "",
              audioText: "不客气",
              options: ["对不起 (Duìbuqǐ)", "没关系 (Méi guānxi)", "不客气 (Bú kèqi)", "请坐 (Qǐng zuò)"],
              correctIndex: 2,
            },
            {
              id: "q-g4",
              prompt: "How do you say 'Teacher' in Chinese?",
              hanzi: "",
              pinyin: "",
              audioText: "老师",
              options: ["学生 (Xuésheng)", "朋友 (Péngyou)", "老师 (Lǎoshī)", "同学 (Tóngxué)"],
              correctIndex: 2,
            },
          ],
        },
        {
          id: "quiz-numbers-1",
          title: "Unit 2: Numbers 1–10 (数字)",
          shelf: "momo",
          program: "Both Programs",
          studyYear: "Year 1 · Foundations",
          series: "M1–M3 Early Foundations",
          grade: "Year 1 (K–8 Beginners)",
          unit: "Unit 2 · Numbers",
          createdAt: "2026-09-24T09:00:00.000Z",
          questions: [
            {
              id: "q-n1",
              prompt: "Which character is the number 1?",
              hanzi: "",
              pinyin: "",
              audioText: "一",
              options: ["一 (yī)", "二 (èr)", "三 (sān)", "十 (shí)"],
              correctIndex: 0,
            },
            {
              id: "q-n2",
              prompt: "What number is 二?",
              hanzi: "二",
              pinyin: "èr",
              audioText: "二",
              options: ["1", "2", "3", "4"],
              correctIndex: 1,
            },
            {
              id: "q-n3",
              prompt: "Which character is the number 3?",
              hanzi: "",
              pinyin: "",
              audioText: "三",
              options: ["一 (yī)", "二 (èr)", "三 (sān)", "五 (wǔ)"],
              correctIndex: 2,
            },
            {
              id: "q-n4",
              prompt: "What number is 四?",
              hanzi: "四",
              pinyin: "sì",
              audioText: "四",
              options: ["2", "4", "6", "8"],
              correctIndex: 1,
            },
            {
              id: "q-n5",
              prompt: "How do you write 5 in Chinese?",
              hanzi: "",
              pinyin: "",
              audioText: "五",
              options: ["四 (sì)", "五 (wǔ)", "六 (liù)", "九 (jiǔ)"],
              correctIndex: 1,
            },
            {
              id: "q-n6",
              prompt: "What number is 六?",
              hanzi: "六",
              pinyin: "liù",
              audioText: "六",
              options: ["5", "6", "7", "8"],
              correctIndex: 1,
            },
            {
              id: "q-n7",
              prompt: "What number is 七?",
              hanzi: "七",
              pinyin: "qī",
              audioText: "七",
              options: ["4", "6", "7", "9"],
              correctIndex: 2,
            },
            {
              id: "q-n8",
              prompt: "Which lucky character is the number 8?",
              hanzi: "",
              pinyin: "",
              audioText: "八",
              options: ["六 (liù)", "七 (qī)", "八 (bā)", "九 (jiǔ)"],
              correctIndex: 2,
            },
            {
              id: "q-n9",
              prompt: "What number is 九?",
              hanzi: "九",
              pinyin: "jiǔ",
              audioText: "九",
              options: ["3", "7", "9", "10"],
              correctIndex: 2,
            },
            {
              id: "q-n10",
              prompt: "How do you write 10 in Chinese?",
              hanzi: "",
              pinyin: "",
              audioText: "十",
              options: ["八 (bā)", "九 (jiǔ)", "十 (shí)", "四 (sì)"],
              correctIndex: 2,
            },
          ],
        },
        {
          id: "quiz-kiki-festivals",
          title: "Chinese Festivals & Culture (中国节日)",
          shelf: "kiki",
          program: "Both Programs",
          studyYear: "Year 2 · Developing",
          series: "CP Culture & Stories",
          grade: "Year 2 · Developing",
          unit: "CP Culture · Festivals",
          createdAt: "2026-10-05T09:00:00.000Z",
          questions: [
            {
              id: "q-kf1",
              prompt: "Which food is traditionally eaten for Chinese New Year (春节)?",
              hanzi: "",
              pinyin: "",
              audioText: "饺子",
              options: ["饺子 (Dumplings)", "汉堡 (Burger)", "披萨 (Pizza)", "沙拉 (Salad)"],
              correctIndex: 0,
            },
            {
              id: "q-kf2",
              prompt: "What does 中秋节 (Zhōngqiūjié) celebrate?",
              hanzi: "中秋节",
              pinyin: "zhōng qiū jié",
              audioText: "中秋节",
              options: ["Spring rain", "Mid-Autumn full moon & family reunion", "Summer swimming", "First day of school"],
              correctIndex: 1,
            },
            {
              id: "q-kf3",
              prompt: "What radical on top of 茶 (tea) tells you it comes from a plant?",
              hanzi: "茶",
              pinyin: "chá",
              audioText: "茶",
              options: ["氵 (water)", "艹 (grass/plant)", "虫 (insect)", "火 (fire)"],
              correctIndex: 1,
            },
          ],
        },
        {
          id: "quiz-bobo-radicals",
          title: "Montessori 虫 Radical Challenge (虫部生词)",
          shelf: "bobo",
          program: "Both Programs",
          studyYear: "Year 2 · Developing",
          series: "Montessori Radicals & Pyramids",
          grade: "Year 2 · Developing",
          unit: "Radicals · 虫部",
          createdAt: "2026-10-08T09:00:00.000Z",
          questions: [
            {
              id: "q-br1",
              prompt: "Which word means 'butterfly'?",
              hanzi: "",
              pinyin: "",
              audioText: "蝴蝶",
              options: ["青蛙 (qīng wā)", "蝴蝶 (hú dié)", "蚂蚁 (mǎ yǐ)", "蜗牛 (wō niú)"],
              correctIndex: 1,
            },
            {
              id: "q-br2",
              prompt: "What is the difference between 蜜蜂 and 蜂蜜?",
              hanzi: "蜜蜂 · 蜂蜜",
              pinyin: "mì fēng · fēng mì",
              audioText: "蜜蜂，蜂蜜",
              options: [
                "蜜蜂 = honeybee, 蜂蜜 = honey",
                "They mean the exact same thing",
                "蜜蜂 = flower, 蜂蜜 = garden",
                "蜜蜂 = frog, 蜂蜜 = pond",
              ],
              correctIndex: 0,
            },
            {
              id: "q-br3",
              prompt: "What does the radical 虫 help you recognize?",
              hanzi: "虫",
              pinyin: "chóng",
              audioText: "虫",
              options: ["Numbers", "Insects and small creatures", "Weather", "Vehicles"],
              correctIndex: 1,
            },
          ],
        },
        {
          id: "quiz-ap-culture-1",
          title: "AP Chinese · Culture & Tech Check (科技与文化)",
          shelf: "mslin",
          program: "Both Programs",
          studyYear: "AP Chinese · Advanced",
          series: "AP Chinese (6 Themes)",
          grade: "AP / High School",
          unit: "AP Theme · Science, Tech & Environment",
          createdAt: "2026-10-15T09:00:00.000Z",
          questions: [
            {
              id: "q-ap1",
              prompt: "Which term means 'low-carbon lifestyle' (AP Global Challenges)?",
              hanzi: "",
              pinyin: "",
              audioText: "低碳生活",
              options: ["课外活动", "低碳生活", "行动支付", "餐桌礼貌"],
              correctIndex: 1,
            },
            {
              id: "q-ap2",
              prompt: "What does the Chinese cultural concept 天人合一 emphasize?",
              hanzi: "天人合一",
              pinyin: "tiān rén hé yī",
              audioText: "天人合一",
              options: [
                "Fast online shopping",
                "Harmony between nature and humanity",
                "Strict exam schedules",
                "City traffic planning",
              ],
              correctIndex: 1,
            },
            {
              id: "q-ap3",
              prompt: "Choose the best connector: ___科技的发展，网课越来越普及。",
              hanzi: "",
              pinyin: "",
              audioText: "随着科技的发展，网课越来越普及",
              options: ["虽然 (Although)", "随着 (Along with / As)", "但是 (However)", "或者 (Or)"],
              correctIndex: 1,
            },
          ],
        },
        ...((window.Go3CurriculumPack && window.Go3CurriculumPack.EXTRA_QUIZZES) || []),
      ],
      submissions: [
        {
          id: "sub-1",
          quizId: "quiz-greetings-1",
          studentName: "Maya L.",
          companion: "monkey3",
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
          companion: "monkey1",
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
          companion: "monkey3",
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
          companion: "monkey2",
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
          companion: "monkey1",
          date: "2026-10-02T14:31:00.000Z",
          answers: [0, 1, 1, 0],
          score: 2,
          total: 4,
          percent: 50,
        },
        {
          id: "sub-6",
          quizId: "quiz-ap-culture-1",
          studentName: "Ethan C. (AP)",
          companion: "monkey2",
          date: "2026-10-18T15:00:00.000Z",
          answers: [1, 1, 1],
          score: 3,
          total: 3,
          percent: 100,
        },
        {
          id: "sub-7",
          quizId: "quiz-ap-culture-1",
          studentName: "Grace H. (AP)",
          companion: "monkey3",
          date: "2026-10-18T15:06:00.000Z",
          answers: [1, 1, 0],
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
          studyYear: "Year 1 · Foundations",
          series: "M1–M3 Early Foundations",
          stage: "1 · Explore & Concrete",
          grade: "Year 1 (K–8 Beginners)",
          unit: "Unit 1 · Greetings",
          type: "Lesson Plan",
          tags: ["greetings", "montessori", "warm-up"],
          location: "M3_Newsletter_2025_新主题.xlsx",
          notes: "Start every Monday with the 3-monkey hello wave. Great for K–2 and accelerated Year 1 warmups.",
          favorite: true,
          createdAt: "2026-09-02T08:00:00.000Z",
        },
        {
          id: "mat-2",
          title: "Montessori 虫 Radical & Character Etymology (虫部字源金字塔)",
          program: "Both Programs",
          studyYear: "Year 2 · Developing",
          series: "Montessori Radicals & Pyramids",
          stage: "1 · Explore & Concrete",
          grade: "Year 2",
          unit: "Radicals · 虫部",
          type: "Visual Cards",
          tags: ["montessori", "radicals", "pyramid"],
          location: "Old/000_語法_金字塔/99_0_慈幼_金字塔/MM_虫部_Done",
          notes: "Three-period Montessori lesson: 蝴蝶, 蜜蜂/蜂蜜, 青蛙, 蜗牛, 龙虾.",
          favorite: true,
          createdAt: "2026-09-12T08:00:00.000Z",
        },
        {
          id: "mat-3",
          title: "中文真棒 Books 1–4 · 4-Part Comprehensive Exams (48 Lessons)",
          program: "BASIS · Simplified",
          studyYear: "Year 2 · Developing",
          series: "中文真棒 (Amazing Chinese)",
          stage: "5 · Mastery Quiz",
          grade: "Year 1–3",
          unit: "Books 1–4 Assessments",
          type: "Assessment",
          tags: ["zhenbang", "4-part-exam", "study-guide"],
          location: "From Nancy/To Home-2026.10.18/两课考卷成品",
          notes: "Grouped every 2–4 lessons without mixing series: Vocab, C→E, E→C, Q&A.",
          favorite: true,
          createdAt: "2026-10-18T08:00:00.000Z",
        },
        {
          id: "mat-4",
          title: "CP 51 Cultural Lessons (Easy / Standard / Challenge Tiers)",
          program: "Both Programs",
          studyYear: "AP Chinese · Advanced",
          series: "CP Culture & Stories",
          stage: "4 · Grammar & Transfer",
          grade: "Year 3–AP",
          unit: "AP Themes · Culture, Tech & Environment",
          type: "Slides",
          tags: ["AP", "culture", "differentiated"],
          location: "All Lesssons for ChatGPT Done/所有课文_全册放一起_含筛选.xlsx",
          notes: "Covers Zodiac, Dragon, Tea, Tai Chi, AI, Mobile Pay, Eco Living — ideal for AP Cultural Comparison!",
          favorite: true,
          createdAt: "2026-10-12T08:00:00.000Z",
        },
      ],
    };
  }

  let data = null;
  data = load();

  function load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.quizzes)) {
          // Graceful upgrade from v1 -> v2 without losing saved user data
          if (!Array.isArray(parsed.decks) || parsed.decks.length === 0) {
            parsed.decks = createDefaultDecks();
          }
          if (!Array.isArray(parsed.pyramids) || parsed.pyramids.length === 0) {
            parsed.pyramids = createDefaultPyramids();
          }
          // Keep default luggage icon & Numbers 1-10 full 10-question set synced for existing browsers
          const freshSeed = createSeedData();
          parsed.decks.forEach((d) => {
            if (d.id === "deck-y3-integrated" && Array.isArray(d.cards)) {
              d.cards.forEach((c) => {
                if (c.hanzi === "行李" && c.emoji === "✈️") c.emoji = "🧳";
              });
            }
          });
          if (!parsed.decks.some((d) => d.id === "deck-y1-numbers")) {
            const numDeck = freshSeed.decks.find((d) => d.id === "deck-y1-numbers");
            if (numDeck) parsed.decks.splice(1, 0, numDeck);
          }
          const numQuizIdx = parsed.quizzes.findIndex((q) => q.id === "quiz-numbers-1");
          if (numQuizIdx >= 0 && parsed.quizzes[numQuizIdx].questions.length < 10) {
            const fullNumQuiz = freshSeed.quizzes.find((q) => q.id === "quiz-numbers-1");
            if (fullNumQuiz) parsed.quizzes[numQuizIdx] = fullNumQuiz;
          }
          // Scrub any legacy Hanzi spoilers from older localStorage/cloud quizzes (preserves audioText!)
          parsed.quizzes.forEach((qz) => {
            (qz.questions || []).forEach((q) => {
              const h = (q.hanzi || "").trim();
              const ans = (q.options && q.options[q.correctIndex]) || "";
              if (h && ans.includes(h)) {
                if (!q.audioText) q.audioText = h;
                q.hanzi = "";
                q.pinyin = "";
              }
            });
          });
          // Auto-merge newly added Curriculum Expansion Pack decks, pyramids & quizzes (preserving user data!)
          const existingDeckIds = new Set(parsed.decks.map((d) => d.id));
          freshSeed.decks.forEach((d) => {
            if (!existingDeckIds.has(d.id)) {
              parsed.decks.push(d);
              existingDeckIds.add(d.id);
            }
          });
          const existingPyrIds = new Set(parsed.pyramids.map((p) => p.id));
          freshSeed.pyramids.forEach((p) => {
            if (!existingPyrIds.has(p.id)) {
              parsed.pyramids.push(p);
              existingPyrIds.add(p.id);
            }
          });
          const existingQuizIds = new Set(parsed.quizzes.map((q) => q.id));
          freshSeed.quizzes.forEach((q) => {
            if (!existingQuizIds.has(q.id)) {
              parsed.quizzes.push(q);
              existingQuizIds.add(q.id);
            }
          });
          parsed.settings = Object.assign(
            { tooEasyThreshold: 100, tooHardThreshold: 49, minAttemptsForFlag: 2, showApScores: true },
            parsed.settings || {}
          );
          const needsSave = parsed.version !== SCHEMA_VERSION;
          parsed.version = SCHEMA_VERSION;
          if (needsSave) save(parsed);
          return parsed;
        }
      }
    } catch (_) {}
    const seeded = createSeedData();
    save(seeded);
    return seeded;
  }

  function save(nextData) {
    data = nextData || data;
    data.updatedAt = new Date().toISOString();
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (_) {}
  }

  function uid(prefix) {
    return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
  }

  // Official-style AP Chinese 1-5 Rubric Score Conversion
  function getApScore(percent) {
    const p = Number(percent) || 0;
    if (p >= 90) return { score: 5, label: "AP 5 · Extremely Well Qualified", cls: "ap-5" };
    if (p >= 78) return { score: 4, label: "AP 4 · Well Qualified", cls: "ap-4" };
    if (p >= 65) return { score: 3, label: "AP 3 · Qualified", cls: "ap-3" };
    if (p >= 50) return { score: 2, label: "AP 2 · Possibly Qualified", cls: "ap-2" };
    return { score: 1, label: "AP 1 · Needs Foundation Review", cls: "ap-1" };
  }

  function getBuiltInLibraryDecks() {
    return (window.Go3CurriculumLibrary && Array.isArray(window.Go3CurriculumLibrary.DECKS))
      ? window.Go3CurriculumLibrary.DECKS
      : [];
  }

  function getBuiltInLibraryQuizzes() {
    return (window.Go3CurriculumLibrary && Array.isArray(window.Go3CurriculumLibrary.QUIZZES))
      ? window.Go3CurriculumLibrary.QUIZZES
      : [];
  }

  function getData() { return data; }

  function getQuizzes() {
    const custom = Array.isArray(data.quizzes) ? data.quizzes : [];
    const seen = new Set(custom.map((q) => q.id));
    const lib = getBuiltInLibraryQuizzes().filter((q) => !seen.has(q.id));
    return custom.concat(lib);
  }

  function getQuizById(id) {
    return getQuizzes().find((q) => q.id === id) || null;
  }

  function getDecks() {
    const custom = Array.isArray(data.decks) ? data.decks : [];
    const seen = new Set(custom.map((d) => d.id));
    const lib = getBuiltInLibraryDecks().filter((d) => !seen.has(d.id));
    return custom.concat(lib);
  }

  function getPyramids() { return data.pyramids || []; }

  function upsertDeck(deck) {
    if (!Array.isArray(data.decks)) data.decks = [];
    const clean = {
      id: deck.id || uid("deck"),
      title: deck.title.trim(),
      shelf: deck.shelf || inferShelf(deck.series, deck.studyYear),
      studyYear: deck.studyYear || "Year 1 · Foundations",
      series: deck.series || "M1–M3 Early Foundations",
      program: deck.program || "BASIS · Simplified",
      cards: (deck.cards || []).map((c) => ({
        emoji: c.emoji || "🀄",
        hanzi: (c.hanzi || "").trim(),
        pinyin: (c.pinyin || "").trim(),
        meaning: (c.meaning || c.english || "").trim(),
        hint: (c.hint || "").trim(),
      })).filter((c) => c.hanzi && c.meaning),
    };
    const idx = data.decks.findIndex((d) => d.id === clean.id);
    if (idx >= 0) data.decks[idx] = clean;
    else data.decks.unshift(clean);
    save();
    return clean;
  }

  function upsertPyramid(pyr) {
    if (!Array.isArray(data.pyramids)) data.pyramids = [];
    const clean = {
      id: pyr.id || uid("pyr"),
      title: pyr.title.trim(),
      shelf: pyr.shelf || inferShelf(pyr.series, pyr.studyYear),
      studyYear: pyr.studyYear || "Year 1 · Foundations",
      series: pyr.series || "Montessori Radicals & Pyramids",
      steps: (pyr.steps || []).map((s) => ({
        hanzi: (s.hanzi || "").trim(),
        pinyin: (s.pinyin || "").trim(),
        english: (s.english || "").trim(),
      })).filter((s) => s.hanzi),
    };
    if (clean.steps.length === 0) return null;
    const idx = data.pyramids.findIndex((p) => p.id === clean.id);
    if (idx >= 0) data.pyramids[idx] = clean;
    else data.pyramids.unshift(clean);
    save();
    return clean;
  }

  // Student Classroom Library: returns every quiz/module with this student's best score & Gold Star status!
  function getStudentNames() {
    const set = new Set();
    (data.submissions || []).forEach((s) => {
      if (s.studentName && s.studentName.trim()) set.add(s.studentName.trim());
    });
    return Array.from(set).sort((a, b) => a.localeCompare(b));
  }

  function getStudentLibrary(studentName) {
    const norm = (studentName || "").trim().toLowerCase();
    return getQuizzes().map((quiz) => {
      const shelf = quiz.shelf || inferShelf(quiz.series, quiz.studyYear);
      const matchingSubs = norm
        ? (data.submissions || []).filter(
            (s) => s.quizId === quiz.id && (s.studentName || "").trim().toLowerCase() === norm
          )
        : [];
      let bestPercent = null;
      let bestScore = null;
      let bestTotal = quiz.questions.length;
      let lastDate = null;

      matchingSubs.forEach((s) => {
        if (bestPercent === null || s.percent > bestPercent) {
          bestPercent = s.percent;
          bestScore = s.score;
          bestTotal = s.total;
        }
        if (!lastDate || s.date > lastDate) lastDate = s.date;
      });

      return {
        quizId: quiz.id,
        title: quiz.title,
        shelf,
        studyYear: quiz.studyYear || quiz.grade || "Year 1 · Foundations",
        series: quiz.series || "General",
        attempts: matchingSubs.length,
        taken: matchingSubs.length > 0,
        bestPercent,
        bestScore,
        bestTotal,
        goldStar: bestPercent === 100,
        lastDate,
      };
    });
  }

  function upsertQuiz(quiz) {
    const cleanQuiz = {
      id: quiz.id || uid("quiz"),
      title: quiz.title.trim(),
      shelf: quiz.shelf || inferShelf(quiz.series, quiz.studyYear),
      program: (quiz.program || "BASIS · Simplified").trim(),
      studyYear: (quiz.studyYear || "Year 1 · Foundations").trim(),
      series: (quiz.series || "M1–M3 Early Foundations").trim(),
      grade: (quiz.grade || quiz.studyYear || "Year 1").trim(),
      unit: (quiz.unit || "General").trim(),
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
    if (idx >= 0) data.quizzes[idx] = cleanQuiz;
    else data.quizzes.unshift(cleanQuiz);
    save();
    return cleanQuiz;
  }

  // Generate an automatic multiple-choice quiz from imported Excel vocabulary rows!
  function createQuizFromVocab({ title, shelf, studyYear, series, program, vocabItems, maxQuestions = 10 }) {
    if (!vocabItems || vocabItems.length < 2) return null;
    const pool = vocabItems.slice(0, Math.min(vocabItems.length, maxQuestions));
    const questions = pool.map((item) => {
      const distractors = vocabItems
        .filter((v) => v.english.toLowerCase() !== item.english.toLowerCase())
        .sort(() => Math.random() - 0.5)
        .slice(0, 3)
        .map((v) => v.english);

      while (distractors.length < 3) {
        distractors.push(`(Review word ${distractors.length + 1})`);
      }

      const options = [item.english, ...distractors].sort(() => Math.random() - 0.5);
      const correctIndex = options.indexOf(item.english);

      return {
        id: uid("q"),
        prompt: `What does ${item.hanzi} mean?`,
        hanzi: item.hanzi,
        pinyin: item.pinyin || "",
        audioText: item.hanzi,
        options,
        correctIndex,
      };
    });

    return upsertQuiz({
      title,
      shelf: shelf || inferShelf(series, studyYear),
      program,
      studyYear,
      series,
      grade: studyYear,
      unit: series,
      questions,
    });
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
      apScore: getApScore(percent).score,
    };

    data.submissions.unshift(submission);
    save();
    return submission;
  }

  function deleteSubmission(subId) {
    data.submissions = data.submissions.filter((s) => s.id !== subId);
    save();
  }

  function mergeCloudSubmissions(cloudRows) {
    if (!Array.isArray(cloudRows) || cloudRows.length === 0) return 0;
    const existingById = new Map((data.submissions || []).map((s) => [s.id, s]));
    let added = 0;
    let updated = 0;
    cloudRows.forEach((row) => {
      const subId = `sb-${row.id}`;
      const existing = existingById.get(subId);
      if (existing) {
        if (row.class_code && existing.classCode !== row.class_code) {
          existing.classCode = row.class_code;
          updated += 1;
        }
        return;
      }
      const nextSub = {
        id: subId,
        quizId: row.quiz_id,
        studentName: row.student_name || "Student",
        classCode: row.class_code || "",
        companion: row.companion || "monkey1",
        date: row.created_at || new Date().toISOString(),
        answers: Array.isArray(row.answers) ? row.answers : [],
        score: Number(row.score) || 0,
        total: Number(row.total) || 1,
        percent: Number(row.percent) || 0,
        apScore: Number(row.ap_score) || getApScore(row.percent).score,
        syncedFromCloud: true,
      };
      data.submissions.unshift(nextSub);
      existingById.set(subId, nextSub);
      added += 1;
    });
    if (added > 0 || updated > 0) save();
    return added;
  }

  function mergeCloudQuizzes(cloudRows) {
    if (!Array.isArray(cloudRows) || cloudRows.length === 0) return 0;
    let updated = 0;
    cloudRows.forEach((row) => {
      if (!row.id || !Array.isArray(row.questions) || row.questions.length === 0) return;
      upsertQuiz({
        id: row.id,
        title: row.title,
        shelf: row.shelf,
        program: row.program,
        studyYear: row.study_year,
        series: row.series,
        grade: row.study_year,
        unit: row.unit,
        createdAt: row.created_at,
        questions: row.questions,
      });
      updated += 1;
    });
    return updated;
  }

  function getSubmissions(quizId) {
    if (!quizId || quizId === "all") return data.submissions;
    return data.submissions.filter((s) => s.quizId === quizId);
  }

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
          if (pctCorrect >= settings.tooEasyThreshold) status = "too-easy";
          else if (pctCorrect <= settings.tooHardThreshold) status = "too-hard";
          else status = "balanced";
        }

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

  function getMaterials() { return data.materials; }

  function addMaterial(mat) {
    const item = {
      id: mat.id || uid("mat"),
      title: mat.title.trim(),
      program: mat.program || "BASIS · Simplified",
      studyYear: mat.studyYear || "Year 1 · Foundations",
      series: mat.series || "M1–M3 Early Foundations",
      stage: mat.stage || "1 · Explore & Concrete",
      grade: mat.grade || mat.studyYear || "All Levels",
      unit: (mat.unit || "General").trim(),
      type: mat.type || "Lesson Plan",
      tags: Array.isArray(mat.tags)
        ? mat.tags
        : String(mat.tags || "").split(",").map((t) => t.trim()).filter(Boolean),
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
        studyYear: mat.studyYear || "Year 1 · Foundations",
        series: mat.series || "M1–M3 Early Foundations",
        stage: mat.stage || "1 · Explore & Concrete",
        grade: mat.grade || mat.studyYear || "All Levels",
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

  function exportBackupJson() {
    return JSON.stringify(
      {
        app: "Go3Monkeys - Learn Chinese with Ms. Lin",
        schemaVersion: SCHEMA_VERSION,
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
      decks: Array.isArray(payload.decks) ? payload.decks : createDefaultDecks(),
      pyramids: Array.isArray(payload.pyramids) ? payload.pyramids : createDefaultPyramids(),
      quizzes: payload.quizzes,
      submissions: payload.submissions,
      materials: Array.isArray(payload.materials) ? payload.materials : [],
    };
    save();
    return data;
  }

  function exportGradesCsv(quizIdFilter = "all") {
    const subs = getSubmissions(quizIdFilter);
    const rows = [["Date", "Student Name", "Quiz", "Study Year", "Score", "Total", "Percentage", "AP Rubric (1-5)"]];
    subs.forEach((s) => {
      const quiz = getQuizById(s.quizId);
      const quizTitle = quiz ? quiz.title : s.quizId;
      const studyYear = quiz ? (quiz.studyYear || quiz.grade || "") : "";
      const dateStr = new Date(s.date).toLocaleDateString();
      const ap = getApScore(s.percent);
      rows.push([
        dateStr,
        s.studentName,
        quizTitle,
        studyYear,
        String(s.score),
        String(s.total),
        `${s.percent}%`,
        `AP ${ap.score}`,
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
    STUDY_YEARS,
    CURRICULUM_SERIES,
    AP_THEMES,
    MONTESSORI_STAGES,
    SHELVES,
    inferShelf,
    getApScore,
    getData,
    getQuizzes,
    getQuizById,
    getDecks,
    getPyramids,
    getStudentNames,
    getStudentLibrary,
    upsertDeck,
    upsertPyramid,
    upsertQuiz,
    createQuizFromVocab,
    deleteQuiz,
    addSubmission,
    mergeCloudSubmissions,
    mergeCloudQuizzes,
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
