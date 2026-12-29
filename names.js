// Go3Monkeys Offline English -> Chinese Name Helper (Simplified default, Traditional auto-mapped)
// Includes a curated dictionary of 140+ common student names + a pleasant phonetic syllable fallback
// for any unlisted name, plus per-student custom Chinese name overrides (for names assigned by Ms. Lin).

window.Go3Names = (function () {
  const CUSTOM_NAMES_KEY = "go3monkeys_custom_chinese_names_v1";

  // Curated friendly, positive-meaning Mandarin transliterations (Simplified + Pinyin)
  const dictionary = {
    aaron: ["亚伦", "Yàlún"],
    abigail: ["阿比盖尔", "Ābǐgài'ěr"],
    adam: ["亚当", "Yàdāng"],
    addison: ["艾迪森", "Àidísēn"],
    adrian: ["阿德里安", "Ādélǐ'ān"],
    aiden: ["艾登", "Àidēng"],
    alex: ["亚历克斯", "Yàlìkèsī"],
    alexander: ["亚历山大", "Yàlìshāndà"],
    alice: ["爱丽丝", "Àilìsī"],
    allison: ["艾莉森", "Àilìsēn"],
    amanda: ["阿曼达", "Āmàndá"],
    amelia: ["阿米莉亚", "Āmǐlìyà"],
    amy: ["艾米", "Àimǐ"],
    andrew: ["安德鲁", "Āndélǔ"],
    angel: ["安琪", "Ānqí"],
    angela: ["安吉拉", "Ānjílā"],
    anna: ["安娜", "Ānnà"],
    anthony: ["安东尼", "Āndōngní"],
    aria: ["艾瑞亚", "Àiruìyà"],
    asher: ["阿舍", "Āshě"],
    ashley: ["艾什莉", "Àishílì"],
    aubrey: ["奥布里", "Àobùlǐ"],
    audrey: ["奥黛丽", "Àodàilì"],
    aurora: ["奥罗拉", "Àoluólā"],
    austin: ["奥斯汀", "Àosītīng"],
    autumn: ["奥特姆", "Àotèmǔ"],
    ava: ["艾娃", "Àiwá"],
    avery: ["艾弗里", "Àifúlǐ"],
    bella: ["贝拉", "Bèilā"],
    ben: ["本", "Běn"],
    benjamin: ["本杰明", "Běnjiémíng"],
    brandon: ["布兰登", "Bùlándēng"],
    brayden: ["布雷登", "Bùléidēng"],
    brianna: ["布丽安娜", "Bùlì'ānnà"],
    brooklyn: ["布鲁克林", "Bùlǔkèlín"],
    caleb: ["凯莱布", "Kǎiláibù"],
    cameron: ["卡梅伦", "Kǎméilún"],
    camila: ["卡米拉", "Kǎmǐlā"],
    caroline: ["卡罗琳", "Kǎluólín"],
    carson: ["卡森", "Kǎsēn"],
    carston: ["卡斯顿", "Kǎsīdùn"],
    carter: ["卡特", "Kǎtè"],
    charles: ["查尔斯", "Chá'ěrsī"],
    charlie: ["查理", "Chálǐ"],
    charlotte: ["夏洛特", "Xiàluòtè"],
    chloe: ["克洛伊", "Kèluòyī"],
    christian: ["克里斯蒂安", "Kèlǐsīdì'ān"],
    christopher: ["克里斯托弗", "Kèlǐsītuōfú"],
    claire: ["克莱尔", "Kèlái'ěr"],
    clara: ["克拉拉", "Kèlālā"],
    cole: ["科尔", "Kē'ěr"],
    colton: ["科尔顿", "Kē'ěrdùn"],
    connor: ["康纳", "Kāngnà"],
    cooper: ["库珀", "Kùpò"],
    daniel: ["丹尼尔", "Dānní'ěr"],
    david: ["大卫", "Dàwèi"],
    declan: ["德克兰", "Dékèlán"],
    dylan: ["迪伦", "Dílún"],
    elena: ["埃琳娜", "Āilínnà"],
    eli: ["以利", "Yǐlì"],
    elias: ["伊莱亚斯", "Yīláiyàsī"],
    elijah: ["伊莱贾", "Yīláijiǎ"],
    elizabeth: ["伊丽莎白", "Yīlìshābái"],
    ella: ["艾拉", "Àilā"],
    ellie: ["艾莉", "Àilì"],
    emily: ["艾米丽", "Àimǐlì"],
    emma: ["艾玛", "Àimǎ"],
    eric: ["艾瑞克", "Àiruìkè"],
    ethan: ["伊森", "Yīsēn"],
    eva: ["伊娃", "Yīwá"],
    evan: ["埃文", "Āiwén"],
    evelyn: ["伊芙琳", "Yīfúlín"],
    everett: ["埃弗雷特", "Āifúléitè"],
    ezra: ["以斯拉", "Yǐsīlā"],
    gabriel: ["加布里埃尔", "Jiābùlǐ'āi'ěr"],
    gavin: ["加文", "Jiāwén"],
    grace: ["格蕾丝", "Gélěisī"],
    grayson: ["格雷森", "Géléisēn"],
    hailey: ["海莉", "Hǎilì"],
    hannah: ["汉娜", "Hànnà"],
    harper: ["哈珀", "Hāpò"],
    hazel: ["海泽尔", "Hǎizé'ěr"],
    helen: ["海伦", "Hǎilún"],
    henry: ["亨利", "Hēnglì"],
    hudson: ["哈德森", "Hādésēn"],
    hunter: ["亨特", "Hēngtè"],
    ian: ["伊恩", "Yī'ēn"],
    isaac: ["艾萨克", "Àisàkè"],
    isabella: ["伊莎贝拉", "Yīshābèilā"],
    jack: ["杰克", "Jiékè"],
    jackson: ["杰克逊", "Jiékèxùn"],
    jacob: ["雅各布", "Yǎgèbù"],
    james: ["詹姆斯", "Zhānmǔsī"],
    jason: ["杰森", "Jiésēn"],
    jayden: ["杰登", "Jiédēng"],
    jennifer: ["珍妮弗", "Zhēnnīfú"],
    jessica: ["杰西卡", "Jiéxīkǎ"],
    jocelyn: ["乔斯琳", "Qiáosīlín"],
    john: ["约翰", "Yuēhàn"],
    jonathan: ["乔纳森", "Qiáonàsēn"],
    jordan: ["乔丹", "Qiáodān"],
    joseph: ["约瑟夫", "Yuēsèfū"],
    joshua: ["约书亚", "Yuēshūyà"],
    julia: ["朱莉娅", "Zhūlìyà"],
    julian: ["朱利安", "Zhūlì'ān"],
    justin: ["贾斯汀", "Jiǎsītīng"],
    kai: ["凯", "Kǎi"],
    kate: ["凯特", "Kǎitè"],
    katherine: ["凯瑟琳", "Kǎisèlín"],
    katie: ["凯蒂", "Kǎidì"],
    kayla: ["凯拉", "Kǎilā"],
    kevin: ["凯文", "Kǎiwén"],
    landon: ["兰登", "Lándēng"],
    lauren: ["劳伦", "Láolún"],
    layla: ["莱拉", "Láilā"],
    leah: ["莉亚", "Lìyà"],
    leo: ["里奥", "Lǐ'ào"],
    liam: ["利亚姆", "Lìyàmǔ"],
    lillian: ["莉莉安", "Lìlì'ān"],
    lily: ["莉莉", "Lìlì"],
    lincoln: ["林肯", "Línkěn"],
    logan: ["洛根", "Luògēn"],
    lucas: ["卢卡斯", "Lúkǎsī"],
    lucy: ["露西", "Lùxī"],
    luke: ["卢克", "Lúkè"],
    luna: ["露娜", "Lùnà"],
    lydia: ["莉迪亚", "Lìdíyà"],
    madeline: ["玛德琳", "Mǎdélín"],
    madison: ["麦迪逊", "Màidíxùn"],
    mason: ["梅森", "Méisēn"],
    mateo: ["马特奥", "Mǎtè'ào"],
    matthew: ["马修", "Mǎxiū"],
    max: ["麦克斯", "Màikèsī"],
    maya: ["玛雅", "Mǎyǎ"],
    mia: ["米娅", "Mǐyà"],
    michael: ["迈克尔", "Màikè'ěr"],
    mila: ["米拉", "Mǐlā"],
    milo: ["迈洛", "Màiluò"],
    nancy: ["南希", "Nánxī"],
    naomi: ["娜奥米", "Nà'àomǐ"],
    natalie: ["娜塔莉", "Nàtǎlì"],
    nathan: ["内森", "Nèisēn"],
    nicholas: ["尼古拉斯", "Nígǔlāsī"],
    noah: ["诺亚", "Nuòyà"],
    nolan: ["诺兰", "Nuòlán"],
    nora: ["诺拉", "Nuòlā"],
    oliver: ["奥利弗", "Àolìfú"],
    olivia: ["奥利维亚", "Àolìwéiyà"],
    owen: ["欧文", "Ōuwén"],
    parker: ["帕克", "Pàkè"],
    penelope: ["佩内洛普", "Pèinèiluòpǔ"],
    peyton: ["佩顿", "Pèidùn"],
    piper: ["派珀", "Pàipò"],
    quinn: ["奎因", "Kuíyīn"],
    rachel: ["瑞秋", "Ruìqiū"],
    rebecca: ["丽贝卡", "Lìbèikǎ"],
    riley: ["莱利", "Láilì"],
    robert: ["罗伯特", "Luóbótè"],
    roman: ["罗曼", "Luómàn"],
    ruby: ["露比", "Lùbǐ"],
    ryan: ["瑞安", "Ruì'ān"],
    sadie: ["萨迪", "Sàdí"],
    sam: ["山姆", "Shānmǔ"],
    samuel: ["塞缪尔", "Sāimiù'ěr"],
    sarah: ["莎拉", "Shālā"],
    savannah: ["萨凡纳", "Sàfánnà"],
    scarlett: ["斯嘉丽", "Sījiālì"],
    sebastian: ["塞巴斯蒂安", "Sāibāsīdì'ān"],
    skylar: ["斯凯拉", "Sīkǎilā"],
    sofia: ["索菲亚", "Suǒfēiyà"],
    sophia: ["索菲亚", "Suǒfēiyà"],
    sophie: ["索菲", "Suǒfēi"],
    stella: ["斯特拉", "Sītèlā"],
    taylor: ["泰勒", "Tàilè"],
    theodore: ["西奥多", "Xī'àoduō"],
    thomas: ["托马斯", "Tuōmǎsī"],
    victoria: ["维多利亚", "Wéiduōlìyà"],
    violet: ["维奥莱特", "Wéi'àoláitè"],
    vivian: ["薇薇安", "Wēiwēi'ān"],
    wesley: ["韦斯利", "Wéisīlì"],
    william: ["威廉", "Wēilián"],
    wyatt: ["怀亚特", "Huáiyàtè"],
    xavier: ["泽维尔", "Zéwéi'ěr"],
    zoe: ["佐伊", "Zuǒyī"],
    zoey: ["佐伊", "Zuǒyī"],
  };

  // Phonetic chunk table for any English name not in the dictionary
  const phoneticRules = [
    ["tion", "森", "sēn"],
    ["son", "森", "sēn"],
    ["ton", "顿", "dùn"],
    ["lyn", "琳", "lín"],
    ["lin", "琳", "lín"],
    ["den", "登", "dēng"],
    ["dan", "丹", "dān"],
    ["ley", "莉", "lì"],
    ["lee", "莉", "lì"],
    ["lie", "莉", "lì"],
    ["sha", "莎", "shā"],
    ["she", "舍", "shě"],
    ["shi", "希", "xī"],
    ["cha", "查", "chá"],
    ["che", "切", "qiē"],
    ["chi", "奇", "qí"],
    ["tha", "莎", "shā"],
    ["the", "西", "xī"],
    ["mar", "玛", "mǎ"],
    ["car", "卡", "kǎ"],
    ["kar", "卡", "kǎ"],
    ["ben", "本", "běn"],
    ["ken", "肯", "kěn"],
    ["len", "伦", "lún"],
    ["ren", "伦", "lún"],
    ["ven", "文", "wén"],
    ["wen", "文", "wén"],
    ["win", "温", "wēn"],
    ["max", "麦", "mài"],
    ["jay", "杰", "jié"],
    ["ray", "瑞", "ruì"],
    ["may", "梅", "méi"],
    ["kay", "凯", "kǎi"],
    ["kai", "凯", "kǎi"],
    ["ba", "巴", "bā"], ["be", "贝", "bèi"], ["bi", "比", "bǐ"], ["bo", "博", "bó"], ["bu", "布", "bù"],
    ["ca", "卡", "kǎ"], ["ce", "塞", "sài"], ["ci", "西", "xī"], ["co", "科", "kē"], ["cu", "库", "kù"],
    ["da", "达", "dá"], ["de", "德", "dé"], ["di", "迪", "dí"], ["do", "多", "duō"], ["du", "杜", "dù"],
    ["fa", "法", "fǎ"], ["fe", "菲", "fēi"], ["fi", "菲", "fēi"], ["fo", "福", "fú"], ["fu", "富", "fù"],
    ["ga", "加", "jiā"], ["ge", "格", "gé"], ["gi", "吉", "jí"], ["go", "戈", "gē"], ["gu", "古", "gǔ"],
    ["ha", "哈", "hā"], ["he", "海", "hǎi"], ["hi", "希", "xī"], ["ho", "霍", "huò"], ["hu", "胡", "hú"],
    ["ja", "嘉", "jiā"], ["je", "杰", "jié"], ["ji", "吉", "jí"], ["jo", "乔", "qiáo"], ["ju", "朱", "zhū"],
    ["ka", "卡", "kǎ"], ["ke", "凯", "kǎi"], ["ki", "奇", "qí"], ["ko", "科", "kē"], ["ku", "库", "kù"],
    ["la", "拉", "lā"], ["le", "乐", "lè"], ["li", "莉", "lì"], ["lo", "洛", "luò"], ["lu", "卢", "lú"],
    ["ma", "玛", "mǎ"], ["me", "梅", "méi"], ["mi", "米", "mǐ"], ["mo", "莫", "mò"], ["mu", "姆", "mǔ"],
    ["na", "娜", "nà"], ["ne", "内", "nèi"], ["ni", "妮", "nī"], ["no", "诺", "nuò"], ["nu", "努", "nǔ"],
    ["pa", "帕", "pà"], ["pe", "佩", "pèi"], ["pi", "皮", "pí"], ["po", "波", "bō"], ["pu", "普", "pǔ"],
    ["ra", "拉", "lā"], ["re", "瑞", "ruì"], ["ri", "里", "lǐ"], ["ro", "罗", "luó"], ["ru", "露", "lù"],
    ["sa", "萨", "sà"], ["se", "塞", "sài"], ["si", "西", "xī"], ["so", "索", "suǒ"], ["su", "苏", "sū"],
    ["ta", "塔", "tǎ"], ["te", "特", "tè"], ["ti", "蒂", "dì"], ["to", "托", "tuō"], ["tu", "图", "tú"],
    ["va", "娃", "wá"], ["ve", "维", "wéi"], ["vi", "维", "wéi"], ["vo", "沃", "wò"],
    ["wa", "华", "huá"], ["we", "威", "wēi"], ["wi", "威", "wēi"], ["wo", "沃", "wò"],
    ["ya", "雅", "yǎ"], ["ye", "叶", "yè"], ["yi", "伊", "yī"], ["yo", "优", "yōu"], ["yu", "宇", "yǔ"],
    ["za", "扎", "zhā"], ["ze", "泽", "zé"], ["zi", "子", "zǐ"], ["zo", "佐", "zuǒ"],
    ["an", "安", "ān"], ["en", "恩", "ēn"], ["in", "因", "yīn"], ["on", "昂", "áng"],
    ["er", "尔", "ěr"], ["al", "艾", "ài"], ["el", "艾", "ài"],
    ["a", "阿", "ā"], ["e", "艾", "ài"], ["i", "伊", "yī"], ["o", "奥", "ào"], ["u", "优", "yōu"], ["y", "伊", "yī"],
    ["b", "布", "bù"], ["c", "克", "kè"], ["d", "德", "dé"], ["f", "弗", "fú"], ["g", "格", "gé"],
    ["h", "赫", "hè"], ["j", "杰", "jié"], ["k", "克", "kè"], ["l", "尔", "ěr"], ["m", "姆", "mǔ"],
    ["n", "恩", "ēn"], ["p", "普", "pǔ"], ["r", "尔", "ěr"], ["s", "斯", "sī"], ["t", "特", "tè"],
    ["v", "维", "wéi"], ["w", "威", "wēi"], ["x", "克", "kè"], ["z", "兹", "zī"],
  ];

  function loadCustomMap() {
    try {
      const raw = localStorage.getItem(CUSTOM_NAMES_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (_) {
      return {};
    }
  }

  function saveCustomName(englishName, chineseName, pinyin) {
    const key = (englishName || "").trim().toLowerCase();
    if (!key) return;
    const map = loadCustomMap();
    if (chineseName && chineseName.trim()) {
      map[key] = { hanzi: chineseName.trim(), pinyin: (pinyin || "").trim() };
    } else {
      delete map[key];
    }
    try {
      localStorage.setItem(CUSTOM_NAMES_KEY, JSON.stringify(map));
    } catch (_) {}
  }

  function transliterateWord(word) {
    const clean = word.toLowerCase().replace(/[^a-z]/g, "");
    if (!clean) return { hanzi: "", pinyin: "" };
    if (dictionary[clean]) {
      return { hanzi: dictionary[clean][0], pinyin: dictionary[clean][1] };
    }

    let pos = 0;
    let hanzi = "";
    let pinyinParts = [];
    while (pos < clean.length && hanzi.length < 4) {
      let matched = false;
      for (const [pat, hz, py] of phoneticRules) {
        if (clean.startsWith(pat, pos)) {
          hanzi += hz;
          pinyinParts.push(py);
          pos += pat.length;
          matched = true;
          break;
        }
      }
      if (!matched) pos += 1;
    }

    const py = pinyinParts.join("");
    const formattedPy = py ? py.charAt(0).toUpperCase() + py.slice(1) : "";
    return { hanzi: hanzi || word, pinyin: formattedPy };
  }

  function resolveChineseName(rawName) {
    const trimmed = (rawName || "").trim();
    if (!trimmed) return { hanzi: "", pinyin: "", isCustom: false };

    // If student already typed Chinese characters directly, use as-is!
    if (/[\u4e00-\u9fff]/.test(trimmed)) {
      return { hanzi: trimmed, pinyin: "", isCustom: true };
    }

    const customMap = loadCustomMap();
    const customHit = customMap[trimmed.toLowerCase()];
    if (customHit && customHit.hanzi) {
      return { hanzi: customHit.hanzi, pinyin: customHit.pinyin || "", isCustom: true };
    }

    // Use first name for friendly classroom Chinese name (e.g., "Sofia R." -> "Sofia" -> "索菲亚")
    const firstWord = trimmed.split(/\s+/)[0].replace(/[^a-zA-Z]/g, "");
    const res = transliterateWord(firstWord || trimmed);
    return { hanzi: res.hanzi, pinyin: res.pinyin, isCustom: false };
  }

  return {
    resolveChineseName,
    saveCustomName,
  };
})();
