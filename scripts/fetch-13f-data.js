/**
 * Automated SEC EDGAR Form 13F-HR Synchronization Script
 *
 * Programmatically connects to the U.S. Securities & Exchange Commission (SEC)
 * EDGAR submissions system, checks the latest quarterly Form 13F-HR / 13F-HR/A filings
 * for the Top 100 institutional managers, parses the XML Information Tables to extract
 * up to the Top 50 pure equity holdings per institution (filtering out Call/Put options),
 * computes quarter-over-quarter position changes against the prior quarter's filing,
 * resolves CUSIPs to stock tickers via cached OpenFIGI / SEC lookups, and updates
 * public/data/13f-filings.json and src/data/institutional13FData.ts.
 *
 * Usage:
 *   npm run sync:13f                 (incremental: parses XML for new filings or <50 holdings)
 *   node scripts/fetch-13f-data.js --force   (re-parses Top 50 from SEC EDGAR for all filers)
 */

import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, "..");
const dataFile = path.join(rootDir, "public", "data", "13f-filings.json");
const srcDataFile = path.join(rootDir, "src", "data", "institutional13FData.ts");
const cusipCacheFile = path.join(__dirname, "cusip-ticker-cache.json");

const SEC_USER_AGENT = "MarketIndices Research (contact@marketindices.xyz)";
const MAX_TOP_HOLDINGS = 50;
const FORCE_REFRESH = process.argv.includes("--force");
const ONLY_ARG = process.argv.find((a) => a.startsWith("--only="));
const ONLY_IDS = ONLY_ARG
  ? new Set(ONLY_ARG.slice("--only=".length).split(",").map((s) => s.trim()).filter(Boolean))
  : null;

// Verified CIK corrections for managers whose 13F-HR is filed under their active adviser entity
const CIK_OVERRIDES = {
  "vanguard-group": "0002100119",
  "blackrock-inc": "0002012383",
  "appaloosa-management": "0001656456",
  "jana-partners": "0001998597",
  "gqg-partners": "0001697233",
  "oakmark-funds": "0000813917",
  "baron-capital": "0001017918",
};

const SECTOR_BY_TICKER = {
  MSFT: "Information Technology",
  AAPL: "Information Technology",
  NVDA: "Information Technology",
  AMZN: "Consumer Discretionary",
  META: "Communication Services",
  GOOGL: "Communication Services",
  GOOG: "Communication Services",
  AVGO: "Information Technology",
  TSLA: "Consumer Discretionary",
  JPM: "Financials",
  LLY: "Health Care",
  V: "Financials",
  MA: "Financials",
  UNH: "Health Care",
  HD: "Consumer Discretionary",
  PG: "Consumer Staples",
  COST: "Consumer Staples",
  AMD: "Information Technology",
  NFLX: "Communication Services",
  CRM: "Information Technology",
  WMT: "Consumer Staples",
  "BRK.B": "Financials",
  "BRK.A": "Financials",
  AXP: "Financials",
  BAC: "Financials",
  KO: "Consumer Staples",
  CVX: "Energy",
  XOM: "Energy",
  OXY: "Energy",
  ORCL: "Information Technology",
  ADBE: "Information Technology",
  QCOM: "Information Technology",
  CSCO: "Information Technology",
  IBM: "Information Technology",
  INTC: "Information Technology",
  NOW: "Information Technology",
  PLTR: "Information Technology",
  TSM: "Information Technology",
  ASML: "Information Technology",
  MU: "Information Technology",
  BABA: "Consumer Discretionary",
  PDD: "Consumer Discretionary",
  ABBV: "Health Care",
  JNJ: "Health Care",
  MRK: "Health Care",
  TMO: "Health Care",
  DHR: "Health Care",
  ISRG: "Health Care",
  AMGN: "Health Care",
  NVO: "Health Care",
  PEP: "Consumer Staples",
  DIS: "Communication Services",
  TMUS: "Communication Services",
  CAT: "Industrials",
  GE: "Industrials",
  GEV: "Industrials",
  HON: "Industrials",
  UNP: "Industrials",
  GS: "Financials",
  MS: "Financials",
  BLK: "Financials",
  WFC: "Financials",
  C: "Financials",
  SCHW: "Financials",
  SPGI: "Financials",
  PGR: "Financials",
  CB: "Financials",
  MCO: "Financials",
  LIN: "Materials",
  ACN: "Information Technology",
  TXN: "Information Technology",
  INTU: "Information Technology",
  PANW: "Information Technology",
  CRWD: "Information Technology",
  SNOW: "Information Technology",
  APP: "Information Technology",
  ANET: "Information Technology",
  UBER: "Consumer Discretionary",
  BKNG: "Consumer Discretionary",
  MCD: "Consumer Discretionary",
  LOW: "Consumer Discretionary",
  NKE: "Consumer Discretionary",
  SBUX: "Consumer Discretionary",
  SPOT: "Communication Services",
  SPY: "Index ETF",
  IVV: "Index ETF",
  VOO: "Index ETF",
  QQQ: "Index ETF",
  IWM: "Index ETF",
  VTI: "Index ETF",
  VWO: "Index ETF",
  EEM: "Index ETF",
  EFA: "Index ETF",
  HYG: "Fixed Income ETF",
  LQD: "Fixed Income ETF",
  TLT: "Fixed Income ETF",
  AGG: "Fixed Income ETF",
  BND: "Fixed Income ETF",
  XLF: "Financials ETF",
  XLE: "Energy ETF",
  XLK: "Technology ETF",
  XLU: "Utilities ETF",
  SMH: "Semiconductors ETF",
  GLD: "Commodities ETF",
  IAU: "Commodities ETF",
};

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function decodeXmlEntities(str) {
  if (!str) return "";
  return str
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) => {
      const code = parseInt(hex, 16);
      return Number.isFinite(code) ? String.fromCodePoint(code) : _;
    })
    .replace(/&#(\d+);/g, (_, dec) => {
      const code = parseInt(dec, 10);
      return Number.isFinite(code) ? String.fromCodePoint(code) : _;
    })
    .replace(/&apos;/gi, "'")
    .replace(/&quot;/gi, '"')
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&amp;/gi, "&")
    .replace(/\s+/g, " ")
    .trim();
}

function formatIssuerName(raw) {
  const clean = decodeXmlEntities(raw);
  if (!clean) return "";
  const acronyms = new Set([
    "ETF", "SPDR", "ADR", "ADS", "REIT", "USA", "US", "UK", "NV", "SA", "AG",
    "SE", "PLC", "LP", "LLC", "LLP", "LTD", "INC", "CORP", "CO", "HLDGS",
    "IBM", "AMD", "TSMC", "NVIDIA", "GE", "JPM", "HSBC", "UBS", "RBC", "TD",
    "BMO", "CIBC", "MSCI", "FTSE", "S&P", "QQQ", "SPY", "IVV", "IWM", "ARK",
    "AI", "IT", "TV", "II", "III", "IV", "CL", "SHS", "COM", "TR",
  ]);
  const words = clean.split(/\s+/);
  return words
    .map((word) => {
      const upper = word.toUpperCase();
      if (upper === "INC" || upper === "INC.") return "Inc.";
      if (upper === "CORP" || upper === "CORP.") return "Corp.";
      if (upper === "CO" || upper === "CO.") return "Co.";
      if (upper === "LTD" || upper === "LTD.") return "Ltd.";
      if (upper === "PLC") return "plc";
      if (upper === "HLDGS") return "Holdings";
      if (upper === "HLDG") return "Holding";
      if (upper === "INTL") return "International";
      if (upper === "TECH" || upper === "TECHNOLOGIES") return "Technologies";
      if (upper === "FINL") return "Financial";
      if (upper === "SVCS") return "Services";
      if (upper === "SYS") return "Systems";
      if (upper === "PHARMACEUTICALS") return "Pharmaceuticals";
      if (upper === "MGMT") return "Management";
      if (upper === "GRP") return "Group";
      if (upper === "TR") return "Trust";
      if (upper === "FD" || upper === "FDS") return upper === "FD" ? "Fund" : "Funds";
      if (acronyms.has(upper.replace(/[.,]/g, ""))) return upper;
      if (word.includes("-") || word.includes("/")) {
        return word
          .split(/([-/])/)
          .map((part) =>
            part === "-" || part === "/"
              ? part
              : acronyms.has(part.toUpperCase())
                ? part.toUpperCase()
                : part.charAt(0).toUpperCase() + part.slice(1).toLowerCase()
          )
          .join("");
      }
      return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
    })
    .join(" ");
}

function formatPortfolioValue(val) {
  if (val >= 1e12) return `$${(val / 1e12).toFixed(2)} T`;
  if (val >= 1e9) {
    const b = val / 1e9;
    return `$${b >= 100 ? b.toFixed(1) : b >= 10 ? b.toFixed(1) : b.toFixed(2)} B`;
  }
  if (val >= 1e6) return `$${Math.round(val / 1e6)} M`;
  return `$${Math.round(val).toLocaleString("en-US")}`;
}

function formatQuarter(reportDate) {
  if (!reportDate) return null;
  const parts = reportDate.split("-");
  const year = parts[0];
  const month = parseInt(parts[1], 10);
  if (month <= 3) return `Q1 ${year}`;
  if (month <= 6) return `Q2 ${year}`;
  if (month <= 9) return `Q3 ${year}`;
  return `Q4 ${year}`;
}

function normalizeCusip(raw) {
  return (raw || "").toUpperCase().replace(/[^A-Z0-9]/g, "");
}

function normalizeTicker(raw) {
  if (!raw) return "";
  return raw
    .trim()
    .toUpperCase()
    .replace(/\*+$/g, "")
    .replace(/\//g, ".")
    .replace(/\s+/g, "");
}

function normalizeCompanyKey(name) {
  return decodeXmlEntities(name)
    .toUpperCase()
    .replace(/[^A-Z0-9\s]/g, " ")
    .replace(
      /\b(INCORPORATED|INC|CORPORATION|CORP|COMPANY|CO|LIMITED|LTD|PLC|LP|LLC|NV|SA|AG|SE|HOLDINGS|HOLDING|HLDGS|HLDG|GROUP|GRP|CLASS|CL|COMMON|COM|SHARES|SHS|NEW|DEL|ORD|ADR|ADS|SPONSORED|THE)\b/g,
      " "
    )
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Parse an SEC Form 13F-HR XML Information Table.
 * Supports namespace prefixes (e.g. <ns1:infoTable>, <infoTable>) and filters out options (pure equities only).
 */
export function parseForm13FInfoTableXml(xmlContent, tableValueTotal = null) {
  const itemRegex =
    /<(?:[a-zA-Z0-9_-]+:)?infoTable\b[^>]*>([\s\S]*?)<\/(?:[a-zA-Z0-9_-]+:)?infoTable>/gi;
  const tagExtract = (xml, tag) => {
    const m = xml.match(
      new RegExp(
        `<(?:[a-zA-Z0-9_-]+:)?${tag}\\b[^>]*>([^<]+)<\\/(?:[a-zA-Z0-9_-]+:)?${tag}>`,
        "i"
      )
    );
    return m ? decodeXmlEntities(m[1]) : "";
  };

  const rawEntries = [];
  let match;
  let rawValueSum = 0;

  while ((match = itemRegex.exec(xmlContent)) !== null) {
    const block = match[1];
    const issuer = tagExtract(block, "nameOfIssuer");
    const title = tagExtract(block, "titleOfClass");
    const cusip = normalizeCusip(tagExtract(block, "cusip"));
    const rawVal = parseFloat(tagExtract(block, "value").replace(/,/g, "")) || 0;
    const sshPrnamt = parseFloat(tagExtract(block, "sshPrnamt").replace(/,/g, "")) || 0;
    const sshPrnamtType = tagExtract(block, "sshPrnamtType").toUpperCase();
    const putCall = tagExtract(block, "putCall");

    // Filter out options contracts (Call/Put) and debt/principal-amount notes to isolate pure equity positions
    const isOption = Boolean(putCall || /\b(PUT|CALL|OPTION)\b/i.test(title));
    const isDebt =
      sshPrnamtType === "PRN" ||
      /\b(NOTE|BOND|DEB|CONV|SENIOR|SUBORD|MTN)\b/i.test(title);

    rawValueSum += rawVal;
    rawEntries.push({
      issuer,
      title,
      cusip,
      rawValue: rawVal,
      shares: sshPrnamt,
      isOption,
      isDebt,
    });
  }

  // Determine multiplier: since Jan 2023 SEC 13F values are reported in exact dollars ($1),
  // whereas older/rare filings used thousands ($1,000). Verify using median implied share price
  // across top equity rows (exact dollars => price usually $5-$1000; thousands => price < $1).
  const impliedPrices = rawEntries
    .filter((e) => !e.isOption && !e.isDebt && e.rawValue > 0 && e.shares > 0)
    .sort((a, b) => b.rawValue - a.rawValue)
    .slice(0, 40)
    .map((e) => e.rawValue / e.shares)
    .sort((a, b) => a - b);

  let multiplier = 1;
  if (impliedPrices.length > 0) {
    const medianPrice = impliedPrices[Math.floor(impliedPrices.length / 2)];
    if (medianPrice < 1.5) {
      multiplier = 1000;
    }
  } else if (tableValueTotal && rawValueSum > 0) {
    const ratio = tableValueTotal / rawValueSum;
    if (ratio >= 100) {
      multiplier = 1000;
    }
  }

  // Aggregate pure equity holdings by CUSIP (or uppercase issuer if CUSIP missing)
  const aggregated = new Map();
  let totalEquityValue = 0;
  for (const entry of rawEntries) {
    if (entry.isOption || entry.isDebt) continue;
    if (entry.rawValue <= 0 || entry.shares <= 0) continue;
    const key = entry.cusip || entry.issuer.toUpperCase();
    if (!aggregated.has(key)) {
      aggregated.set(key, {
        issuer: entry.issuer,
        title: entry.title,
        cusip: entry.cusip,
        value: 0,
        shares: 0,
      });
    }
    const item = aggregated.get(key);
    const val = entry.rawValue * multiplier;
    item.value += val;
    item.shares += entry.shares;
    totalEquityValue += val;
  }

  const effectiveTotal = totalEquityValue || (tableValueTotal ? tableValueTotal : rawValueSum * multiplier);

  const sorted = Array.from(aggregated.values())
    .sort((a, b) => b.value - a.value)
    .map((h) => ({
      name: formatIssuerName(h.issuer),
      rawIssuer: h.issuer,
      title: h.title,
      cusip: h.cusip,
      shares: Math.round(h.shares),
      value: Math.round(h.value),
      portfolioWeight:
        effectiveTotal > 0 ? Number(((h.value / effectiveTotal) * 100).toFixed(2)) : 0,
    }));

  return {
    holdingsCount: aggregated.size,
    rawEntriesCount: rawEntries.length,
    equityCount: aggregated.size,
    totalPortfolioValue: effectiveTotal,
    topHoldings: sorted,
  };
}

async function fetchSecJson(url, retries = 2) {
  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      const res = await fetch(url, {
        headers: { "User-Agent": SEC_USER_AGENT },
      });
      if (res.status === 429 && attempt < retries) {
        await sleep(1000 * (attempt + 1));
        continue;
      }
      if (!res.ok) return null;
      return await res.json();
    } catch {
      if (attempt < retries) await sleep(500);
    }
  }
  return null;
}

async function fetchSecText(url, retries = 2) {
  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      const res = await fetch(url, {
        headers: { "User-Agent": SEC_USER_AGENT },
      });
      if (res.status === 429 && attempt < retries) {
        await sleep(1000 * (attempt + 1));
        continue;
      }
      if (!res.ok) return null;
      return await res.text();
    } catch {
      if (attempt < retries) await sleep(500);
    }
  }
  return null;
}

/**
 * Inspect recent SEC EDGAR submissions for a CIK and return the latest two distinct
 * reporting quarters of Form 13F-HR (plus any amendments for those quarters).
 */
async function getRecent13FFilings(cik) {
  const paddedCik = cik.padStart(10, "0");
  const data = await fetchSecJson(`https://data.sec.gov/submissions/CIK${paddedCik}.json`);
  const recent = data?.filings?.recent;
  if (!recent) return null;

  const forms = recent.form || [];
  const filings = [];
  for (let i = 0; i < forms.length; i++) {
    if (forms[i] === "13F-HR" || forms[i] === "13F-HR/A") {
      filings.push({
        form: forms[i],
        filingDate: recent.filingDate[i],
        reportDate: recent.reportDate[i],
        accessionNumber: recent.accessionNumber[i],
        primaryDocument: recent.primaryDocument[i],
      });
    }
  }

  if (filings.length === 0) return null;

  // Group by reportDate (preserve newest reportDate first)
  const byReportDate = new Map();
  for (const f of filings) {
    const key = f.reportDate || f.filingDate;
    if (!byReportDate.has(key)) byReportDate.set(key, []);
    byReportDate.get(key).push(f);
  }

  const sortedReportDates = Array.from(byReportDate.keys()).sort((a, b) => b.localeCompare(a));
  const quarters = sortedReportDates.slice(0, 5).map((rd) => ({
    reportDate: rd,
    candidates: byReportDate.get(rd) || [],
  }));

  return {
    latestReportDate: sortedReportDates[0],
    latestCandidates: quarters[0]?.candidates || [],
    quarters,
  };
}

/**
 * Download and parse a specific SEC Form 13F-HR / 13F-HR/A filing's primary_doc.xml and infotable.xml.
 */
async function fetchAndParse13FFiling(cik, filing) {
  const cleanCik = String(parseInt(cik, 10));
  const cleanAcc = filing.accessionNumber.replace(/-/g, "");
  const baseUrl = `https://www.sec.gov/Archives/edgar/data/${cleanCik}/${cleanAcc}`;

  const indexData = await fetchSecJson(`${baseUrl}/index.json`);
  await sleep(110);
  const items = indexData?.directory?.item || [];
  if (items.length === 0) return null;

  const xmlItems = items.filter(
    (it) =>
      /\.xml$/i.test(it.name) &&
      !/^FilingSummary\.xml$/i.test(it.name) &&
      !/^R\d+\.xml$/i.test(it.name)
  );

  // Identify primary_doc.xml
  const primaryItem =
    xmlItems.find((it) => /primary/i.test(it.name)) ||
    xmlItems.find((it) => it.name.toLowerCase() === (filing.primaryDocument || "").split("/").pop()?.toLowerCase());

  let amendmentType = "";
  let tableValueTotal = null;
  if (primaryItem) {
    const primaryXml = await fetchSecText(`${baseUrl}/${primaryItem.name}`);
    await sleep(110);
    if (primaryXml) {
      const amMatch = primaryXml.match(/<(?:[a-zA-Z0-9]+:)?amendmentType>([^<]+)<\//i);
      if (amMatch) amendmentType = amMatch[1].trim().toUpperCase();
      const tvMatch = primaryXml.match(/<(?:[a-zA-Z0-9]+:)?tableValueTotal>([^<]+)<\//i);
      if (tvMatch) tableValueTotal = parseFloat(tvMatch[1].trim()) || null;
    }
  }

  // Pick the infotable XML (largest non-primary XML file, or one with info/table in name)
  const nonPrimaryXml = xmlItems.filter((it) => it.name !== primaryItem?.name);
  nonPrimaryXml.sort((a, b) => (parseInt(b.size, 10) || 0) - (parseInt(a.size, 10) || 0));
  const infoTableItem =
    nonPrimaryXml.find((it) => /info|table|13f/i.test(it.name)) || nonPrimaryXml[0];

  if (!infoTableItem) return null;

  const infoXml = await fetchSecText(`${baseUrl}/${infoTableItem.name}`);
  await sleep(110);
  if (!infoXml || !/infoTable/i.test(infoXml)) return null;

  const parsed = parseForm13FInfoTableXml(infoXml, tableValueTotal);
  return {
    filing,
    amendmentType,
    ...parsed,
  };
}

/**
 * Pick the full authoritative filing for a reporting quarter.
 * Avoids letting a "NEW HOLDINGS" confidential-treatment 13F-HR/A (which only lists a handful
 * of added rows) overwrite the full quarterly 13F-HR report.
 */
async function fetchBestQuarterFiling(cik, candidates) {
  if (!candidates || candidates.length === 0) return null;
  // Walk newest -> oldest candidates: prefer the latest RESTATEMENT 13F-HR/A or base 13F-HR,
  // skipping NEW HOLDINGS amendments (which only list a subset of confidential-treatment rows).
  let fallbackParsed = null;
  for (const candidate of candidates) {
    const parsed = await fetchAndParse13FFiling(cik, candidate);
    if (!parsed || parsed.holdingsCount === 0) continue;
    if (candidate.form === "13F-HR" || parsed.amendmentType === "RESTATEMENT") {
      return parsed;
    }
    if (!fallbackParsed) {
      fallbackParsed = parsed;
    }
  }
  return fallbackParsed;
}

/**
 * Load or build CUSIP -> { ticker, name } cache using OpenFIGI and SEC company_tickers.json.
 */
function loadCusipCache() {
  if (fs.existsSync(cusipCacheFile)) {
    try {
      return JSON.parse(fs.readFileSync(cusipCacheFile, "utf8"));
    } catch {
      return {};
    }
  }
  return {};
}

function saveCusipCache(cache) {
  const sorted = Object.fromEntries(
    Object.entries(cache).sort(([a], [b]) => a.localeCompare(b))
  );
  fs.writeFileSync(cusipCacheFile, JSON.stringify(sorted, null, 2) + "\n", "utf8");
}

async function loadSecTickerNameMap() {
  const map = new Map();
  const data = await fetchSecJson("https://www.sec.gov/files/company_tickers.json");
  if (!data) return map;
  for (const entry of Object.values(data)) {
    if (!entry?.ticker || !entry?.title) continue;
    const key = normalizeCompanyKey(entry.title);
    if (key && !map.has(key)) {
      map.set(key, {
        ticker: normalizeTicker(entry.ticker),
        name: entry.title,
      });
    }
  }
  return map;
}

async function queryOpenFigiBatch(cusips, includeUsFilter = true) {
  const body = cusips.map((c) =>
    includeUsFilter
      ? { idType: "ID_CUSIP", idValue: c, exchCode: "US" }
      : { idType: "ID_CUSIP", idValue: c }
  );
  const headers = { "Content-Type": "application/json" };
  if (process.env.OPENFIGI_API_KEY) {
    headers["X-OPENFIGI-APIKEY"] = process.env.OPENFIGI_API_KEY;
  }

  for (let attempt = 0; attempt < 4; attempt++) {
    try {
      const res = await fetch("https://api.openfigi.com/v3/mapping", {
        method: "POST",
        headers,
        body: JSON.stringify(body),
      });
      if (res.status === 429) {
        const waitMs = 15000 * (attempt + 1);
        console.log(`   ⏳ OpenFIGI rate limited (429), waiting ${waitMs / 1000}s...`);
        await sleep(waitMs);
        continue;
      }
      if (!res.ok) return null;
      return await res.json();
    } catch {
      await sleep(2000);
    }
  }
  return null;
}

async function resolveCusips(missingEntries, cache, secNameMap) {
  if (missingEntries.length === 0) return;

  const uniqueCusips = Array.from(new Set(missingEntries.map((e) => e.cusip).filter(Boolean)));
  console.log(`🔎 Resolving ${uniqueCusips.length} uncached CUSIPs via OpenFIGI...`);

  const batchSize = process.env.OPENFIGI_API_KEY ? 50 : 10;
  const delayMs = process.env.OPENFIGI_API_KEY ? 400 : 2600;
  const stillMissing = [];

  for (let i = 0; i < uniqueCusips.length; i += batchSize) {
    const batch = uniqueCusips.slice(i, i + batchSize);
    const results = await queryOpenFigiBatch(batch, true);
    if (Array.isArray(results)) {
      results.forEach((resItem, idx) => {
        const cusip = batch[idx];
        const match =
          resItem?.data?.find((d) => d.marketSector === "Equity" && d.ticker) ||
          resItem?.data?.[0];
        if (match?.ticker) {
          cache[cusip] = {
            ticker: normalizeTicker(match.ticker),
            name: formatIssuerName(match.name || ""),
          };
        } else {
          stillMissing.push(cusip);
        }
      });
    } else {
      stillMissing.push(...batch);
    }

    if ((i + batchSize) % 100 === 0 || i + batchSize >= uniqueCusips.length) {
      saveCusipCache(cache);
      console.log(
        `   Resolved batch ${Math.min(i + batchSize, uniqueCusips.length)}/${uniqueCusips.length} CUSIPs`
      );
    }
    if (i + batchSize < uniqueCusips.length) {
      await sleep(delayMs);
    }
  }

  // Fallback pass: SEC company_tickers.json normalized issuer name match
  const issuerByCusip = new Map();
  for (const e of missingEntries) {
    if (e.cusip && !issuerByCusip.has(e.cusip)) {
      issuerByCusip.set(e.cusip, e.rawIssuer || e.name);
    }
  }

  const finalUnresolved = [];
  for (const cusip of stillMissing) {
    const rawIssuer = issuerByCusip.get(cusip) || "";
    const key = normalizeCompanyKey(rawIssuer);
    const secHit = key ? secNameMap.get(key) : null;
    if (secHit?.ticker) {
      cache[cusip] = {
        ticker: secHit.ticker,
        name: formatIssuerName(rawIssuer || secHit.name),
      };
    } else {
      finalUnresolved.push(cusip);
    }
  }

  // Second OpenFIGI pass without US exchange restriction for ADRs / global listings
  if (finalUnresolved.length > 0) {
    for (let i = 0; i < finalUnresolved.length; i += batchSize) {
      const batch = finalUnresolved.slice(i, i + batchSize);
      const results = await queryOpenFigiBatch(batch, false);
      if (Array.isArray(results)) {
        results.forEach((resItem, idx) => {
          const cusip = batch[idx];
          const match =
            resItem?.data?.find((d) => d.marketSector === "Equity" && d.ticker) ||
            resItem?.data?.[0];
          if (match?.ticker) {
            cache[cusip] = {
              ticker: normalizeTicker(match.ticker),
              name: formatIssuerName(match.name || issuerByCusip.get(cusip) || ""),
            };
          }
        });
      }
      if (i + batchSize < finalUnresolved.length) {
        await sleep(delayMs);
      }
    }
  }

  saveCusipCache(cache);
}

function deriveFallbackTicker(rawIssuer, cusip) {
  const words = normalizeCompanyKey(rawIssuer).split(/\s+/).filter(Boolean);
  if (words.length > 0 && words[0].length <= 5 && /^[A-Z]+$/.test(words[0])) {
    return words[0];
  }
  return (cusip || "EQTY").slice(0, 6);
}

function buildSmartMoneyConsensus(investors) {
  const stockMap = new Map();
  for (const inv of investors) {
    const seenForInv = new Set();
    for (const h of inv.topHoldings || []) {
      const ticker = normalizeTicker(h.ticker);
      if (!ticker || seenForInv.has(ticker)) continue;
      seenForInv.add(ticker);

      if (!stockMap.has(ticker)) {
        stockMap.set(ticker, {
          ticker,
          name: h.name,
          holdersCount: 0,
          totalValue: 0,
          weights: [],
          topFunds: [],
          statusCounts: { new: 0, increased: 0, reduced: 0, unmodified: 0 },
        });
      }
      const rec = stockMap.get(ticker);
      rec.holdersCount += 1;
      rec.totalValue += h.value || 0;
      rec.weights.push(h.portfolioWeight || 0);
      if (rec.topFunds.length < 5) {
        rec.topFunds.push(inv.name.split(" ")[0]);
      }
      rec.statusCounts[h.changeStatus] = (rec.statusCounts[h.changeStatus] || 0) + 1;
    }
  }

  return Array.from(stockMap.values())
    .sort((a, b) => b.totalValue - a.totalValue)
    .slice(0, 25)
    .map((item, idx) => {
      const avgWeight = Number(
        (item.weights.reduce((sum, w) => sum + w, 0) / Math.max(1, item.weights.length)).toFixed(2)
      );
      const buyScore = item.statusCounts.increased + item.statusCounts.new * 1.5;
      const sellScore = item.statusCounts.reduced;
      let sentiment = "neutral";
      if (buyScore > sellScore * 2) sentiment = "strong_buy";
      else if (buyScore > sellScore) sentiment = "buy";
      else if (sellScore > buyScore) sentiment = "trim";

      const baseTicker = item.ticker.replace(/\s*\((?:Call|Put)\)/gi, "").trim();

      return {
        rank: idx + 1,
        ticker: item.ticker,
        name: item.name,
        sector: SECTOR_BY_TICKER[item.ticker] || SECTOR_BY_TICKER[baseTicker] || "Broad Market",
        holdersCount: item.holdersCount,
        totalValue: Math.round(item.totalValue),
        avgWeightPct: avgWeight,
        topFunds: item.topFunds,
        sentiment,
      };
    });
}

function formatTotalCapitalTracked(investors) {
  const totalUsd = investors.reduce((sum, inv) => sum + (inv.portfolioValueNum || 0), 0);
  const trillions = totalUsd / 1e12;
  if (trillions >= 1) {
    return `$${trillions.toFixed(1)}+ Trillion`;
  }
  return `$${(totalUsd / 1e9).toFixed(0)}+ Billion`;
}

function detectDominantQuarter(investors, fallback = "Q3 2026") {
  const counts = new Map();
  for (const inv of investors) {
    if (inv.reportPeriod) {
      counts.set(inv.reportPeriod, (counts.get(inv.reportPeriod) || 0) + 1);
    }
  }
  let best = fallback;
  let bestCount = 0;
  for (const [qtr, cnt] of counts.entries()) {
    if (cnt > bestCount) {
      best = qtr;
      bestCount = cnt;
    }
  }
  return best;
}

async function main() {
  console.log("==================================================");
  console.log("🏛️  SEC EDGAR Form 13F-HR Institutional Synchronization");
  console.log(`   Mode: ${FORCE_REFRESH ? "FORCE FULL TOP-50 RE-PARSE" : "INCREMENTAL SYNC"}`);
  console.log("==================================================");

  if (!fs.existsSync(dataFile)) {
    console.error("Master 13F dataset file not found at", dataFile);
    process.exit(1);
  }

  const raw = fs.readFileSync(dataFile, "utf8");
  const payload = JSON.parse(raw);
  const investors = payload.investors || [];

  // Apply verified CIK overrides if any stale CIK remains
  for (const inv of investors) {
    if (CIK_OVERRIDES[inv.id] && inv.cik !== CIK_OVERRIDES[inv.id]) {
      console.log(`🔧 Updating CIK for ${inv.name}: ${inv.cik} -> ${CIK_OVERRIDES[inv.id]}`);
      inv.cik = CIK_OVERRIDES[inv.id];
      inv.secFilingUrl = `https://www.sec.gov/edgar/browse/?CIK=${inv.cik}`;
    }
  }

  console.log(`Loaded ${investors.length} institutional filers from catalog.`);

  const cusipCache = loadCusipCache();
  let updatedCount = 0;
  let checkedCount = 0;
  const parsedUpdates = [];

  for (let i = 0; i < investors.length; i++) {
    const inv = investors[i];
    if (ONLY_IDS && !ONLY_IDS.has(inv.id)) {
      continue;
    }
    const recentInfo = await getRecent13FFilings(inv.cik);
    await sleep(110);

    if (!recentInfo || !recentInfo.latestCandidates.length) {
      console.log(`   ⏭️  [${i + 1}/${investors.length}] ${inv.name} (${inv.cik}): No 13F-HR found on SEC EDGAR`);
      continue;
    }

    checkedCount++;
    const latestMeta = recentInfo.latestCandidates[0];
    const lastSeenDate = inv.lastCheckedFilingDate || inv.filingDate || "";
    const isNewer = latestMeta.filingDate > lastSeenDate;
    const needsTop50Backfill =
      (inv.topHoldings?.length || 0) < MAX_TOP_HOLDINGS &&
      (inv.holdingsCount || 0) > (inv.topHoldings?.length || 0);

    if (!FORCE_REFRESH && !ONLY_IDS && !isNewer && !needsTop50Backfill) {
      continue;
    }

    // Walk recent quarters until we find the latest non-empty filing (skips confidential N/A placeholders)
    let latestParsed = null;
    let latestQuarterIdx = -1;
    for (let qIdx = 0; qIdx < recentInfo.quarters.length; qIdx++) {
      const candidateParsed = await fetchBestQuarterFiling(
        inv.cik,
        recentInfo.quarters[qIdx].candidates
      );
      if (candidateParsed && candidateParsed.topHoldings.length > 0) {
        latestParsed = candidateParsed;
        latestQuarterIdx = qIdx;
        break;
      }
    }

    if (!latestParsed || latestParsed.topHoldings.length === 0) {
      console.log(`   ⚠️  [${i + 1}/${investors.length}] ${inv.name}: Could not parse 13F-HR XML`);
      continue;
    }

    // Fetch previous non-empty quarter filing to compute true QoQ share changes
    let prevParsed = null;
    for (let qIdx = latestQuarterIdx + 1; qIdx < recentInfo.quarters.length; qIdx++) {
      const candidatePrev = await fetchBestQuarterFiling(
        inv.cik,
        recentInfo.quarters[qIdx].candidates
      );
      if (candidatePrev && candidatePrev.topHoldings.length > 0) {
        prevParsed = candidatePrev;
        break;
      }
    }
    const prevSharesByCusip = new Map();
    if (prevParsed && prevParsed.topHoldings.length > 0) {
      for (const h of prevParsed.topHoldings) {
        const key = h.cusip || h.rawIssuer.toUpperCase();
        prevSharesByCusip.set(key, h.shares);
      }
    }

    const top50Raw = latestParsed.topHoldings.slice(0, MAX_TOP_HOLDINGS).map((h) => {
      const key = h.cusip || h.rawIssuer.toUpperCase();
      let changeStatus = "unmodified";
      let changePct;

      if (prevSharesByCusip.size > 0) {
        const prevShares = prevSharesByCusip.get(key);
        if (!prevShares) {
          changeStatus = "new";
        } else {
          const pct = ((h.shares - prevShares) / prevShares) * 100;
          if (Math.abs(pct) < 0.05) {
            changeStatus = "unmodified";
          } else if (pct > 0) {
            changeStatus = "increased";
            changePct = Number(Math.min(pct, 9999.9).toFixed(1));
          } else {
            changeStatus = "reduced";
            changePct = Number(Math.max(pct, -99.9).toFixed(1));
          }
        }
      }

      return {
        ...h,
        changeStatus,
        ...(changePct !== undefined ? { changePct } : {}),
      };
    });

    parsedUpdates.push({
      investor: inv,
      latestMeta,
      latestParsed,
      top50Raw,
    });
    updatedCount++;

    console.log(
      `   ✅ [${i + 1}/${investors.length}] ${inv.name}: ${top50Raw.length} top holdings / ${latestParsed.holdingsCount} total equities | ${formatPortfolioValue(latestParsed.totalPortfolioValue)} | ${formatQuarter(latestParsed.filing.reportDate)} (${latestParsed.filing.filingDate})`
    );
  }

  // Resolve any uncached CUSIPs across all parsed Top 50 holdings
  if (parsedUpdates.length > 0) {
    const missingCusipEntries = [];
    for (const upd of parsedUpdates) {
      for (const h of upd.top50Raw) {
        if (h.cusip && !cusipCache[h.cusip]) {
          missingCusipEntries.push(h);
        }
      }
    }

    if (missingCusipEntries.length > 0) {
      const secNameMap = await loadSecTickerNameMap();
      await resolveCusips(missingCusipEntries, cusipCache, secNameMap);
    }

    // Apply parsed Top 50 holdings and updated metrics to each investor
    for (const { investor, latestMeta, latestParsed, top50Raw } of parsedUpdates) {
      const resolvedHoldings = top50Raw.map((h) => {
        const cached = h.cusip ? cusipCache[h.cusip] : null;
        const ticker = cached?.ticker || deriveFallbackTicker(h.rawIssuer, h.cusip);
        const displayName = h.name || cached?.name || h.rawIssuer;
        return {
          ticker,
          name: displayName,
          shares: h.shares,
          value: h.value,
          portfolioWeight: h.portfolioWeight,
          changeStatus: h.changeStatus,
          ...(h.changePct !== undefined ? { changePct: h.changePct } : {}),
        };
      });

      const qtr = formatQuarter(latestParsed.filing.reportDate) || investor.reportPeriod;
      const totalVal = Math.round(latestParsed.totalPortfolioValue);
      const top10Pct = Number(
        Math.min(
          100,
          resolvedHoldings.slice(0, 10).reduce((sum, h) => sum + h.portfolioWeight, 0)
        ).toFixed(1)
      );

      investor.reportPeriod = qtr;
      investor.filingDate = latestParsed.filing.filingDate;
      if (latestMeta?.filingDate && latestMeta.filingDate > latestParsed.filing.filingDate) {
        investor.lastCheckedFilingDate = latestMeta.filingDate;
      } else {
        delete investor.lastCheckedFilingDate;
      }
      investor.portfolioValueNum = totalVal;
      investor.portfolioValue = formatPortfolioValue(totalVal);
      investor.holdingsCount = latestParsed.holdingsCount;
      investor.top10ConcentrationPct = top10Pct;
      investor.topHoldings = resolvedHoldings;
    }

    // Sort investors descending by Portfolio Value (AUM)
    investors.sort((a, b) => (b.portfolioValueNum || 0) - (a.portfolioValueNum || 0));

    // Recompute aggregate dataset stats & Smart Money Consensus
    payload.investors = investors;
    payload.reportingQuarter = detectDominantQuarter(investors, payload.reportingQuarter || "Q3 2026");
    payload.totalInvestorsTracked = investors.length;
    payload.totalCapitalTracked = formatTotalCapitalTracked(investors);
    payload.consensus = buildSmartMoneyConsensus(investors);
  }

  if (updatedCount > 0 || checkedCount > 0) {
    payload.updatedAt = new Date().toISOString();
    fs.writeFileSync(dataFile, JSON.stringify(payload, null, 2) + "\n", "utf8");

    // Also synchronize src/data/institutional13FData.ts
    if (fs.existsSync(srcDataFile)) {
      const tsContent = `// Auto-generated Form 13F Institutional Investors Master Dataset
// Sourced from SEC EDGAR 13F-HR regulatory filings
import type {
  InstitutionalInvestor13F,
  ConsensusHolding,
} from "../types/institutional13F";

export const FILING_SEASON_INFO = {
  currentQuarter: "${payload.reportingQuarter || "Q3 2026"}",
  filingDeadline: "${payload.filingDeadline || "2026-11-14"}",
  nextFilingDeadline: "${payload.nextDeadline || "2027-02-14"}",
  totalCapitalTracked: "${payload.totalCapitalTracked || "$18.4+ Trillion"}",
  activeFilersCount: ${investors.length},
  dataSource: "SEC EDGAR Form 13F-HR Disclosures",
  updatedAt: "${payload.updatedAt}",
};

export const TOP_100_INSTITUTIONAL_INVESTORS: InstitutionalInvestor13F[] = ${JSON.stringify(investors, null, 2)};

export const SMART_MONEY_CONSENSUS_TOP_25: ConsensusHolding[] = ${JSON.stringify(payload.consensus || [], null, 2)};
`;
      fs.writeFileSync(srcDataFile, tsContent, "utf8");
    }

    console.log("==================================================");
    if (updatedCount > 0) {
      console.log(
        `🎉 13F Sync Complete: Updated ${updatedCount} institutional manager portfolios (Top ${MAX_TOP_HOLDINGS} holdings, verified ${checkedCount}/${investors.length}).`
      );
    } else {
      console.log(
        `✓ 13F Sync Complete: Verified ${checkedCount}/${investors.length} institutional managers against SEC EDGAR. Updated refresh timestamp.`
      );
    }
    console.log("==================================================");
  } else {
    console.log("==================================================");
    console.log(
      `⚠️ 13F Sync Warning: Unable to verify filings against SEC EDGAR (0/${investors.length} reachable). Preserved existing timestamp.`
    );
    console.log("==================================================");
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === __filename) {
  main().catch((err) => {
    console.error("❌ Failed to sync 13F data:", err);
    process.exit(1);
  });
}
