// Zero-dependency 100% Offline .xlsx Reader for Go3Monkeys
// Parses Excel workbooks directly in the browser (using native DecompressionStream + DOMParser)
// so Ms. Lin can import her multi-sheet curriculum workbooks into Flashcards & Quizzes offline.

window.Go3Xlsx = (function () {
  function readUint16(view, offset) {
    return view.getUint16(offset, true);
  }
  function readUint32(view, offset) {
    return view.getUint32(offset, true);
  }

  async function inflateRaw(uint8) {
    if (typeof DecompressionStream !== "undefined") {
      const ds = new DecompressionStream("deflate-raw");
      const writer = ds.writable.getWriter();
      writer.write(uint8);
      writer.close();
      const resp = new Response(ds.readable);
      const buf = await resp.arrayBuffer();
      return new Uint8Array(buf);
    }
    throw new Error("This browser does not support native ZIP decompression. Please use Edge, Chrome, Firefox, or Safari 16.4+.");
  }

  async function unzipEntries(arrayBuffer) {
    const bytes = new Uint8Array(arrayBuffer);
    const view = new DataView(arrayBuffer);

    // Find End of Central Directory (EOCD) signature 0x06054b50
    let eocdOffset = -1;
    for (let i = bytes.length - 22; i >= Math.max(0, bytes.length - 65558); i--) {
      if (readUint32(view, i) === 0x06054b50) {
        eocdOffset = i;
        break;
      }
    }
    if (eocdOffset === -1) throw new Error("Not a valid .xlsx (ZIP) file.");

    const cdCount = readUint16(view, eocdOffset + 10);
    const cdOffset = readUint32(view, eocdOffset + 16);

    const files = {};
    let ptr = cdOffset;
    const decoder = new TextDecoder("utf-8");

    for (let i = 0; i < cdCount; i++) {
      if (readUint32(view, ptr) !== 0x02014b50) break;
      const compression = readUint16(view, ptr + 10);
      const compSize = readUint32(view, ptr + 20);
      const nameLen = readUint16(view, ptr + 28);
      const extraLen = readUint16(view, ptr + 30);
      const commentLen = readUint16(view, ptr + 32);
      const localOffset = readUint32(view, ptr + 42);

      const nameBytes = bytes.subarray(ptr + 46, ptr + 46 + nameLen);
      const name = decoder.decode(nameBytes);

      const localNameLen = readUint16(view, localOffset + 26);
      const localExtraLen = readUint16(view, localOffset + 28);
      const dataStart = localOffset + 30 + localNameLen + localExtraLen;
      const compSlice = bytes.subarray(dataStart, dataStart + compSize);

      files[name] = { compression, compSlice };
      ptr += 46 + nameLen + extraLen + commentLen;
    }

    async function getText(path) {
      const normalized = path.replace(/^\/+/, "");
      const entry = files[normalized];
      if (!entry) return null;
      let raw;
      if (entry.compression === 0) {
        raw = entry.compSlice;
      } else if (entry.compression === 8) {
        raw = await inflateRaw(entry.compSlice);
      } else {
        throw new Error(`Unsupported ZIP compression method: ${entry.compression}`);
      }
      return decoder.decode(raw);
    }

    return { getText, names: Object.keys(files) };
  }

  function colLettersToIndex(letters) {
    let idx = 0;
    for (let i = 0; i < letters.length; i++) {
      idx = idx * 26 + (letters.charCodeAt(i) - 64);
    }
    return idx - 1;
  }

  function parseXml(xmlText) {
    const parser = new DOMParser();
    return parser.parseFromString(xmlText, "application/xml");
  }

  function extractSharedStrings(xmlText) {
    if (!xmlText) return [];
    const doc = parseXml(xmlText);
    const sis = Array.from(doc.getElementsByTagName("si"));
    return sis.map((si) => {
      const ts = Array.from(si.getElementsByTagName("t"));
      return ts.map((t) => t.textContent || "").join("");
    });
  }

  function parseSheetRows(sheetXml, sharedStrings) {
    if (!sheetXml) return [];
    const doc = parseXml(sheetXml);
    const rowEls = Array.from(doc.getElementsByTagName("row"));
    const rows = [];

    for (const rowEl of rowEls) {
      const cells = Array.from(rowEl.getElementsByTagName("c"));
      const rowArr = [];
      for (const c of cells) {
        const ref = c.getAttribute("r") || "";
        const colMatch = ref.match(/^([A-Z]+)/i);
        const colIdx = colMatch ? colLettersToIndex(colMatch[1].toUpperCase()) : rowArr.length;
        const type = c.getAttribute("t") || "";

        let val = "";
        if (type === "s") {
          const vEl = c.getElementsByTagName("v")[0];
          const sIdx = vEl ? Number(vEl.textContent) : -1;
          val = sharedStrings[sIdx] !== undefined ? sharedStrings[sIdx] : "";
        } else if (type === "inlineStr") {
          const ts = Array.from(c.getElementsByTagName("t"));
          val = ts.map((t) => t.textContent || "").join("");
        } else {
          const vEl = c.getElementsByTagName("v")[0];
          val = vEl ? vEl.textContent || "" : "";
        }

        rowArr[colIdx] = val.trim();
      }
      if (rowArr.some((v) => v && v.length > 0)) {
        rows.push(rowArr);
      }
    }
    return rows;
  }

  async function parseWorkbook(arrayBuffer) {
    const zip = await unzipEntries(arrayBuffer);
    const workbookXml = await zip.getText("xl/workbook.xml");
    const relsXml = await zip.getText("xl/_rels/workbook.xml.rels");
    const sharedXml = await zip.getText("xl/sharedStrings.xml");

    if (!workbookXml) throw new Error("Missing xl/workbook.xml in workbook.");

    const sharedStrings = extractSharedStrings(sharedXml);
    const wbDoc = parseXml(workbookXml);
    const relsDoc = relsXml ? parseXml(relsXml) : null;

    const relMap = {};
    if (relsDoc) {
      Array.from(relsDoc.getElementsByTagName("Relationship")).forEach((rel) => {
        relMap[rel.getAttribute("Id")] = rel.getAttribute("Target");
      });
    }

    const sheetEls = Array.from(wbDoc.getElementsByTagName("sheet"));
    const sheets = [];

    for (let i = 0; i < sheetEls.length; i++) {
      const el = sheetEls[i];
      const name = el.getAttribute("name") || `Sheet ${i + 1}`;
      const rId =
        el.getAttribute("r:id") ||
        el.getAttributeNS("http://schemas.openxmlformats.org/officeDocument/2006/relationships", "id");
      let target = relMap[rId] || `worksheets/sheet${i + 1}.xml`;
      if (!target.startsWith("xl/")) {
        target = `xl/${target.replace(/^\/+/, "")}`;
      }
      const xml = await zip.getText(target);
      const rows = parseSheetRows(xml, sharedStrings);
      sheets.push({ name, rows });
    }

    return { sheets };
  }

  // Smart column detector tailored to Ms. Lin's actual spreadsheets:
  // Handles both:
  //   - M3_Newsletter format:  [中文 | 拼音 | 英文]
  //   - M8_筛选 format:        [Lesson | 中文 | 英文 | 拼音]
  //   - General vocab sheets:  auto-detects Hanzi, Pinyin (tone marks), and English columns!
  function hasHanzi(str) {
    return /[\u4e00-\u9fff]/.test(str || "");
  }
  function hasPinyinTones(str) {
    return /[āáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜü]/i.test(str || "");
  }
  function isMostlyLatin(str) {
    return /[a-zA-Z]{2,}/.test(str || "") && !hasHanzi(str);
  }

  function extractVocabFromRows(rows) {
    const items = [];
    const seen = new Set();

    for (const row of rows) {
      const clean = (row || []).map((c) => (c || "").trim());
      if (clean.every((c) => !c)) continue;

      // Skip header rows
      const joined = clean.join(" ");
      if (/^(中文|拼音|英文|chinese|pinyin|english|name:|class:)/i.test(clean.find(Boolean) || "")) {
        if (clean.some((c) => /^(中文|拼音|英文|english|pinyin)$/i.test(c))) continue;
      }

      // Skip M8 word-bank review rows (col F == "1.1" or multiple unrelated Hanzi cells without English)
      if (clean[5] === "1.1" || clean[5] === "0") continue;

      let hanzi = "";
      let pinyin = "";
      let english = "";

      // Check columns for Hanzi, Pinyin, English (scan first 6 columns)
      const scanCells = clean.slice(0, 6);
      for (let i = 0; i < scanCells.length; i++) {
        const val = scanCells[i];
        if (!val || /^\d+(\.\d+)?$/.test(val)) continue;
        // Skip lesson tag like "1你好" or "2早上好" in col A if col B has actual Hanzi
        if (i === 0 && /^\d+[\u4e00-\u9fff]/.test(val) && scanCells[1] && hasHanzi(scanCells[1])) {
          continue;
        }
        // Skip formula-combined cell like "你好 nǐ hǎo"
        if (hasHanzi(val) && hasPinyinTones(val)) continue;

        if (!hanzi && hasHanzi(val)) {
          hanzi = val;
        } else if (!pinyin && hasPinyinTones(val) && !hasHanzi(val)) {
          pinyin = val;
        } else if (!english && isMostlyLatin(val) && !hasPinyinTones(val)) {
          english = val;
        }
      }

      if (hanzi && english && hanzi.length <= 24) {
        const key = `${hanzi}|${english.toLowerCase()}`;
        if (!seen.has(key)) {
          seen.add(key);
          items.push({ hanzi, pinyin, english });
        }
      }
    }

    return items;
  }

  return {
    parseWorkbook,
    extractVocabFromRows,
  };
})();
