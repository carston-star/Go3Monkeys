// Go3Monkeys Language & Script Engine
// Modes:
//   "en-hans" -> English UI + Simplified Chinese (default: BASIS & developer mode)
//   "en-hant" -> English UI + Traditional Chinese (developer checking Traditional programs)
//   "zh-hans" -> Simplified Chinese UI + Simplified Chinese (BASIS classroom mode)
//   "zh-hant" -> Traditional Chinese UI + Traditional Chinese (Traditional program mode)

window.Go3I18n = (function () {
  const STORAGE_KEY = "go3monkeys_lang_mode";
  const VALID_MODES = ["en-hans", "en-hant", "zh-hans", "zh-hant"];

  const translations = {
    "en-hans": {
      brandTitle: "Learn Chinese with Ms. Lin",
      navMeet: "Meet Us",
      navPlay: "Play & Learn",
      navQuiz: "Quizzes",
      navFlashcards: "Flashcards",
      btnStudentView: "Student View",
      btnDashboard: "Ms. Lin's Dashboard",
      heroPill: "欢迎! · Huānyíng! · Welcome!",
      heroTitle: "Learn Chinese with Ms. Lin!",
      heroSubtitle:
        "Tap Ms. Lin or any of the 3 Monkeys to say hello and hear Chinese words!",
      boardTitle: "学中文!",
      boardSub: "你好 · Nǐ hǎo!",
      boardClub: "Go3Monkeys Chinese Club",
      lanternLeft: "福",
      lanternRight: "乐",
      btnListen: "🔊 Listen",
      soundOn: "Sound: On",
      soundOff: "Sound: Off",
      chipMsLin: "👩‍🏫 Ms. Lin",
      chipMomo: "🐵 Momo (一)",
      chipBobo: "🐵 Bobo (二)",
      chipKiki: "🐵 Kiki (三)",
      chipCheer: "🎉 Cheer Together!",
      activitiesTitle: "What Shall We Play Today?",
      activitiesSub:
        "Fun Mandarin activities designed for classroom smartboards, tablets, and home practice.",
      actCardsTitle: "Word Flashcards",
      actCardsDesc: "Flip colorful cards, hear Ms. Lin's words, and collect stars!",
      actCardsCta: "Play Now →",
      actQuizTitle: "Monkey Quizzes",
      actQuizDesc: "Take fun quizzes created by Ms. Lin and earn monkey stars!",
      actQuizCta: "Start a Quiz →",
      actDashTitle: "Ms. Lin's Dashboard",
      actDashDesc: "Build quizzes, track grades, spot easy/hard questions, and organize materials.",
      actDashCta: "Open Dashboard →",
      flashTitle: "Try Starter Flashcards!",
      flashSub: "Click the card to peek at the English meaning, and tap Listen to hear it spoken.",
      starsEarned: "Stars Earned:",
      tapReveal: "Tap card to reveal English!",
      tapHide: "Great job! Tap to hide meaning",
      btnBack: "⬅ Back",
      btnNext: "Next ➡",
      studentQuizTitle: "Monkey Quizzes!",
      studentQuizSub: "Pick a quiz from Ms. Lin, type your name, and earn stars!",
      labelStudentName: "Your Name",
      placeholderStudentName: "e.g. Maya or Leo",
      labelChooseQuiz: "Choose a Quiz",
      btnStartQuiz: "Start Quiz! 🚀",
      quizDoneTitle: "Great Job!",
      btnTryAnother: "Take Another Quiz",
      companionSectionTitle: "Pick Your Study Buddy Monkey!",
      companionSectionSub: "Choose a monkey companion to cheer you on with their own voice during flashcards and quizzes!",
      companionSelected: "Selected Buddy ✓",
      companionPickBtn: "Choose Buddy",
      companionMomoDesc: "Energetic boy monkey · Loves red & counting!",
      companionBoboDesc: "Playful boy monkey · Loves swinging & games!",
      companionKikiDesc: "Cheerful girl monkey · Loves songs & stars!",
      companionQuizLabel: "Choose Your Monkey Buddy",
      btnHearTeacher: "👩‍🏫 Ms. Lin",
      btnHearBuddy: "🐵 Buddy",
      footerNote: "Built to work in the classroom, while travelling, and offline.",
      // Dashboard labels
      dashTitle: "Ms. Lin's Classroom Dashboard",
      dashSubtitle: "Organize lessons, create quizzes, track grades, and spot tricky questions — even offline.",
      tabOverview: "📊 Overview",
      tabQuizzes: "✏️ Quiz Builder",
      tabGrades: "📈 Grades & Analytics",
      tabMaterials: "🗂️ Teaching Materials",
      tabBackup: "💾 Offline & Laptop Setup",
      statQuizzes: "Active Quizzes",
      statAttempts: "Student Submissions",
      statAverage: "Class Average",
      statMaterials: "Teaching Materials",
      alertPanelTitle: "Question Difficulty Spotlight",
      alertPanelSub: "Automatically highlights questions every student got right (too easy) or most missed (too hard).",
      badgeTooEasy: "Too Easy (100% Right)",
      badgeTooHard: "Too Hard (Most Missed)",
      badgeJustRight: "Balanced",
      badgeNeedData: "Needs More Attempts",
      qbListTitle: "Saved Quizzes",
      qbNewBtn: "+ New Quiz",
      qbEditorTitle: "Create / Edit Quiz",
      qbTitleLabel: "Quiz Title",
      qbGradeLabel: "Grade Level",
      qbUnitLabel: "Unit / Topic",
      qbAddQuestion: "+ Add Question",
      qbSaveQuiz: "Save Quiz",
      qbLaunchStudent: "Test in Student Mode",
      qbRecordScores: "Quick Grade Entry",
      gradesFilterQuiz: "Filter by Quiz",
      gradesAllQuizzes: "All Quizzes",
      gradesExportCsv: "Export Grades (CSV)",
      gradesTableTitle: "Student Gradebook",
      analyticsTitle: "Question Difficulty Analyzer",
      analyticsFilterAll: "All Questions",
      analyticsFilterEasy: "Too Easy",
      analyticsFilterHard: "Too Hard",
      analyticsFilterBalanced: "Balanced",
      matAddTitle: "Add Teaching Material",
      matLibraryTitle: "Organized Teaching Materials",
      matSearchPlaceholder: "Search lessons, units, tags...",
      backupExportTitle: "1. Save a Portable Backup",
      backupExportDesc:
        "Download one file containing all quizzes, student grades, analytics, and teaching materials.",
      backupExportBtn: "Download Backup (.json)",
      backupImportTitle: "2. Restore on a New Laptop",
      backupImportDesc:
        "When the school issues a new laptop each year, install Go3Monkeys and load your backup file here.",
      backupImportBtn: "Restore From Backup (.json)",
      backupInstallTitle: "3. Offline & Laptop Installer",
      backupInstallDesc:
        "Use Go3Monkeys offline anytime. Run installer/Install-Go3Monkeys.bat on any Windows PC to create Desktop & Start Menu shortcuts without needing Admin access.",
      backupResetBtn: "Reset Sample Demo Data",
    },

    "zh-hans": {
      brandTitle: "林老师的中文课",
      navMeet: "认识大家",
      navPlay: "快乐学习",
      navQuiz: "小测验",
      navFlashcards: "生字卡",
      btnStudentView: "学生页面",
      btnDashboard: "林老师控制台",
      heroPill: "欢迎! · Huānyíng! · Welcome!",
      heroTitle: "和林老师一起学中文！",
      heroSubtitle: "点一点林老师或三只小猴子，听听它们怎么说中文！",
      boardTitle: "学中文!",
      boardSub: "你好 · Nǐ hǎo!",
      boardClub: "三只猴子中文俱乐部",
      lanternLeft: "福",
      lanternRight: "乐",
      btnListen: "🔊 听发音",
      soundOn: "声音：开",
      soundOff: "声音：关",
      chipMsLin: "👩‍🏫 林老师",
      chipMomo: "🐵 莫莫 (一)",
      chipBobo: "🐵 波波 (二)",
      chipKiki: "🐵 奇奇 (三)",
      chipCheer: "🎉 一起加油！",
      activitiesTitle: "今天我们玩什么？",
      activitiesSub: "适合教室电子白板、平板和家里练习的趣味中文活动。",
      actCardsTitle: "趣味生字卡",
      actCardsDesc: "翻开彩色卡片，听发音，收集小星星！",
      actCardsCta: "开始练习 →",
      actQuizTitle: "小猴子测验",
      actQuizDesc: "挑战林老师制作的小测验，赢取星星！",
      actQuizCta: "开始测验 →",
      actDashTitle: "林老师控制台",
      actDashDesc: "出题、记录成绩、分析题目难易度并整理教学资料。",
      actDashCta: "打开控制台 →",
      flashTitle: "试试入门生字卡！",
      flashSub: "点击卡片查看英文意思，点击“听发音”跟读。",
      starsEarned: "获得星星：",
      tapReveal: "点击卡片查看英文意思！",
      tapHide: "太棒了！点击隐藏意思",
      btnBack: "⬅ 上一张",
      btnNext: "下一张 ➡",
      studentQuizTitle: "小猴子测验！",
      studentQuizSub: "选择林老师的测验，输入名字，一起拿星星！",
      labelStudentName: "你的名字",
      placeholderStudentName: "例如：小明 或 Maya",
      labelChooseQuiz: "选择测验",
      btnStartQuiz: "开始测验！🚀",
      quizDoneTitle: "太棒了！",
      btnTryAnother: "再做一个测验",
      companionSectionTitle: "选一只你的学习小猴伙伴！",
      companionSectionSub: "选择一只小猴子，在生字卡和测验中用它专属的声音陪你一起学习加油！",
      companionSelected: "已选伙伴 ✓",
      companionPickBtn: "选它当伙伴",
      companionMomoDesc: "活力小男生猴 · 喜欢红色和数数！",
      companionBoboDesc: "调皮小男生猴 · 喜欢荡秋千和游戏！",
      companionKikiDesc: "开朗小女生猴 · 喜欢唱歌和星星！",
      companionQuizLabel: "选择你的小猴伙伴",
      btnHearTeacher: "👩‍🏫 林老师读",
      btnHearBuddy: "🐵 伙伴读",
      footerNote: "支持教室上课、外出旅行及离线使用。",
      dashTitle: "林老师教学控制台",
      dashSubtitle: "整理教材、制作测验、追踪成绩并自动标记太简单或太难的题目（支持离线）。",
      tabOverview: "📊 总览",
      tabQuizzes: "✏️ 测验制作",
      tabGrades: "📈 成绩与难易分析",
      tabMaterials: "🗂️ 教学资料库",
      tabBackup: "💾 离线与新电脑备份",
      statQuizzes: "测验总数",
      statAttempts: "学生作答数",
      statAverage: "平均成绩",
      statMaterials: "已整理教材",
      alertPanelTitle: "题目难易度提醒",
      alertPanelSub: "自动标出全班答对（可能太简单）和多数答错（可能太难）的题目。",
      badgeTooEasy: "太简单（100%答对）",
      badgeTooHard: "太难（多数答错）",
      badgeJustRight: "难度适中",
      badgeNeedData: "样本不足",
      qbListTitle: "已保存的测验",
      qbNewBtn: "+ 新建测验",
      qbEditorTitle: "创建 / 编辑测验",
      qbTitleLabel: "测验名称",
      qbGradeLabel: "年级",
      qbUnitLabel: "单元 / 主题",
      qbAddQuestion: "+ 添加题目",
      qbSaveQuiz: "保存测验",
      qbLaunchStudent: "在学生模式测试",
      qbRecordScores: "快速录入成绩",
      gradesFilterQuiz: "按测验筛选",
      gradesAllQuizzes: "全部测验",
      gradesExportCsv: "导出成绩 (CSV)",
      gradesTableTitle: "学生成绩册",
      analyticsTitle: "题目难易度分析",
      analyticsFilterAll: "全部题目",
      analyticsFilterEasy: "太简单",
      analyticsFilterHard: "太难",
      analyticsFilterBalanced: "难度适中",
      matAddTitle: "添加教学资料",
      matLibraryTitle: "教学资料整理库",
      matSearchPlaceholder: "搜索课程、单元、标签...",
      backupExportTitle: "1. 导出便携备份",
      backupExportDesc: "下载单个备份文件，包含所有测验、学生成绩、分析数据和教学资料。",
      backupExportBtn: "下载备份 (.json)",
      backupImportTitle: "2. 在新电脑上恢复",
      backupImportDesc: "学校每年更换新笔记本电脑时，安装后导入此备份即可还原全部内容。",
      backupImportBtn: "从备份恢复 (.json)",
      backupInstallTitle: "3. 离线与电脑安装工具",
      backupInstallDesc: "无需网络即可使用。运行 installer/Install-Go3Monkeys.bat 即可在任何 Windows 电脑上免管理员权限安装快捷方式。",
      backupResetBtn: "恢复示例数据",
    },

    "zh-hant": {
      brandTitle: "林老師的中文課",
      navMeet: "認識大家",
      navPlay: "快樂學習",
      navQuiz: "小測驗",
      navFlashcards: "生字卡",
      btnStudentView: "學生頁面",
      btnDashboard: "林老師控制台",
      heroPill: "歡迎! · Huānyíng! · Welcome!",
      heroTitle: "和林老師一起學中文！",
      heroSubtitle: "點一點林老師或三隻小猴子，聽聽牠們怎麼說中文！",
      boardTitle: "學中文!",
      boardSub: "你好 · Nǐ hǎo!",
      boardClub: "三隻猴子中文俱樂部",
      lanternLeft: "福",
      lanternRight: "樂",
      btnListen: "🔊 聽發音",
      soundOn: "聲音：開",
      soundOff: "聲音：關",
      chipMsLin: "👩‍🏫 林老師",
      chipMomo: "🐵 莫莫 (一)",
      chipBobo: "🐵 波波 (二)",
      chipKiki: "🐵 奇奇 (三)",
      chipCheer: "🎉 一起加油！",
      activitiesTitle: "今天我們玩什麼？",
      activitiesSub: "適合教室電子白板、平板和家裡練習的趣味中文活動。",
      actCardsTitle: "趣味生字卡",
      actCardsDesc: "翻開彩色卡片，聽發音，收集小星星！",
      actCardsCta: "開始練習 →",
      actQuizTitle: "小猴子測驗",
      actQuizDesc: "挑戰林老師製作的小測驗，贏取星星！",
      actQuizCta: "開始測驗 →",
      actDashTitle: "林老師控制台",
      actDashDesc: "出題、記錄成績、分析題目難易度並整理教學資料。",
      actDashCta: "打開控制台 →",
      flashTitle: "試試入門生字卡！",
      flashSub: "點擊卡片查看英文意思，點擊「聽發音」跟讀。",
      starsEarned: "獲得星星：",
      tapReveal: "點擊卡片查看英文意思！",
      tapHide: "太棒了！點擊隱藏意思",
      btnBack: "⬅ 上一張",
      btnNext: "下一張 ➡",
      studentQuizTitle: "小猴子測驗！",
      studentQuizSub: "選擇林老師的測驗，輸入名字，一起拿星星！",
      labelStudentName: "你的名字",
      placeholderStudentName: "例如：小明 或 Maya",
      labelChooseQuiz: "選擇測驗",
      btnStartQuiz: "開始測驗！🚀",
      quizDoneTitle: "太棒了！",
      btnTryAnother: "再做一個測驗",
      companionSectionTitle: "選一隻你的學習小猴夥伴！",
      companionSectionSub: "選擇一隻小猴子，在生字卡和測驗中用牠專屬的聲音陪你一起學習加油！",
      companionSelected: "已選夥伴 ✓",
      companionPickBtn: "選牠當夥伴",
      companionMomoDesc: "活力小男生猴 · 喜歡紅色和數數！",
      companionBoboDesc: "調皮小男生猴 · 喜歡盪鞦韆和遊戲！",
      companionKikiDesc: "開朗小女生猴 · 喜歡唱歌和星星！",
      companionQuizLabel: "選擇你的小猴夥伴",
      btnHearTeacher: "👩‍🏫 林老師讀",
      btnHearBuddy: "🐵 夥伴讀",
      footerNote: "支援教室上課、外出旅行及離線使用。",
      dashTitle: "林老師教學控制台",
      dashSubtitle: "整理教材、製作測驗、追蹤成績並自動標記太簡單或太難的題目（支援離線）。",
      tabOverview: "📊 總覽",
      tabQuizzes: "✏️ 測驗製作",
      tabGrades: "📈 成績與難易分析",
      tabMaterials: "🗂️ 教學資料庫",
      tabBackup: "💾 離線與新電腦備份",
      statQuizzes: "測驗總數",
      statAttempts: "學生作答數",
      statAverage: "平均成績",
      statMaterials: "已整理教材",
      alertPanelTitle: "題目難易度提醒",
      alertPanelSub: "自動標出全班答對（可能太簡單）和多數答錯（可能太難）的題目。",
      badgeTooEasy: "太簡單（100%答對）",
      badgeTooHard: "太難（多數答錯）",
      badgeJustRight: "難度適中",
      badgeNeedData: "樣本不足",
      qbListTitle: "已儲存的測驗",
      qbNewBtn: "+ 新增測驗",
      qbEditorTitle: "建立 / 編輯測驗",
      qbTitleLabel: "測驗名稱",
      qbGradeLabel: "年級",
      qbUnitLabel: "單元 / 主題",
      qbAddQuestion: "+ 新增題目",
      qbSaveQuiz: "儲存測驗",
      qbLaunchStudent: "在學生模式測試",
      qbRecordScores: "快速登錄成績",
      gradesFilterQuiz: "依測驗篩選",
      gradesAllQuizzes: "全部測驗",
      gradesExportCsv: "匯出成績 (CSV)",
      gradesTableTitle: "學生成績冊",
      analyticsTitle: "題目難易度分析",
      analyticsFilterAll: "全部題目",
      analyticsFilterEasy: "太簡單",
      analyticsFilterHard: "太難",
      analyticsFilterBalanced: "難度適中",
      matAddTitle: "新增教學資料",
      matLibraryTitle: "教學資料整理庫",
      matSearchPlaceholder: "搜尋課程、單元、標籤...",
      backupExportTitle: "1. 匯出可攜式備份",
      backupExportDesc: "下載單一備份檔，包含所有測驗、學生成績、分析資料與教學教材。",
      backupExportBtn: "下載備份 (.json)",
      backupImportTitle: "2. 在新電腦上還原",
      backupImportDesc: "學校每年更換新筆電時，安裝後匯入此備份檔即可還原全部內容。",
      backupImportBtn: "從備份還原 (.json)",
      backupInstallTitle: "3. 離線與電腦安裝工具",
      backupInstallDesc: "無需網路即可使用。執行 installer/Install-Go3Monkeys.bat 即可在任何 Windows 電腦免管理員權限建立捷徑。",
      backupResetBtn: "還原範例資料",
    },
  };

  // Common Simplified -> Traditional character map for live bonus toggle on user-created content
  const s2tMap = {
    学: "學", 欢: "歡", 迎: "迎", 来: "來", 课: "課", 准: "準", 备: "備", 吗: "嗎",
    们: "們", 谢: "謝", 师: "師", 见: "見", 请: "請", 乐: "樂", 荡: "蕩", 迁: "遷",
    千: "千", 数: "數", 真: "真", 问: "問", 候: "候", 语: "語", 词: "詞", 汇: "彙",
    练: "練", 习: "習", 测: "測", 验: "驗", 简: "簡", 单: "單", 难: "難", 题: "題",
    目: "目", 错: "錯", 对: "對", 红: "紅", 蓝: "藍", 绿: "綠", 黄: "黃", 猫: "貓",
    鱼: "魚", 鸟: "鳥", 妈: "媽", 爸: "爸", 爷: "爺", 奶: "奶", 爱: "愛", 书: "書",
    笔: "筆", 桌: "桌", 门: "門", 开: "開", 关: "關", 听: "聽", 说: "說", 读: "讀",
    写: "寫", 东: "東", 西: "西", 车: "車", 飞: "飛", 机: "機", 欢: "歡", 喜: "喜",
    点: "點", 击: "擊", 选: "選", 择: "擇", 资: "資", 料: "料", 级: "級", 单: "單",
    个: "個", 这: "這", 那: "那", 什: "什", 么: "麼", 没: "沒", 关: "關", 系: "係",
    对: "對", 不: "不", 起: "起", 客: "客", 气: "氣", 早: "早", 晚: "晚", 饭: "飯",
    面: "麵", 汤: "湯", 水: "水", 果: "果", 苹: "蘋", 蕉: "蕉", 龙: "龍", 节: "節",
    岁: "歲", 几: "幾", 两: "兩", 块: "塊", 钱: "錢", 买: "買", 卖: "賣", 玩: "玩",
    画: "畫", 歌: "歌", 跳: "跳", 跑: "跑", 觉: "覺", 睡: "睡", 气: "氣", 温: "溫",
    热: "熱", 冷: "冷", 风: "風", 雨: "雨", 云: "雲", 阳: "陽", 电: "電", 脑: "腦",
    网: "網", 页: "頁", 离: "離", 线: "線", 备: "備", 份: "份", 导: "導", 进: "進",
    出: "出", 统: "統", 计: "計", 绩: "績", 评: "評", 分: "分", 标: "標", 记: "記",
    馆: "館", 园: "園", 校: "校", 班: "班", 华: "華", 汉: "漢", 拼: "拼", 音: "音",
    声: "聲", 调: "調", 笔: "筆", 顺: "順", 认: "認", 识: "識", 记: "記", 忆: "憶",
    帮: "幫", 助: "助", 报: "報", 告: "告", 历: "歷", 史: "史", 艺: "藝", 术: "術",
    体: "體", 育: "育", 兴: "興", 趣: "趣", 奖: "獎", 励: "勵", 棒: "棒", 猴: "猴",
    只: "隻", 边: "邊", 进: "進", 步: "步", 经: "經", 常: "常", 总: "總", 结: "結",
  };

  let currentMode = loadMode();

  function loadMode() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (VALID_MODES.includes(saved)) return saved;
    } catch (_) {
      // Ignore storage errors in restricted environments
    }
    return "en-hans";
  }

  function getMode() {
    return currentMode;
  }

  function setMode(mode) {
    if (!VALID_MODES.includes(mode)) return;
    currentMode = mode;
    try {
      localStorage.setItem(STORAGE_KEY, mode);
    } catch (_) {}
  }

  function isTraditional() {
    return currentMode === "zh-hant" || currentMode === "en-hant";
  }

  function t(key) {
    if (currentMode === "en-hant") {
      const enVal = translations["en-hans"][key] || key;
      return toTrad(enVal);
    }
    return (
      (translations[currentMode] && translations[currentMode][key]) ||
      translations["en-hans"][key] ||
      key
    );
  }

  function toTrad(text) {
    if (!text) return "";
    return Array.from(text)
      .map((ch) => s2tMap[ch] || ch)
      .join("");
  }

  function scriptText(simplified, traditionalOverride) {
    if (!isTraditional()) return simplified || "";
    return traditionalOverride || toTrad(simplified || "");
  }

  function speechLang() {
    return isTraditional() ? "zh-TW" : "zh-CN";
  }

  return {
    getMode,
    setMode,
    isTraditional,
    t,
    toTrad,
    scriptText,
    speechLang,
  };
})();
