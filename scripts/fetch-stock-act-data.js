/**
 * Fetches official U.S. House of Representatives STOCK Act Periodic Transaction Reports (PTRs)
 * directly from the Clerk of the House Financial Disclosures (disclosures-clerk.house.gov)
 * and enriches member party/district metadata from unitedstates/congress-legislators.
 *
 * Uses pure Node.js built-ins (zero external dependencies) so it runs cleanly inside
 * GitHub Actions (.github/workflows/update-tracker.yml) as well as locally.
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import zlib from "node:zlib";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, "..");
const srcDataDir = path.join(rootDir, "src", "data");
const publicDataDir = path.join(rootDir, "public", "data");

const USER_AGENT =
  "MarketIndices-StockActTracker/1.0 (https://marketindices.xyz)";

const MAX_FILINGS_TO_PARSE = 140;
const MAX_TRADES_TO_KEEP = 900;
const CONCURRENCY = 6;

const ASSET_TYPE_LABELS = {
  ST: "Stock",
  ET: "ETF",
  EF: "ETF",
  OP: "Option",
  GS: "Treasury / Govt",
  CS: "Corporate Bond",
  CT: "Crypto / Trust",
  DC: "Digital Asset",
  OT: "Other",
  MF: "Mutual Fund",
  RE: "REIT",
  RP: "Real Estate",
  OL: "Business / LLC",
  OI: "Business / LLC",
  AB: "Asset-Backed",
  BD: "Bond",
  HN: "Hedge / Private",
  HE: "Hedge / Private",
  PE: "Private Equity",
  PS: "Preferred Stock",
  SA: "Stock Appreciation",
  TR: "Trust",
  WR: "Warrant",
};

const OWNER_LABELS = {
  SP: "Spouse",
  JT: "Joint",
  DC: "Child",
};

const AMOUNT_BRACKETS = [
  { match: /\$1,001\s*-\s*\$15,000/i, label: "$1,001 - $15,000", min: 1001, max: 15000, mid: 8000 },
  { match: /\$15,001\s*-\s*\$50,000/i, label: "$15,001 - $50,000", min: 15001, max: 50000, mid: 32500 },
  { match: /\$50,001\s*-\s*\$100,000/i, label: "$50,001 - $100,000", min: 50001, max: 100000, mid: 75000 },
  { match: /\$100,001\s*-\s*\$250,000/i, label: "$100,001 - $250,000", min: 100001, max: 250000, mid: 175000 },
  { match: /\$250,001\s*-\s*\$500,000/i, label: "$250,001 - $500,000", min: 250001, max: 500000, mid: 375000 },
  { match: /\$500,001\s*-\s*\$1,000,000/i, label: "$500,001 - $1,000,000", min: 500001, max: 1000000, mid: 750000 },
  { match: /\$1,000,001\s*-\s*\$5,000,000/i, label: "$1,000,001 - $5,000,000", min: 1000001, max: 5000000, mid: 3000000 },
  { match: /\$5,000,001\s*-\s*\$25,000,000/i, label: "$5,000,001 - $25,000,000", min: 5000001, max: 25000000, mid: 15000000 },
  { match: /\$25,000,001\s*-\s*\$50,000,000/i, label: "$25,000,001 - $50,000,000", min: 25000001, max: 50000000, mid: 37500000 },
  { match: /Over\s*\$50,000,000/i, label: "Over $50,000,000", min: 50000001, max: 75000000, mid: 60000000 },
  { match: /Spouse\/DC Over \$1,000,000/i, label: "Over $1,000,000", min: 1000001, max: 5000000, mid: 2500000 },
];

function parseAmountRange(raw) {
  const cleaned = (raw || "").replace(/\s+/g, " ").trim();
  for (const b of AMOUNT_BRACKETS) {
    if (b.match.test(cleaned)) {
      return { label: b.label, min: b.min, max: b.max, mid: b.mid };
    }
  }
  // Exact dollar amount (e.g. "$710.52" or "$344.99" for fractional share sales)
  const exactMatch = cleaned.match(/^\$([\d,]+(?:\.\d{1,2})?)$/);
  if (exactMatch) {
    const val = Number(exactMatch[1].replace(/,/g, ""));
    if (!isNaN(val) && val > 0) {
      return {
        label: cleaned,
        min: val,
        max: val,
        mid: Math.round(val),
      };
    }
  }
  return { label: cleaned || "$1,001 - $15,000", min: 1001, max: 15000, mid: 8000 };
}

function parseUsDateToIso(dateStr) {
  const m = (dateStr || "").trim().match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
  if (!m) return "";
  const mm = m[1].padStart(2, "0");
  const dd = m[2].padStart(2, "0");
  const yyyy = m[3];
  return `${yyyy}-${mm}-${dd}`;
}

function daysBetweenIso(startIso, endIso) {
  if (!startIso || !endIso) return 0;
  const a = Date.parse(`${startIso}T00:00:00Z`);
  const b = Date.parse(`${endIso}T00:00:00Z`);
  if (isNaN(a) || isNaN(b)) return 0;
  return Math.max(0, Math.round((b - a) / 86400000));
}

function unzipFirstXml(buf) {
  let offset = 0;
  while (offset + 30 <= buf.length) {
    if (buf.readUInt32LE(offset) !== 0x04034b50) break;
    const method = buf.readUInt16LE(offset + 8);
    const compSize = buf.readUInt32LE(offset + 18);
    const nameLen = buf.readUInt16LE(offset + 26);
    const extraLen = buf.readUInt16LE(offset + 28);
    const name = buf
      .subarray(offset + 30, offset + 30 + nameLen)
      .toString("utf8");
    const dataStart = offset + 30 + nameLen + extraLen;
    const data = buf.subarray(dataStart, dataStart + compSize);
    if (name.endsWith(".xml")) {
      return method === 8
        ? zlib.inflateRawSync(data).toString("utf8")
        : data.toString("utf8");
    }
    offset = dataStart + compSize;
  }
  return null;
}

function parseCMap(text) {
  const map = new Map();
  for (const block of text.matchAll(/beginbfchar([\s\S]*?)endbfchar/g)) {
    for (const m of block[1].matchAll(
      /<([0-9A-Fa-f]+)>\s*<([0-9A-Fa-f]+)>/g,
    )) {
      const src = m[1].toUpperCase().padStart(4, "0");
      let out = "";
      for (let i = 0; i < m[2].length; i += 4) {
        out += String.fromCharCode(parseInt(m[2].slice(i, i + 4), 16));
      }
      map.set(src, out);
    }
  }
  for (const block of text.matchAll(/beginbfrange([\s\S]*?)endbfrange/g)) {
    for (const m of block[1].matchAll(
      /<([0-9A-Fa-f]+)>\s*<([0-9A-Fa-f]+)>\s*(?:<([0-9A-Fa-f]+)>|\[([\s\S]*?)\])/g,
    )) {
      const start = parseInt(m[1], 16);
      const end = parseInt(m[2], 16);
      if (m[3]) {
        let dst = parseInt(m[3], 16);
        for (let code = start; code <= end; code++, dst++) {
          map.set(
            code.toString(16).toUpperCase().padStart(4, "0"),
            String.fromCharCode(dst),
          );
        }
      } else if (m[4]) {
        const items = [...m[4].matchAll(/<([0-9A-Fa-f]+)>/g)].map((x) => x[1]);
        for (
          let code = start, idx = 0;
          code <= end && idx < items.length;
          code++, idx++
        ) {
          let out = "";
          for (let i = 0; i < items[idx].length; i += 4) {
            out += String.fromCharCode(
              parseInt(items[idx].slice(i, i + 4), 16),
            );
          }
          map.set(code.toString(16).toUpperCase().padStart(4, "0"), out);
        }
      }
    }
  }
  return map;
}

function extractHousePdfPages(buf) {
  const str = buf.toString("latin1");
  const objMap = new Map();
  for (const m of str.matchAll(/(\d+)\s+0\s+obj\b([\s\S]*?)endobj/g)) {
    objMap.set(Number(m[1]), m[2]);
  }

  const cmapsByObj = new Map();
  const contentStreams = [];

  for (const [num, body] of objMap.entries()) {
    const sm = body.match(/stream\r?\n([\s\S]*?)\r?\nendstream/);
    if (!sm) continue;
    let dec;
    try {
      dec = zlib.inflateSync(Buffer.from(sm[1], "latin1")).toString("latin1");
    } catch {
      continue;
    }
    if (dec.includes("begincmap")) {
      cmapsByObj.set(num, parseCMap(dec));
    } else if (dec.includes("BT") && dec.includes("ET")) {
      contentStreams.push(dec);
    }
  }

  const fontToCmap = new Map();
  for (const body of objMap.values()) {
    for (const fm of body.matchAll(/\/(F\d+)\s+(\d+)\s+0\s+R/g)) {
      const fObj = objMap.get(Number(fm[2])) || "";
      const tu = fObj.match(/\/ToUnicode\s+(\d+)\s+0\s+R/);
      if (tu && cmapsByObj.has(Number(tu[1]))) {
        fontToCmap.set(fm[1], cmapsByObj.get(Number(tu[1])));
      }
    }
  }

  const fallbackCmap = [...cmapsByObj.values()][0] || new Map();

  const decodeHex = (hex, cmap) => {
    let out = "";
    for (let i = 0; i + 4 <= hex.length; i += 4) {
      out += cmap.get(hex.slice(i, i + 4).toUpperCase()) ?? "";
    }
    return out;
  };

  const pages = [];
  for (const cs of contentStreams) {
    let curFont = null;
    const items = [];
    for (const bt of cs.matchAll(/BT([\s\S]*?)ET/g)) {
      let x = 0;
      let y = 0;
      const tokens =
        bt[1].match(
          /\/F\d+\s+[\d.]+\s+Tf|[\d.-]+\s+[\d.-]+\s+[\d.-]+\s+[\d.-]+\s+[\d.-]+\s+[\d.-]+\s+Tm|[\d.-]+\s+[\d.-]+\s+Td|<[0-9A-Fa-f]+>\s*Tj|\[[^\]]*\]\s*TJ/g,
        ) || [];
      for (const tok of tokens) {
        const fm = tok.match(/^\/(F\d+)\s/);
        if (fm) {
          curFont = fm[1];
          continue;
        }
        const tm = tok.match(
          /^[\d.-]+\s+[\d.-]+\s+[\d.-]+\s+[\d.-]+\s+([\d.-]+)\s+([\d.-]+)\s+Tm$/,
        );
        if (tm) {
          x = Number(tm[1]);
          y = Number(tm[2]);
          continue;
        }
        const td = tok.match(/^([\d.-]+)\s+([\d.-]+)\s+Td$/);
        if (td) {
          x += Number(td[1]);
          y += Number(td[2]);
          continue;
        }
        const cmap = (curFont && fontToCmap.get(curFont)) || fallbackCmap;
        let text = "";
        const hj = tok.match(/^<([0-9A-Fa-f]+)>\s*Tj$/);
        if (hj) text = decodeHex(hj[1], cmap);
        const tj = tok.match(/^\[([\s\S]*)\]\s*TJ$/);
        if (tj) {
          for (const hm of tj[1].matchAll(/<([0-9A-Fa-f]+)>/g)) {
            text += decodeHex(hm[1], cmap);
          }
        }
        if (text.length > 0) {
          items.push({
            x: Math.round(x),
            y: Math.round(y),
            text: text.replace(/\0/g, ""),
          });
        }
      }
    }
    if (items.length > 0) pages.push(items);
  }
  return pages;
}

function parseAssetMeta(assetFull) {
  let text = assetFull.replace(/\s+/g, " ").trim();

  // Extract bracketed asset code like [ST], [OP], [ET], [GS]
  let assetCode = "";
  const codeMatch = text.match(/\[([A-Z]{2})\]\s*$/);
  if (codeMatch) {
    assetCode = codeMatch[1];
    text = text.slice(0, codeMatch.index).trim();
  }

  // Extract ticker inside trailing parentheses like (NVDA), (GOOGL), (BRK.B)
  let ticker = "";
  const tickerMatches = [...text.matchAll(/\(([A-Z]{1,5}(?:[.-][A-Z])?)\)/g)];
  if (tickerMatches.length > 0) {
    const lastMatch = tickerMatches[tickerMatches.length - 1];
    ticker = lastMatch[1];
  }

  // Determine clean asset category
  let assetType = ASSET_TYPE_LABELS[assetCode] || "Other";
  if (
    assetType === "Stock" &&
    /\b(ETF|Exchange Traded|Index Fund|SPDR|iShares|Vanguard|Invesco QQQ|Schwab .* ETF)\b/i.test(
      text,
    )
  ) {
    assetType = "ETF";
  } else if (
    assetType === "Other" &&
    /\b(Treasury|T-Bill|Municipal|Bond|Note|Bill)\b/i.test(text)
  ) {
    assetType = "Treasury / Govt";
  }

  // Clean trailing "(TICKER)" from display name for crisp UI
  const cleanName = text
    .replace(/\s*\([A-Z]{1,5}(?:[.-][A-Z])?\)\s*$/, "")
    .replace(/\s*-\s*Common Stock$/i, "")
    .replace(/\s+Common Stock$/i, "")
    .trim();

  return {
    ticker,
    assetName: cleanName || text,
    assetCode: assetCode || "OT",
    assetType,
  };
}

function normalizeTxType(raw) {
  const s = (raw || "").trim().toUpperCase();
  if (s.startsWith("P")) return "Purchase";
  if (s.includes("PARTIAL")) return "Sale (Partial)";
  if (s.startsWith("S")) return "Sale";
  if (s.startsWith("E")) return "Exchange";
  return "Other";
}

function parseTradesFromPages(pages) {
  const trades = [];

  for (let pIdx = 0; pIdx < pages.length; pIdx++) {
    const items = pages[pIdx];
    const dateItems = items.filter(
      (it) =>
        it.x >= 400 &&
        it.x < 476 &&
        /^\d{1,2}\/\d{1,2}\/\d{4}$/.test(it.text.trim()),
    );
    const rowYs = [...new Set(dateItems.map((d) => d.y))].sort((a, b) => a - b);

    for (let r = 0; r < rowYs.length; r++) {
      const yStart = rowYs[r] - 5;
      const yEnd = r + 1 < rowYs.length ? rowYs[r + 1] - 5 : 9999;
      const rowItems = items.filter((it) => it.y >= yStart && it.y < yEnd);

      const collectColumn = (minX, maxX) => {
        const sub = rowItems
          .filter((it) => it.x >= minX && it.x < maxX)
          .sort((a, b) => a.y - b.y || a.x - b.x);
        const lineMap = new Map();
        for (const s of sub) {
          const ly = Math.round(s.y / 3) * 3;
          lineMap.set(ly, (lineMap.get(ly) || "") + s.text);
        }
        return [...lineMap.entries()]
          .sort((a, b) => a[0] - b[0])
          .map((e) => e[1].trim())
          .filter(Boolean);
      };

      const ownerRaw = collectColumn(54, 106)[0] || "";
      const ownerCode = /^(SP|JT|DC)$/.test(ownerRaw) ? ownerRaw : "";
      const owner = OWNER_LABELS[ownerCode] || "Self";

      const assetLinesRaw = collectColumn(106, 316);
      const assetLines = [];
      for (const line of assetLinesRaw) {
        if (
          /^(F\s*S|Filing\s*Status|S\s*O|Subholding|D\s*:|Description|C\s*:|Comment|\* For the complete|I\s*V\s*D|I CERTIFY|Digitally Signed|Location\s*:|L\s*:)/i.test(
            line,
          )
        ) {
          break;
        }
        if (/^New$|^Amended$/i.test(line)) break;
        assetLines.push(line);
      }

      const txTypeLines = collectColumn(316, 402);
      const txDateLines = collectColumn(402, 475);
      const notifDateLines = collectColumn(475, 561);
      const amountLines = collectColumn(561, 665);

      const assetFull = assetLines.join(" ").replace(/\s+/g, " ").trim();
      const txDateRaw =
        txDateLines.find((l) => /^\d{1,2}\/\d{1,2}\/\d{4}$/.test(l)) || "";
      const notifDateRaw =
        notifDateLines.find((l) => /^\d{1,2}\/\d{1,2}\/\d{4}$/.test(l)) || "";
      const amountRaw = amountLines
        .filter((l) => /\$|Over/i.test(l))
        .join(" ")
        .replace(/\s+/g, " ")
        .trim();
      const txTypeRaw = txTypeLines[0] || "";

      const txDate = parseUsDateToIso(txDateRaw);
      if (!assetFull || !txDate || !amountRaw) continue;

      const parsedAsset = parseAssetMeta(assetFull);
      const parsedAmount = parseAmountRange(amountRaw);
      const transactionType = normalizeTxType(txTypeRaw);
      if (transactionType === "Other") continue;

      trades.push({
        owner,
        ticker: parsedAsset.ticker,
        assetName: parsedAsset.assetName,
        assetCode: parsedAsset.assetCode,
        assetType: parsedAsset.assetType,
        transactionType,
        transactionDate: txDate,
        notificationDate: parseUsDateToIso(notifDateRaw) || txDate,
        amountRange: parsedAmount.label,
        amountMin: parsedAmount.min,
        amountMax: parsedAmount.max,
        amountMid: parsedAmount.mid,
      });
    }
  }

  return trades;
}

async function fetchLegislatorPartyMaps() {
  const byDistrict = new Map();
  const byLastNameState = new Map();

  try {
    const res = await fetch(
      "https://unitedstates.github.io/congress-legislators/legislators-current.json",
      { headers: { "User-Agent": USER_AGENT } },
    );
    if (!res.ok) return { byDistrict, byLastNameState };
    const list = await res.json();
    for (const leg of list) {
      const term = leg.terms?.[leg.terms.length - 1];
      if (!term || term.type !== "rep") continue;
      const partyChar =
        term.party === "Democrat"
          ? "D"
          : term.party === "Republican"
            ? "R"
            : "I";
      const distCode = `${term.state}${String(term.district ?? 0).padStart(2, "0")}`;
      const last = (leg.name?.last || "").toLowerCase().trim();
      const info = {
        party: partyChar,
        officialName: leg.name?.official_full || "",
        lastName: last,
      };
      byDistrict.set(distCode, info);
      if (last) {
        byLastNameState.set(`${last}:${term.state}`, info);
      }
    }
  } catch (err) {
    console.warn("⚠️ Could not fetch legislators-current.json:", err.message);
  }
  return { byDistrict, byLastNameState };
}

async function fetchHouseIndexForYear(year) {
  const url = `https://disclosures-clerk.house.gov/public_disc/financial-pdfs/${year}FD.zip`;
  const res = await fetch(url, { headers: { "User-Agent": USER_AGENT } });
  if (!res.ok) {
    throw new Error(`House FD zip HTTP ${res.status} for ${year}`);
  }
  const buf = Buffer.from(await res.arrayBuffer());
  const xml = unzipFirstXml(buf);
  if (!xml) {
    throw new Error(`No XML found in ${year}FD.zip`);
  }

  const filings = [];
  for (const m of xml.matchAll(/<Member>([\s\S]*?)<\/Member>/g)) {
    const body = m[1];
    const get = (tag) =>
      body.match(new RegExp(`<${tag}>([\\s\\S]*?)<\\/${tag}>`))?.[1]?.trim() ||
      "";
    const filingType = get("FilingType");
    const docId = get("DocID");
    if (filingType !== "P" || !docId) continue;
    const filingDate = parseUsDateToIso(get("FilingDate"));
    if (!filingDate) continue;

    const first = get("First");
    const last = get("Last");
    const suffix = get("Suffix");
    const stateDst = get("StateDst");
    const fullName = [first, last, suffix].filter(Boolean).join(" ").replace(/\s+/g, " ");

    filings.push({
      year,
      docId,
      isElectronic: docId.startsWith("200"),
      memberName: fullName,
      lastName: last,
      stateDst,
      state: stateDst.slice(0, 2),
      filingDate,
      pdfUrl: `https://disclosures-clerk.house.gov/public_disc/ptr-pdfs/${year}/${docId}.pdf`,
    });
  }

  return filings;
}

async function main() {
  console.log("=========================================");
  console.log("🏛️  Fetching Official U.S. House STOCK Act PTRs");
  console.log("=========================================");

  if (!fs.existsSync(srcDataDir)) fs.mkdirSync(srcDataDir, { recursive: true });
  if (!fs.existsSync(publicDataDir))
    fs.mkdirSync(publicDataDir, { recursive: true });

  // Load existing parsed trades by docId to avoid re-downloading unchanged PDFs
  const useCache = !process.argv.includes("--no-cache");
  const existingPath = path.join(srcDataDir, "stockActData.json");
  const cachedByDocId = new Map();
  if (useCache && fs.existsSync(existingPath)) {
    try {
      const prev = JSON.parse(fs.readFileSync(existingPath, "utf8"));
      const oldestBoundaryDate = prev.oldestFilingDate || "";
      for (const t of prev.trades || []) {
        if (!t.docId) continue;
        // Skip oldest boundary date so a filing clipped by MAX_TRADES_TO_KEEP is always re-parsed in full
        if (oldestBoundaryDate && t.filingDate === oldestBoundaryDate) continue;
        if (!cachedByDocId.has(t.docId)) cachedByDocId.set(t.docId, []);
        cachedByDocId.get(t.docId).push(t);
      }
      console.log(
        `ℹ️ Loaded cache for ${cachedByDocId.size} previously parsed PTR filings`,
      );
    } catch {
      // Ignore corrupt cache
    }
  }

  const currentYear = new Date().getUTCFullYear();
  let currentYearFailed = false;
  const [{ byDistrict, byLastNameState }, currentYearFilings] =
    await Promise.all([
      fetchLegislatorPartyMaps(),
      fetchHouseIndexForYear(currentYear).catch((err) => {
        currentYearFailed = true;
        console.warn(
          `⚠️ Failed to fetch ${currentYear} House FD index: ${err?.message || err}`,
        );
        return [];
      }),
    ]);

  // Never roll back production data to exclusively prior-year trades on a transient current-year fetch failure
  if (currentYearFailed && cachedByDocId.size > 0) {
    console.warn(
      `⚠️ Aborting STOCK Act overwrite to preserve existing ${currentYear} filings.`,
    );
    return;
  }

  let allFilings = [...currentYearFilings];
  const currentElectronicCount = currentYearFilings.filter(
    (f) => f.isElectronic,
  ).length;
  if (currentElectronicCount < MAX_FILINGS_TO_PARSE) {
    const prevYearFilings = await fetchHouseIndexForYear(currentYear - 1).catch(
      () => [],
    );
    allFilings = [...allFilings, ...prevYearFilings];
  }

  // Separate electronic PTRs (machine-readable) and scanned image-only paper PTRs
  const seenDoc = new Set();
  const dedupedFilings = allFilings
    .sort((a, b) => b.filingDate.localeCompare(a.filingDate))
    .filter((f) => {
      if (seenDoc.has(f.docId)) return false;
      seenDoc.add(f.docId);
      return true;
    });

  const electronicFilings = dedupedFilings.filter((f) => f.isElectronic);
  const scannedFilingsRaw = dedupedFilings.filter((f) => !f.isElectronic);
  const targetFilings = electronicFilings.slice(0, MAX_FILINGS_TO_PARSE);

  const resolveLegislator = (filing) => {
    const filingLast = (filing.lastName || "").toLowerCase().trim();
    const byName = byLastNameState.get(`${filingLast}:${filing.state}`);
    if (byName) return byName;
    const distInfo = byDistrict.get(filing.stateDst);
    if (
      distInfo &&
      filingLast &&
      distInfo.lastName &&
      (distInfo.lastName === filingLast ||
        distInfo.lastName.includes(filingLast) ||
        filingLast.includes(distInfo.lastName))
    ) {
      return distInfo;
    }
    return { party: "U", officialName: "" };
  };

  const scannedFilings = scannedFilingsRaw.map((filing) => {
    const legInfo = resolveLegislator(filing);
    const party = legInfo.party || "U";
    const officialName = legInfo.officialName || "";
    return {
      docId: filing.docId,
      year: filing.year,
      chamber: "House",
      memberName: filing.memberName,
      ...(officialName &&
      officialName.toLowerCase() !== filing.memberName.toLowerCase()
        ? { officialName }
        : {}),
      party,
      state: filing.state,
      district: filing.stateDst,
      filingDate: filing.filingDate,
      pdfUrl: filing.pdfUrl,
    };
  });

  console.log(
    `📋 Found ${electronicFilings.length} electronic PTRs & ${scannedFilings.length} scanned paper PTRs; parsing latest ${targetFilings.length} electronic`,
  );

  const allTrades = [];
  let fetchedNewPdfs = 0;
  let reusedFromCache = 0;
  let failedPdfs = 0;

  for (let i = 0; i < targetFilings.length; i += CONCURRENCY) {
    const batch = targetFilings.slice(i, i + CONCURRENCY);
    const batchResults = await Promise.all(
      batch.map(async (filing) => {
        const legInfo = resolveLegislator(filing);
        const party = legInfo.party || "U";

        if (cachedByDocId.has(filing.docId)) {
          reusedFromCache++;
          return cachedByDocId.get(filing.docId).map((t) => ({
            ...t,
            party: t.party && t.party !== "U" ? t.party : party,
          }));
        }

        try {
          const res = await fetch(filing.pdfUrl, {
            headers: { "User-Agent": USER_AGENT },
          });
          if (!res.ok) {
            failedPdfs++;
            return [];
          }
          const buf = Buffer.from(await res.arrayBuffer());
          const pages = extractHousePdfPages(buf);
          const rawTrades = parseTradesFromPages(pages);
          fetchedNewPdfs++;

          return rawTrades.map((t, idx) => ({
            id: `${filing.docId}-${idx + 1}`,
            docId: filing.docId,
            chamber: "House",
            memberName: filing.memberName,
            party,
            state: filing.state,
            district: filing.stateDst,
            filingDate: filing.filingDate,
            transactionDate: t.transactionDate,
            notificationDate: t.notificationDate,
            reportingDelayDays: daysBetweenIso(
              t.transactionDate,
              filing.filingDate,
            ),
            owner: t.owner,
            ticker: t.ticker,
            assetName: t.assetName,
            assetType: t.assetType,
            transactionType: t.transactionType,
            amountRange: t.amountRange,
            amountMin: t.amountMin,
            amountMax: t.amountMax,
            amountMid: t.amountMid,
            pdfUrl: filing.pdfUrl,
          }));
        } catch {
          failedPdfs++;
          return [];
        }
      }),
    );

    for (const rows of batchResults) {
      allTrades.push(...rows);
    }
  }

  // Sort by filingDate desc, then transactionDate desc, then amountMid desc
  allTrades.sort(
    (a, b) =>
      b.filingDate.localeCompare(a.filingDate) ||
      b.transactionDate.localeCompare(a.transactionDate) ||
      b.amountMid - a.amountMid,
  );

  // Keep a crisp, fast-loading dataset while preserving rich coverage
  const trimmedTrades = allTrades.slice(0, MAX_TRADES_TO_KEEP);

  if (trimmedTrades.length === 0) {
    console.warn("⚠️ Zero trades parsed; preserving existing dataset if present.");
    return;
  }

  const uniqueMembers = new Set(trimmedTrades.map((t) => t.memberName));
  const uniqueTickers = new Set(
    trimmedTrades.map((t) => t.ticker).filter(Boolean),
  );
  const uniqueFilings = new Set(trimmedTrades.map((t) => t.docId));

  const payload = {
    updatedAt: new Date().toISOString(),
    source: "Clerk of the U.S. House of Representatives (STOCK Act PTRs)",
    chamberCoverage: "U.S. House of Representatives",
    latestFilingDate: trimmedTrades[0]?.filingDate || "",
    oldestFilingDate:
      trimmedTrades[trimmedTrades.length - 1]?.filingDate || "",
    filingsCount: uniqueFilings.size,
    scannedFilingsCount: scannedFilings.length,
    tradesCount: trimmedTrades.length,
    uniqueMembersCount: uniqueMembers.size,
    uniqueTickersCount: uniqueTickers.size,
    trades: trimmedTrades,
    scannedFilings,
  };

  const jsonStr = JSON.stringify(payload) + "\n";
  fs.writeFileSync(path.join(srcDataDir, "stockActData.json"), jsonStr, "utf8");
  fs.writeFileSync(
    path.join(publicDataDir, "stock-act-data.json"),
    jsonStr,
    "utf8",
  );

  const kb = (Buffer.byteLength(jsonStr, "utf8") / 1024).toFixed(1);
  console.log(
    `✓ Parsed ${fetchedNewPdfs} new PDFs (${reusedFromCache} cached, ${failedPdfs} skipped)`,
  );
  console.log(
    `✓ Saved ${trimmedTrades.length} trades across ${uniqueMembers.size} members & ${uniqueTickers.size} tickers (${kb} KB)`,
  );
  console.log(
    `✓ Date window: ${payload.oldestFilingDate} → ${payload.latestFilingDate}`,
  );
  console.log("=========================================");
}

main().catch((err) => {
  console.error("FATAL: Failed to fetch STOCK Act data:", err);
  process.exit(1);
});
