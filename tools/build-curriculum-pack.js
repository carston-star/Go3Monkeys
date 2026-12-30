/**
 * Go3Monkeys Curriculum Extractor (Local Dev Tool)
 * Reads Ms. Lin's private local Excel workbooks in ./materials/ (gitignored!)
 * and generates a clean, deduplicated, 100% offline curriculum-library.js
 * containing real Flashcard Decks & randomized Quizzes across Year 1-4 & AP.
 *
 * Usage: node tools/build-curriculum-pack.js
 */

const fs = require("fs");
const zlib = require("zlib");
const path = require("path");

const ROOT = path.resolve(__dirname, "..");
const MATERIALS = path.join(ROOT, "materials");
const OUT_FILE = path.join(ROOT, "curriculum-library.js");

function listZipEntries(buf) {
  let eocd = buf.lastIndexOf(Buffer.from([0x50, 0x4b, 0x05, 0x06]));
  if (eocd < 0) return {};
  const cdSize = buf.readUInt32LE(eocd + 12);
  const cdOff = buf.readUInt32LE(eocd + 16);
  const map = {};
  let p = cdOff;
  while (p < cdOff + cdSize && p < buf.length - 46) {
    if (buf.readUInt32LE(p) !== 0x02014b50) break;
    const compMethod = buf.readUInt16LE(p + 10);
    const compSize = buf.readUInt32LE(p + 20);
    const nameLen = buf.readUInt16LE(p + 28);
    const extraLen = buf.readUInt16LE(p + 30);
    const commLen = buf.readUInt16LE(p + 32);
    const lfhOff = buf.readUInt32LE(p + 42);
    const name = buf.toString("utf8", p + 46, p + 46 + nameLen);
    map[name] = { compMethod, compSize, lfhOff };
    p += 46 + nameLen + extraLen + commLen;
  }
  return map;
}

function readZipEntry(buf, entries, targetName) {
  const info = entries[targetName];
  if (!info) return null;
  const lNameLen = buf.readUInt16LE(info.lfhOff + 26);
  const lExtraLen = buf.readUInt16LE(info.lfhOff + 28);
  const dataStart = info.lfhOff + 30 + lNameLen + lExtraLen;
  const compData = buf.subarray(dataStart, dataStart + info.compSize);
  return info.compMethod === 0
    ? compData.toString("utf8")
    : zlib.inflateRawSync(compData).toString("utf8");
}

function decodeXml(s) {
  return s
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&#x([0-9a-fA-F]+);/g, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(parseInt(d, 10)));
}

function parseSharedStrings(xml) {
  if (!xml) return [];
  const arr = [];
  const parts = xml.split("<si");
  for (let i = 1; i < parts.length; i++) {
    const end = parts[i].indexOf("</si>");
    const chunk = end >= 0 ? parts[i].slice(0, end) : parts[i];
    const tParts = chunk.split("<t");
    let out = "";
    for (let j = 1; j < tParts.length; j++) {
      const gt = tParts[j].indexOf(">");
      const close = tParts[j].indexOf("</t>");
      if (gt >= 0 && close > gt) out += decodeXml(tParts[j].slice(gt + 1, close));
    }
    arr.push(out.trim());
  }
  return arr;
}

function parseRowsFast(xml, shared) {
  if (!xml) return [];
  const rows = [];
  const rParts = xml.split("<row ");
  for (let i = 1; i < rParts.length; i++) {
    const rEnd = rParts[i].indexOf("</row>");
    const rChunk = rEnd >= 0 ? rParts[i].slice(0, rEnd) : rParts[i];
    const vals = [];
    const cParts = rChunk.split("<c ");
    for (let j = 1; j < cParts.length; j++) {
      const cChunk = cParts[j];
      const gt = cChunk.indexOf(">");
      if (gt < 0) continue;
      const attrs = cChunk.slice(0, gt);
      let val = "";
      if (attrs.includes('t="s"')) {
        const vs = cChunk.indexOf("<v>", gt);
        const ve = cChunk.indexOf("</v>", vs);
        if (vs >= 0 && ve > vs) val = shared[parseInt(cChunk.slice(vs + 3, ve), 10)] || "";
      } else if (attrs.includes('t="inlineStr"')) {
        const ts = cChunk.indexOf("<t", gt);
        const tgt = ts >= 0 ? cChunk.indexOf(">", ts) : -1;
        const te = tgt >= 0 ? cChunk.indexOf("</t>", tgt) : -1;
        if (tgt >= 0 && te > tgt) val = decodeXml(cChunk.slice(tgt + 1, te)).trim();
      } else {
        const vs = cChunk.indexOf("<v>", gt);
        const ve = cChunk.indexOf("</v>", vs);
        if (vs >= 0 && ve > vs) val = decodeXml(cChunk.slice(vs + 3, ve)).trim();
      }
      if (val) vals.push(val);
    }
    if (vals.length > 0) rows.push(vals);
  }
  return rows;
}

function readWorkbookSheets(relPath) {
  const full = path.join(MATERIALS, relPath);
  if (!fs.existsSync(full)) return [];
  const buf = fs.readFileSync(full);
  const entries = listZipEntries(buf);
  const shared = parseSharedStrings(readZipEntry(buf, entries, "xl/sharedStrings.xml"));
  const wbXml = readZipEntry(buf, entries, "xl/workbook.xml") || "";
  const relsXml = readZipEntry(buf, entries, "xl/_rels/workbook.xml.rels") || "";
  const relMap = {};
  let m;
  const relRe = /Id="([^"]+)"[^>]*Target="([^"]+)"/g;
  while ((m = relRe.exec(relsXml)) !== null) relMap[m[1]] = m[2].replace(/^\/?/, "");
  const sheets = [];
  const shRe = /name="([^"]+)"[^>]*r:id="([^"]+)"/g;
  while ((m = shRe.exec(wbXml)) !== null) {
    const name = decodeXml(m[1]);
    if (/microsoft\.com|_xlnm/i.test(name)) continue;
    const target = relMap[m[2]];
    if (!target) continue;
    const xmlPath = target.startsWith("xl/") ? target : `xl/${target}`;
    sheets.push({ name, rows: parseRowsFast(readZipEntry(buf, entries, xmlPath), shared) });
  }
  return sheets;
}

const hasCJK = (s) => /[\u4e00-\u9fff]/.test(s || "");
const hasLatin = (s) => /[a-zA-Z]{2,}/.test(s || "");
const hasPinyinTone = (s) => /[āáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ]/.test(s || "");

function cleanHanzi(s) {
  return String(s || "")
    .replace(/\s+/g, "")
    .replace(/[（(][^）)]*[）)]/g, "")
    .replace(/[。，！？、.,!?;:]+$/g, "")
    .trim();
}

function cleanMeaning(s) {
  let out = String(s || "")
    .replace(/\s+/g, " ")
    .replace(/^\(coll\.\)\s*/i, "")
    .trim();
  if (out.length > 78) {
    const semi = out.indexOf(";");
    if (semi > 8 && semi <= 75) out = out.slice(0, semi).trim();
    else out = out.slice(0, 75).trim() + "…";
  }
  return out;
}

function isGoodVocabRow(hanziRaw, pinyinRaw, meaningRaw) {
  const h = cleanHanzi(hanziRaw);
  const p = String(pinyinRaw || "").replace(/\s+/g, " ").trim();
  const m = cleanMeaning(meaningRaw);
  if (!h || !p || !m) return null;
  if (!hasCJK(h)) return null;
  // Vocabulary words/short phrases: 1 to 7 Chinese chars, no full sentence punctuation
  if (h.length < 1 || h.length > 7) return null;
  if (/[。！？，]/.test(h)) return null;
  if (/^(中文|生词|生詞|词语|詞語|汉字|漢字)$/.test(h)) return null;
  if (!hasPinyinTone(p) && !/^[a-zA-Z\s,'\-ü]+$/.test(p)) return null;
  if (!hasLatin(m) || m.length < 2) return null;
  if (/^https?:\/\//i.test(m)) return null;
  if (/^(english|meaning|pinyin|value)$/i.test(m)) return null;
  return { hanzi: h, pinyin: p, meaning: m };
}

function pickEmojiForWord(meaning, fallbackEmoji) {
  const l = (meaning || "").toLowerCase();
  if (/\b(hello|hi|bye|goodbye|welcome)\b/.test(l)) return "👋";
  if (/\b(thank|sorry|please)\b/.test(l)) return "🙏";
  if (/\b(teacher|school|class|study|learn|exam|student|homework)\b/.test(l)) return "📚";
  if (/\b(mom|mother|dad|father|brother|sister|family|parent|grand)\b/.test(l)) return "👨‍👩‍👧‍👦";
  if (/\b(eat|food|rice|noodle|soup|meat|veg|fruit|tea|drink|meal|restaurant|cook|cake|bread|milk)\b/.test(l)) return "🍜";
  if (/\b(cat|dog|bird|fish|panda|zoo|animal|pet|horse|monkey|dragon)\b/.test(l)) return "🐾";
  if (/\b(sun|rain|snow|wind|weather|cold|hot|warm|season|spring|summer|autumn|winter)\b/.test(l)) return "🌤️";
  if (/\b(car|bus|train|subway|plane|airport|travel|trip|ticket|hotel|passport|luggage|road)\b/.test(l)) return "🧳";
  if (/\b(sport|ball|swim|run|hike|mountain|exercise|gym|dance|music|sing|draw|paint|movie)\b/.test(l)) return "⚽";
  if (/\b(buy|sell|shop|money|price|cheap|expensive|gift|store|mall|clothes|shirt|shoe)\b/.test(l)) return "🛍️";
  if (/\b(doctor|hospital|sick|fever|headache|health|medicine|body|eye|hand|foot)\b/.test(l)) return "🩺";
  if (/\b(happy|glad|fun|love|like|friend|smile|kind|cheerful)\b/.test(l)) return "😊";
  if (/\b(time|clock|hour|minute|day|week|month|year|morning|night|today|tomorrow|yesterday|birthday)\b/.test(l)) return "⏰";
  if (/\b(house|home|room|kitchen|bedroom|city|park|garden|building|suburb)\b/.test(l)) return "🏡";
  if (/\b(color|red|blue|green|white|black|yellow)\b/.test(l)) return "🎨";
  if (/\b(phone|computer|internet|tech|message|email|online)\b/.test(l)) return "📱";
  if (/\b(environment|earth|recycle|energy|nature|tree|flower|water)\b/.test(l)) return "🌱";
  return fallbackEmoji || "🀄";
}

function deterministicShuffle(arr, seedStr) {
  const out = arr.slice();
  let h = 2166136261;
  for (let i = 0; i < seedStr.length; i++) {
    h ^= seedStr.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  for (let i = out.length - 1; i > 0; i--) {
    h ^= h << 13; h ^= h >>> 17; h ^= h << 5;
    const j = Math.abs(h) % (i + 1);
    const tmp = out[i]; out[i] = out[j]; out[j] = tmp;
  }
  return out;
}

function buildAutoQuizFromDeck(deck, maxQuestions = 8) {
  const cards = deck.cards;
  if (cards.length < 4) return null;
  const chosen = deterministicShuffle(cards, deck.id).slice(0, Math.min(maxQuestions, cards.length));
  const questions = chosen.map((card, idx) => {
    const distractors = deterministicShuffle(
      cards.filter((c) => c.hanzi !== card.hanzi && c.meaning.toLowerCase() !== card.meaning.toLowerCase()),
      `${deck.id}-${idx}`
    ).slice(0, 3);
    if (distractors.length < 3) return null;

    // Alternate between Meaning recognition & Character recognition (zero spoilers!)
    const askHanzi = idx % 2 === 1;
    if (askHanzi) {
      const pool = deterministicShuffle([card, ...distractors], `${deck.id}-opt-${idx}`);
      const correctIndex = pool.findIndex((c) => c.hanzi === card.hanzi);
      return {
        id: `${deck.id}-q${idx + 1}`,
        prompt: `Which Chinese word means "${card.meaning}"?`,
        hanzi: "",
        pinyin: "",
        audioText: card.hanzi,
        options: pool.map((c) => `${c.hanzi} (${c.pinyin})`),
        correctIndex,
      };
    }
    const pool = deterministicShuffle([card, ...distractors], `${deck.id}-opt-${idx}`);
    const correctIndex = pool.findIndex((c) => c.hanzi === card.hanzi);
    return {
      id: `${deck.id}-q${idx + 1}`,
      prompt: `What does ${card.hanzi} mean?`,
      hanzi: card.hanzi,
      pinyin: card.pinyin,
      audioText: card.hanzi,
      options: pool.map((c) => c.meaning),
      correctIndex,
    };
  }).filter(Boolean);

  if (questions.length < 4) return null;
  return {
    id: `quiz-${deck.id.replace(/^deck-/, "")}`,
    title: deck.title,
    shelf: deck.shelf,
    program: deck.program,
    studyYear: deck.studyYear,
    series: deck.series,
    grade: deck.studyYear,
    unit: deck.series,
    createdAt: "2026-12-29T00:00:00.000Z",
    questions,
  };
}

const extractedDecks = [];
const extractedQuizzes = [];
const usedIds = new Set();

function addExtractedLesson({ id, title, shelf, studyYear, series, program, fallbackEmoji, rawCards }) {
  const seen = new Set();
  const cards = [];
  for (const item of rawCards) {
    const key = item.hanzi;
    if (seen.has(key)) continue;
    seen.add(key);
    cards.push({
      emoji: pickEmojiForWord(item.meaning, fallbackEmoji),
      hanzi: item.hanzi,
      pinyin: item.pinyin,
      meaning: item.meaning,
      hint: `${series} · ${title}`,
    });
    if (cards.length >= 28) break; // keep each lesson crisp & study-friendly
  }
  if (cards.length < 5) return;
  if (usedIds.has(id)) return;
  usedIds.add(id);

  const deck = { id, title, shelf, studyYear, series, program, cards };
  extractedDecks.push(deck);
  const quiz = buildAutoQuizFromDeck(deck, Math.min(8, cards.length));
  if (quiz) extractedQuizzes.push(quiz);
}

// ---------------------------------------------------------------------------
// 1. ALL 48 LESSONS OF 中文真棒 (Amazing Chinese Books 1, 2, 3, 4)
// ---------------------------------------------------------------------------
const zzbBooks = [
  {
    book: 1,
    studyYear: "Year 1 · Foundations",
    rel: "All Lesssons for ChatGPT Done\\ChatGPT 生成使用\\2026.10.12_All lessons 一课课\\中文真棒_一課課_1_第一冊.xlsx",
    shelves: ["momo", "momo", "momo", "kiki", "kiki", "bobo", "kiki", "momo", "kiki", "momo", "momo", "momo"],
    emoji: "📘",
  },
  {
    book: 2,
    studyYear: "Year 2 · Developing",
    rel: "All Lesssons for ChatGPT Done\\ChatGPT 生成使用\\2026.10.12_All lessons 一课课\\中文真棒_一課課_2_第二冊.xlsx",
    shelves: ["kiki", "momo", "kiki", "kiki", "bobo", "momo", "bobo", "kiki", "momo", "mslin", "bobo", "momo"],
    emoji: "📗",
  },
  {
    book: 3,
    studyYear: "Year 3 · Connecting",
    rel: "All Lesssons for ChatGPT Done\\ChatGPT 生成使用\\2026.10.12_All lessons 一课课\\中文真棒_一課課_3_第三冊.xlsx",
    shelves: ["bobo", "momo", "bobo", "kiki", "momo", "momo", "kiki", "momo", "bobo", "bobo", "kiki", "mslin"],
    emoji: "📙",
  },
  {
    book: 4,
    studyYear: "Year 4 · Intermediate",
    rel: "All Lesssons for ChatGPT Done\\ChatGPT 生成使用\\2026.10.12_All lessons 一课课\\中文真棒_一課課_4_第四冊.xlsx",
    shelves: ["momo", "momo", "kiki", "kiki", "mslin", "bobo", "bobo", "bobo", "kiki", "mslin", "mslin", "mslin"],
    emoji: "📕",
  },
];

for (const cfg of zzbBooks) {
  const sheets = readWorkbookSheets(cfg.rel);
  sheets.forEach((sh, idx) => {
    const lessonNum = idx + 1;
    const cleanName = sh.name
      .replace(/^(AM\d+_|第[一二三四]冊_|\d+_?)/, "")
      .replace(/印$/, "")
      .trim();
    const rawCards = [];
    for (const r of sh.rows) {
      if (r.length >= 3) {
        const good = isGoodVocabRow(r[0], r[1], r[2]);
        if (good) rawCards.push(good);
      }
    }
    addExtractedLesson({
      id: `deck-zzb-b${cfg.book}-l${lessonNum}`,
      title: `中文真棒 Bk${cfg.book} L${lessonNum} · ${cleanName}`,
      shelf: cfg.shelves[idx % cfg.shelves.length] || "bobo",
      studyYear: cfg.studyYear,
      series: "中文真棒 (Amazing Chinese)",
      program: "Both Programs",
      fallbackEmoji: cfg.emoji,
      rawCards,
    });
  });
}

// ---------------------------------------------------------------------------
// 2. ALL M10 SPOKEN CHINESE LESSONS (口語初級 — Great for Year 3-4 & Adult-2027!)
// ---------------------------------------------------------------------------
const m10Sheets = readWorkbookSheets("Old\\USB_2_6_\\M10_口語00_Review_All.xlsx");
const vocabResultSheet = m10Sheets.find((s) => s.name === "生詞結果");
if (vocabResultSheet) {
  const byLesson = new Map();
  for (const r of vocabResultSheet.rows) {
    if (r.length >= 4) {
      const good = isGoodVocabRow(r[0], r[1], r[2]);
      const lessonTag = String(r[3] || "").trim();
      if (good && lessonTag && /^\d+\./.test(lessonTag)) {
        if (!byLesson.has(lessonTag)) byLesson.set(lessonTag, []);
        byLesson.get(lessonTag).push(good);
      }
    }
  }
  const lessonEntries = Array.from(byLesson.entries()).sort((a, b) => {
    const na = parseInt(a[0], 10) || 0;
    const nb = parseInt(b[0], 10) || 0;
    return na - nb;
  });
  lessonEntries.forEach(([lessonTag, rawCards]) => {
    const num = parseInt(lessonTag, 10) || 1;
    const cleanName = lessonTag.replace(/^\d+\.\s*/, "").trim();
    const studyYear = num <= 12 ? "Year 3 · Connecting" : "Year 4 · Intermediate";
    const shelf = num % 2 === 1 ? "mslin" : "kiki";
    addExtractedLesson({
      id: `deck-m10-l${num}`,
      title: `Spoken Chinese L${num} · ${cleanName}`,
      shelf,
      studyYear,
      series: "M10 Speaking & Listening",
      program: "Both Programs",
      fallbackEmoji: "🗣️",
      rawCards,
    });
  });
}

// ---------------------------------------------------------------------------
// 3. M8 THEMATIC CORE UNITS (From M8_學習包 :: M8_生詞_篩選)
// ---------------------------------------------------------------------------
const m8Sheets = readWorkbookSheets("From Nancy\\To Home-2026.10.26-Done\\学习包 Original\\M8_學習包_一課課_W1 to W9 RW_OK.xlsx");
const m8Filter = m8Sheets.find((s) => s.name === "M8_生詞_篩選");
if (m8Filter) {
  const byTopic = new Map();
  for (const r of m8Filter.rows) {
    if (r.length >= 5) {
      const good = isGoodVocabRow(r[0], r[1], r[2]);
      const unitNo = String(r[3] || "").trim();
      const topic = String(r[4] || "").trim();
      if (good && topic && hasCJK(topic)) {
        const key = `${unitNo}::${topic}`;
        if (!byTopic.has(key)) byTopic.set(key, { unitNo: parseInt(unitNo, 10) || 99, topic, cards: [] });
        byTopic.get(key).cards.push(good);
      }
    }
  }
  const topics = Array.from(byTopic.values()).sort((a, b) => a.unitNo - b.unitNo);
  topics.forEach((t, idx) => {
    const studyYear = idx < 10 ? "Year 1 · Foundations" : "Year 2 · Developing";
    const shelf = idx % 3 === 0 ? "momo" : idx % 3 === 1 ? "bobo" : "kiki";
    addExtractedLesson({
      id: `deck-m8-u${idx + 1}`,
      title: `M8 Unit ${idx + 1} · ${t.topic}`,
      shelf,
      studyYear,
      series: "M8 Thematic Core",
      program: "BASIS · Simplified",
      fallbackEmoji: "🎯",
      rawCards: t.cards,
    });
  });
}

// ---------------------------------------------------------------------------
// 4. M3 ELEMENTARY FOUNDATIONS PACKS (From 2023_生词.xlsx :: M3讲义_印, chunked cleanly)
// ---------------------------------------------------------------------------
const m3Sheets = readWorkbookSheets("00_Art_三年级_2_21\\2023_生词.xlsx");
const m3Handout = m3Sheets.find((s) => s.name === "M3讲义_印");
if (m3Handout) {
  const allM3 = [];
  for (const r of m3Handout.rows) {
    if (r.length >= 3) {
      const good = isGoodVocabRow(r[0], r[1], r[2]);
      if (good) allM3.push(good);
    }
  }
  const chunkSize = 20;
  for (let i = 0; i < allM3.length; i += chunkSize) {
    const part = Math.floor(i / chunkSize) + 1;
    const slice = allM3.slice(i, i + chunkSize);
    if (slice.length < 6) continue;
    const preview = slice.slice(0, 3).map((c) => c.hanzi).join("·");
    addExtractedLesson({
      id: `deck-m3-p${part}`,
      title: `M3 Elementary Set ${part} (${preview})`,
      shelf: part % 2 === 1 ? "momo" : "bobo",
      studyYear: "Year 1 · Foundations",
      series: "M1–M3 Early Foundations",
      program: "BASIS · Simplified",
      fallbackEmoji: "🎒",
      rawCards: slice,
    });
  }
}

const outCode = `// Auto-generated from Ms. Lin's local teaching workbooks by tools/build-curriculum-pack.js
// Contains ${extractedDecks.length} authentic Flashcard Decks & ${extractedQuizzes.length} randomized Quizzes.
// 100% offline-ready, Simplified/Traditional toggle compatible.

window.Go3CurriculumLibrary = {
  DECKS: ${JSON.stringify(extractedDecks)},
  QUIZZES: ${JSON.stringify(extractedQuizzes)}
};
`;

fs.writeFileSync(OUT_FILE, outCode, "utf8");

const totalCards = extractedDecks.reduce((acc, d) => acc + d.cards.length, 0);
const totalQs = extractedQuizzes.reduce((acc, q) => acc + q.questions.length, 0);
const byYear = {};
const bySeries = {};
extractedDecks.forEach((d) => {
  byYear[d.studyYear] = (byYear[d.studyYear] || 0) + 1;
  bySeries[d.series] = (bySeries[d.series] || 0) + 1;
});

console.log(
  JSON.stringify(
    {
      outputFile: path.basename(OUT_FILE),
      sizeKB: Math.round(Buffer.byteLength(outCode, "utf8") / 1024),
      extractedDecks: extractedDecks.length,
      extractedCards: totalCards,
      extractedQuizzes: extractedQuizzes.length,
      extractedQuestions: totalQs,
      byYear,
      bySeries,
    },
    null,
    2
  )
);
