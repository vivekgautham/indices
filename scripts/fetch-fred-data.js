import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, "..");
const srcDataDir = path.join(rootDir, "src", "data");
const publicDataDir = path.join(rootDir, "public", "data");

const FRED_API_KEY = process.env.FRED_API_KEY || "";

const SERIES = [
  // Major U.S. Equity Benchmarks
  {
    id: "SP500",
    name: "S&P 500",
    category: "equity",
    yahooTicker: "^GSPC",
  },
  {
    id: "SP500EW",
    name: "S&P 500 Equal Weight",
    category: "equity",
    yahooTicker: "^SPXEW",
  },
  {
    id: "NASDAQ100",
    name: "NASDAQ 100",
    category: "equity",
    yahooTicker: "^NDX",
  },
  {
    id: "NASDAQCOM",
    name: "NASDAQ Composite",
    category: "equity",
    yahooTicker: "^IXIC",
  },
  {
    id: "DJIA",
    name: "Dow Jones Industrial Average",
    category: "equity",
    yahooTicker: "^DJI",
  },
  { id: "RUI", name: "Russell 1000", category: "equity", yahooTicker: "^RUI" },
  { id: "RUT", name: "Russell 2000", category: "equity", yahooTicker: "^RUT" },
  {
    id: "MSCI_USA",
    name: "MSCI USA Index (Proxy: PBUS)",
    category: "equity",
    yahooTicker: "PBUS",
  },
  {
    id: "VIXCLS",
    name: "CBOE Volatility Index (VIX)",
    category: "equity",
    yahooTicker: "^VIX",
  },

  // Economic, Global & Macro Indexes
  {
    id: "DTWEXBGS",
    name: "Trade-Weighted U.S. Dollar Index",
    category: "macro",
  },
  { id: "DCOILWTICO", name: "Crude Oil (WTI)", category: "macro" },
  {
    id: "GOLD",
    name: "Gold (LBMA / COMEX Continuous)",
    category: "macro",
    yahooTicker: "GC=F",
  },
  {
    id: "MORTGAGE30US",
    name: "30-Year Fixed Mortgage Rate",
    category: "macro",
  },
  {
    id: "GDPC1",
    name: "Real Gross Domestic Product (Real GDP)",
    category: "macro",
  },

  // Major International Equity Benchmarks
  {
    id: "FTSE_100",
    name: "FTSE 100 Index",
    category: "international",
    yahooTicker: "^FTSE",
  },
  {
    id: "NIKKEI_225",
    name: "Nikkei 225 Stock Average",
    category: "international",
    yahooTicker: "^N225",
  },
  {
    id: "DAX_40",
    name: "DAX 40 Performance Index",
    category: "international",
    yahooTicker: "^GDAXI",
  },
  {
    id: "EURO_STOXX_50",
    name: "EURO STOXX 50 Index",
    category: "international",
    yahooTicker: "^STOXX50E",
  },
  {
    id: "CAC_40",
    name: "CAC 40 Index",
    category: "international",
    yahooTicker: "^FCHI",
  },
  {
    id: "HANG_SENG",
    name: "Hang Seng Index",
    category: "international",
    yahooTicker: "^HSI",
  },
  {
    id: "TSX_COMPOSITE",
    name: "S&P/TSX Composite Index",
    category: "international",
    yahooTicker: "^GSPTSE",
  },
  {
    id: "ASX_200",
    name: "S&P/ASX 200 Index",
    category: "international",
    yahooTicker: "^AXJO",
  },
  {
    id: "NIFTY_50",
    name: "Nifty 50 Index",
    category: "international",
    yahooTicker: "^NSEI",
  },
  {
    id: "KOSPI",
    name: "KOSPI Composite Index",
    category: "international",
    yahooTicker: "^KS11",
  },
  {
    id: "IBOVESPA",
    name: "B3 Ibovespa Index (Brazil)",
    category: "international",
    yahooTicker: "^BVSP",
  },
  {
    id: "CSI_300",
    name: "CSI 300 Index (China A-Shares)",
    category: "international",
    yahooTicker: "000300.SS",
  },
  {
    id: "TAIEX",
    name: "Taiwan TAIEX Index",
    category: "international",
    yahooTicker: "^TWII",
  },
  {
    id: "SMI",
    name: "Swiss Market Index (SMI)",
    category: "international",
    yahooTicker: "^SSMI",
  },
  {
    id: "MEXICO_IPC",
    name: "S&P/BMV IPC Index (Mexico)",
    category: "international",
    yahooTicker: "^MXX",
  },
  {
    id: "STI",
    name: "FTSE Straits Times Index (Singapore)",
    category: "international",
    yahooTicker: "^STI",
  },
  {
    id: "FTSE_MIB",
    name: "FTSE MIB Index (Italy)",
    category: "international",
    yahooTicker: "FTSEMIB.MI",
  },
  {
    id: "MSCI_EAFE",
    name: "MSCI EAFE Index (Proxy)",
    category: "international",
    yahooTicker: "EFA",
  },
  {
    id: "MSCI_EM",
    name: "MSCI Emerging Markets Index (Proxy)",
    category: "international",
    yahooTicker: "EEM",
  },

  // U.S. Treasury Yields & Bond Benchmarks
  {
    id: "DGS3MO",
    name: "3-Month Treasury Constant Maturity Rate",
    category: "bond",
  },
  {
    id: "DGS2",
    name: "2-Year Treasury Constant Maturity Rate",
    category: "bond",
  },
  {
    id: "DGS5",
    name: "5-Year Treasury Constant Maturity Rate",
    category: "bond",
  },
  {
    id: "DGS10",
    name: "10-Year Treasury Constant Maturity Rate",
    category: "bond",
  },
  {
    id: "DGS30",
    name: "30-Year Treasury Constant Maturity Rate",
    category: "bond",
  },
  {
    id: "T10Y2Y",
    name: "10-Year minus 2-Year Treasury Yield Spread",
    category: "bond",
  },
  {
    id: "T10Y3M",
    name: "10-Year minus 3-Month Treasury Yield Spread",
    category: "bond",
  },
  {
    id: "DFII10",
    name: "10-Year Real Yield (TIPS)",
    category: "bond",
  },
  {
    id: "EFFR",
    name: "Federal Funds Effective Rate",
    category: "bond",
  },
  {
    id: "BAMLH0A0HYM2",
    name: "US High Yield Option-Adjusted Spread",
    category: "bond",
  },
  {
    id: "AGG_BOND",
    name: "Bloomberg U.S. Aggregate Bond (Proxy)",
    category: "bond",
    yahooTicker: "AGG",
  },
  {
    id: "TLT_BOND",
    name: "ICE U.S. Treasury 20+ Year Bond (Proxy)",
    category: "bond",
    yahooTicker: "TLT",
  },
  {
    id: "LQD_BOND",
    name: "iBoxx USD Liquid Investment Grade (Proxy)",
    category: "bond",
    yahooTicker: "LQD",
  },
  {
    id: "HYG_BOND",
    name: "iBoxx USD Liquid High Yield (Proxy)",
    category: "bond",
    yahooTicker: "HYG",
  },
  {
    id: "SCYB_BOND",
    name: "ICE BofA US Cash Pay High Yield (Proxy: SCYB)",
    category: "bond",
    yahooTicker: "SCYB",
  },
  {
    id: "TIP_BOND",
    name: "Bloomberg U.S. TIPS Index (Proxy)",
    category: "bond",
    yahooTicker: "TIP",
  },
  {
    id: "MOVE_INDEX",
    name: "ICE BofA MOVE Index (Treasury Volatility)",
    category: "bond",
    yahooTicker: "^MOVE",
  },
];

function downsamplePoints(points) {
  // Downsample for optimized 5-year payload:
  // Last 252 points (~1 trading year): keep 100% daily
  // Prior to 1 year: keep 1 per 5 points (~weekly)
  const fiveYears = points.slice(-1260);
  if (fiveYears.length <= 252) {
    return fiveYears;
  }
  const recent = fiveYears.slice(-252);
  const older = fiveYears.slice(0, -252).filter((_, idx) => idx % 5 === 0);
  return [...older, ...recent];
}

const YAHOO_BENCHMARK_MAP = {
  SP500: "^GSPC",
  SP500EW: "^SPXEW",
  NASDAQ100: "^NDX",
  NASDAQCOM: "^IXIC",
  DJIA: "^DJI",
  RUI: "^RUI",
  RUT: "^RUT",
  VIXCLS: "^VIX",
  MOVE_INDEX: "^MOVE",
  GOLD: "GC=F",
};

const YAHOO_HOSTS = [
  "https://query1.finance.yahoo.com",
  "https://query2.finance.yahoo.com",
];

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
      // Fall through to gmtoffset
    }
  }
  const offset = typeof meta?.gmtoffset === "number" ? meta.gmtoffset : 0;
  return new Date((timestampSec + offset) * 1000).toISOString().split("T")[0];
}

function mergePointSeries(basePoints, overlayPoints, { onlyNewer = false } = {}) {
  const map = new Map();
  let lastBaseDate = "";
  for (const [date, val] of basePoints || []) {
    if (date && val != null && !isNaN(val)) {
      map.set(date, Number(Number(val).toFixed(2)));
      if (date > lastBaseDate) {
        lastBaseDate = date;
      }
    }
  }
  for (const [date, val] of overlayPoints || []) {
    if (date && val != null && !isNaN(val)) {
      if (!onlyNewer || !lastBaseDate || date > lastBaseDate) {
        map.set(date, Number(Number(val).toFixed(2)));
      }
    }
  }
  return [...map.entries()].sort((a, b) => a[0].localeCompare(b[0]));
}

const YAHOO_USER_AGENTS = [
  "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)",
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64)",
  "Mozilla/5.0 (X11; Linux x86_64)",
];

async function fetchYahooChart(
  ticker,
  range = "5y",
  { includeMetaLive = false } = {},
) {
  const encodedTicker = encodeURIComponent(ticker);
  const startHostIdx = range === "5y" ? 1 : 0;

  for (let attempt = 0; attempt < 3; attempt++) {
    const host = YAHOO_HOSTS[(startHostIdx + attempt) % YAHOO_HOSTS.length];
    const ua = YAHOO_USER_AGENTS[attempt % YAHOO_USER_AGENTS.length];
    const url = `${host}/v8/finance/chart/${encodedTicker}?interval=1d&range=${range}`;
    try {
      const res = await fetch(url, {
        headers: {
          "User-Agent": ua,
          Accept: "application/json",
        },
      });
      if (res.status === 429 || res.status >= 500) {
        await sleep(400 * (attempt + 1));
        continue;
      }
      if (!res.ok) {
        continue;
      }
      const data = await res.json();
      const result = data.chart?.result?.[0];
      if (!result) continue;

      const meta = result.meta;
      const timestamps = result.timestamp || [];
      const quotes = result.indicators?.quote?.[0]?.close || [];
      const pointMap = new Map();

      for (let i = 0; i < timestamps.length; i++) {
        const val = quotes[i];
        if (val != null && !isNaN(val)) {
          const date = formatExchangeDate(timestamps[i], meta);
          pointMap.set(date, Number(val.toFixed(2)));
        }
      }

      if (
        includeMetaLive &&
        meta?.regularMarketTime &&
        meta?.regularMarketPrice != null &&
        !isNaN(meta.regularMarketPrice)
      ) {
        const rmDate = formatExchangeDate(meta.regularMarketTime, meta);
        const existingDates = [...pointMap.keys()].sort();
        const latestBarDate = existingDates[existingDates.length - 1] || "";
        if (!latestBarDate || rmDate >= latestBarDate) {
          pointMap.set(rmDate, Number(meta.regularMarketPrice.toFixed(2)));
        }
      }

      const points = [...pointMap.entries()].sort((a, b) =>
        a[0].localeCompare(b[0]),
      );
      if (points.length > 0) {
        return { points, meta };
      }
    } catch (err) {
      if (attempt === 2) {
        console.warn(
          `⚠️ Error fetching Yahoo ${range} chart for ${ticker}:`,
          err.message,
        );
      } else {
        await sleep(300 * (attempt + 1));
      }
    }
  }
  return null;
}

async function fetchRecentYahooPoints(ticker) {
  const res = await fetchYahooChart(ticker, "1mo", { includeMetaLive: true });
  return res?.points || [];
}

async function fetchCsi300Data() {
  try {
    const url =
      "https://push2his.eastmoney.com/api/qt/stock/kline/get?secid=1.000300&fields1=f1,f2,f3,f4,f5,f6&fields2=f51,f52,f53,f54,f55,f56,f57,f58,f59,f60,f61&klt=101&fqt=1&end=20500101&lmt=1500";
    const res = await fetch(url, { headers: { "User-Agent": "Mozilla/5.0" } });
    if (res.ok) {
      const j = await res.json();
      const klines = j.data?.klines || [];
      const pts = [];
      for (const line of klines) {
        const parts = line.split(",");
        const date = parts[0];
        const close = parseFloat(parts[2]);
        if (date && !isNaN(close)) {
          pts.push([date, Number(close.toFixed(2))]);
        }
      }
      if (pts.length > 0) {
        return pts;
      }
    }
  } catch (e) {
    console.warn("⚠️ Failed to fetch CSI 300 from EastMoney, trying Tencent:", e.message);
  }

  // Fallback: Tencent Finance
  try {
    const url =
      "https://web.ifzq.gtimg.cn/appstock/app/fqkline/get?param=sh000300,day,,,1200,qfq";
    const res = await fetch(url, { headers: { "User-Agent": "Mozilla/5.0" } });
    if (res.ok) {
      const j = await res.json();
      const days = j.data?.sh000300?.day || [];
      const pts = [];
      for (const d of days) {
        const date = d[0];
        const close = parseFloat(d[2]);
        if (date && !isNaN(close)) {
          pts.push([date, Number(close.toFixed(2))]);
        }
      }
      if (pts.length > 0) {
        return pts;
      }
    }
  } catch (e) {
    console.warn("⚠️ Failed to fetch CSI 300 from Tencent:", e.message);
  }

  return null;
}

async function fetchSeries(id, yahooTicker, existingObservations = null) {
  let points = null;
  let usedCsiPrimary = false;
  let alreadyDownsampled = false;

  if (id === "CSI_300") {
    points = await fetchCsi300Data();
    if (points && points.length > 0) {
      usedCsiPrimary = true;
    }
  }

  // Yahoo Finance 5-Year Chart if ticker is explicitly mapped
  if (!points && yahooTicker) {
    const yahoo5y = await fetchYahooChart(yahooTicker, "5y");
    if (yahoo5y && yahoo5y.points.length > 0) {
      points = yahoo5y.points;
    } else if (existingObservations && existingObservations.length > 0) {
      points = existingObservations;
      alreadyDownsampled = true;
    }
  }

  // Try official FRED JSON API first (for FRED-backed series without yahooTicker)
  if (!points && !yahooTicker && FRED_API_KEY) {
    try {
      const url = `https://api.stlouisfed.org/fred/series/observations?series_id=${id}&api_key=${FRED_API_KEY}&file_type=json`;
      const res = await fetch(url, {
        headers: { "User-Agent": "MarketIndices-BenchmarkTracker/1.0" },
      });
      if (res.ok) {
        const json = await res.json();
        const pts = [];
        for (const item of json.observations || []) {
          if (item.value && item.value !== "." && !isNaN(Number(item.value))) {
            pts.push([item.date, Number(Number(item.value).toFixed(2))]);
          }
        }
        if (pts.length > 0) {
          points = pts;
        }
      }
    } catch {
      // Fallback to CSV
    }
  }

  // Fallback: FRED CSV endpoint
  if (!points && !yahooTicker) {
    const url = `https://fred.stlouisfed.org/graph/fredgraph.csv?id=${id}`;
    try {
      const res = await fetch(url, {
        headers: { "User-Agent": "MarketIndices-BenchmarkTracker/1.0" },
      });
      if (res.ok) {
        const text = await res.text();
        const lines = text.trim().split("\n");
        const pts = [];
        for (let i = 1; i < lines.length; i++) {
          const [date, val] = lines[i].split(",");
          if (val && val !== "." && !isNaN(Number(val))) {
            pts.push([date, Number(Number(val).toFixed(2))]);
          }
        }
        if (pts.length > 0) {
          points = pts;
        }
      }
    } catch (err) {
      console.warn(`⚠️ Error fetching FRED series ${id}:`, err.message);
    }
  }

  // Fallback: if a FRED-primary series failed but has a Yahoo ticker mapping, fetch full 5y history
  const recentTicker = yahooTicker || YAHOO_BENCHMARK_MAP[id];
  if ((!points || points.length === 0) && recentTicker) {
    const yahoo5yFallback = await fetchYahooChart(recentTicker, "5y");
    if (yahoo5yFallback && yahoo5yFallback.points.length > 0) {
      points = yahoo5yFallback.points;
    }
  }

  // Never allow a transient upstream failure to wipe out multi-year history:
  // preserve existingObservations as the historical base before overlaying recent points.
  if (
    existingObservations &&
    existingObservations.length > 0 &&
    (!points ||
      points.length === 0 ||
      (existingObservations.length > 60 && points.length < 60))
  ) {
    points =
      points && points.length > 0
        ? mergePointSeries(existingObservations, points)
        : existingObservations;
    alreadyDownsampled = true;
  }

  // Overlay recent short-range Yahoo points so lagging 5y caches or FRED publication lags
  // never hold back US, international, or ETF proxy benchmarks.
  if (recentTicker) {
    const recentYahoo = await fetchRecentYahooPoints(recentTicker);
    if (recentYahoo.length > 0) {
      if (!points || points.length === 0) {
        points = recentYahoo;
      } else {
        // For Yahoo-primary series, overlay full 1mo window to backfill any skipped trading days
        // and refresh latest closes/intraday prices. For FRED-primary or EastMoney CSI 300,
        // only append strictly newer dates so official historical closes stay untouched.
        const onlyNewer = !yahooTicker || usedCsiPrimary;
        points = mergePointSeries(points, recentYahoo, { onlyNewer });
      }
    }
  }

  if (!points || points.length === 0) {
    return null;
  }

  return alreadyDownsampled ? points : downsamplePoints(points);
}

const SECTOR_ETFS = [
  { id: "tech", ticker: "XLK", name: "Technology" },
  { id: "financials", ticker: "XLF", name: "Financials" },
  { id: "healthcare", ticker: "XLV", name: "Health Care" },
  { id: "discretionary", ticker: "XLY", name: "Consumer Discretionary" },
  { id: "comm_services", ticker: "XLC", name: "Communication Services" },
  { id: "industrials", ticker: "XLI", name: "Industrials" },
  { id: "staples", ticker: "XLP", name: "Consumer Staples" },
  { id: "energy", ticker: "XLE", name: "Energy" },
  { id: "utilities", ticker: "XLU", name: "Utilities" },
  { id: "real_estate", ticker: "XLRE", name: "Real Estate" },
  { id: "materials", ticker: "XLB", name: "Materials" },
];

async function fetchSectorData(existingSectors = {}) {
  console.log("\n🏢 Fetching S&P 500 Sector Tracker Data...");
  const results = {};
  for (const s of SECTOR_ETFS) {
    try {
      const chart = await fetchYahooChart(s.ticker, "1mo", {
        includeMetaLive: true,
      });
      if (chart && chart.points.length > 0) {
        const { points, meta } = chart;
        const lastPrice = points[points.length - 1][1];
        const prevClose =
          points.length > 1
            ? points[points.length - 2][1]
            : (meta?.chartPreviousClose ?? lastPrice);
        const change = lastPrice - prevClose;
        const changePct = prevClose ? (change / prevClose) * 100 : 0;
        const latestDate = points[points.length - 1][0];

        results[s.id] = {
          ticker: s.ticker,
          price: Number(lastPrice.toFixed(2)),
          prevClose: Number(prevClose.toFixed(2)),
          change: Number(change.toFixed(2)),
          changePct: Number(changePct.toFixed(2)),
          sparkline: points.slice(-15).map((p) => p[1]),
          latestDate,
        };
        console.log(
          `✓ [Sector] ${s.ticker.padEnd(5)} (${s.name}): $${lastPrice.toFixed(2)} (${change >= 0 ? "+" : ""}${changePct.toFixed(2)}%)`,
        );
      } else if (existingSectors[s.id]) {
        results[s.id] = existingSectors[s.id];
        console.log(`ℹ️ [Sector] Preserved existing data for ${s.ticker}`);
      }
    } catch (err) {
      console.warn(`⚠️ Error fetching sector ${s.ticker}:`, err.message);
      if (existingSectors[s.id]) {
        results[s.id] = existingSectors[s.id];
      }
    }
  }
  return results;
}

async function main() {
  console.log("=========================================");
  console.log("📊 Fetching FRED Benchmark Tracker Data");
  console.log("=========================================");

  if (!fs.existsSync(srcDataDir)) fs.mkdirSync(srcDataDir, { recursive: true });
  if (!fs.existsSync(publicDataDir))
    fs.mkdirSync(publicDataDir, { recursive: true });

  const existingFile = path.join(srcDataDir, "fredData.json");
  let existingData = {};
  if (fs.existsSync(existingFile)) {
    try {
      existingData = JSON.parse(fs.readFileSync(existingFile, "utf8"));
    } catch {
      existingData = {};
    }
  }

  const seriesData = {};
  let successCount = 0;

  for (const item of SERIES) {
    const existingObservations =
      existingData.series?.[item.id]?.observations || null;
    const observations = await fetchSeries(
      item.id,
      item.yahooTicker,
      existingObservations,
    );
    if (observations && observations.length > 0) {
      const latest = observations[observations.length - 1];
      const prev = observations[observations.length - 2];
      const change = prev ? latest[1] - prev[1] : 0;
      const changePct = prev && prev[1] !== 0 ? (change / prev[1]) * 100 : 0;

      // True 52-week (365 calendar days from latestDate) high/low so weekly/quarterly series stay accurate
      let lastYearPoints = [];
      const [yr, mo, dy] = latest[0].split("-").map(Number);
      if (yr && mo && dy) {
        const cutoff = new Date(Date.UTC(yr - 1, mo - 1, dy));
        const cutoffStr = cutoff.toISOString().split("T")[0];
        lastYearPoints = observations
          .filter((p) => p[0] >= cutoffStr)
          .map((p) => p[1]);
      }
      if (lastYearPoints.length === 0) {
        lastYearPoints = observations.slice(-252).map((p) => p[1]);
      }
      const high52 = Math.max(...lastYearPoints);
      const low52 = Math.min(...lastYearPoints);

      seriesData[item.id] = {
        id: item.id,
        name: item.name,
        category: item.category,
        observations,
        latestDate: latest[0],
        latestValue: latest[1],
        prevValue: prev ? prev[1] : latest[1],
        change: Number(change.toFixed(2)),
        changePct: Number(changePct.toFixed(2)),
        high52: Number(high52.toFixed(2)),
        low52: Number(low52.toFixed(2)),
      };
      successCount++;
      console.log(
        `✓ ${item.id.padEnd(12)}: ${observations.length} pts, latest: ${latest[0]} = ${latest[1]} (${change >= 0 ? "+" : ""}${change.toFixed(2)})`,
      );
    } else if (existingData.series && existingData.series[item.id]) {
      seriesData[item.id] = existingData.series[item.id];
      console.log(`ℹ️ Preserved existing data for ${item.id}`);
    }
  }

  const sectorData = await fetchSectorData(existingData.sectors || {});

  if (Object.keys(seriesData).length === 0) {
    console.error(
      "⚠️ No benchmark series available (0 fetched and 0 preserved); refusing to overwrite existing data.",
    );
    process.exit(1);
  }

  const payload = {
    updatedAt: new Date().toISOString(),
    seriesCount: Object.keys(seriesData).length,
    series: seriesData,
    sectors: sectorData,
  };

  const jsonStr = JSON.stringify(payload) + "\n";
  fs.writeFileSync(path.join(srcDataDir, "fredData.json"), jsonStr, "utf8");
  fs.writeFileSync(path.join(publicDataDir, "fred-data.json"), jsonStr, "utf8");

  const kb = (Buffer.byteLength(jsonStr, "utf8") / 1024).toFixed(1);
  console.log(`=========================================`);
  console.log(
    `🎉 FRED Data Generation Complete (${successCount}/${SERIES.length} series, ${kb} KB)`,
  );
  console.log(`=========================================`);
}

main().catch((err) => {
  console.error("FATAL: Failed to generate FRED data:", err);
  process.exit(1);
});
