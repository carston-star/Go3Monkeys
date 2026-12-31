// Go3Monkeys Interactive Montessori Taiwan Geography Challenge
// Supports 4 progressive modes:
//   1. "shapes"    — K–2 Montessori Wooden Puzzle Map (6 colorful interlocking regions of Taiwan!)
//   2. "cities"    — Capital & 6 Special Municipalities (六都 + High-Speed Rail West Coast!)
//   3. "counties"  — All 13 Real Taiwan Counties (台湾十三县: Yilan, Hsinchu, Miaoli, Changhua, Nantou, Yunlin, Chiayi, Pingtung, Hualien, Taitung, Penghu, Kinmen, Lienchiang/Matsu!)
//   4. "landmarks" — Museums, National Parks & Cultural Wonders matched to their City/County!
// Works with BOTH Mouse Drag-and-Drop AND Touch/Tap-to-Place, 100% offline, with Ms. Lin Mandarin audio!

window.Go3TaiwanGeoQuiz = (function () {
  // Accurate stylized SVG polygons (viewBox 0 0 420 560) for Taiwan's real administrative divisions!
  // Coordinate system: Main Island spans x=[150..385], y=[24..534]; Offshore islands in top-left/west Strait boxes.
  const DIVISIONS = {
    // --- 6 SPECIAL MUNICIPALITIES (直辖市) + 3 PROVINCIAL CITIES (for clean map silhouette) ---
    // IMPORTANT: new_taipei MUST render BEFORE taipei & keelung because New Taipei surrounds Taipei!
    new_taipei: {
      id: "new_taipei", kind: "municipality", region: "north", color: "#f26b5e",
      en: "New Taipei City", hans: "新北市", hant: "新北市", pinyin: "Xīnběi Shì",
      lx: 356, ly: 96,
      path: "M 294,48 L 318,24 L 350,28 L 376,46 L 390,72 L 378,100 L 352,114 L 320,124 L 296,110 L 286,80 Z",
      factEn: "Surrounds Taipei City! Famous for Jiufen Old Street (九份), Tamsui (淡水), Yehliu Geopark & Wulai Falls.",
      factHans: "环绕台北市！著名景点有九份老街、淡水、野柳地质公园与乌来瀑布。",
      factHant: "環繞台北市！著名景點有九份老街、淡水、野柳地質公園與烏來瀑布。",
    },
    taipei: {
      id: "taipei", kind: "municipality", region: "north", color: "#e03c2f", capital: true,
      en: "Taipei (Capital)", hans: "台北市（首都）", hant: "台北市（首都）", pinyin: "Táiběi Shì",
      lx: 324, ly: 68,
      path: "M 308,48 L 338,46 L 344,68 L 336,88 L 312,88 L 304,68 Z",
      factEn: "★ Capital of Taiwan! Home to Taipei 101, National Palace Museum, Lungshan Temple & Shilin Night Market.",
      factHans: "★ 台湾首都！拥有台北101、故宫博物院、龙山寺与士林夜市。",
      factHant: "★ 台灣首都！擁有台北101、故宮博物院、龍山寺與士林夜市。",
    },
    keelung: {
      id: "keelung", kind: "city", region: "north", color: "#f97316",
      en: "Keelung", hans: "基隆市", hant: "基隆市", pinyin: "Jīlóng Shì",
      lx: 358, ly: 54,
      path: "M 345,42 L 368,46 L 368,64 L 348,64 Z",
      factEn: "Northern harbor city famous for Miaokou Night Market (庙口夜市).",
      factHans: "台湾北部著名港口城市，以庙口夜市闻名。",
      factHant: "台灣北部著名港口城市，以廟口夜市聞名。",
    },
    taoyuan: {
      id: "taoyuan", kind: "municipality", region: "northwest", color: "#f59e0b",
      en: "Taoyuan City", hans: "桃园市", hant: "桃園市", pinyin: "Táoyuán Shì",
      lx: 280, ly: 106,
      path: "M 262,80 L 288,82 L 296,110 L 320,122 L 308,144 L 278,136 L 254,108 Z",
      factEn: "Gateway to Taiwan — home to Taiwan Taoyuan International Airport (台湾桃园国际机场)!",
      factHans: "台湾的国际门户，台湾桃园国际机场所在地！",
      factHant: "台灣的國際門戶，台灣桃園國際機場所在地！",
    },
    hsinchu_county: {
      id: "hsinchu_county", kind: "county", region: "northwest", color: "#fb923c",
      en: "Hsinchu County", hans: "新竹县", hant: "新竹縣", pinyin: "Xīnzhú Xiàn",
      lx: 274, ly: 152,
      path: "M 244,116 L 254,108 L 278,136 L 308,144 L 296,176 L 266,172 L 238,144 Z",
      factEn: "Known for Hakka culture, Neiwan Old Street, and right beside Taiwan's 'Silicon Valley' (Hsinchu Science Park)!",
      factHans: "充满客家风情，紧邻有“台湾硅谷”之称的新竹科学园区！",
      factHant: "充滿客家風情，緊鄰有「台灣矽谷」之稱的新竹科學園區！",
    },
    miaoli: {
      id: "miaoli", kind: "county", region: "northwest", color: "#f97316",
      en: "Miaoli County", hans: "苗栗县", hant: "苗栗縣", pinyin: "Miáolì Xiàn",
      lx: 254, ly: 186,
      path: "M 228,150 L 238,144 L 266,172 L 296,176 L 286,208 L 246,206 L 218,184 Z",
      factEn: "Scenic hills known for Hakka wood-carving in Sanyi (三义), strawberry picking, and mountain railways!",
      factHans: "山城苗栗以三义木雕、大湖草莓与客家文化闻名！",
      factHant: "山城苗栗以三義木雕、大湖草莓與客家文化聞名！",
    },
    taichung: {
      id: "taichung", kind: "municipality", region: "central", color: "#eab308",
      en: "Taichung City", hans: "台中市", hant: "台中市", pinyin: "Táizhōng Shì",
      lx: 252, ly: 226,
      path: "M 218,184 L 246,206 L 286,208 L 314,224 L 300,248 L 252,248 L 210,236 L 204,210 Z",
      factEn: "Sunny hub of Central Taiwan! Birthplace of bubble tea (珍珠奶茶) and home to the National Taiwan Museum of Fine Arts.",
      factHans: "台湾中部阳光之城！珍珠奶茶发源地，也是国立台湾美术馆所在地。",
      factHant: "台灣中部陽光之城！珍珠奶茶發源地，也是國立台灣美術館所在地。",
    },
    changhua: {
      id: "changhua", kind: "county", region: "central", color: "#facc15",
      en: "Changhua County", hans: "彰化县", hant: "彰化縣", pinyin: "Zhānghuà Xiàn",
      lx: 204, ly: 266,
      path: "M 196,236 L 210,236 L 228,248 L 226,288 L 194,288 L 182,264 Z",
      factEn: "Rich agricultural plains famous for historic Lukang Old Street (鹿港老街) and Baguashan Giant Buddha!",
      factHans: "台湾重要农业大县，以历史悠久的鹿港老街与八卦山大佛闻名！",
      factHant: "台灣重要農業大縣，以歷史悠久的鹿港老街與八卦山大佛聞名！",
    },
    nantou: {
      id: "nantou", kind: "county", region: "central", color: "#ca8a04",
      en: "Nantou County", hans: "南投县", hant: "南投縣", pinyin: "Nántóu Xiàn",
      lx: 264, ly: 284,
      path: "M 228,248 L 300,248 L 298,314 L 252,324 L 226,288 Z",
      factEn: "Taiwan's ONLY landlocked county! Home to Sun Moon Lake (日月潭), Hehuanshan, and Oolong mountain tea.",
      factHans: "台湾唯一不靠海的内陆县！拥有日月潭、合欢山与高山乌龙茶。",
      factHant: "台灣唯一不靠海的內陸縣！擁有日月潭、合歡山與高山烏龍茶。",
    },
    yunlin: {
      id: "yunlin", kind: "county", region: "southwest", color: "#84cc16",
      en: "Yunlin County", hans: "云林县", hant: "雲林縣", pinyin: "Yúnlín Xiàn",
      lx: 202, ly: 312,
      path: "M 182,288 L 226,288 L 236,324 L 188,332 L 172,310 Z",
      factEn: "Taiwan's breadbasket — famous for glove puppetry (布袋戏), coffee in Gukeng, and Beigang Chaotian Temple!",
      factHans: "台湾农业重镇，以传统布袋戏、古坑咖啡与北港朝天宫闻名！",
      factHant: "台灣農業重鎮，以傳統布袋戲、古坑咖啡與北港朝天宮聞名！",
    },
    chiayi_county: {
      id: "chiayi_county", kind: "county", region: "southwest", color: "#4ade80",
      en: "Chiayi County", hans: "嘉义县", hant: "嘉義縣", pinyin: "Jiāyì Xiàn",
      lx: 222, ly: 350,
      path: "M 176,332 L 236,324 L 266,332 L 258,368 L 194,368 L 172,350 Z",
      factEn: "Gateway to Alishan (阿里山) forest railway, cloud-sea sunrises, and the Tropic of Cancer (北回归线)!",
      factHans: "通往阿里山森林小火车与云海日出的门户，北回归线横越此地！",
      factHant: "通往阿里山森林小火車與雲海日出的門戶，北回歸線橫越此地！",
    },
    tainan: {
      id: "tainan", kind: "municipality", region: "southwest", color: "#22c55e",
      en: "Tainan City", hans: "台南市", hant: "台南市", pinyin: "Táinán Shì",
      lx: 196, ly: 394,
      path: "M 172,368 L 232,368 L 228,418 L 178,424 L 164,394 Z",
      factEn: "Taiwan's historic old capital & food paradise! Home to Chimei Museum (奇美博物馆) & Taijiang National Park.",
      factHans: "台湾历史古都与美食天堂！拥有奇美博物馆与台江国家公园。",
      factHant: "台灣歷史古都與美食天堂！擁有奇美博物館與台江國家公園。",
    },
    kaohsiung: {
      id: "kaohsiung", kind: "municipality", region: "southwest", color: "#16a34a",
      en: "Kaohsiung City", hans: "高雄市", hant: "高雄市", pinyin: "Gāoxióng Shì",
      lx: 226, ly: 432,
      path: "M 232,368 L 264,368 L 268,418 L 238,466 L 204,462 L 182,424 L 228,418 Z",
      factEn: "Major southern harbor city! Home to Love River (爱河), Cijin Island, Science & Tech Museum, and HSR southern hub.",
      factHans: "南台湾最大港都！拥有爱河、旗津、科学工艺博物馆与高铁终点站。",
      factHant: "南台灣最大港都！擁有愛河、旗津、科學工藝博物館與高鐵終點站。",
    },
    pingtung: {
      id: "pingtung", kind: "county", region: "southwest", color: "#15803d",
      en: "Pingtung County", hans: "屏东县", hant: "屏東縣", pinyin: "Píngdōng Xiàn",
      lx: 244, ly: 492,
      path: "M 212,462 L 244,462 L 266,474 L 268,530 L 248,534 L 232,504 Z",
      factEn: "Tropical southern tip of Taiwan! Famous for Kenting National Park (垦丁), coral beaches, and sweet mangoes!",
      factHans: "台湾最南端热带县！以垦丁国家公园、珊瑚海滩与爱文芒果闻名！",
      factHant: "台灣最南端熱帶縣！以墾丁國家公園、珊瑚海灘與愛文芒果聞名！",
    },
    yilan: {
      id: "yilan", kind: "county", region: "east", color: "#38bdf8",
      en: "Yilan County", hans: "宜兰县", hant: "宜蘭縣", pinyin: "Yílán Xiàn",
      lx: 344, ly: 146,
      path: "M 320,122 L 352,108 L 374,116 L 366,178 L 324,186 L 308,144 Z",
      factEn: "Lush northeast plains & Pacific coast — famous for Wanglongpi (望龙埤), hot springs, and scallion pancakes!",
      factHans: "风景秀丽的东北角平原！以望龙埤、礁溪温泉与三星葱油饼闻名。",
      factHant: "風景秀麗的東北角平原！以望龍埤、礁溪溫泉與三星蔥油餅聞名。",
    },
    hualien: {
      id: "hualien", kind: "county", region: "east", color: "#2563eb",
      en: "Hualien County", hans: "花莲县", hant: "花蓮縣", pinyin: "Huālián Xiàn",
      lx: 326, ly: 256,
      path: "M 308,186 L 366,178 L 352,254 L 332,334 L 298,324 L 300,248 L 314,224 Z",
      factEn: "Taiwan's largest county by area! Dramatic Pacific cliffs, Taroko Marble Gorge (太鲁阁), and Tzu Chi headquarters.",
      factHans: "台湾面积最大的县！拥有太鲁阁峡谷、太平洋海岸与花莲慈济。",
      factHant: "台灣面積最大的縣！擁有太魯閣峽谷、太平洋海岸與花蓮慈濟。",
    },
    taitung: {
      id: "taitung", kind: "county", region: "east", color: "#1d4ed8",
      en: "Taitung County", hans: "台东县", hant: "台東縣", pinyin: "Táidōng Xiàn",
      lx: 292, ly: 404,
      path: "M 268,332 L 332,334 L 318,408 L 284,474 L 266,474 L 264,418 Z",
      factEn: "Unspoiled southeast coast known for golden rice fields (Chishang 池上), hot air balloons, and indigenous culture!",
      factHans: "纯净的东南海岸，以池上金黄稻田、热气球嘉年华与原住民文化闻名！",
      factHant: "純淨的東南海岸，以池上金黃稻田、熱氣球嘉年華與原住民文化聞名！",
    },
    // --- OFFSHORE ISLAND COUNTIES (离岛三县) ---
    penghu: {
      id: "penghu", kind: "county", region: "islands", color: "#8b5cf6",
      en: "Penghu County", hans: "澎湖县", hant: "澎湖縣", pinyin: "Pénghú Xiàn",
      lx: 102, ly: 356,
      path: "M 88,334 L 112,332 L 116,356 L 106,374 L 90,368 L 84,348 Z",
      factEn: "90-island archipelago in the Taiwan Strait! Famous for Columnar Basalt (柱状玄武岩), Penghu Great Bridge & fireworks!",
      factHans: "台湾海峡中的90座岛屿群！以柱状玄武岩、澎湖跨海大桥与花火节闻名！",
      factHant: "台灣海峽中的90座島嶼群！以柱狀玄武岩、澎湖跨海大橋與花火節聞名！",
    },
    kinmen: {
      id: "kinmen", kind: "county", region: "islands", color: "#a855f7",
      en: "Kinmen County", hans: "金门县", hant: "金門縣", pinyin: "Jīnmén Xiàn",
      lx: 74, ly: 174,
      path: "M 48,162 L 88,158 L 96,178 L 76,188 L 52,184 Z",
      factEn: "Historic island county near Xiamen known for Wind Lion Gods (风狮爷), traditional red-brick architecture, and sorghum liquor!",
      factHans: "以传统闽南古厝、风狮爷与历史战地文化闻名的离岛县！",
      factHant: "以傳統閩南古厝、風獅爺與歷史戰地文化聞名的離島縣！",
    },
    lienchiang: {
      id: "lienchiang", kind: "county", region: "islands", color: "#7c3aed",
      en: "Lienchiang (Matsu)", hans: "连江县（马祖）", hant: "連江縣（馬祖）", pinyin: "Liánjiāng Xiàn (Mǎzǔ)",
      lx: 74, ly: 86,
      path: "M 54,72 L 90,70 L 94,94 L 58,96 Z",
      factEn: "Northern offshore islands famous for glowing bioluminescent 'Blue Tears' (蓝眼泪) ocean waves in spring!",
      factHans: "台湾最北端的离岛县（马祖），春夏之际以梦幻的“蓝眼泪”奇观闻名！",
      factHant: "台灣最北端的離島縣（馬祖），春夏之際以夢幻的「藍眼淚」奇觀聞名！",
    },
  };

  // Mode 1: 6 Colorful Montessori Wooden Puzzle Regions (K-2 Beginners!)
  const SHAPE_REGIONS = [
    {
      id: "north",
      color: "#e03c2f",
      members: ["new_taipei", "taipei", "keelung"],
      en: "Northern Taiwan (Taipei ★)",
      hans: "北部（台北首都圈）",
      hant: "北部（台北首都圈）",
      pinyin: "Běibù · Táiběi",
      lx: 336, ly: 76,
      factEn: "Home to Taiwan's capital Taipei (★), Taipei 101, Shilin Night Market, Jiufen & Yehliu Geopark!",
      factHans: "台湾首都台北所在地！有台北101、士林夜市、九份老街与野柳！",
      factHant: "台灣首都台北所在地！有台北101、士林夜市、九份老街與野柳！",
    },
    {
      id: "northwest",
      color: "#f59e0b",
      members: ["taoyuan", "hsinchu_county", "miaoli"],
      en: "Northwest (Taoyuan · Hsinchu · Miaoli)",
      hans: "桃竹苗（机场与科技城）",
      hant: "桃竹苗（機場與科技城）",
      pinyin: "Táo · Zhú · Miáo",
      lx: 266, ly: 148,
      factEn: "Where international flights land at Taoyuan Airport — plus Hsinchu's tech hub & Miaoli's Hakka hills!",
      factHans: "国际航班降落的桃园机场、新竹科技园区与苗栗客家山城都在这里！",
      factHant: "國際航班降落的桃園機場、新竹科技園區與苗栗客家山城都在這裡！",
    },
    {
      id: "central",
      color: "#eab308",
      members: ["taichung", "changhua", "nantou"],
      en: "Central Taiwan (Taichung · Nantou)",
      hans: "中部（台中与日月潭）",
      hant: "中部（台中與日月潭）",
      pinyin: "Zhōngbù · Táizhōng",
      lx: 248, ly: 264,
      factEn: "Sunny Taichung (birthplace of bubble tea!) and mountainous Nantou (Sun Moon Lake, Taiwan's only landlocked county)!",
      factHans: "珍珠奶茶故乡台中、鹿港古镇与山中的日月潭都在台湾中部！",
      factHant: "珍珠奶茶故鄉台中、鹿港古鎮與山中的日月潭都在台灣中部！",
    },
    {
      id: "southwest",
      color: "#22c55e",
      members: ["yunlin", "chiayi_county", "tainan", "kaohsiung", "pingtung"],
      en: "Southwest & South (Tainan · Kaohsiung)",
      hans: "南部（台南与高雄）",
      hant: "南部（台南與高雄）",
      pinyin: "Nánbù · Táinán · Gāoxióng",
      lx: 214, ly: 406,
      factEn: "Warm sunny south! Historic Tainan (Chimei Museum), bustling Kaohsiung Harbor (Love River), Alishan & tropical Kenting!",
      factHans: "温暖热情的南台湾！古都台南、港都高雄爱河、阿里山与热带垦丁！",
      factHant: "溫暖熱情的南台灣！古都台南、港都高雄愛河、阿里山與熱帶墾丁！",
    },
    {
      id: "east",
      color: "#2563eb",
      members: ["yilan", "hualien", "taitung"],
      en: "East Coast (Yilan · Hualien · Taitung)",
      hans: "东部海岸（宜兰·花莲·台东）",
      hant: "東部海岸（宜蘭·花蓮·台東）",
      pinyin: "Dōngbù · Yí · Huā · Dōng",
      lx: 320, ly: 280,
      factEn: "Breathtaking Pacific coastline backed by towering mountains — Yilan hot springs, Hualien's Taroko Gorge & Taitung!",
      factHans: "面朝太平洋的绝美东海岸：宜兰温泉、花莲太鲁阁峡谷与台东纵谷！",
      factHant: "面朝太平洋的絕美東海岸：宜蘭溫泉、花蓮太魯閣峽谷與台東縱谷！",
    },
    {
      id: "islands",
      color: "#8b5cf6",
      members: ["penghu", "kinmen", "lienchiang"],
      en: "Offshore Islands (Penghu · Kinmen · Matsu)",
      hans: "离岛群（澎湖·金门·马祖）",
      hant: "離島群（澎湖·金門·馬祖）",
      pinyin: "Lídǎo · Pénghú",
      lx: 88, ly: 240,
      factEn: "Scenic Taiwan Strait islands: Penghu's volcanic basalt & bridge, Kinmen's Wind Lions, and Matsu's glowing Blue Tears!",
      factHans: "台湾海峡上的美丽离岛：澎湖玄武岩、金门风狮爷与马祖蓝眼泪！",
      factHant: "台灣海峽上的美麗離島：澎湖玄武岩、金門風獅爺與馬祖藍眼淚！",
    },
  ];

  // Mode 4: Famous Museums, Landmarks & Wonders matched onto their exact City/County!
  const LANDMARK_CHALLENGES = [
    {
      id: "lm-npm", targetId: "taipei", icon: "🏺",
      en: "National Palace Museum", hans: "国立故宫博物院", hant: "國立故宮博物院", pinyin: "Gùgōng Bówùyuàn",
      hintEn: "In Taiwan's northern capital city!", hintHans: "在台湾北部的首都！", hintHant: "在台灣北部的首都！",
      factEn: "Located in Taipei! Houses one of the world's finest collections of imperial Chinese art & the Jadeite Cabbage.",
      factHans: "位于台北市！珍藏翠玉白菜等世界级中华艺术瑰宝。",
      factHant: "位於台北市！珍藏翠玉白菜等世界級中華藝術瑰寶。",
    },
    {
      id: "lm-jiufen", targetId: "new_taipei", icon: "🏮",
      en: "Jiufen & Yehliu Geopark", hans: "九份老街与野柳", hant: "九份老街與野柳", pinyin: "Jiǔfèn · Yěliǔ",
      hintEn: "Surrounds Taipei along the rugged north coast!", hintHans: "环绕台北市的北海岸地区！", hintHant: "環繞台北市的北海岸地區！",
      factEn: "Located in New Taipei City — historic mountain teahouses in Jiufen and wave-sculpted rocks at Yehliu!",
      factHans: "位于新北市！有山城九份老街与海蚀奇岩野柳地质公园。",
      factHant: "位於新北市！有山城九份老街與海蝕奇岩野柳地質公園。",
    },
    {
      id: "lm-airport", targetId: "taoyuan", icon: "✈️",
      en: "Taoyuan International Airport", hans: "台湾桃园国际机场", hant: "台灣桃園國際機場", pinyin: "Táoyuán Jīchǎng",
      hintEn: "Just southwest of Taipei on the northwest coast!", hintHans: "在台北西南方的西北部！", hintHant: "在台北西南方的西北部！",
      factEn: "Located in Taoyuan City — Taiwan's main international aviation hub connected to Taipei by Airport MRT!",
      factHans: "位于桃园市！搭机场捷运可快速直达台北车站。",
      factHant: "位於桃園市！搭機場捷運可快速直達台北車站。",
    },
    {
      id: "lm-ntmofa", targetId: "taichung", icon: "🎨",
      en: "National Museum of Fine Arts & Boba", hans: "国立台湾美术馆（珍珠奶茶故乡）", hant: "國立台灣美術館（珍珠奶茶故鄉）", pinyin: "Táiwān Měishùguǎn",
      hintEn: "Major sunny city in Central Taiwan!", hintHans: "台湾中部的阳光大城市！", hintHant: "台灣中部的陽光大城市！",
      factEn: "Located in Taichung City — renowned for art museums, great weather, and inventing bubble tea!",
      factHans: "位于台中市！以美术馆、宜人气候与珍珠奶茶发源地闻名。",
      factHant: "位於台中市！以美術館、宜人氣候與珍珠奶茶發源地聞名。",
    },
    {
      id: "lm-sml", targetId: "nantou", icon: "🌅",
      en: "Sun Moon Lake", hans: "日月潭", hant: "日月潭", pinyin: "Rìyuètán",
      hintEn: "In Taiwan's ONLY landlocked central mountain county!", hintHans: "在台湾唯一不靠海的中部山区县！", hintHant: "在台灣唯一不靠海的中部山區縣！",
      factEn: "Located in Nantou County — Taiwan's largest alpine lake, surrounded by lush mountains and bike paths!",
      factHans: "位于南投县！台湾最大的高山湖泊，环湖单车道享誉国际。",
      factHant: "位於南投縣！台灣最大的高山湖泊，環湖單車道享譽國際。",
    },
    {
      id: "lm-chimei", targetId: "tainan", icon: "🎻",
      en: "Chimei Museum", hans: "奇美博物馆", hant: "奇美博物館", pinyin: "Qíměi Bówùyuàn",
      hintEn: "In Taiwan's historic southern old capital!", hintHans: "在台湾南部历史悠久的古都！", hintHant: "在台灣南部歷史悠久的古都！",
      factEn: "Located in Tainan City — famous for European art, rare violins, natural history, and Tainan's unbeatable street food!",
      factHans: "位于台南市！以西洋艺术、世界名琴收藏与古都小吃闻名。",
      factHant: "位於台南市！以西洋藝術、世界名琴收藏與古都小吃聞名。",
    },
    {
      id: "lm-kaohsiung", targetId: "kaohsiung", icon: "🔬",
      en: "Love River & Science Museum", hans: "爱河与科学工艺博物馆", hant: "愛河與科學工藝博物館", pinyin: "Àihé · Kēgōngguǎn",
      hintEn: "Major southern harbor city on the southwest coast!", hintHans: "南台湾最大的海港城市！", hintHant: "南台灣最大的海港城市！",
      factEn: "Located in Kaohsiung City — home to Love River boats, Cijin Tunnel, Dream Mall & the National Science & Tech Museum!",
      factHans: "位于高雄市！有爱河游船、旗津隧道与国立科学工艺博物馆。",
      factHant: "位於高雄市！有愛河遊船、旗津隧道與國立科學工藝博物館。",
    },
    {
      id: "lm-taroko", targetId: "hualien", icon: "⛰️",
      en: "Taroko Gorge & Tzu Chi", hans: "太鲁阁峡谷与慈济", hant: "太魯閣峽谷與慈濟", pinyin: "Tàilǔgé · Cíjì",
      hintEn: "Taiwan's largest county along the central East Coast!", hintHans: "东海岸面积最大的县！", hintHant: "東海岸面積最大的縣！",
      factEn: "Located in Hualien County — world-famous marble canyon and the global headquarters of Tzu Chi Foundation!",
      factHans: "位于花莲县！以壮丽的大理石峡谷与慈济基金会总部闻名。",
      factHant: "位於花蓮縣！以壯麗的大理石峽谷與慈濟基金會總部聞名。",
    },
    {
      id: "lm-penghu", targetId: "penghu", icon: "🌋",
      en: "Columnar Basalt & Great Bridge", hans: "柱状玄武岩与跨海大桥", hant: "柱狀玄武岩與跨海大橋", pinyin: "Xuánwǔyán · Kuàhǎi Dàqiáo",
      hintEn: "Offshore island county in the Taiwan Strait!", hintHans: "台湾海峡中的离岛县！", hintHant: "台灣海峽中的離島縣！",
      factEn: "Located in Penghu County — ancient volcanic basalt cliffs, Penghu Great Bridge & summer fireworks!",
      factHans: "位于澎湖县！拥有壮观的柱状玄武岩与澎湖跨海大桥。",
      factHant: "位於澎湖縣！擁有壯觀的柱狀玄武岩與澎湖跨海大橋。",
    },
  ];

  // High-Speed Rail (高铁) West Coast Corridor dots for visual educational context in Cities mode
  const HSR_PATH = "M 326,68 L 284,104 L 256,140 L 236,226 L 204,344 L 194,394 L 214,442";

  const MUNICIPALITY_IDS = ["taipei", "new_taipei", "taoyuan", "taichung", "tainan", "kaohsiung"];
  const COUNTY_13_IDS = [
    "yilan", "hsinchu_county", "miaoli", "changhua", "nantou", "yunlin",
    "chiayi_county", "pingtung", "hualien", "taitung", "penghu", "kinmen", "lienchiang",
  ];

  // Internal runtime state
  let mode = "shapes"; // "shapes" | "cities" | "counties" | "landmarks"
  let studyExploreMode = false;
  let placedSet = new Set();
  let firstTryClean = new Set();
  let missedSet = new Set();
  let selectedPieceId = null;
  let hintedTargetId = null;
  let pieceOrder = [];
  let hostCallbacks = { speak: () => {}, isPureChinese: () => false, scriptText: (s) => s };

  function shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function getActiveItems() {
    if (mode === "shapes") {
      return SHAPE_REGIONS.map((r) => ({
        pieceId: r.id,
        targetId: r.id,
        color: r.color,
        icon: r.id === "north" ? "★" : "🧩",
        en: r.en,
        hans: r.hans,
        hant: r.hant,
        pinyin: r.pinyin,
        factEn: r.factEn,
        factHans: r.factHans,
        factHant: r.factHant,
        members: r.members,
      }));
    }
    if (mode === "cities") {
      return MUNICIPALITY_IDS.map((id) => {
        const d = DIVISIONS[id];
        return {
          pieceId: d.id,
          targetId: d.id,
          color: d.color,
          icon: d.capital ? "★" : "🏙️",
          en: d.en,
          hans: d.hans,
          hant: d.hant,
          pinyin: d.pinyin,
          factEn: d.factEn,
          factHans: d.factHans,
          factHant: d.factHant,
        };
      });
    }
    if (mode === "counties") {
      return COUNTY_13_IDS.map((id) => {
        const d = DIVISIONS[id];
        return {
          pieceId: d.id,
          targetId: d.id,
          color: d.color,
          icon: "📍",
          en: d.en,
          hans: d.hans,
          hant: d.hant,
          pinyin: d.pinyin,
          factEn: d.factEn,
          factHans: d.factHans,
          factHant: d.factHant,
        };
      });
    }
    // landmarks
    return LANDMARK_CHALLENGES.map((lm) => ({
      pieceId: lm.id,
      targetId: lm.targetId,
      color: (DIVISIONS[lm.targetId] && DIVISIONS[lm.targetId].color) || "#2563eb",
      icon: lm.icon,
      en: lm.en,
      hans: lm.hans,
      hant: lm.hant,
      pinyin: lm.pinyin,
      hintEn: lm.hintEn,
      hintHans: lm.hintHans,
      hintHant: lm.hintHant,
      factEn: lm.factEn,
      factHans: lm.factHans,
      factHant: lm.factHant,
    }));
  }

  function resetRound(newMode) {
    if (newMode) mode = newMode;
    placedSet = new Set();
    firstTryClean = new Set();
    missedSet = new Set();
    selectedPieceId = null;
    hintedTargetId = null;
    pieceOrder = shuffle(getActiveItems().map((it) => it.pieceId));
    render();
    setFeedbackDefault();
  }

  function setFeedback(text, tone = "info", showInlineHintBtn = false) {
    const el = document.getElementById("twgeo-feedback");
    if (!el) return;
    el.className = `twgeo-feedback tone-${tone}`;
    el.innerHTML = "";
    const span = document.createElement("span");
    span.textContent = text;
    el.appendChild(span);

    if (showInlineHintBtn && !studyExploreMode) {
      const pureZh = hostCallbacks.isPureChinese();
      const s = hostCallbacks.scriptText;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "twgeo-inline-hint-btn";
      btn.textContent = pureZh ? s("💡 显示提示", "💡 顯示提示") : "💡 Show Hint";
      btn.addEventListener("click", () => showHint());
      el.appendChild(btn);
    }
  }

  function setFeedbackDefault() {
    const pureZh = hostCallbacks.isPureChinese();
    const s = hostCallbacks.scriptText;
    if (studyExploreMode) {
      setFeedback(
        pureZh
          ? s("👀 自由探索模式：点击台湾地图上任意县市，听林老师读中文并看小百科！", "👀 自由探索模式：點擊台灣地圖上任意縣市，聽林老師讀中文並看小百科！")
          : "👀 Study Mode: Tap any city or county on Taiwan to hear Ms. Lin pronounce it and read its fact!",
        "info"
      );
      return;
    }
    if (mode === "shapes") {
      setFeedback(
        pureZh
          ? s("🌱 蒙特梭利拼图：拖动（或先点选再点地图）彩色板块，把台湾拼完整！", "🌱 蒙特梭利拼圖：拖曳（或先點選再點地圖）彩色板塊，把台灣拼完整！")
          : "🌱 Montessori Shape Puzzle: Drag (or tap a piece, then tap the map) to snap all 6 colorful regions of Taiwan into place!",
        "info"
      );
    } else if (mode === "cities") {
      setFeedback(
        pureZh
          ? s("🏙️ 首都与六都：把台北（首都）和其他五大直辖市拖到或点选到正确位置！", "🏙️ 首都與六都：把台北（首都）和其他五大直轄市拖到或點選到正確位置！")
          : "🏙️ Capital & 6 Major Cities: Drag (or tap) Taipei ★ and Taiwan's 5 other major municipalities onto the map!",
        "info"
      );
    } else if (mode === "counties") {
      setFeedback(
        pureZh
          ? s("🗺️ 台湾十三县挑战：把全部13个县（含澎湖、金门、马祖）放回正确位置！", "🗺️ 台灣十三縣挑戰：把全部13個縣（含澎湖、金門、馬祖）放回正確位置！")
          : "🗺️ All 13 Counties Challenge: Place all 13 Taiwan counties (including Penghu, Kinmen & Matsu) onto their exact spots!",
        "info"
      );
    } else {
      setFeedback(
        pureZh
          ? s("🏛️ 博物馆与名胜配对：把故宫、日月潭、奇美博物馆等名胜放到对应的县市！", "🏛️ 博物館與名勝配對：把故宮、日月潭、奇美博物館等名勝放到對應的縣市！")
          : "🏛️ Museums & Landmarks: Match famous Taiwan museums, parks & wonders to the city or county where they belong!",
        "info"
      );
    }
  }

  function buildMiniShapeSvg(regionObj) {
    // Render a miniature Montessori wooden cutout icon showing the exact silhouette of the region!
    const paths = (regionObj.members || [])
      .map((mid) => DIVISIONS[mid])
      .filter(Boolean)
      .map((d) => `<path d="${d.path}" fill="${regionObj.color}" stroke="#ffffff" stroke-width="4" stroke-linejoin="round" />`)
      .join("");
    return `<svg class="twgeo-mini-shape" viewBox="36 18 360 526" aria-hidden="true">${paths}</svg>`;
  }

  function handleDropOrTapTarget(targetId) {
    const pureZh = hostCallbacks.isPureChinese();
    const s = hostCallbacks.scriptText;

    // Study / Explore Mode: click any division to hear & learn it!
    if (studyExploreMode) {
      const div = DIVISIONS[targetId];
      if (!div) return;
      const zh = s(div.hans, div.hant);
      const fact = pureZh ? s(div.factHans, div.factHant) : div.factEn;
      setFeedback(
        pureZh ? `🔊 ${zh} (${div.pinyin}) — ${fact}` : `🔊 ${div.en} · ${zh} (${div.pinyin}) — ${fact}`,
        "good"
      );
      hostCallbacks.speak(zh.replace(/（.*?）/g, ""), true, "mslin");
      return;
    }

    const items = getActiveItems();
    const activeTargetIds = new Set(items.map((it) => it.targetId));

    // In shapes mode, map any clicked division ID up to its parent region ID!
    let resolvedTarget = targetId;
    if (mode === "shapes" && DIVISIONS[targetId]) {
      resolvedTarget = DIVISIONS[targetId].region;
    }

    if (!activeTargetIds.has(resolvedTarget)) return;

    if (!selectedPieceId) {
      setFeedback(
        pureZh
          ? s("👆 请先在右侧选择（或拖动）一张卡片，再点击地图上的位置！", "👆 請先在右側選擇（或拖曳）一張卡片，再點擊地圖上的位置！")
          : "👆 First tap (or drag) a piece from the tray, then tap where it belongs on Taiwan!",
        "info"
      );
      return;
    }

    const piece = items.find((it) => it.pieceId === selectedPieceId);
    if (!piece || placedSet.has(piece.pieceId)) return;

    if (piece.targetId === resolvedTarget) {
      placedSet.add(piece.pieceId);
      if (!missedSet.has(piece.pieceId)) firstTryClean.add(piece.pieceId);
      selectedPieceId = null;
      hintedTargetId = null;

      const zh = s(piece.hans, piece.hant);
      const fact = pureZh ? s(piece.factHans, piece.factHant) : piece.factEn;
      const allDone = placedSet.size >= items.length;

      if (allDone) {
        const score = firstTryClean.size;
        const pct = Math.round((score / items.length) * 100);
        setFeedback(
          pureZh
            ? s(`🎉 太棒了！全部完成（一次答对 ${score}/${items.length} · ${pct}%）！${pct === 100 ? "⭐ 完美金星！" : ""}`, `🎉 太棒了！全部完成（一次答對 ${score}/${items.length} · ${pct}%）！${pct === 100 ? "⭐ 完美金星！" : ""}`)
            : `🎉 COMPLETE! ${score}/${items.length} placed on the first try (${pct}%)! ${pct === 100 ? "⭐ GOLD STAR GEOGRAPHER!" : "Play again anytime for a 100% Gold Star!"}`,
          "win"
        );
        hostCallbacks.speak(s("太棒了！你完成了台湾地图挑战！", "太棒了！你完成了台灣地圖挑戰！"), true, "mslin");
      } else {
        setFeedback(
          pureZh ? `✅ ${zh} (${piece.pinyin}) — ${fact}` : `✅ ${piece.en} · ${zh} (${piece.pinyin}) — ${fact}`,
          "good"
        );
        hostCallbacks.speak(zh.replace(/（.*?）/g, ""), true, "mslin");
      }
      render();
    } else {
      missedSet.add(piece.pieceId);
      const svgEl = document.getElementById("twgeo-svg-map");
      if (svgEl) {
        svgEl.classList.remove("twgeo-shake");
        void svgEl.offsetWidth;
        svgEl.classList.add("twgeo-shake");
      }
      const hintTxt = piece.hintEn
        ? (pureZh ? s(piece.hintHans, piece.hintHant) : piece.hintEn)
        : (pureZh ? s("再试一次，或点击右侧提示按钮！", "再試一次，或點擊右側提示按鈕！") : "Try another spot — or click Show Hint for a glow clue!");
      setFeedback(
        pureZh ? `🤔 差点儿就对了！${hintTxt}` : `🤔 Not quite there! ${hintTxt}`,
        "retry",
        true
      );
      hostCallbacks.speak(s("差点儿就对了，再试一次！", "差點兒就對了，再試一次！"), true, "mslin");
    }
  }

  function render() {
    const svgEl = document.getElementById("twgeo-svg-map");
    const trayEl = document.getElementById("twgeo-tray");
    const progEl = document.getElementById("twgeo-progress-pill");
    const studyBtn = document.getElementById("twgeo-study-btn");
    const hintBtn = document.getElementById("twgeo-hint-btn");
    if (!svgEl || !trayEl) return;

    const pureZh = hostCallbacks.isPureChinese();
    const s = hostCallbacks.scriptText;
    const items = getActiveItems();
    const itemByTarget = {};
    items.forEach((it) => { itemByTarget[it.targetId] = it; });

    // Update Mode Pill Active States
    document.querySelectorAll("#twgeo-mode-pills [data-geo-mode]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.geoMode === mode);
    });

    if (studyBtn) {
      studyBtn.classList.toggle("active", studyExploreMode);
      studyBtn.textContent = studyExploreMode
        ? (pureZh ? s("🧩 返回测验模式", "🧩 返回測驗模式") : "🧩 Back to Challenge")
        : (pureZh ? s("👀 先自由学习地图", "👀 先自由學習地圖") : "👀 Study Map First");
    }
    if (hintBtn) hintBtn.disabled = studyExploreMode || placedSet.size >= items.length;

    if (progEl) {
      progEl.textContent = studyExploreMode
        ? (pureZh ? s("👀 自由探索中", "👀 自由探索中") : "👀 Exploring Taiwan")
        : (pureZh
            ? `${placedSet.size} / ${items.length} ${s("已完成", "已完成")}`
            : `${placedSet.size} / ${items.length} placed`);
    }

    // --- BUILD SVG MAP OF TAIWAN ---
    const oceanLabel = pureZh ? s("台湾海峡", "台灣海峽") : "Taiwan Strait";
    const pacificLabel = pureZh ? s("太平洋", "太平洋") : "Pacific Ocean";
    const matsuPlaced = placedSet.has("lienchiang") || (mode === "shapes" && placedSet.has("islands"));
    const kinmenPlaced = placedSet.has("kinmen") || (mode === "shapes" && placedSet.has("islands"));
    const showInsetNames = studyExploreMode || mode === "cities" || mode === "landmarks";
    const matsuBoxLabel = showInsetNames || matsuPlaced
      ? (pureZh ? s("连江·马祖", "連江·馬祖") : "Matsu")
      : (pureZh ? s("北方离岛", "北方離島") : "North Island");
    const kinmenBoxLabel = showInsetNames || kinmenPlaced
      ? (pureZh ? s("金门", "金門") : "Kinmen")
      : (pureZh ? s("西方离岛", "西方離島") : "West Island");
    const hsrLegend = pureZh ? s("高铁西岸线", "高鐵西岸線") : "HSR Corridor";

    let svgMarkup = `
      <defs>
        <linearGradient id="twOceanGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#d8eefc" />
          <stop offset="100%" stop-color="#b8ddf6" />
        </linearGradient>
      </defs>
      <rect x="0" y="0" width="420" height="560" rx="18" fill="url(#twOceanGrad)" />
      <!-- Inset frames for Matsu (Lienchiang) & Kinmen offshore counties (full drop/tap zones!) -->
      <rect class="twgeo-inset-zone" data-inset-target="lienchiang" x="30" y="44" width="88" height="68" rx="10" fill="rgba(255,255,255,0.48)" stroke="#6fa3d4" stroke-dasharray="4 3" stroke-width="1.5" />
      <text x="74" y="61" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1e4b82" pointer-events="none">${escapeHtml(matsuBoxLabel)}</text>
      <rect class="twgeo-inset-zone" data-inset-target="kinmen" x="30" y="134" width="88" height="68" rx="10" fill="rgba(255,255,255,0.48)" stroke="#6fa3d4" stroke-dasharray="4 3" stroke-width="1.5" />
      <text x="74" y="151" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1e4b82" pointer-events="none">${escapeHtml(kinmenBoxLabel)}</text>
      <!-- Generous invisible drop/tap zone around Penghu so small island is effortless to drag onto! -->
      <rect class="twgeo-inset-zone" data-inset-target="penghu" x="72" y="320" width="60" height="68" rx="12" fill="rgba(255,255,255,0.01)" stroke="none" />
      <!-- Ocean Labels & Compass -->
      <text x="78" y="274" text-anchor="middle" font-size="11" font-weight="700" fill="#467aa8" opacity="0.85" pointer-events="none">${escapeHtml(oceanLabel)}</text>
      <text x="372" y="440" text-anchor="middle" font-size="11" font-weight="700" fill="#467aa8" opacity="0.85" pointer-events="none">${escapeHtml(pacificLabel)}</text>
      <g transform="translate(384, 520)" opacity="0.72">
        <circle cx="0" cy="0" r="16" fill="#ffffff" stroke="#467aa8" stroke-width="1.4" />
        <text x="0" y="-4" text-anchor="middle" font-size="10" font-weight="900" fill="#c8231c">N</text>
        <path d="M 0,-1 L -4,9 L 0,6 L 4,9 Z" fill="#154285" />
      </g>
    `;

    // Render every division polygon
    Object.values(DIVISIONS).forEach((div) => {
      const targetKey = mode === "shapes" ? div.region : div.id;
      const item = itemByTarget[targetKey];
      const isTargetable = Boolean(item);
      const isPlaced = isTargetable && placedSet.has(item.pieceId);
      const isHinted = isTargetable && hintedTargetId === targetKey && !isPlaced;

      let fill = "#e5edf5"; // background non-target division
      let stroke = "#9cb4cf";
      let strokeWidth = "1.4";
      let cls = "twgeo-poly";

      if (studyExploreMode) {
        fill = div.color;
        stroke = "#ffffff";
        strokeWidth = "1.8";
        cls += " is-study";
      } else if (isPlaced) {
        fill = mode === "shapes" ? item.color : div.color;
        stroke = "#ffffff";
        strokeWidth = "2";
        cls += " is-placed";
      } else if (isTargetable) {
        fill = mode === "shapes" ? "#fffaf0" : "#ffffff";
        stroke = isHinted ? "#f59e0b" : "#3a6ea5";
        strokeWidth = isHinted ? "3.2" : "1.8";
        cls += " is-target";
        if (isHinted) cls += " is-hinted";
        if (selectedPieceId) cls += " is-awaiting";
      }

      svgMarkup += `<path class="${cls}" data-target-id="${escapeHtml(div.id)}" d="${div.path}" fill="${fill}" stroke="${stroke}" stroke-width="${strokeWidth}" stroke-linejoin="round" />`;
    });

    // Subtle High-Speed Rail corridor line in Cities mode!
    if (mode === "cities" && !studyExploreMode) {
      svgMarkup += `
        <path d="${HSR_PATH}" fill="none" stroke="#ff6b35" stroke-width="2.5" stroke-dasharray="5 4" opacity="0.72" pointer-events="none" />
        <text x="92" y="458" text-anchor="middle" font-size="9.5" font-weight="800" fill="#c2410c" pointer-events="none">🚄 ${escapeHtml(hsrLegend)}</text>
      `;
    }

    // Capital Star Marker on Taipei!
    svgMarkup += `<text x="324" y="72" text-anchor="middle" font-size="13" font-weight="900" fill="#ffe066" stroke="#7c1d15" stroke-width="0.6" pointer-events="none">★</text>`;

    // Unmistakable pulsing gold target beacon ring on top of any hinted region!
    if (hintedTargetId && !studyExploreMode) {
      const hPos = mode === "shapes"
        ? SHAPE_REGIONS.find((r) => r.id === hintedTargetId)
        : DIVISIONS[hintedTargetId];
      if (hPos) {
        svgMarkup += `
          <g class="twgeo-hint-beacon" pointer-events="none">
            <circle cx="${hPos.lx}" cy="${hPos.ly}" r="24" fill="rgba(250, 204, 21, 0.25)" stroke="#d97706" stroke-width="3" />
            <circle cx="${hPos.lx}" cy="${hPos.ly}" r="14" fill="none" stroke="#c8231c" stroke-width="2.5" stroke-dasharray="4 3" />
          </g>
        `;
      }
    }

    // Labels for placed items (or all divisions in Study Mode!)
    if (studyExploreMode) {
      Object.values(DIVISIONS).forEach((div) => {
        if (div.id === "keelung") return;
        const lbl = pureZh ? s(div.hans, div.hant).replace(/（.*?）|市|县|縣/g, "") : div.en.replace(" County", "").replace(" City", "").replace(" (Capital)", "");
        svgMarkup += `<text x="${div.lx}" y="${div.ly + 4}" text-anchor="middle" font-size="8.6" font-weight="900" fill="#ffffff" stroke="rgba(12,24,48,0.65)" stroke-width="2.2" paint-order="stroke" pointer-events="none">${escapeHtml(lbl)}</text>`;
      });
    } else {
      items.forEach((it) => {
        if (!placedSet.has(it.pieceId)) return;
        const pos = mode === "shapes" ? SHAPE_REGIONS.find((r) => r.id === it.targetId) : DIVISIONS[it.targetId];
        if (!pos) return;
        const shortLbl =
          mode === "landmarks"
            ? `${it.icon} ${pureZh ? s(it.hans, it.hant).slice(0, 4) : it.en.split(" ")[0]}`
            : pureZh
            ? s(it.hans, it.hant).replace(/（.*?）/g, "").slice(0, 4)
            : it.en.replace(" County", "").replace(" City", "").replace(" (Capital)", "").split(" (")[0];
        svgMarkup += `<text x="${pos.lx}" y="${pos.ly + 4}" text-anchor="middle" font-size="9.2" font-weight="900" fill="#ffffff" stroke="rgba(12,24,48,0.75)" stroke-width="2.6" paint-order="stroke" pointer-events="none">${escapeHtml(shortLbl)}</text>`;
      });
    }

    svgEl.innerHTML = svgMarkup;

    // Bind SVG Click + HTML5 DragOver/Drop events on every targetable polygon
    const setDragHighlight = (divId, active) => {
      const targetKey = mode === "shapes" && DIVISIONS[divId] ? DIVISIONS[divId].region : divId;
      svgEl.querySelectorAll(".twgeo-poly").forEach((p) => {
        const pid = p.dataset.targetId;
        const pKey = mode === "shapes" && DIVISIONS[pid] ? DIVISIONS[pid].region : pid;
        if (pKey === targetKey) p.classList.toggle("is-dragover", active);
      });
      svgEl.querySelectorAll(".twgeo-inset-zone").forEach((z) => {
        const zid = z.dataset.insetTarget;
        const zKey = mode === "shapes" && DIVISIONS[zid] ? DIVISIONS[zid].region : zid;
        if (zKey === targetKey) z.classList.toggle("is-dragover", active);
      });
    };

    const bindDropZone = (el, divId) => {
      el.addEventListener("click", () => handleDropOrTapTarget(divId));
      el.addEventListener("dragenter", (e) => {
        if (studyExploreMode) return;
        e.preventDefault();
        setDragHighlight(divId, true);
      });
      el.addEventListener("dragover", (e) => {
        if (studyExploreMode) return;
        e.preventDefault();
        if (e.dataTransfer) e.dataTransfer.dropEffect = "move";
        setDragHighlight(divId, true);
      });
      el.addEventListener("dragleave", () => setDragHighlight(divId, false));
      el.addEventListener("drop", (e) => {
        e.preventDefault();
        setDragHighlight(divId, false);
        const draggedId = e.dataTransfer ? e.dataTransfer.getData("text/plain") : "";
        if (draggedId) selectedPieceId = draggedId;
        handleDropOrTapTarget(divId);
      });
    };

    svgEl.querySelectorAll(".twgeo-poly").forEach((poly) => {
      bindDropZone(poly, poly.dataset.targetId);
    });
    svgEl.querySelectorAll(".twgeo-inset-zone").forEach((zone) => {
      bindDropZone(zone, zone.dataset.insetTarget);
    });

    // --- BUILD MONTESSORI PIECE TRAY ---
    trayEl.innerHTML = "";
    if (studyExploreMode) {
      trayEl.innerHTML = `<div class="twgeo-study-card">
        <h4>${pureZh ? s("🗺️ 台湾行政区小知识", "🗺️ 台灣行政區小知識") : "🗺️ Taiwan Geography Quick Guide"}</h4>
        <ul>
          <li>${pureZh ? s("★ <strong>首都：</strong>台北市（北部）", "★ <strong>首都：</strong>台北市（北部）") : "★ <strong>Capital:</strong> Taipei City (North)"}</li>
          <li>${pureZh ? s("🏙️ <strong>六大直辖市：</strong>台北、新北、桃园、台中、台南、高雄", "🏙️ <strong>六大直轄市：</strong>台北、新北、桃園、台中、台南、高雄") : "🏙️ <strong>6 Major Cities:</strong> Taipei, New Taipei, Taoyuan, Taichung, Tainan, Kaohsiung"}</li>
          <li>${pureZh ? s("🗺️ <strong>十三县：</strong>宜兰、新竹、苗栗、彰化、南投、云林、嘉义、屏东、花莲、台东、澎湖、金门、连江", "🗺️ <strong>十三縣：</strong>宜蘭、新竹、苗栗、彰化、南投、雲林、嘉義、屏東、花蓮、台東、澎湖、金門、連江") : "🗺️ <strong>13 Counties:</strong> Yilan, Hsinchu, Miaoli, Changhua, Nantou, Yunlin, Chiayi, Pingtung, Hualien, Taitung, Penghu, Kinmen, Lienchiang (Matsu)"}</li>
          <li>${pureZh ? s("👆 点击左侧地图任意区块即可听林老师读中文！", "👆 點擊左側地圖任意區塊即可聽林老師讀中文！") : "👆 Click any region on the map to hear Ms. Lin pronounce it!"}</li>
        </ul>
      </div>`;
      return;
    }

    const orderedItems = pieceOrder
      .map((pid) => items.find((it) => it.pieceId === pid))
      .filter(Boolean);

    orderedItems.forEach((it) => {
      const isPlaced = placedSet.has(it.pieceId);
      const isSelected = selectedPieceId === it.pieceId;
      const zh = s(it.hans, it.hant);

      const tile = document.createElement("button");
      tile.type = "button";
      tile.className = `twgeo-piece-tile ${isPlaced ? "is-placed" : ""} ${isSelected ? "is-selected" : ""}`;
      tile.draggable = !isPlaced;
      tile.disabled = isPlaced;

      const shapeHtml =
        mode === "shapes"
          ? buildMiniShapeSvg(SHAPE_REGIONS.find((r) => r.id === it.targetId))
          : `<span class="twgeo-piece-icon" style="background:${it.color};">${escapeHtml(it.icon)}</span>`;

      tile.innerHTML = `
        ${shapeHtml}
        <span class="twgeo-piece-text">
          <strong class="twgeo-piece-zh">${escapeHtml(zh)}</strong>
          <span class="twgeo-piece-py">${escapeHtml(it.pinyin)}</span>
          ${pureZh ? "" : `<span class="twgeo-piece-en">${escapeHtml(it.en)}</span>`}
        </span>
        <span class="twgeo-piece-status">${isPlaced ? "✅" : isSelected ? "👆" : "✋"}</span>
      `;

      if (!isPlaced) {
        tile.addEventListener("click", () => {
          selectedPieceId = isSelected ? null : it.pieceId;
          hostCallbacks.speak(zh.replace(/（.*?）/g, ""), true, "mslin");
          render();
          if (selectedPieceId) {
            setFeedback(
              pureZh
                ? s(`已选中「${zh}」——现在点击它在台湾地图上的位置！`, `已選中「${zh}」——現在點擊它在台灣地圖上的位置！`)
                : `Selected "${it.en}" (${zh}) — now tap where it belongs on the Taiwan map!`,
              "info"
            );
          }
        });
        tile.addEventListener("dragstart", (e) => {
          selectedPieceId = it.pieceId;
          if (e.dataTransfer) {
            e.dataTransfer.setData("text/plain", it.pieceId);
            e.dataTransfer.effectAllowed = "move";
          }
          tile.classList.add("is-selected");
        });
      }

      trayEl.appendChild(tile);
    });
  }

  function showHint() {
    if (studyExploreMode) return;
    const items = getActiveItems();
    let targetItem = items.find((it) => it.pieceId === selectedPieceId && !placedSet.has(it.pieceId));
    if (!targetItem) {
      targetItem = items.find((it) => !placedSet.has(it.pieceId));
      if (targetItem) selectedPieceId = targetItem.pieceId;
    }
    if (!targetItem) return;
    hintedTargetId = targetItem.targetId;
    render();
    const pureZh = hostCallbacks.isPureChinese();
    const s = hostCallbacks.scriptText;
    const zh = s(targetItem.hans, targetItem.hant);
    setFeedback(
      pureZh
        ? s(`💡 提示：看看地图上金色闪烁的位置，那就是「${zh}」！`, `💡 提示：看看地圖上金色閃爍的位置，那就是「${zh}」！`)
        : `💡 Hint: Look for the glowing gold outline on the map — that's ${targetItem.en} (${zh})!`,
      "info"
    );
  }

  function init(callbacks = {}) {
    hostCallbacks = Object.assign(hostCallbacks, callbacks);

    document.querySelectorAll("#twgeo-mode-pills [data-geo-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        studyExploreMode = false;
        resetRound(btn.dataset.geoMode);
      });
    });

    const studyBtn = document.getElementById("twgeo-study-btn");
    if (studyBtn) {
      studyBtn.addEventListener("click", () => {
        studyExploreMode = !studyExploreMode;
        selectedPieceId = null;
        hintedTargetId = null;
        render();
        setFeedbackDefault();
      });
    }

    const hintBtn = document.getElementById("twgeo-hint-btn");
    if (hintBtn) hintBtn.addEventListener("click", showHint);

    const resetBtn = document.getElementById("twgeo-reset-btn");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        studyExploreMode = false;
        resetRound(mode);
      });
    }

    resetRound("shapes");
  }

  function refreshLanguage() {
    render();
    setFeedbackDefault();
  }

  return {
    DIVISIONS,
    SHAPE_REGIONS,
    LANDMARK_CHALLENGES,
    MUNICIPALITY_IDS,
    COUNTY_13_IDS,
    init,
    resetRound,
    refreshLanguage,
    render,
  };
})();
