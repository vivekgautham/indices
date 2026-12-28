import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, "..");
const srcDataDir = path.join(rootDir, "src", "data");
const publicDataDir = path.join(rootDir, "public", "data");

const YAHOO_HOSTS = [
  "https://query2.finance.yahoo.com",
  "https://query1.finance.yahoo.com",
];

const YAHOO_USER_AGENTS = [
  "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)",
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64)",
  "Mozilla/5.0 (X11; Linux x86_64)",
];

// Known non-US or mutual-fund tickers to exclude so only US-listed ETF proxies are selected
const NON_US_OR_UCITS_TICKERS = new Set([
  "CSPX",
  "VUAA",
  "VUSA",
  "CNDX",
  "EQQQ",
  "EQQU",
  "EQAC",
  "EWSP",
  "ISPE",
  "IUIT",
  "XLKS",
  "XLKT",
  "SPY4",
  "IJPH",
  "ISP6",
  "USDV",
  "R2US",
  "CIND",
  "IUES",
  "IUEN",
  "IUCS",
  "IUIS",
  "IUID",
  "SMGB",
  "VWRA",
  "VWRD",
  "VHYA",
  "VHYD",
  "SUAG",
  "IUAG",
  "DTLA",
  "IDTL",
  "IB01",
  "IBTM",
  "CBU0",
  "CTYM",
  "SSAC",
  "IAEX",
  "LCUS",
  "MASPTOP50",
  "MON100",
  "MAFANG",
]);

const MUTUAL_FUND_TICKERS = new Set([
  "VTSAX",
  "VLCAX",
  "VTIAX",
  "VBTLX",
  "VFIAX",
  "VSMAX",
  "VIMAX",
  "SWPPX",
  "SWTSX",
  "FXAIX",
  "FSKAX",
]);

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function formatExchangeDate(timestampSec, meta) {
  const tz = meta?.exchangeTimezoneName;
  if (tz) {
    try {
      const parts = new Intl.DateTimeFormat("en-US", {
        timeZone: tz,
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
      }).formatToParts(new Date(timestampSec * 1000));
      const year = parts.find((p) => p.type === "year")?.value;
      const month = parts.find((p) => p.type === "month")?.value;
      const day = parts.find((p) => p.type === "day")?.value;
      if (year && month && day) {
        return `${year}-${month}-${day}`;
      }
    } catch {
      // Fallback to gmtoffset
    }
  }
  const offset = typeof meta?.gmtoffset === "number" ? meta.gmtoffset : 0;
  return new Date((timestampSec + offset) * 1000).toISOString().split("T")[0];
}

function isLeveragedOrInverseEtf(etf) {
  const text = `${etf.name || ""} ${etf.strategyNote || ""}`;
  if (
    /\b(2x|3x|-1x|-2x|-3x|ultra|ultrashort|bull\s*[23]x|bear\s*[23]x|daily\s+[23]x|leveraged|inverse)\b/i.test(
      text,
    )
  ) {
    return true;
  }
  return /^(TQQQ|SQQQ|UPRO|SPXU|SOXL|SOXS|TMF|TNA|LABU|FAS|TECL|UDOW|QLD|SSO|BIB|NVDL|CONL)$/i.test(
    etf.ticker,
  );
}

function isActivelyManaged(etf) {
  if (etf.trackingType === "active") return true;
  if (etf.trackingType === "passive") return false;
  return /\bactive\b/i.test(etf.name || "");
}

function isPeerComparisonEtf(etf) {
  return /\bpeer\b/i.test(etf.name || "");
}

function isUsListedEtf(etf) {
  const raw = etf.ticker.trim().toUpperCase();
  const name = `${etf.name || ""} ${etf.strategyNote || ""}`;
  if (!/^[A-Z]{1,5}$/.test(raw)) return false;
  if (NON_US_OR_UCITS_TICKERS.has(raw)) return false;
  if (MUTUAL_FUND_TICKERS.has(raw)) return false;
  if (
    /\b(UCITS|NSE India|TSX|HKEX|SSE China|SZSE China|LSE:|Tokyo Stock Exchange)\b/i.test(
      name,
    )
  ) {
    return false;
  }
  return true;
}

/**
 * Selects ordered candidate 1x passive U.S.-listed tracking ETFs
 * strictly for U.S. domestic market indices (region === "United States").
 */
function getUsIndexProxyCandidates(index) {
  if (index.region !== "United States") return [];
  if (index.assetClass === "Volatility") return [];

  return (index.trackingEtfs || [])
    .filter(
      (e) =>
        !isActivelyManaged(e) &&
        !isLeveragedOrInverseEtf(e) &&
        !isPeerComparisonEtf(e) &&
        isUsListedEtf(e),
    )
    .map((e) => ({
      ticker: e.ticker.trim().toUpperCase(),
      yahooSymbol: e.ticker.trim().toUpperCase(),
      name: e.name,
    }));
}

async function fetchYahooDailyHistory(yahooSymbol, range = "6y") {
  const encoded = encodeURIComponent(yahooSymbol);
  for (let attempt = 0; attempt < 3; attempt++) {
    const host = YAHOO_HOSTS[attempt % YAHOO_HOSTS.length];
    const ua = YAHOO_USER_AGENTS[attempt % YAHOO_USER_AGENTS.length];
    const url = `${host}/v8/finance/chart/${encoded}?interval=1d&range=${range}`;
    try {
      const res = await fetch(url, {
        headers: {
          "User-Agent": ua,
          Accept: "application/json",
        },
      });
      if (res.status === 429 || res.status >= 500) {
        await sleep(450 * (attempt + 1));
        continue;
      }
      if (!res.ok) {
        return null;
      }
      const data = await res.json();
      const result = data.chart?.result?.[0];
      if (!result) return null;

      const meta = result.meta || {};
      const currency = (meta.currency || "USD").trim().toUpperCase();
      if (currency !== "USD") return null;

      const timestamps = result.timestamp || [];
      const closes = result.indicators?.quote?.[0]?.close || [];
      const adjCloses = result.indicators?.adjclose?.[0]?.adjclose || [];

      const byDate = new Map();
      for (let i = 0; i < timestamps.length; i++) {
        const close = closes[i];
        const adj = adjCloses[i] ?? close;
        if (
          close != null &&
          !isNaN(close) &&
          close > 0 &&
          adj != null &&
          !isNaN(adj) &&
          adj > 0
        ) {
          const date = formatExchangeDate(timestamps[i], meta);
          byDate.set(date, { date, close, adjClose: adj });
        }
      }

      const bars = [...byDate.values()].sort((a, b) =>
        a.date.localeCompare(b.date),
      );
      if (bars.length === 0) return null;

      return {
        currency: "USD",
        bars,
      };
    } catch {
      if (attempt < 2) {
        await sleep(300 * (attempt + 1));
      }
    }
  }
  return null;
}

function findLastBarOnOrBefore(bars, targetDate, minDate = null) {
  let found = null;
  for (const bar of bars) {
    if (bar.date <= targetDate) {
      found = bar;
    } else {
      break;
    }
  }
  if (found && minDate && found.date < minDate) {
    return null;
  }
  return found;
}

function findFirstBarBetween(bars, startDate, endDate) {
  for (const bar of bars) {
    if (bar.date >= startDate && bar.date <= endDate) {
      return bar;
    }
    if (bar.date > endDate) break;
  }
  return null;
}

function computeYearReturn(history, year, currentYear) {
  const { bars } = history;
  if (!bars || bars.length < 10) return null;

  // Baseline: last trading day of (year - 1), or Jan 1-5 if newly launched at start of year
  let startBar = findLastBarOnOrBefore(
    bars,
    `${year - 1}-12-31`,
    `${year - 1}-12-10`,
  );
  if (!startBar) {
    if (bars[0].date >= `${year}-01-01` && bars[0].date <= `${year}-01-05`) {
      startBar = findFirstBarBetween(bars, `${year}-01-01`, `${year}-01-05`);
    }
  }
  if (!startBar) return null;

  const minEndDate = year < currentYear ? `${year}-12-15` : `${year}-01-05`;
  const endBar = findLastBarOnOrBefore(bars, `${year}-12-31`, minEndDate);
  if (!endBar || endBar.date <= startBar.date) return null;

  // Guard against any unadjusted split step (>65% 1-day jump)
  let prevBar = null;
  for (const b of bars) {
    if (b.date < startBar.date) continue;
    if (b.date > endBar.date) break;
    if (prevBar) {
      const step = b.adjClose / prevBar.adjClose;
      if (step > 1.65 || step < 0.6) {
        return null;
      }
    }
    prevBar = b;
  }

  const totalReturnPct = (endBar.adjClose / startBar.adjClose - 1) * 100;
  const priceReturnPct = (endBar.close / startBar.close - 1) * 100;
  const dividendContributionPct = totalReturnPct - priceReturnPct;

  return {
    totalReturnPct: Number(totalReturnPct.toFixed(2)),
    priceReturnPct: Number(priceReturnPct.toFixed(2)),
    dividendContributionPct: Number(dividendContributionPct.toFixed(2)),
    startDate: startBar.date,
    endDate: endBar.date,
  };
}

async function mapConcurrent(items, limit, worker) {
  const results = new Array(items.length);
  let cursor = 0;
  async function run() {
    while (cursor < items.length) {
      const idx = cursor++;
      results[idx] = await worker(items[idx], idx);
    }
  }
  await Promise.all(
    Array.from({ length: Math.min(limit, items.length) }, () => run()),
  );
  return results;
}

async function main() {
  console.log("=====================================================");
  console.log("🏆 Fetching 5-Year U.S. Index Total Return Leaderboard");
  console.log("=====================================================");

  const indicesJsonPath = path.join(publicDataDir, "indices.json");
  if (!fs.existsSync(indicesJsonPath)) {
    throw new Error(
      `Missing ${indicesJsonPath}. Run 'npm run build' first if indices.json has not been generated.`,
    );
  }
  const { indices } = JSON.parse(fs.readFileSync(indicesJsonPath, "utf8"));

  const existingFile = path.join(srcDataDir, "indexLeaderboardData.json");
  let existingByIndexId = new Map();
  if (fs.existsSync(existingFile)) {
    try {
      const parsed = JSON.parse(fs.readFileSync(existingFile, "utf8"));
      for (const item of parsed.benchmarks || []) {
        existingByIndexId.set(item.indexId, item);
      }
    } catch {
      existingByIndexId = new Map();
    }
  }

  const now = new Date();
  const currentYear = now.getUTCFullYear();
  const years = [
    currentYear,
    currentYear - 1,
    currentYear - 2,
    currentYear - 3,
    currentYear - 4,
  ];

  console.log(`📅 Target Years: ${years.join(", ")} (U.S. Market Indices Only)`);

  const usIndicesSet = new Set(
    indices.filter((i) => i.region === "United States").map((i) => i.id),
  );

  const indexCandidates = indices
    .filter((index) => index.region === "United States")
    .map((index) => ({
      index,
      candidates: getUsIndexProxyCandidates(index),
    }));

  const uniqueYahooSymbols = new Set();
  for (const { candidates } of indexCandidates) {
    for (const c of candidates) {
      uniqueYahooSymbols.add(c.yahooSymbol);
    }
  }

  const symbolList = [...uniqueYahooSymbols];
  console.log(
    `📈 Fetching 6Y adjusted-close series for ${symbolList.length} U.S.-listed ETF proxies...`,
  );

  const historyCache = new Map();
  let fetchedCount = 0;
  await mapConcurrent(symbolList, 10, async (sym) => {
    const hist = await fetchYahooDailyHistory(sym, "6y");
    if (hist) {
      historyCache.set(sym, hist);
      fetchedCount++;
    }
  });
  console.log(
    `✓ Successfully fetched ${fetchedCount}/${symbolList.length} U.S. Yahoo Finance series`,
  );

  const benchmarks = [];
  let latestAsOfDate = "";

  for (const { index, candidates } of indexCandidates) {
    if (!usIndicesSet.has(index.id) || candidates.length === 0) continue;

    const existing = existingByIndexId.get(index.id);
    const returns = {};
    let chosenPrimary = null;

    for (const cand of candidates) {
      const hist = historyCache.get(cand.yahooSymbol);
      if (!hist) continue;
      if (!chosenPrimary) {
        chosenPrimary = cand;
      }
      for (const yr of years) {
        if (returns[yr]) continue;
        const yrRet = computeYearReturn(hist, yr, currentYear);
        if (yrRet) {
          returns[yr] = {
            totalReturnPct: yrRet.totalReturnPct,
            priceReturnPct: yrRet.priceReturnPct,
            dividendContributionPct: yrRet.dividendContributionPct,
            proxyTicker: cand.ticker,
          };
          if (yr === currentYear && yrRet.endDate > latestAsOfDate) {
            latestAsOfDate = yrRet.endDate;
          }
        }
      }
    }

    if (existing?.returns && !existing.fxAdjusted) {
      for (const yr of years) {
        if (!returns[yr] && existing.returns[yr]) {
          const prev = existing.returns[yr];
          returns[yr] = {
            totalReturnPct: prev.totalReturnPct,
            priceReturnPct: prev.priceReturnPct,
            dividendContributionPct: prev.dividendContributionPct,
            proxyTicker: prev.proxyTicker,
          };
        }
      }
    }

    if (Object.keys(returns).length === 0) {
      continue;
    }

    benchmarks.push({
      indexId: index.id,
      proxyTicker: chosenPrimary?.ticker || existing?.proxyTicker || "",
      yahooSymbol: chosenPrimary?.yahooSymbol || existing?.yahooSymbol || "",
      proxyName: chosenPrimary?.name || existing?.proxyName || "",
      currency: "USD",
      returns,
    });
  }

  if (benchmarks.length === 0) {
    console.error("⚠️ 0 U.S. leaderboard benchmarks computed; aborting write.");
    process.exit(1);
  }

  for (const yr of years) {
    const top = benchmarks
      .filter((b) => b.returns[yr] != null)
      .sort(
        (a, b) =>
          b.returns[yr].totalReturnPct - a.returns[yr].totalReturnPct,
      )
      .slice(0, 5);
    console.log(
      `\n🏅 ${yr} U.S. Top 5 (${benchmarks.filter((b) => b.returns[yr] != null).length} U.S. benchmarks):`,
    );
    top.forEach((b, i) => {
      const r = b.returns[yr];
      console.log(
        `  #${i + 1} ${b.indexId.padEnd(40)} [${r.proxyTicker.padEnd(6)}] TR: ${r.totalReturnPct >= 0 ? "+" : ""}${r.totalReturnPct.toFixed(2)}% (Price: ${r.priceReturnPct >= 0 ? "+" : ""}${r.priceReturnPct.toFixed(2)}%, Div: ${r.dividendContributionPct >= 0 ? "+" : ""}${r.dividendContributionPct.toFixed(2)}%)`,
      );
    });
  }

  const payload = {
    updatedAt: new Date().toISOString(),
    asOfDate: latestAsOfDate || now.toISOString().split("T")[0],
    currentYear,
    years,
    region: "United States",
    benchmarkCount: benchmarks.length,
    methodology:
      "USD Total Return for U.S. domestic market indices assuming dividend and distribution reinvestment via Yahoo Finance Adjusted Close on U.S.-listed 1x passive tracking ETFs.",
    benchmarks,
  };

  const jsonStr = JSON.stringify(payload, null, 2) + "\n";
  const compactJsonStr = JSON.stringify(payload) + "\n";

  if (!fs.existsSync(srcDataDir)) fs.mkdirSync(srcDataDir, { recursive: true });
  if (!fs.existsSync(publicDataDir))
    fs.mkdirSync(publicDataDir, { recursive: true });

  fs.writeFileSync(
    path.join(srcDataDir, "indexLeaderboardData.json"),
    compactJsonStr,
    "utf8",
  );
  fs.writeFileSync(
    path.join(publicDataDir, "index-leaderboard.json"),
    jsonStr,
    "utf8",
  );

  const kb = (Buffer.byteLength(compactJsonStr, "utf8") / 1024).toFixed(1);
  console.log("\n=====================================================");
  console.log(
    `🎉 U.S. Index Leaderboard Saved (${benchmarks.length} U.S. benchmarks, ${kb} KB)`,
  );
  console.log("=====================================================");
}

main().catch((err) => {
  console.error("FATAL: Failed to generate U.S. leaderboard data:", err);
  process.exit(1);
});
