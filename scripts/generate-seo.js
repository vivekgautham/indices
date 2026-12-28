import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { INDICES_DATA } from "../src/data/indicesData.ts";
import { PROVIDERS_DATA } from "../src/data/providersData.ts";
import { WORLD_EXCHANGES } from "../src/data/exchangesData.ts";
import { FRED_SERIES_CATALOG } from "../src/data/fredSeriesData.ts";
import { FOMC_SCHEDULES, getFomcMinutesDate } from "../src/data/fomcSchedule.ts";
import { MACRO_ECONOMIC_SCHEDULE } from "../src/data/macroSchedule.ts";
import { isActivelyManagedEtf } from "../src/utils/etfClassification.ts";
import {
  FILING_SEASON_INFO,
  SMART_MONEY_CONSENSUS_TOP_25,
  TOP_100_INSTITUTIONAL_INVESTORS,
} from "../src/data/institutional13FData.ts";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, "..");
const publicDir = path.join(rootDir, "public");
const distDir = path.join(rootDir, "dist");

const BASE_URL = "https://marketindices.xyz";
const TODAY = new Date().toISOString().split("T")[0];

function readJsonSafe(filePath) {
  try {
    return JSON.parse(fs.readFileSync(filePath, "utf8"));
  } catch {
    return null;
  }
}

function toIsoDate(val, fallback = TODAY) {
  if (!val) return fallback;
  const match = String(val).match(/\d{4}-\d{2}-\d{2}/);
  return match ? match[0] : fallback;
}

function fileMtimeDate(relPath, fallback = TODAY) {
  try {
    const stat = fs.statSync(path.join(rootDir, relPath));
    return stat.mtime.toISOString().split("T")[0];
  } catch {
    return fallback;
  }
}

const fredData = readJsonSafe(path.join(publicDir, "data", "fred-data.json"));
const stockActData = readJsonSafe(path.join(publicDir, "data", "stock-act-data.json"));
const earningsData = readJsonSafe(path.join(publicDir, "data", "corporate-earnings.json"));
const filings13FData = readJsonSafe(path.join(publicDir, "data", "13f-filings.json"));

const fredUpdatedDate = toIsoDate(fredData?.updatedAt, TODAY);
const stockActUpdatedDate = toIsoDate(
  stockActData?.latestFilingDate || stockActData?.updatedAt,
  TODAY
);
const earningsUpdatedDate = toIsoDate(earningsData?.updatedAt, TODAY);
const filings13FUpdatedDate = toIsoDate(filings13FData?.updatedAt, TODAY);
const indicesUpdatedDate = fileMtimeDate("src/data/indicesData.ts", TODAY);
const exchangesUpdatedDate = fileMtimeDate("src/data/exchangesData.ts", TODAY);
const termsUpdatedDate = fileMtimeDate("src/pages/TermsPage.tsx", TODAY);
const homeUpdatedDate = [
  fredUpdatedDate,
  stockActUpdatedDate,
  earningsUpdatedDate,
  filings13FUpdatedDate,
  indicesUpdatedDate,
].sort().pop() || TODAY;

function formatSeriesValue(val, meta) {
  if (val === null || val === undefined || Number.isNaN(Number(val))) return "N/A";
  const num = Number(val);
  const decimals = meta?.decimals ?? 2;
  if (meta?.format === "percent") return `${num.toFixed(decimals)}%`;
  if (meta?.format === "currency") {
    return `$${num.toLocaleString("en-US", {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    })}`;
  }
  return num.toLocaleString("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

function formatChangePct(pct) {
  if (pct === null || pct === undefined || Number.isNaN(Number(pct))) return "—";
  const num = Number(pct);
  return `${num > 0 ? "+" : ""}${num.toFixed(2)}%`;
}

function formatCompactUsd(amount) {
  if (!amount || Number.isNaN(Number(amount))) return "$0";
  const n = Number(amount);
  if (n >= 1e6) return `$${(n / 1e6).toFixed(2)}M`;
  if (n >= 1e3) return `$${Math.round(n / 1e3).toLocaleString("en-US")}K`;
  return `$${Math.round(n).toLocaleString("en-US")}`;
}

function buildStockActSummary(data) {
  const trades = Array.isArray(data?.trades) ? data.trades : [];
  const tickerMap = new Map();
  const memberMap = new Map();

  for (const t of trades) {
    const isBuy = String(t.transactionType || "").toLowerCase().includes("purchase");
    const isSell = String(t.transactionType || "").toLowerCase().includes("sale");
    const mid = Number(t.amountMid || 0);

    if (t.ticker && t.ticker !== "--" && t.ticker !== "N/A") {
      const key = String(t.ticker).toUpperCase();
      const entry = tickerMap.get(key) || {
        ticker: key,
        assetName: t.assetName || key,
        trades: 0,
        buys: 0,
        sells: 0,
        estVolume: 0,
        members: new Set(),
      };
      entry.trades += 1;
      if (isBuy) entry.buys += 1;
      if (isSell) entry.sells += 1;
      entry.estVolume += mid;
      if (t.memberName) entry.members.add(t.memberName);
      tickerMap.set(key, entry);
    }

    if (t.memberName) {
      const mEntry = memberMap.get(t.memberName) || {
        memberName: t.memberName,
        party: t.party || "",
        state: t.state || "",
        district: t.district || "",
        trades: 0,
        buys: 0,
        sells: 0,
        estVolume: 0,
        latestFilingDate: t.filingDate || "",
      };
      mEntry.trades += 1;
      if (isBuy) mEntry.buys += 1;
      if (isSell) mEntry.sells += 1;
      mEntry.estVolume += mid;
      if (t.filingDate && t.filingDate > mEntry.latestFilingDate) {
        mEntry.latestFilingDate = t.filingDate;
      }
      memberMap.set(t.memberName, mEntry);
    }
  }

  const topTickers = Array.from(tickerMap.values())
    .map((e) => ({ ...e, uniqueMembers: e.members.size }))
    .sort((a, b) => b.trades - a.trades || b.estVolume - a.estVolume)
    .slice(0, 20);

  const topMembers = Array.from(memberMap.values())
    .sort((a, b) => b.trades - a.trades || b.estVolume - a.estVolume)
    .slice(0, 15);

  const recentTrades = [...trades]
    .sort(
      (a, b) =>
        String(b.filingDate || "").localeCompare(String(a.filingDate || "")) ||
        String(b.transactionDate || "").localeCompare(String(a.transactionDate || ""))
    )
    .slice(0, 30);

  return { tradesCount: trades.length, topTickers, topMembers, recentTrades };
}

const stockActSummary = buildStockActSummary(stockActData);

const upcomingFomc = (() => {
  const future = FOMC_SCHEDULES.filter((m) => m.decisionDate >= TODAY);
  return (future.length > 0 ? future : FOMC_SCHEDULES.slice(-8)).slice(0, 8);
})();

const upcomingMacro = (() => {
  const core = MACRO_ECONOMIC_SCHEDULE.filter(
    (e) => (e.type === "cpi" || e.type === "jobs") && e.date >= TODAY
  );
  return (core.length > 0 ? core : MACRO_ECONOMIC_SCHEDULE.filter((e) => e.type === "cpi" || e.type === "jobs").slice(-12)).slice(0, 12);
})();

const upcomingEarnings = (() => {
  const events = Array.isArray(earningsData?.events) ? earningsData.events : [];
  const rows = [];
  for (const ev of events) {
    if (ev.date && ev.date >= TODAY) {
      rows.push({
        ticker: ev.ticker,
        companyName: ev.companyName,
        sector: ev.sector,
        date: ev.date,
        quarter: ev.fiscalQuarter,
        timeOfDay: ev.timeOfDay || "TBD",
        epsEstimate: ev.epsEstimate,
        revenueEstimate: ev.revenueEstimate,
      });
    } else if (ev.nextQuarterDate && ev.nextQuarterDate >= TODAY) {
      rows.push({
        ticker: ev.ticker,
        companyName: ev.companyName,
        sector: ev.sector,
        date: ev.nextQuarterDate,
        quarter: ev.nextQuarterPeriod || ev.fiscalQuarter,
        timeOfDay: ev.nextQuarterTimeOfDay || ev.timeOfDay || "TBD",
        epsEstimate: ev.nextQuarterEpsEstimate ?? ev.epsEstimate,
        revenueEstimate: ev.nextQuarterRevenueEstimate || ev.revenueEstimate,
      });
    }
  }
  return rows.sort((a, b) => a.date.localeCompare(b.date)).slice(0, 30);
})();

const FRED_SERIES_COUNT = fredData?.series ? Object.keys(fredData.series).length : Object.keys(FRED_SERIES_CATALOG).length;

console.log("=========================================");
console.log("🚀 Generating SEO Assets & Prerender Pages");
console.log("=========================================");

function escapeHtml(str) {
  if (!str) return "";
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function safeJsonLd(obj) {
  return JSON.stringify(obj, null, 2).replace(/</g, "\\u003c");
}

function injectHeadSchemas(html, schemas) {
  const block = schemas
    .map((s) => `  <script type="application/ld+json">\n${safeJsonLd(s)}\n  </script>`)
    .join("\n");
  return html.replace(/<\/head>/i, () => `${block}\n</head>`);
}

function applySeoMeta(
  html,
  { title, description, canonicalUrl, keywords, ogTitle, ogDescription, url, modifiedTime }
) {
  const safeTitle = escapeHtml(title);
  const safeDesc = escapeHtml(description);
  const safeOgTitle = escapeHtml(ogTitle || title);
  const safeOgDesc = escapeHtml(ogDescription || description);
  const safeCanonical = escapeHtml(canonicalUrl);
  const safeUrl = escapeHtml(url || canonicalUrl);
  let out = html
    .replace(/<title>[\s\S]*?<\/title>/i, () => `<title>${safeTitle}</title>`)
    .replace(
      /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
      () => `<meta name="description" content="${safeDesc}" />`
    )
    .replace(
      /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
      () => `<link rel="canonical" href="${safeCanonical}" />`
    )
    .replace(
      /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
      () => `<meta property="og:title" content="${safeOgTitle}" />`
    )
    .replace(
      /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i,
      () => `<meta property="og:description" content="${safeOgDesc}" />`
    )
    .replace(
      /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i,
      () => `<meta property="og:url" content="${safeUrl}" />`
    )
    .replace(
      /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i,
      () => `<meta name="twitter:title" content="${safeOgTitle}" />`
    )
    .replace(
      /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i,
      () => `<meta name="twitter:description" content="${safeOgDesc}" />`
    )
    .replace(
      /<meta\s+name="twitter:url"\s+content="[^"]*"\s*\/?>/i,
      () => `<meta name="twitter:url" content="${safeUrl}" />`
    );

  if (keywords) {
    out = out.replace(
      /<meta\s+name="keywords"\s+content="[^"]*"\s*\/?>/i,
      () => `<meta name="keywords" content="${escapeHtml(keywords)}" />`
    );
  } else {
    out = out.replace(/\s*<meta\s+name="keywords"\s+content="[^"]*"\s*\/?>\s*/i, "\n    ");
  }

  if (modifiedTime) {
    const safeMod = escapeHtml(modifiedTime);
    if (/<meta\s+property="article:modified_time"/i.test(out)) {
      out = out.replace(
        /<meta\s+property="article:modified_time"\s+content="[^"]*"\s*\/?>/i,
        () => `<meta property="article:modified_time" content="${safeMod}" />`
      );
    } else {
      out = out.replace(
        /<\/head>/i,
        () => `  <meta property="article:modified_time" content="${safeMod}" />\n</head>`
      );
    }
  }
  return out;
}

const PRERENDER_DARK_STYLE = `<style>[data-seo-prerender] h1,[data-seo-prerender] h2,[data-seo-prerender] h3,[data-seo-prerender] strong,[data-seo-prerender] dt{color:#f8fafc!important}[data-seo-prerender] p,[data-seo-prerender] li,[data-seo-prerender] dd,[data-seo-prerender] td,[data-seo-prerender] th{color:#cbd5e1!important}[data-seo-prerender] a{color:#00DD94!important}[data-seo-prerender] section,[data-seo-prerender] li,[data-seo-prerender] div[style*="background: #f8fafc"],[data-seo-prerender] div[style*="background: #ffffff"],[data-seo-prerender] tr[style*="background: #f8fafc"]{background-color:rgba(11,26,20,0.85)!important;border-color:rgba(0,221,148,0.18)!important}</style>`;

/**
 * Injects semantic HTML directly inside <div id="root"> so AI crawlers,
 * non-JS fetchers (OAI-SearchBot, ClaudeBot, PerplexityBot, Readability),
 * and search engines can read full page content immediately. JS-enabled
 * browsers hide [data-seo-prerender] before first paint via html.js-enabled
 * in index.html to prevent reload flicker until React mounts cleanly.
 */
function injectPrerenderedRoot(html, contentHtml) {
  return html.replace(
    /<div id="root"><\/div>/i,
    () =>
      `<div id="root">\n      <div data-seo-prerender="true" style="background:#050D0A;color:#e2e8f0;min-height:100vh;">\n        ${PRERENDER_DARK_STYLE}\n${contentHtml.trim()}\n      </div>\n    </div>`
  );
}

// 1. Generate robots.txt (explicitly welcoming search engines & AI citation crawlers)
const robotsTxt = `# https://www.robotstxt.org/robotstxt.html
# LLMs & AI Agents Guide: ${BASE_URL}/llms.txt
# Complete Markdown Catalog: ${BASE_URL}/llms-full.txt

User-agent: *
Allow: /

User-agent: Googlebot
Allow: /

User-agent: Bingbot
Allow: /

User-agent: OAI-SearchBot
Allow: /

User-agent: ChatGPT-User
Allow: /

User-agent: GPTBot
Allow: /

User-agent: ClaudeBot
Allow: /

User-agent: Claude-SearchBot
Allow: /

User-agent: Claude-User
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: Perplexity-User
Allow: /

User-agent: DuckAssistBot
Allow: /

User-agent: Meta-ExternalAgent
Allow: /

User-agent: Amazonbot
Allow: /

User-agent: MistralAI-User
Allow: /

User-agent: YouBot
Allow: /

User-agent: Google-Extended
Allow: /

User-agent: Applebot-Extended
Allow: /

Sitemap: ${BASE_URL}/sitemap.xml
`;

fs.writeFileSync(path.join(publicDir, "robots.txt"), robotsTxt, "utf8");
console.log("✓ Generated public/robots.txt");
if (fs.existsSync(distDir)) {
  fs.writeFileSync(path.join(distDir, "robots.txt"), robotsTxt, "utf8");
  console.log("✓ Generated dist/robots.txt");
}

// 1b. Export machine-readable JSON catalogs (indices.json & exchanges.json) for AI agents & developers
const publicDataDir = path.join(publicDir, "data");
const distDataDir = path.join(distDir, "data");
fs.mkdirSync(publicDataDir, { recursive: true });
if (fs.existsSync(distDir)) {
  fs.mkdirSync(distDataDir, { recursive: true });
}

const indicesJsonPayload = JSON.stringify({
  updatedAt: `${TODAY}T00:00:00.000Z`,
  source: `${BASE_URL}/indices/`,
  providersCount: Object.keys(PROVIDERS_DATA).length,
  indicesCount: INDICES_DATA.length,
  providers: Object.values(PROVIDERS_DATA),
  indices: INDICES_DATA,
});
fs.writeFileSync(path.join(publicDataDir, "indices.json"), indicesJsonPayload + "\n", "utf8");
console.log(`✓ Generated public/data/indices.json (${INDICES_DATA.length} indices, ${(Buffer.byteLength(indicesJsonPayload + "\n", "utf8") / 1024).toFixed(1)} KB)`);
if (fs.existsSync(distDir)) {
  fs.writeFileSync(path.join(distDataDir, "indices.json"), indicesJsonPayload + "\n", "utf8");
  console.log("✓ Generated dist/data/indices.json");
}

const exchangesJsonPayload = JSON.stringify({
  updatedAt: `${TODAY}T00:00:00.000Z`,
  source: `${BASE_URL}/markets/`,
  exchangesCount: WORLD_EXCHANGES.length,
  exchanges: WORLD_EXCHANGES,
});
fs.writeFileSync(path.join(publicDataDir, "exchanges.json"), exchangesJsonPayload + "\n", "utf8");
console.log(`✓ Generated public/data/exchanges.json (${WORLD_EXCHANGES.length} exchanges, ${(Buffer.byteLength(exchangesJsonPayload + "\n", "utf8") / 1024).toFixed(1)} KB)`);
if (fs.existsSync(distDir)) {
  fs.writeFileSync(path.join(distDataDir, "exchanges.json"), exchangesJsonPayload + "\n", "utf8");
  console.log("✓ Generated dist/data/exchanges.json");
}

// 1c. Generate llms.txt & llms-full.txt (https://llmstxt.org/) for AI assistants, search agents & RAG pipelines
const featuredIndexIds = [
  "sp-500",
  "sp-500-equal-weight",
  "nasdaq-100",
  "djia",
  "russell-1000",
  "russell-2000",
  "msci-world",
  "msci-acwi",
  "msci-eafe",
  "msci-emerging-markets",
  "ftse-100",
  "nikkei-225",
  "dax-40",
  "euro-stoxx-50",
  "nifty-50",
  "nifty-midcap-150",
  "nifty-200-momentum-30",
  "nifty-bank",
  "bse-sensex",
  "kospi-200",
  "csi-300",
  "csi-a500",
  "shanghai-composite",
  "csi-overseas-china-internet",
  "hang-seng-index",
  "hang-seng-tech",
  "sse-star-50",
  "csi-artificial-intelligence",
  "csi-dividend-low-volatility",
  "ftse-china-a50",
  "bloomberg-us-aggregate-bond",
  "cboe-vix",
  "lbma-gold-price",
];
const featuredIndices = featuredIndexIds
  .map((id) => INDICES_DATA.find((idx) => idx.id === id))
  .filter(Boolean);

const featured13FIds = [
  "berkshire-hathaway",
  "blackrock-inc",
  "vanguard-group",
  "citadel-advisors",
  "renaissance-technologies",
  "hudson-river-trading",
  "jane-street-group",
  "bridgewater-associates",
  "millennium-management",
  "de-shaw-co",
  "two-sigma-inv",
  "point72-asset-mgmt",
  "susquehanna-intl",
  "pershing-square",
  "duquesne-family-office",
  "appaloosa-management",
  "ark-investment-mgmt",
  "norges-bank",
  "xtx-markets",
  "scion-asset-management",
  "situational-awareness",
  "alphabet-inc",
  "nvidia-corp",
];
const featured13F = featured13FIds
  .map((id) => TOP_100_INSTITUTIONAL_INVESTORS.find((inv) => inv.id === id))
  .filter(Boolean);

const snapshotSeriesIds = [
  "SP500",
  "NASDAQ100",
  "RUT",
  "VIXCLS",
  "DGS2",
  "DGS10",
  "DGS30",
  "T10Y2Y",
  "EFFR",
  "FTSE_100",
  "NIKKEI_225",
  "DAX_40",
  "NIFTY_50",
];
const liveSnapshotLines = snapshotSeriesIds
  .map((id) => {
    const s = fredData?.series?.[id];
    const meta = FRED_SERIES_CATALOG[id];
    if (!s || !meta) return null;
    return `- **${meta.name} (${id})**: ${formatSeriesValue(s.latestValue, meta)} (${formatChangePct(s.changePct)} daily | 52W: ${formatSeriesValue(s.low52, meta)}–${formatSeriesValue(s.high52, meta)} | as of ${s.latestDate})`;
  })
  .filter(Boolean);

const llmsTxt = `# MarketIndices.xyz

> Open financial benchmark directory and institutional market data hub covering ${INDICES_DATA.length}+ global market indices across ${Object.keys(PROVIDERS_DATA).length} index providers, ${FRED_SERIES_COUNT} live U.S./international benchmark & U.S. Treasury yield feeds, Top ${TOP_100_INSTITUTIONAL_INVESTORS.length} SEC Form 13F-HR institutional investor portfolios, daily U.S. House STOCK Act congressional trade disclosures, institutional rebalance/FOMC/earnings calendars, and ${WORLD_EXCHANGES.length} world stock exchanges.

Last Updated: ${homeUpdatedDate}
Canonical Site: ${BASE_URL}/

## Core Sections

- [Global Market Indices Directory](${BASE_URL}/indices/): Browse ${INDICES_DATA.length}+ equity, fixed income, commodity, volatility, and factor indices across ${Object.keys(PROVIDERS_DATA).length} providers with tracking ETFs (US, UCITS, NSE India, HKEX, Shanghai/Shenzhen), weighting methodologies, rebalance rules, the [Top 20 U.S. Annual Benchmark Total Return Leaderboard](${BASE_URL}/indices/?tab=leaderboard) (5-year total returns including reinvested dividends across U.S. market indices), and the [Broad Market Matrix](${BASE_URL}/indices/?tab=broad-matrix) comparing U.S. and International broad-market ETFs across BlackRock (iShares), Charles Schwab, Vanguard, State Street (SPDR), and Invesco.
- [Live Benchmark & Treasury Yield Tracker](${BASE_URL}/tracker/): Daily and 5-year historical data for ${FRED_SERIES_COUNT} benchmarks (S&P 500, Nasdaq 100, Russell 2000, 19 international indices, U.S. Treasury yield curve 3M–30Y, spreads, bond ETF proxies, and 11 S&P 500 sector ETFs).
- [Top ${TOP_100_INSTITUTIONAL_INVESTORS.length} Institutional & Corporate 13F Filings](${BASE_URL}/13f/): Quarterly SEC Form 13F-HR Top 50 pure-equity holdings, quarter-over-quarter share changes, portfolio weights, CIK filings, Smart Money Top 25 consensus, and interactive Symbol Holdings Lookup (search any stock/ETF ticker to see all holding funds — buying, selling/trimming, or unchanged) across ${FILING_SEASON_INFO.totalCapitalTracked} held by ${TOP_100_INSTITUTIONAL_INVESTORS.length} premier hedge funds, quant firms, sovereign wealth funds, mega asset managers, and corporate strategic filers (Alphabet, NVIDIA, Amazon, SoftBank, Intel, AMD, Uber).
- [Congressional Stock Trades (STOCK Act PTR Disclosures)](${BASE_URL}/stock-act/): Daily-refreshed official U.S. House of Representatives STOCK Act Periodic Transaction Reports (PTRs) sourced from disclosures-clerk.house.gov (${stockActData?.tradesCount || stockActSummary.tradesCount} transactions across ${stockActData?.uniqueMembersCount || stockActSummary.topMembers.length} members and ${stockActData?.uniqueTickersCount || 0} tickers, latest filing ${stockActData?.latestFilingDate || stockActUpdatedDate}).
- [Market Events, Rebalance & Earnings Calendar](${BASE_URL}/events/): S&P DJI quarterly rebalances, FTSE Russell semi-annual reconstitutions (4th Friday of June & 2nd Friday of December starting 2026), MSCI reviews, Quadruple Witching, OPEX, VIX expiration, FOMC meetings, CPI/NFP macro dates, and Top 50 U.S. corporate earnings.
- [World Stock Exchanges & Country Market Cap](${BASE_URL}/markets/): Real-time open/closed trading session status, MIC codes, lunch breaks, holidays, and country market capitalization across ${WORLD_EXCHANGES.length} global exchanges.
- [Terms of Use & Disclaimers](${BASE_URL}/terms/): Educational non-advisory disclosures and trademark attributions.

## Machine-Readable JSON Datasets & Full LLM Compendium

- [Complete Markdown Reference (llms-full.txt)](${BASE_URL}/llms-full.txt): Full structured catalog of all ${INDICES_DATA.length} indices, ${TOP_100_INSTITUTIONAL_INVESTORS.length} 13F institutional filers, STOCK Act disclosures, and ${WORLD_EXCHANGES.length} exchanges in a single Markdown file.
- [Indices & Tracking ETFs Catalog JSON](${BASE_URL}/data/indices.json): Structured JSON of all ${INDICES_DATA.length} market indices, ${Object.keys(PROVIDERS_DATA).length} providers, methodologies, and US/UCITS tracking ETFs.
- [Annual U.S. Index Total Return Leaderboard JSON](${BASE_URL}/data/index-leaderboard.json): 5-year calendar and YTD total returns (including reinvested dividends via Yahoo Finance adjusted close) across 138 U.S. domestic market benchmark proxies.
- [Live Benchmark & Treasury Tracker JSON](${BASE_URL}/data/fred-data.json): Daily observations, 52-week ranges, and daily returns for ${FRED_SERIES_COUNT} U.S., international, macro, and Treasury/bond series plus 11 S&P 500 sector ETFs.
- [Top 100 SEC Form 13F Filings JSON](${BASE_URL}/data/13f-filings.json): Quarterly SEC Form 13F-HR equity portfolios, top holdings, CIKs, and Smart Money Top 25 consensus.
- [Congressional Stock Trades (STOCK Act) JSON](${BASE_URL}/data/stock-act-data.json): Daily-refreshed U.S. House STOCK Act Periodic Transaction Reports (PTRs), member trades, dollar ranges, tickers, and source PDF links.
- [Corporate Earnings Calendar JSON](${BASE_URL}/data/corporate-earnings.json): Upcoming earnings dates and EPS estimates for top U.S. public companies.
- [World Stock Exchanges JSON](${BASE_URL}/data/exchanges.json): Trading hours, timezones, MIC codes, and metadata for ${WORLD_EXCHANGES.length} major exchanges.
${liveSnapshotLines.length > 0 ? `
## Latest Market & U.S. Treasury Snapshot (Updated ${fredUpdatedDate})

${liveSnapshotLines.join("\n")}
` : ""}${stockActSummary.topTickers.length > 0 ? `
## Latest U.S. House STOCK Act Activity (Latest Filing ${stockActData?.latestFilingDate || stockActUpdatedDate})

- Coverage: ${stockActData?.filingsCount || 0} PTR filings, ${stockActData?.tradesCount || stockActSummary.tradesCount} transactions, ${stockActData?.uniqueMembersCount || 0} House members, ${stockActData?.uniqueTickersCount || 0} tickers (${stockActData?.oldestFilingDate || ""} to ${stockActData?.latestFilingDate || ""})
- Most Active Congressional Tickers: ${stockActSummary.topTickers.slice(0, 10).map((t) => `${t.ticker} (${t.trades} trades: ${t.buys}B/${t.sells}S)`).join(", ")}
` : ""}
## Upcoming Federal Reserve FOMC & Key Macro Dates

${upcomingFomc.slice(0, 4).map((m) => `- **FOMC Rate Decision**: ${m.decisionDate} at ${m.statementTime}${m.hasSep ? " (Includes SEP / Dot Plot)" : ""} | Minutes: ${getFomcMinutesDate(m.decisionDate)}`).join("\n")}
${upcomingMacro.slice(0, 4).map((e) => `- **${e.title} (${e.referencePeriod})**: ${e.date} at ${e.time}`).join("\n")}

## 13F Institutional Views & Symbol Lookup

- [Symbol Holdings Lookup (Search Who Holds Any Ticker)](${BASE_URL}/13f/?tab=symbol)
- [Smart Money Consensus (Top 25 Most Held)](${BASE_URL}/13f/?tab=consensus)
- [Mega Asset Managers](${BASE_URL}/13f/?archetype=asset_manager)
- [Hedge Funds / Quant](${BASE_URL}/13f/?archetype=hedge_fund)
- [Family Offices / Value](${BASE_URL}/13f/?archetype=family_office)
- [Activist / Catalyst](${BASE_URL}/13f/?archetype=activist)
- [Tech & Growth](${BASE_URL}/13f/?archetype=tech_growth)
- [Sovereign & Pensions](${BASE_URL}/13f/?archetype=pension_sovereign)
- [Corporate / Strategic (Alphabet, NVIDIA, Amazon, SoftBank)](${BASE_URL}/13f/?archetype=corporate_strategic)

## Featured Benchmark Indices

${featuredIndices
  .map((idx) => {
    const etfs = (idx.trackingEtfs || []).map((e) => e.ticker).slice(0, 4).join(", ");
    return `- [${idx.name} (${idx.symbol})](${BASE_URL}/index/${idx.id}/): ${idx.category} | Weighting: ${idx.weightingMethodology} | Rebalance: ${idx.rebalanceFrequency}${etfs ? ` | ETFs: ${etfs}` : ""}`;
  })
  .join("\n")}

## Featured 13F Institutional Filers (Top 50 Pure-Equity Holdings Each)

${featured13F
  .map((inv) => {
    const top = (inv.topHoldings || []).slice(0, 8).map((h) => `${h.ticker} (${h.portfolioWeight}%)`).join(", ");
    return `- [${inv.name}](${BASE_URL}/13f/${inv.id}/): Manager: ${inv.manager} | 13F AUM: ${inv.portfolioValue} | Period: ${inv.reportPeriod} | CIK: ${inv.cik}${top ? ` | Top Holdings: ${top}` : ""}`;
  })
  .join("\n")}

## Smart Money Consensus Top 10 (Most Held Across Top 100 13F Filers)

${SMART_MONEY_CONSENSUS_TOP_25.slice(0, 10)
  .map((c) => `${c.rank}. **${c.ticker}** (${c.name}) — Held by ${c.holdersCount} of Top 100 funds | Aggregate Value: $${(c.totalValue / 1e9).toFixed(1)}B | Avg Weight: ${c.avgWeightPct}% | Signal: ${c.sentiment}`)
  .join("\n")}
`;

fs.writeFileSync(path.join(publicDir, "llms.txt"), llmsTxt, "utf8");
console.log("✓ Generated public/llms.txt");
if (fs.existsSync(distDir)) {
  fs.writeFileSync(path.join(distDir, "llms.txt"), llmsTxt, "utf8");
  console.log("✓ Generated dist/llms.txt");
}

const llmsFullTxt = `# MarketIndices.xyz — Complete Machine-Readable Compendium

> Canonical URL: ${BASE_URL}/
> Generated: ${homeUpdatedDate}
> JSON Feeds: ${BASE_URL}/data/indices.json | ${BASE_URL}/data/fred-data.json | ${BASE_URL}/data/13f-filings.json | ${BASE_URL}/data/stock-act-data.json | ${BASE_URL}/data/corporate-earnings.json | ${BASE_URL}/data/exchanges.json

## 1. Index Providers (${Object.keys(PROVIDERS_DATA).length})

${Object.values(PROVIDERS_DATA)
  .map(
    (p) =>
      `- **${p.name}** (${p.shortName}) — HQ: ${p.headquarters || "Global"}, Founded: ${p.founded || "N/A"} | Filter: ${BASE_URL}/indices/?provider=${p.id}`
  )
  .join("\n")}

## 2. Global Benchmark Indices Directory (${INDICES_DATA.length})

${INDICES_DATA.map((idx) => {
  const provider = PROVIDERS_DATA[idx.providerId]?.shortName || idx.providerId;
  const etfs = (idx.trackingEtfs || []).map((e) => `${e.ticker}${e.aum ? ` (${e.aum})` : ""}`).join(", ");
  return `- **${idx.name}** (\`${idx.symbol}\`) — ${provider} | Category: ${idx.category} | Constituents: ${idx.constituentsCount} | Weighting: ${idx.weightingMethodology} | Rebalance: ${idx.rebalanceFrequency} | ETFs: ${etfs || "None"} | URL: ${BASE_URL}/index/${idx.id}/`;
}).join("\n")}

## 3. Top ${TOP_100_INSTITUTIONAL_INVESTORS.length} SEC Form 13F Institutional Investors (${FILING_SEASON_INFO.currentQuarter} • ${FILING_SEASON_INFO.totalCapitalTracked})

${TOP_100_INSTITUTIONAL_INVESTORS.map((inv, i) => {
  const top = (inv.topHoldings || [])
    .slice(0, 10)
    .map((h) => `${h.ticker} (${h.portfolioWeight}%)`)
    .join(", ");
  return `${i + 1}. **${inv.name}** — Manager: ${inv.manager} | Archetype: ${inv.category} | 13F AUM: ${inv.portfolioValue} | Equities: ${inv.holdingsCount} (Top ${inv.topHoldings.length} listed) | CIK: ${inv.cik} | Period: ${inv.reportPeriod} (Filed ${inv.filingDate}) | Top Holdings: ${top || "N/A"} | URL: ${BASE_URL}/13f/${inv.id}/`;
}).join("\n")}

### Smart Money Consensus Top 25 Most Held 13F Stocks

${SMART_MONEY_CONSENSUS_TOP_25.map(
  (c) =>
    `${c.rank}. **${c.ticker}** — ${c.name} (${c.sector}) | Holders: ${c.holdersCount}/100 | Aggregate 13F Value: $${(c.totalValue / 1e9).toFixed(1)}B | Avg Weight: ${c.avgWeightPct}% | Sentiment: ${c.sentiment}`
).join("\n")}

## 4. World Stock Exchanges (${WORLD_EXCHANGES.length})

${WORLD_EXCHANGES.map(
  (ex) =>
    `- **${ex.name}** (\`${ex.mic}\`) — ${ex.city}, ${ex.country} (${ex.region}) | Timezone: ${ex.timezone} | Regular Session: ${ex.regularHours?.open || "N/A"}–${ex.regularHours?.close || "N/A"} | Currency: ${ex.currency}`
).join("\n")}

## 5. Major Institutional Rebalance Schedules & Upcoming FOMC Dates

- **S&P Dow Jones Indices (S&P 500, 400, 600)**: Quarterly on the 3rd Friday of March, June, September, and December (announced 1st Friday).
- **FTSE Russell US Indexes (Russell 1000, 2000, 3000)**: Semi-Annual starting 2026 — June Reconstitution (Rank Day: last business day of April; Effective: 4th Friday of June) and December Reconstitution (Rank Day: last business day of October; Preliminary Lists: 2nd Friday of November; Effective: 2nd Friday of December, e.g., Dec 11, 2026).
- **MSCI Global Indexes (World, ACWI, EM)**: Semi-Annual Index Reviews (May & November) and Quarterly Index Reviews (February & August), effective last business day of the month.
- **Nasdaq-100**: Annual Reconstitution effective 3rd Friday of December, plus quarterly weight/share adjustments in March, June, September, and December.
${upcomingFomc.slice(0, 6).map((m) => `- **FOMC Decision (${m.decisionDate})**: Statement ${m.statementTime}${m.hasSep ? " (SEP / Dot Plot)" : ""} | Minutes ${getFomcMinutesDate(m.decisionDate)}`).join("\n")}
${stockActSummary.topTickers.length > 0 ? `
## 6. U.S. House STOCK Act Congressional Stock Trades Summary (Updated ${stockActData?.latestFilingDate || stockActUpdatedDate})

> Source: ${BASE_URL}/stock-act/ | JSON: ${BASE_URL}/data/stock-act-data.json | ${stockActData?.tradesCount || stockActSummary.tradesCount} transactions across ${stockActData?.uniqueMembersCount || 0} members and ${stockActData?.uniqueTickersCount || 0} tickers.

### Top 20 Most Traded Congressional Tickers

${stockActSummary.topTickers.map((t, i) => `${i + 1}. **${t.ticker}** (${t.assetName}) — ${t.trades} trades (${t.buys} purchases, ${t.sells} sales) across ${t.uniqueMembers} member(s) | Est. Volume: ${formatCompactUsd(t.estVolume)}`).join("\n")}
` : ""}`;

fs.writeFileSync(path.join(publicDir, "llms-full.txt"), llmsFullTxt, "utf8");
console.log(`✓ Generated public/llms-full.txt (${(Buffer.byteLength(llmsFullTxt, "utf8") / 1024).toFixed(1)} KB)`);
if (fs.existsSync(distDir)) {
  fs.writeFileSync(path.join(distDir, "llms-full.txt"), llmsFullTxt, "utf8");
  console.log("✓ Generated dist/llms-full.txt");
}

// 2. Generate sitemap.xml (Only final canonical 200-OK URLs with accurate per-URL lastmod dates)
let sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${BASE_URL}/</loc>
    <lastmod>${homeUpdatedDate}</lastmod>
    <changefreq>daily</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>${BASE_URL}/indices/</loc>
    <lastmod>${indicesUpdatedDate}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>${BASE_URL}/tracker/</loc>
    <lastmod>${fredUpdatedDate}</lastmod>
    <changefreq>daily</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>${BASE_URL}/13f/</loc>
    <lastmod>${filings13FUpdatedDate}</lastmod>
    <changefreq>daily</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>${BASE_URL}/stock-act/</loc>
    <lastmod>${stockActUpdatedDate}</lastmod>
    <changefreq>daily</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>${BASE_URL}/events/</loc>
    <lastmod>${earningsUpdatedDate}</lastmod>
    <changefreq>daily</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>${BASE_URL}/markets/</loc>
    <lastmod>${exchangesUpdatedDate}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>${BASE_URL}/terms/</loc>
    <lastmod>${termsUpdatedDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.5</priority>
  </url>
`;

for (const index of INDICES_DATA) {
  sitemapXml += `  <url>
    <loc>${BASE_URL}/index/${index.id}/</loc>
    <lastmod>${indicesUpdatedDate}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>
`;
}

for (const inv of TOP_100_INSTITUTIONAL_INVESTORS) {
  const invLastMod = toIsoDate(inv.filingDate, filings13FUpdatedDate);
  sitemapXml += `  <url>
    <loc>${BASE_URL}/13f/${inv.id}/</loc>
    <lastmod>${invLastMod}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.85</priority>
  </url>
`;
}

sitemapXml += `</urlset>\n`;

fs.writeFileSync(path.join(publicDir, "sitemap.xml"), sitemapXml, "utf8");
console.log(`✓ Generated public/sitemap.xml (${INDICES_DATA.length + TOP_100_INSTITUTIONAL_INVESTORS.length + 8} URLs)`);
if (fs.existsSync(distDir)) {
  fs.writeFileSync(path.join(distDir, "sitemap.xml"), sitemapXml, "utf8");
  console.log(`✓ Generated dist/sitemap.xml`);
}

// 3. Build Homepage Prerender HTML & Index Detail Pages
if (fs.existsSync(distDir) && fs.existsSync(path.join(distDir, "index.html"))) {
  const baseHtml = fs.readFileSync(path.join(distDir, "index.html"), "utf8");

  // A. Enhance dist/index.html with crawlable semantic content inside <noscript>
  const homepagePrerender = `
      <main style="max-width: 1100px; margin: 0 auto; padding: 24px; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #1e293b; line-height: 1.6;">
        <header style="margin-bottom: 32px; text-align: center;">
          <h1 style="font-size: 32px; font-weight: 800; color: #0f172a; margin-bottom: 12px;">MarketIndices.xyz – Benchmark Directory &amp; Tracking ETF Guide</h1>
          <p style="font-size: 18px; color: #475569; max-width: 800px; margin: 0 auto;">
            Explore comprehensive data, methodology, and tracking ETFs for ${INDICES_DATA.length}+ global equity, fixed income, commodity, and currency benchmarks across ${Object.keys(PROVIDERS_DATA).length} index providers, plus Top 100 SEC Form 13F institutional portfolios and U.S. House STOCK Act trade disclosures.
          </p>
          <nav style="margin-top: 16px; display: flex; justify-content: center; gap: 16px; font-weight: 600; flex-wrap: wrap;">
            <a href="/indices/" style="color: #00DD94; text-decoration: none;">Indices Directory</a> •
            <a href="/tracker/" style="color: #00DD94; text-decoration: none;">Live Macro Tracker</a> •
            <a href="/13f/" style="color: #00DD94; text-decoration: none;">13F Institutional Filings</a> •
            <a href="/stock-act/" style="color: #00DD94; text-decoration: none;">STOCK Act Congressional Trades</a> •
            <a href="/events/" style="color: #00DD94; text-decoration: none;">Market Events Calendar</a> •
            <a href="/markets/" style="color: #00DD94; text-decoration: none;">World Exchanges &amp; Markets</a>
          </nav>
        </header>

        <section style="margin-bottom: 32px; padding: 20px; border: 1px solid #e2e8f0; border-radius: 12px; background: #f8fafc;">
          <h2 style="font-size: 22px; font-weight: 700; color: #0f172a; margin-bottom: 8px;">${TOP_100_INSTITUTIONAL_INVESTORS.length} Institutional &amp; Corporate 13F Filings (${escapeHtml(FILING_SEASON_INFO.currentQuarter)} • ${escapeHtml(FILING_SEASON_INFO.totalCapitalTracked)})</h2>
          <p style="font-size: 15px; color: #475569; line-height: 1.6; margin: 0 0 12px 0;">
            Track quarterly SEC Form 13F-HR Top 50 pure-equity holdings, quarter-over-quarter position changes, Symbol Holdings Lookup, and Smart Money consensus rankings across ${TOP_100_INSTITUTIONAL_INVESTORS.length} leading institutional managers and corporate strategic filers including Berkshire Hathaway, BlackRock, Vanguard, Citadel Advisors, Bridgewater, Renaissance Technologies, Jane Street, Alphabet, NVIDIA, Amazon, and SoftBank.
          </p>
          <div style="margin-bottom: 14px; display: flex; flex-wrap: wrap; gap: 10px; font-size: 13px;">
            <a href="/13f/" style="display: inline-block; padding: 8px 16px; background: #00DD94; color: #050D0A; font-weight: 700; border-radius: 6px; text-decoration: none; font-size: 14px;">
              Explore All ${TOP_100_INSTITUTIONAL_INVESTORS.length} SEC Form 13F Portfolios →
            </a>
            <a href="/13f/?archetype=hedge_fund" style="color: #00DD94; align-self: center; font-weight: 600;">Hedge Funds &amp; Quant</a>
            <a href="/13f/?archetype=asset_manager" style="color: #00DD94; align-self: center; font-weight: 600;">Mega Asset Managers</a>
            <a href="/13f/?archetype=family_office" style="color: #00DD94; align-self: center; font-weight: 600;">Family Offices &amp; Value</a>
            <a href="/13f/?archetype=activist" style="color: #00DD94; align-self: center; font-weight: 600;">Activist Investors</a>
            <a href="/13f/?archetype=tech_growth" style="color: #00DD94; align-self: center; font-weight: 600;">Tech &amp; Growth</a>
            <a href="/13f/?archetype=pension_sovereign" style="color: #00DD94; align-self: center; font-weight: 600;">Sovereign &amp; Pensions</a>
            <a href="/13f/?archetype=corporate_strategic" style="color: #00DD94; align-self: center; font-weight: 600;">Corporate / Strategic</a>
          </div>
          <ul style="display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 10px; list-style-type: none; padding-left: 0; margin: 12px 0 0 0;">
            ${featured13F
              .map(
                (inv) => `
              <li style="padding: 10px 12px; border: 1px solid #e2e8f0; border-radius: 8px; background: #ffffff;">
                <a href="/13f/${inv.id}/" style="font-size: 14px; font-weight: 700; color: #00DD94; text-decoration: none;">
                  ${escapeHtml(inv.name)} 13F Holdings
                </a>
                <div style="font-size: 12px; color: #64748b; margin-top: 2px;">
                  ${escapeHtml(inv.manager)} • ${escapeHtml(inv.portfolioValue)} • Top: ${(inv.topHoldings || []).slice(0, 4).map((h) => escapeHtml(h.ticker)).join(", ")}
                </div>
              </li>
            `
              )
              .join("")}
          </ul>
        </section>

        <section style="margin-bottom: 32px;">
          <h2 style="font-size: 22px; font-weight: 700; color: #0f172a; border-bottom: 2px solid #e2e8f0; padding-bottom: 8px;">Index Providers</h2>
          <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)); gap: 12px; margin-top: 16px;">
            ${Object.values(PROVIDERS_DATA).map(p => `
              <div style="padding: 12px; border: 1px solid #e2e8f0; border-radius: 8px; background: #f8fafc;">
                <strong>${escapeHtml(p.name)}</strong> (${escapeHtml(p.shortName)})
                <div style="font-size: 13px; color: #64748b; margin-top: 4px;">${escapeHtml(p.headquarters)} • Founded ${escapeHtml(String(p.founded))}</div>
              </div>
            `).join("")}
          </div>
        </section>

        <section style="margin-bottom: 32px;">
          <h2 style="font-size: 22px; font-weight: 700; color: #0f172a; border-bottom: 2px solid #e2e8f0; padding-bottom: 8px;">Directory of Global Market Indices (${INDICES_DATA.length})</h2>
          <ul style="display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 12px; list-style-type: none; padding-left: 0; margin-top: 16px;">
            ${INDICES_DATA.map(idx => `
              <li style="padding: 12px; border: 1px solid #e2e8f0; border-radius: 8px; background: #ffffff;">
                <a href="/index/${idx.id}/" style="font-size: 16px; font-weight: 600; color: #4f46e5; text-decoration: none;">
                  ${escapeHtml(idx.name)} (${escapeHtml(idx.symbol)})
                </a>
                <div style="font-size: 13px; color: #64748b; margin-top: 4px;">
                  ${escapeHtml(idx.category)}${(idx.trackingEtfs && idx.trackingEtfs.length > 0) ? ` • ${idx.trackingEtfs.map(e => escapeHtml(e.ticker)).slice(0, 3).join(", ")}` : ""}
                </div>
              </li>
            `).join("")}
          </ul>
        </section>
      </main>`;

  const enhancedHomepageHtml = injectPrerenderedRoot(baseHtml, homepagePrerender);
  fs.writeFileSync(path.join(distDir, "index.html"), enhancedHomepageHtml, "utf8");
  console.log("✓ Injected crawlable semantic directory into #root of dist/index.html");

  // Create dist/404.html with clean noindex, nofollow and no conflicting homepage canonical
  const notFoundHtml = injectPrerenderedRoot(
    baseHtml
      .replace(/<title>[\s\S]*?<\/title>/i, () => `<title>404 Page Not Found | MarketIndices.xyz</title>`)
      .replace(
        /<meta\s+name="robots"\s+content="[^"]*"\s*\/?>/i,
        () => `<meta name="robots" content="noindex, nofollow" />`
      )
      .replace(/\s*<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>\s*/i, "\n    "),
    `<main style="max-width:720px;margin:64px auto;padding:24px;text-align:center;font-family:system-ui,sans-serif;">
      <h1>404 – Page Not Found</h1>
      <p>The requested page could not be found on MarketIndices.xyz.</p>
      <p><a href="/">Return Home</a> • <a href="/indices/">Indices Directory</a> • <a href="/13f/">13F Institutional Filings</a></p>
    </main>`
  );
  fs.writeFileSync(path.join(distDir, "404.html"), notFoundHtml, "utf8");
  console.log("✓ Created dist/404.html with noindex, nofollow");

  // Create dist/tracker/index.html
  const trackerDir = path.join(distDir, "tracker");
  fs.mkdirSync(trackerDir, { recursive: true });

  const trackerTitle = `Live Benchmark Tracker: ${FRED_SERIES_COUNT} U.S. & Global Indexes, Treasury Yields & Bonds 📈 | MarketIndices`;
  const trackerDesc = `Live and historical tracking across ${FRED_SERIES_COUNT} global market benchmarks: S&P 500, Nasdaq 100, FTSE 100, Nikkei 225, KOSPI, sovereign Treasury yield curves (3M to 30Y), recession spreads, and bond ETFs.`;

  let trackerHtml = applySeoMeta(baseHtml, {
    title: trackerTitle,
    description: trackerDesc,
    canonicalUrl: `${BASE_URL}/tracker/`,
    modifiedTime: fredData?.updatedAt || `${fredUpdatedDate}T00:00:00.000Z`,
  });

  const trackerBreadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${BASE_URL}/` },
      { "@type": "ListItem", position: 2, name: "Live Benchmark Tracker", item: `${BASE_URL}/tracker/` },
    ],
  };

  // Google Dataset Schema for Google Dataset Search
  const datasetSchema = {
    "@context": "https://schema.org",
    "@type": "Dataset",
    name: "Global Market Benchmark Indices & U.S. Treasury Yield Curve Daily Historical Dataset",
    description: `Daily historical observations, 52-week ranges, percentage changes, sovereign yield spreads, and tracking ETF proxies for ${FRED_SERIES_COUNT} major market benchmarks and economic indicators from the St. Louis Federal Reserve (FRED), Yahoo Finance, and international stock exchanges.`,
    url: `${BASE_URL}/tracker/`,
    license: `${BASE_URL}/terms/`,
    isAccessibleForFree: true,
    dateModified: fredData?.updatedAt || `${fredUpdatedDate}T00:00:00.000Z`,
    variableMeasured: [
      "Equity Index Closing Price",
      "U.S. Treasury Constant Maturity Yield",
      "10Y-2Y Treasury Yield Spread",
      "S&P 500 Sector ETF Price",
    ],
    keywords: [
      "market benchmarks",
      "treasury yield curve",
      "S&P 500",
      "Nasdaq 100",
      "FTSE 100",
      "Nikkei 225",
      "KOSPI",
      "10-2 treasury spread",
      "bond benchmarks",
      "FRED data",
    ],
    creator: {
      "@type": "Organization",
      name: "MarketIndices.xyz",
      url: `${BASE_URL}/`,
    },
    temporalCoverage: `2021/${fredUpdatedDate.slice(0, 4)}`,
    spatialCoverage: "Global",
    distribution: [
      {
        "@type": "DataDownload",
        encodingFormat: "application/json",
        contentUrl: `${BASE_URL}/data/fred-data.json`,
      },
    ],
  };

  trackerHtml = injectHeadSchemas(trackerHtml, [trackerBreadcrumbSchema, datasetSchema]);

  function renderTrackerSeriesTable(categories) {
    const entries = Object.values(FRED_SERIES_CATALOG).filter((meta) =>
      categories.includes(meta.category)
    );
    return `
      <table style="width: 100%; border-collapse: collapse; margin-top: 12px; font-size: 14px;">
        <thead>
          <tr style="border-bottom: 1px solid rgba(255,255,255,0.18); text-align: left;">
            <th style="padding: 8px;">Benchmark</th>
            <th style="padding: 8px;">Latest Value</th>
            <th style="padding: 8px;">Daily Change</th>
            <th style="padding: 8px;">52-Week Range</th>
            <th style="padding: 8px;">As Of</th>
            <th style="padding: 8px;">ETFs</th>
          </tr>
        </thead>
        <tbody>
          ${entries
            .map((meta) => {
              const live = fredData?.series?.[meta.id];
              const val = live ? formatSeriesValue(live.latestValue, meta) : "—";
              const chg = live ? formatChangePct(live.changePct) : "—";
              const range = live
                ? `${formatSeriesValue(live.low52, meta)} – ${formatSeriesValue(live.high52, meta)}`
                : "—";
              const date = live?.latestDate || fredUpdatedDate;
              const etfs = (meta.trackingEtfs || []).slice(0, 3).join(", ");
              const nameHtml = meta.relatedIndexId
                ? `<a href="/index/${meta.relatedIndexId}/">${escapeHtml(meta.name)}</a>`
                : escapeHtml(meta.name);
              return `
          <tr style="border-bottom: 1px solid rgba(255,255,255,0.08);">
            <td style="padding: 8px;"><strong>${nameHtml}</strong> (${escapeHtml(meta.id)})</td>
            <td style="padding: 8px; font-family: monospace;">${escapeHtml(val)}</td>
            <td style="padding: 8px; font-family: monospace;">${escapeHtml(chg)}</td>
            <td style="padding: 8px; font-family: monospace;">${escapeHtml(range)}</td>
            <td style="padding: 8px;">${escapeHtml(date)}</td>
            <td style="padding: 8px;">${escapeHtml(etfs || "—")}</td>
          </tr>`;
            })
            .join("")}
        </tbody>
      </table>`;
  }

  const sectorRowsHtml = fredData?.sectors
    ? Object.entries(fredData.sectors)
        .map(
          ([key, s]) => `
        <tr style="border-bottom: 1px solid rgba(255,255,255,0.08);">
          <td style="padding: 8px;"><strong>${escapeHtml(s.ticker)}</strong></td>
          <td style="padding: 8px; text-transform: capitalize;">${escapeHtml(key.replace(/_/g, " "))}</td>
          <td style="padding: 8px; font-family: monospace;">$${Number(s.price).toFixed(2)}</td>
          <td style="padding: 8px; font-family: monospace;">${escapeHtml(formatChangePct(s.changePct))}</td>
          <td style="padding: 8px;">${escapeHtml(s.latestDate || fredUpdatedDate)}</td>
        </tr>`
        )
        .join("")
    : "";

  const trackerPrerender = `
      <main style="max-width: 1080px; margin: 0 auto; padding: 24px; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #1e293b; line-height: 1.6;">
        <header style="margin-bottom: 28px;">
          <h1 style="font-size: 32px; font-weight: 800; color: #0f172a; margin-bottom: 8px;">Global Benchmark Tracker &amp; U.S. Treasury Yield Curve</h1>
          <p style="font-size: 17px; color: #475569;">
            Daily and 5-year historical market data for ${FRED_SERIES_COUNT} equity benchmarks, U.S. Treasury yield curve maturities (3M–30Y), recession spreads, bond ETF proxies, and 11 S&amp;P 500 sector ETFs. Data refreshed as of <strong>${escapeHtml(fredUpdatedDate)}</strong>.
          </p>
        </header>

        <section style="margin-bottom: 28px;">
          <h2 style="font-size: 22px; font-weight: 700; color: #0f172a; border-bottom: 2px solid #e2e8f0; padding-bottom: 6px;">1. Major U.S. Equity Benchmarks &amp; Volatility</h2>
          ${renderTrackerSeriesTable(["equity"])}
        </section>

        <section style="margin-bottom: 28px;">
          <h2 style="font-size: 22px; font-weight: 700; color: #0f172a; border-bottom: 2px solid #e2e8f0; padding-bottom: 6px;">2. International Equity Benchmarks (Europe, Asia-Pacific, Americas)</h2>
          ${renderTrackerSeriesTable(["international"])}
        </section>

        <section style="margin-bottom: 28px;">
          <h2 style="font-size: 22px; font-weight: 700; color: #0f172a; border-bottom: 2px solid #e2e8f0; padding-bottom: 6px;">3. U.S. Sovereign Treasury Yield Curve, Spreads &amp; Bond Benchmarks</h2>
          ${renderTrackerSeriesTable(["macro", "bond"])}
        </section>
        ${
          sectorRowsHtml
            ? `
        <section style="margin-bottom: 28px;">
          <h2 style="font-size: 22px; font-weight: 700; color: #0f172a; border-bottom: 2px solid #e2e8f0; padding-bottom: 6px;">4. S&amp;P 500 Sector ETFs (11 GICS Sectors)</h2>
          <table style="width: 100%; border-collapse: collapse; margin-top: 12px; font-size: 14px;">
            <thead>
              <tr style="border-bottom: 1px solid rgba(255,255,255,0.18); text-align: left;">
                <th style="padding: 8px;">ETF</th>
                <th style="padding: 8px;">Sector</th>
                <th style="padding: 8px;">Last Price</th>
                <th style="padding: 8px;">Daily Change</th>
                <th style="padding: 8px;">As Of</th>
              </tr>
            </thead>
            <tbody>${sectorRowsHtml}</tbody>
          </table>
        </section>`
            : ""
        }

        <p><a href="/" style="color: #00DD94; text-decoration: none; font-weight: 700;">&larr; Back to Market Indices Explorer</a></p>
      </main>`;

  trackerHtml = injectPrerenderedRoot(trackerHtml, trackerPrerender);
  fs.writeFileSync(path.join(trackerDir, "index.html"), trackerHtml, "utf8");
  console.log("✓ Generated dist/tracker/index.html");

  // Generate dist/indices/index.html with catalog prerender & self-referencing canonical
  const indicesDir = path.join(distDir, "indices");
  fs.mkdirSync(indicesDir, { recursive: true });
  const indicesTitle = `Global Market Indices Directory | ${INDICES_DATA.length}+ Benchmarks, Annual Total Return Leaderboard & ETFs 📊 | MarketIndices`;
  const indicesDesc = `Explore and compare ${INDICES_DATA.length}+ global market benchmark indices across S&P, NASDAQ, MSCI, FTSE Russell, Bloomberg, Solactive, NSE India, CSI, STOXX, and Nikkei—including our 5-Year Top 20 Annual USD Total Return Leaderboard and Broad Market ETF Matrix.`;

  const indicesBreadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: `${BASE_URL}/`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Indices",
        item: `${BASE_URL}/indices/`,
      },
    ],
  };

  const indicesFaqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "How is the Top 20 Annual U.S. Market Index Leaderboard calculated?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "The MarketIndices.xyz Leaderboard (/indices/?tab=leaderboard) ranks the Top 20 best-performing U.S. domestic market benchmark indices over each of the last 5 calendar years (including current-year YTD) by Total Return. Returns factor in reinvested cash dividends, bond coupons, and splits using Yahoo Finance Adjusted Close on each index's primary U.S.-listed 1x unleveraged passive tracking ETF.",
        },
      },
      {
        "@type": "Question",
        name: "Which index providers and ETFs are covered in the MarketIndices.xyz directory?",
        acceptedAnswer: {
          "@type": "Answer",
          text: `The directory covers ${INDICES_DATA.length}+ equity, fixed income, commodity, volatility, and digital-asset benchmarks across ${Object.keys(PROVIDERS_DATA).length} global providers (including S&P Dow Jones, Nasdaq, MSCI, FTSE Russell, CRSP, Bloomberg, Solactive, Morningstar, STOXX, NSE India, CSI, Hang Seng, and Nikkei), mapped to passive and active tracking ETFs across U.S., European UCITS, NSE India, HKEX, Tokyo, and Shanghai/Shenzhen exchanges.`,
        },
      },
    ],
  };

  const indicesHtml = injectPrerenderedRoot(
    applySeoMeta(baseHtml, {
      title: indicesTitle,
      description: indicesDesc,
      canonicalUrl: `${BASE_URL}/indices/`,
    }),
    homepagePrerender
  ).replace(
    /<\/head>/i,
    `  <script type="application/ld+json">\n${JSON.stringify(indicesBreadcrumbSchema, null, 2)}\n  </script>\n  <script type="application/ld+json">\n${JSON.stringify(indicesFaqSchema, null, 2)}\n  </script>\n</head>`
  );

  fs.writeFileSync(path.join(indicesDir, "index.html"), indicesHtml, "utf8");
  console.log("✓ Generated dist/indices/index.html with self-referencing canonical & BreadcrumbList");

  // Generate dist/events/index.html with events calendar prerender & structured data
  const eventsDir = path.join(distDir, "events");
  fs.mkdirSync(eventsDir, { recursive: true });
  const eventsTitle = `Institutional Market Events & Index Rebalance Calendar 📅 | MarketIndices`;
  const eventsDesc = `Institutional calendar tracking major benchmark rebalances (S&P 500, FTSE Russell, MSCI), quadruple witching, options & VIX expirations, FOMC policy decisions, CPI inflation, and Unemployment / Jobs reports.`;

  // Structured Data: BreadcrumbList + FAQPage Schema
  const eventsBreadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: `${BASE_URL}/`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Events Calendar",
        item: `${BASE_URL}/events/`,
      },
    ],
  };

  const eventsFaqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "When does the S&P 500 rebalance?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "S&P Dow Jones Indices conducts quarterly rebalancing for the S&P 500, S&P MidCap 400, and S&P SmallCap 600 effective after the market close on the third Friday of March, June, September, and December (coinciding with Quadruple Witching). Preliminary constituent addition and deletion announcements are published on the first Friday of the rebalance month.",
        },
      },
      {
        "@type": "Question",
        name: "When does the FTSE Russell Index Reconstitution take place?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Starting in 2026, FTSE Russell conducts semi-annual reconstitutions of the Russell US Indexes (Russell 1000, Russell 2000, and Russell 3000) in June and December. Rank Days occur on the last business days of April and October, with final changes taking effect after the U.S. market close on the fourth Friday of June and the second Friday of December (e.g., December 11, 2026) amid massive closing auction volume.",
        },
      },
      {
        "@type": "Question",
        name: "What is Quadruple Witching and when does it occur?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Quadruple Witching is the simultaneous expiration of single-stock options, stock index options, stock index futures, and single-stock futures. It occurs on the third Friday of March, June, September, and December, and generates some of the highest trading volume and liquidity sessions of the year.",
        },
      },
      {
        "@type": "Question",
        name: "When do MSCI indices conduct index reviews?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "MSCI conducts four reviews per year: two Semi-Annual Index Reviews (May and November) and two Quarterly Index Reviews (February and August). Rebalance changes become effective at the market close on the last business day of those respective months across MSCI World, MSCI Emerging Markets, and MSCI ACWI.",
        },
      },
      {
        "@type": "Question",
        name: "When does the Federal Reserve release FOMC meeting minutes?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "By statutory Federal Reserve policy, FOMC meeting minutes are officially published exactly three weeks (21 calendar days) after each interest rate policy decision date at 2:00 PM Eastern Time.",
        },
      },
      {
        "@type": "Question",
        name: "When are the U.S. CPI and Unemployment / Jobs reports released?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "The U.S. Bureau of Labor Statistics (BLS) releases the Consumer Price Index (CPI) inflation report monthly around the second Wednesday of the month at 8:30 AM Eastern Time. The Employment Situation (Nonfarm Payrolls and Unemployment Rate) is published on the first Friday of each month at 8:30 AM Eastern Time. The University of Michigan Consumer Sentiment survey is released twice monthly at 10:00 AM Eastern Time.",
        },
      },
      {
        "@type": "Question",
        name: "When do the top 50 U.S. mega-cap companies report quarterly corporate earnings?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "The top 50 U.S. mega-cap corporations (including Apple, Microsoft, NVIDIA, Amazon, Alphabet, Meta, and Tesla) report quarterly corporate earnings in four seasonal waves: Q1 earnings in late April–May, Q2 earnings in late July–August, Q3 earnings in late October–November, and Q4 earnings in late January–February. MarketIndices tracks earnings announcement schedules, BMO (Before Market Open) vs. AMC (After Market Close) reporting timings, consensus EPS and revenue estimates, and direct investor relations webcast links.",
        },
      },
    ],
  };

  const eventsSemanticHtml = `
      <main style="max-width: 1100px; margin: 0 auto; padding: 24px; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #1e293b; line-height: 1.6;">
        <header style="margin-bottom: 32px; text-align: center;">
          <h1 style="font-size: 32px; font-weight: 800; color: #0f172a; margin-bottom: 12px;">Institutional Market Events &amp; Index Rebalance Calendar</h1>
          <p style="font-size: 18px; color: #475569; max-width: 800px; margin: 0 auto;">
            The central institutional calendar tracking major equity index rebalances, quadruple witching, monthly options expirations, and Federal Reserve FOMC interest rate announcements.
          </p>
          <nav style="margin-top: 16px; display: flex; justify-content: center; gap: 16px; font-weight: 600;">
            <a href="/" style="color: #4f46e5; text-decoration: none;">Home</a> •
            <a href="/indices/" style="color: #4f46e5; text-decoration: none;">Indices Directory</a> •
            <a href="/tracker/" style="color: #4f46e5; text-decoration: none;">Live Macro Tracker</a> •
            <a href="/13f/" style="color: #4f46e5; text-decoration: none;">13F Filings</a> •
            <a href="/stock-act/" style="color: #4f46e5; text-decoration: none;">STOCK Act Trades</a>
          </nav>
        </header>

        <section style="margin-bottom: 32px;">
          <h2 style="font-size: 24px; font-weight: 700; color: #0f172a; border-bottom: 2px solid #e2e8f0; padding-bottom: 8px;">1. Major Index Reconstitution &amp; Rebalancing Schedules</h2>
          <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 16px; margin-top: 16px;">
            <div style="padding: 16px; border: 1px solid #e2e8f0; border-radius: 8px; background: #ffffff;">
              <h3 style="font-size: 18px; font-weight: 700; color: #0f172a; margin-top: 0;">S&amp;P Dow Jones Indices (S&amp;P 500, 400, 600)</h3>
              <p style="font-size: 14px; color: #475569;">Quarterly Rebalance announced on the 1st Friday and effective after the market close on the <strong>3rd Friday of March, June, September, and December</strong>.</p>
              <div style="font-size: 13px; color: #64748b;">Key Proxies: <a href="/index/sp-500/">SPY</a>, VOO, IVV, IJH, IJR</div>
            </div>
            <div style="padding: 16px; border: 1px solid #e2e8f0; border-radius: 8px; background: #ffffff;">
              <h3 style="font-size: 18px; font-weight: 700; color: #0f172a; margin-top: 0;">FTSE Russell (Russell 1000, Russell 2000)</h3>
              <p style="font-size: 14px; color: #475569;">Semi-Annual Reconstitution (starting 2026): Rank Days on the last business days of April &amp; October; final changes take effect at the market close on the <strong>4th Friday of June</strong> and <strong>2nd Friday of December</strong> with record closing cross volume.</p>
              <div style="font-size: 13px; color: #64748b;">Key Proxies: <a href="/index/russell-2000/">IWM</a>, <a href="/index/russell-1000/">IWB</a>, IWF, IWD</div>
            </div>
            <div style="padding: 16px; border: 1px solid #e2e8f0; border-radius: 8px; background: #ffffff;">
              <h3 style="font-size: 18px; font-weight: 700; color: #0f172a; margin-top: 0;">MSCI (MSCI World, MSCI ACWI, Emerging Markets)</h3>
              <p style="font-size: 14px; color: #475569;">Quarterly and Semi-Annual Index Reviews effective on the <strong>last business day of February, May, August, and November</strong> at European and US market closes.</p>
              <div style="font-size: 13px; color: #64748b;">Key Proxies: <a href="/index/msci-acwi/">ACWI</a>, <a href="/index/msci-emerging-markets/">EEM</a>, <a href="/index/msci-eafe/">EFA</a>, URTH</div>
            </div>
            <div style="padding: 16px; border: 1px solid #e2e8f0; border-radius: 8px; background: #ffffff;">
              <h3 style="font-size: 18px; font-weight: 700; color: #0f172a; margin-top: 0;">Nasdaq (Nasdaq-100)</h3>
              <p style="font-size: 14px; color: #475569;">Annual Reconstitution takes effect at the market close on the <strong>3rd Friday of December</strong> (trading open on Monday), plus quarterly share adjustments.</p>
              <div style="font-size: 13px; color: #64748b;">Key Proxies: <a href="/index/nasdaq-100/">QQQ</a>, QQQM, TQQQ</div>
            </div>
          </div>
        </section>

        <section style="margin-bottom: 32px;">
          <h2 style="font-size: 24px; font-weight: 700; color: #0f172a; border-bottom: 2px solid #e2e8f0; padding-bottom: 8px;">2. Derivatives Expirations &amp; Quadruple Witching</h2>
          <ul style="padding-left: 20px; color: #334155; line-height: 1.8;">
            <li><strong>Triple / Quadruple Witching:</strong> Simultaneous expiration of stock options, index options, index futures, and single-stock futures on the 3rd Friday of March, June, September, and December.</li>
            <li><strong>Monthly OPEX:</strong> Standard monthly options expiration on the 3rd Friday of January, February, April, May, July, August, October, and November.</li>
            <li><strong>Cboe VIX Settlement:</strong> Volatility derivatives cash settlement on the Wednesday morning preceding the 3rd Friday of each month.</li>
          </ul>
        </section>

        <section style="margin-bottom: 32px;">
          <h2 style="font-size: 24px; font-weight: 700; color: #0f172a; border-bottom: 2px solid #e2e8f0; padding-bottom: 8px;">3. Upcoming Federal Reserve FOMC Meetings &amp; Minutes Schedule</h2>
          <p style="color: #475569;">
            The Federal Open Market Committee (FOMC) meets eight times annually to set the federal funds target rate range. Policy statements are issued at 2:00 PM Eastern Time followed by the Chair's press conference at 2:30 PM ET. Detailed FOMC Meeting Minutes are released exactly 21 days later.
          </p>
          <table style="width: 100%; border-collapse: collapse; margin-top: 12px; font-size: 14px;">
            <thead>
              <tr style="border-bottom: 1px solid rgba(255,255,255,0.18); text-align: left;">
                <th style="padding: 8px;">Meeting Dates</th>
                <th style="padding: 8px;">Decision Date</th>
                <th style="padding: 8px;">Statement / Press Conf.</th>
                <th style="padding: 8px;">SEP / Dot Plot</th>
                <th style="padding: 8px;">Minutes Release</th>
              </tr>
            </thead>
            <tbody>
              ${upcomingFomc
                .map(
                  (m) => `
              <tr style="border-bottom: 1px solid rgba(255,255,255,0.08);">
                <td style="padding: 8px;">${escapeHtml(m.startDate)} – ${escapeHtml(m.decisionDate)}</td>
                <td style="padding: 8px;"><strong>${escapeHtml(m.decisionDate)}</strong></td>
                <td style="padding: 8px;">${escapeHtml(m.statementTime)} / ${escapeHtml(m.pressConferenceTime)}</td>
                <td style="padding: 8px;">${m.hasSep ? "Yes (Dot Plot)" : "No"}</td>
                <td style="padding: 8px;">${escapeHtml(getFomcMinutesDate(m.decisionDate))}</td>
              </tr>`
                )
                .join("")}
            </tbody>
          </table>
        </section>

        <section style="margin-bottom: 32px;">
          <h2 style="font-size: 24px; font-weight: 700; color: #0f172a; border-bottom: 2px solid #e2e8f0; padding-bottom: 8px;">4. Upcoming U.S. CPI Inflation &amp; Jobs (Nonfarm Payrolls) Releases</h2>
          <table style="width: 100%; border-collapse: collapse; margin-top: 12px; font-size: 14px;">
            <thead>
              <tr style="border-bottom: 1px solid rgba(255,255,255,0.18); text-align: left;">
                <th style="padding: 8px;">Release Date</th>
                <th style="padding: 8px;">Time</th>
                <th style="padding: 8px;">Economic Report</th>
                <th style="padding: 8px;">Reference Period</th>
              </tr>
            </thead>
            <tbody>
              ${upcomingMacro
                .map(
                  (e) => `
              <tr style="border-bottom: 1px solid rgba(255,255,255,0.08);">
                <td style="padding: 8px;"><strong>${escapeHtml(e.date)}</strong></td>
                <td style="padding: 8px;">${escapeHtml(e.time)}</td>
                <td style="padding: 8px;">${escapeHtml(e.title)}</td>
                <td style="padding: 8px;">${escapeHtml(e.referencePeriod)}</td>
              </tr>`
                )
                .join("")}
            </tbody>
          </table>
        </section>
        ${
          upcomingEarnings.length > 0
            ? `
        <section style="margin-bottom: 32px;">
          <h2 style="font-size: 24px; font-weight: 700; color: #0f172a; border-bottom: 2px solid #e2e8f0; padding-bottom: 8px;">5. Upcoming Top U.S. Corporate Earnings Calendar</h2>
          <table style="width: 100%; border-collapse: collapse; margin-top: 12px; font-size: 14px;">
            <thead>
              <tr style="border-bottom: 1px solid rgba(255,255,255,0.18); text-align: left;">
                <th style="padding: 8px;">Date</th>
                <th style="padding: 8px;">Ticker</th>
                <th style="padding: 8px;">Company</th>
                <th style="padding: 8px;">Quarter</th>
                <th style="padding: 8px;">Timing</th>
                <th style="padding: 8px;">EPS Est.</th>
                <th style="padding: 8px;">Rev. Est.</th>
              </tr>
            </thead>
            <tbody>
              ${upcomingEarnings
                .map(
                  (ev) => `
              <tr style="border-bottom: 1px solid rgba(255,255,255,0.08);">
                <td style="padding: 8px;"><strong>${escapeHtml(ev.date)}</strong></td>
                <td style="padding: 8px;"><strong>${escapeHtml(ev.ticker)}</strong></td>
                <td style="padding: 8px;">${escapeHtml(ev.companyName)}</td>
                <td style="padding: 8px;">${escapeHtml(ev.quarter || "—")}</td>
                <td style="padding: 8px;">${escapeHtml(ev.timeOfDay)}</td>
                <td style="padding: 8px; font-family: monospace;">${ev.epsEstimate !== undefined && ev.epsEstimate !== null ? `$${Number(ev.epsEstimate).toFixed(2)}` : "—"}</td>
                <td style="padding: 8px; font-family: monospace;">${escapeHtml(ev.revenueEstimate || "—")}</td>
              </tr>`
                )
                .join("")}
            </tbody>
          </table>
        </section>`
            : ""
        }

        <section style="margin-bottom: 32px;">
          <h2 style="font-size: 24px; font-weight: 700; color: #0f172a; border-bottom: 2px solid #e2e8f0; padding-bottom: 8px;">Frequently Asked Questions (FAQ)</h2>
          <dl style="margin-top: 16px;">
            ${eventsFaqSchema.mainEntity.map((faq) => `
              <dt style="font-weight: 700; font-size: 16px; color: #0f172a; margin-top: 16px;">${escapeHtml(faq.name)}</dt>
              <dd style="margin-left: 0; margin-top: 4px; color: #475569;">${escapeHtml(faq.acceptedAnswer.text)}</dd>
            `).join("")}
          </dl>
        </section>
      </main>
  `;

  const eventsDatasetSchema = {
    "@context": "https://schema.org",
    "@type": "Dataset",
    name: "Institutional Market Events, FOMC, Index Rebalance & Top 50 U.S. Corporate Earnings Calendar",
    description: eventsDesc,
    url: `${BASE_URL}/events/`,
    license: `${BASE_URL}/terms/`,
    isAccessibleForFree: true,
    dateModified: earningsData?.updatedAt || `${earningsUpdatedDate}T00:00:00.000Z`,
    keywords: [
      "FOMC schedule",
      "S&P 500 rebalance dates",
      "FTSE Russell reconstitution",
      "MSCI index review",
      "CPI release calendar",
      "U.S. corporate earnings calendar",
    ],
    creator: {
      "@type": "Organization",
      name: "MarketIndices.xyz",
      url: `${BASE_URL}/`,
    },
    temporalCoverage: "2025/2027",
    spatialCoverage: "Global",
    distribution: [
      {
        "@type": "DataDownload",
        encodingFormat: "application/json",
        contentUrl: `${BASE_URL}/data/corporate-earnings.json`,
      },
    ],
  };

  let eventsHtml = injectHeadSchemas(
    injectPrerenderedRoot(
      applySeoMeta(baseHtml, {
        title: eventsTitle,
        description: eventsDesc,
        canonicalUrl: `${BASE_URL}/events/`,
        modifiedTime: earningsData?.updatedAt || `${earningsUpdatedDate}T00:00:00.000Z`,
      }),
      eventsSemanticHtml
    ),
    [eventsBreadcrumbSchema, eventsFaqSchema, eventsDatasetSchema]
  );

  fs.writeFileSync(path.join(eventsDir, "index.html"), eventsHtml, "utf8");
  console.log("✓ Generated dist/events/index.html with FAQ & Breadcrumb Structured Data");

  // Generate dist/13f/index.html with 13F institutional directory prerender & structured data
  const thirteenFDir = path.join(distDir, "13f");
  fs.mkdirSync(thirteenFDir, { recursive: true });
  const thirteenFTitle = `${TOP_100_INSTITUTIONAL_INVESTORS.length} Institutional & Corporate SEC Form 13F Filings (${FILING_SEASON_INFO.currentQuarter}) – Holdings & Smart Money 🏛️ | MarketIndices`;
  const thirteenFDesc = `Live SEC EDGAR Form 13F-HR Top 50 pure-equity holdings, quarter-over-quarter share changes, Smart Money Top 25 consensus, and interactive Symbol Holdings Lookup across ${FILING_SEASON_INFO.totalCapitalTracked} held by ${TOP_100_INSTITUTIONAL_INVESTORS.length} hedge funds, asset managers, and corporate strategic filers (Berkshire Hathaway, BlackRock, Vanguard, Citadel, Renaissance Technologies, Alphabet, NVIDIA, Amazon, SoftBank).`;
  const thirteenFKeywords = `13F filings, SEC Form 13F, 13F-HR holdings, 13F symbol lookup, who holds stock 13F, institutional ownership lookup, Alphabet 13F, Google 13F, NVIDIA 13F, Amazon 13F, SoftBank 13F, corporate 13F filings, top 50 13F holdings, institutional investors, hedge fund portfolios, smart money consensus, Berkshire Hathaway 13F, Warren Buffett stock picks, BlackRock 13F, Vanguard 13F, Citadel Advisors 13F, Bridgewater Associates 13F, Renaissance Technologies 13F, Jane Street 13F, Hudson River Trading 13F, XTX Markets 13F, ${FILING_SEASON_INFO.currentQuarter} 13F filings`;

  const thirteenFBreadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: `${BASE_URL}/`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "13F Institutional Filings",
        item: `${BASE_URL}/13f/`,
      },
    ],
  };

  const thirteenFDatasetSchema = {
    "@context": "https://schema.org",
    "@type": "Dataset",
    name: "Top 100 Institutional Investors SEC Form 13F-HR Equity Holdings Dataset",
    description: thirteenFDesc,
    url: `${BASE_URL}/13f/`,
    license: `${BASE_URL}/terms/`,
    isAccessibleForFree: true,
    dateModified: filings13FData?.updatedAt || `${filings13FUpdatedDate}T00:00:00.000Z`,
    variableMeasured: [
      "13F Pure-Equity Position Market Value",
      "Portfolio Weight Percentage",
      "Quarter-over-Quarter Share Change",
      "Smart Money Institutional Holder Count",
    ],
    keywords: [
      "SEC Form 13F",
      "13F filings",
      "institutional investors",
      "hedge fund holdings",
      "smart money consensus",
      "13F symbol lookup",
      "institutional ownership by ticker",
      "Berkshire Hathaway portfolio",
      "Citadel Advisors 13F",
      "Renaissance Technologies 13F",
      "XTX Markets 13F",
    ],
    creator: {
      "@type": "Organization",
      name: "MarketIndices.xyz",
      url: `${BASE_URL}/`,
    },
    temporalCoverage: "2026",
    spatialCoverage: "United States",
    distribution: [
      {
        "@type": "DataDownload",
        encodingFormat: "application/json",
        contentUrl: `${BASE_URL}/data/13f-filings.json`,
      },
    ],
  };

  const thirteenFFaqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "What is an SEC Form 13F filing?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "SEC Form 13F is a quarterly regulatory filing required by the U.S. Securities and Exchange Commission (SEC) from institutional investment managers exercising investment discretion over $100 million or more in Section 13(f) securities. It discloses public equity holdings within 45 days of calendar quarter end.",
        },
      },
      {
        "@type": "Question",
        name: "Which institutional managers and corporate filers are tracked on Market Indices?",
        acceptedAnswer: {
          "@type": "Answer",
          text: `Market Indices tracks ${TOP_100_INSTITUTIONAL_INVESTORS.length} SEC Form 13F-HR filers, including mega asset managers (BlackRock, Vanguard, State Street), hedge funds and quant firms (Citadel, Bridgewater, Renaissance Technologies, Jane Street, Hudson River Trading, XTX Markets), family offices (Berkshire Hathaway, Duquesne), activists (Pershing Square), and Corporate / Strategic tech filers (Alphabet / Google, NVIDIA, Amazon, Intel, AMD, Cisco, Uber, SoftBank, Alibaba, and Toyota).`,
        },
      },
      {
        "@type": "Question",
        name: "What is the Smart Money Consensus?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "The Smart Money Consensus aggregates the most widely held equity positions across the top 100 institutional managers, ranking them by total institutional capital invested, average portfolio weighting, and quarterly accumulation trends.",
        },
      },
      {
        "@type": "Question",
        name: "How many holdings are shown per institutional 13F filing and are options excluded?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "MarketIndices displays up to the Top 50 pure-equity holdings for every institutional manager (or 100% of reported equity positions for concentrated funds with fewer than 50 stocks), parsed directly from official SEC EDGAR Form 13F-HR XML Information Tables with Call/Put options and debt instruments filtered out.",
        },
      },
      {
        "@type": "Question",
        name: "How can I search a stock symbol to see which institutional investors hold it?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Use the Symbol Holdings Lookup tab on the 13F page (/13f/?tab=symbol) to search any tracked stock or ETF ticker across the Top 100 institutional 13F portfolios. It displays every fund currently holding the symbol — including managers buying or adding shares, selling or trimming while still holding, and holding unchanged — along with position value, share count, portfolio weight, and quarter-over-quarter percentage change.",
        },
      },
      {
        "@type": "Question",
        name: "How often is SEC Form 13F data refreshed?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Our automated SEC EDGAR synchronization pipeline checks all 100 institutional CIKs daily for newly submitted Form 13F-HR filings and amendments, updating Top 50 holdings, portfolio weights, and quarter-over-quarter share changes automatically.",
        },
      },
    ],
  };

  const thirteenFItemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Top 100 Institutional Investment Managers 13F Holdings",
    description: "Official SEC Form 13F quarterly institutional holdings and portfolios of premier global asset managers and hedge funds.",
    numberOfItems: TOP_100_INSTITUTIONAL_INVESTORS.length,
    itemListElement: TOP_100_INSTITUTIONAL_INVESTORS.map((inv, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: `${inv.name} (${inv.manager})`,
      url: `${BASE_URL}/13f/${inv.id}/`,
      description: inv.description,
    })),
  };

  const thirteenFSemanticHtml = `
    <article style="max-width: 1000px; margin: 0 auto; padding: 24px; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;">
      <header>
        <h1 style="color: #00DD94;">${TOP_100_INSTITUTIONAL_INVESTORS.length} Institutional &amp; Corporate Form 13F Filings &amp; Smart Money Portfolios</h1>
        <p style="color: #94a3b8; font-size: 1.1rem; line-height: 1.6;">Track quarterly equity holdings, Smart Money consensus trends, and reverse Symbol Holdings Lookup (see every fund holding, buying, or trimming any ticker) across ${TOP_100_INSTITUTIONAL_INVESTORS.length} leading institutional managers and corporate strategic filers (Alphabet, NVIDIA, Amazon, SoftBank) under SEC Rule 13f-1.</p>
        <nav style="margin-top: 12px; display: flex; flex-wrap: wrap; gap: 10px; font-size: 0.9rem;">
          <a href="/13f/?tab=symbol" style="color: #00DD94; font-weight: 700;">Symbol Holdings Lookup</a> •
          <a href="/13f/?tab=consensus" style="color: #00DD94; font-weight: 700;">Smart Money Consensus</a> •
          <a href="/13f/?archetype=asset_manager" style="color: #00DD94;">Mega Asset Managers</a> •
          <a href="/13f/?archetype=hedge_fund" style="color: #00DD94;">Hedge Funds / Quant</a> •
          <a href="/13f/?archetype=family_office" style="color: #00DD94;">Family Offices / Value</a> •
          <a href="/13f/?archetype=activist" style="color: #00DD94;">Activist / Catalyst</a> •
          <a href="/13f/?archetype=tech_growth" style="color: #00DD94;">Tech &amp; Growth</a> •
          <a href="/13f/?archetype=pension_sovereign" style="color: #00DD94;">Sovereign &amp; Pensions</a> •
          <a href="/13f/?archetype=corporate_strategic" style="color: #00DD94;">Corporate / Strategic</a>
        </nav>
      </header>

      <section style="margin-top: 28px;">
        <h2 style="color: #fff; font-size: 1.3rem;">Smart Money Consensus — Top 25 Most Held 13F Stocks (${escapeHtml(FILING_SEASON_INFO.currentQuarter)})</h2>
        <p style="color: #94a3b8; font-size: 0.95rem;">Highest-conviction public equities aggregated across the Top 100 SEC Form 13F-HR institutional portfolios (${escapeHtml(FILING_SEASON_INFO.totalCapitalTracked)} tracked):</p>
        <table style="width: 100%; border-collapse: collapse; margin-top: 12px; font-size: 0.88rem;">
          <thead>
            <tr style="border-bottom: 1px solid rgba(255, 255, 255, 0.15); text-align: left;">
              <th style="padding: 8px;">Rank</th>
              <th style="padding: 8px;">Ticker &amp; Company</th>
              <th style="padding: 8px;">Sector</th>
              <th style="padding: 8px;">Funds Holding</th>
              <th style="padding: 8px;">Aggregate 13F Value</th>
              <th style="padding: 8px;">Avg Weight</th>
            </tr>
          </thead>
          <tbody>
            ${SMART_MONEY_CONSENSUS_TOP_25.map(
              (c) => `
              <tr style="border-bottom: 1px solid rgba(255, 255, 255, 0.08);">
                <td style="padding: 8px;">#${c.rank}</td>
                <td style="padding: 8px;"><strong>${escapeHtml(c.ticker)}</strong> — ${escapeHtml(c.name)}</td>
                <td style="padding: 8px;">${escapeHtml(c.sector)}</td>
                <td style="padding: 8px;">${c.holdersCount} / ${TOP_100_INSTITUTIONAL_INVESTORS.length}</td>
                <td style="padding: 8px;">$${(c.totalValue / 1e9).toFixed(1)}B</td>
                <td style="padding: 8px;">${c.avgWeightPct}%</td>
              </tr>
            `
            ).join("")}
          </tbody>
        </table>
      </section>

      <section style="margin-top: 28px;">
        <h2 style="color: #fff; font-size: 1.3rem;">Institutional 13F Directory (${TOP_100_INSTITUTIONAL_INVESTORS.length} Premier Managers)</h2>
        <p style="color: #94a3b8; font-size: 0.95rem;">Select any institutional filer to inspect official SEC Form 13F holdings, top stock picks, portfolio weighting, and CIK filings:</p>
        <ul style="display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 12px; list-style-type: none; padding-left: 0; margin-top: 16px;">
          ${TOP_100_INSTITUTIONAL_INVESTORS.map(inv => `
            <li style="padding: 12px; border: 1px solid rgba(255, 255, 255, 0.1); border-radius: 8px; background: rgba(255, 255, 255, 0.03);">
              <a href="/13f/${inv.id}/" style="color: #00DD94; font-weight: 700; text-decoration: none; font-size: 0.95rem;">
                ${escapeHtml(inv.name)}
              </a>
              <div style="color: #cbd5e1; font-size: 0.85rem; margin-top: 4px;">
                Key Person: <strong style="color: #fff;">${escapeHtml(inv.manager)}</strong> • AUM: <strong style="color: #38bdf8;">${escapeHtml(inv.portfolioValue)}</strong>
              </div>
              <div style="color: #94a3b8; font-size: 0.8rem; margin-top: 2px;">
                CIK: ${escapeHtml(inv.cik)} • Top: ${(inv.topHoldings || []).slice(0, 3).map(h => escapeHtml(h.ticker)).join(", ")}
              </div>
            </li>
          `).join("")}
        </ul>
      </section>

      <section style="margin-top: 32px;">
        <h2 style="color: #fff; font-size: 1.3rem;">Frequently Asked Questions</h2>
        ${thirteenFFaqSchema.mainEntity.map(faq => `
          <div style="margin-bottom: 16px;">
            <h3 style="color: #38bdf8; font-size: 1rem;">${escapeHtml(faq.name)}</h3>
            <p style="color: #94a3b8; font-size: 0.9rem; line-height: 1.5;">${escapeHtml(faq.acceptedAnswer.text)}</p>
          </div>
        `).join("")}
      </section>
    </article>
  `;

  let thirteenFHtml = injectHeadSchemas(
    injectPrerenderedRoot(
      applySeoMeta(baseHtml, {
        title: thirteenFTitle,
        description: thirteenFDesc,
        canonicalUrl: `${BASE_URL}/13f/`,
        keywords: thirteenFKeywords,
        modifiedTime: filings13FData?.updatedAt || `${filings13FUpdatedDate}T00:00:00.000Z`,
      }),
      thirteenFSemanticHtml
    ),
    [
      thirteenFBreadcrumbSchema,
      thirteenFFaqSchema,
      thirteenFItemListSchema,
      thirteenFDatasetSchema,
    ]
  );

  fs.writeFileSync(path.join(thirteenFDir, "index.html"), thirteenFHtml, "utf8");
  console.log("✓ Generated dist/13f/index.html with FAQ, Breadcrumb, ItemList & Dataset Structured Data");

  // Generate individual 13F institutional manager detail pages
  for (const inv of TOP_100_INSTITUTIONAL_INVESTORS) {
    const invDir = path.join(thirteenFDir, inv.id);
    fs.mkdirSync(invDir, { recursive: true });

    const top5Tickers = (inv.topHoldings || []).slice(0, 5).map((h) => h.ticker);
    const top3Text = (inv.topHoldings || [])
      .slice(0, 3)
      .map((h) => `${h.name} (${h.ticker}, ${h.portfolioWeight}%)`)
      .join(", ");
    const invTitle = `${inv.name} (${inv.manager}) 13F Holdings & Top ${inv.topHoldings.length} Stock Picks (${inv.reportPeriod}) 🏛️ | MarketIndices`;
    const invDesc = `Explore ${inv.name}'s official ${inv.reportPeriod} SEC Form 13F-HR Top ${inv.topHoldings.length} pure-equity holdings managed by ${inv.manager}. Largest stakes: ${top5Tickers.join(", ")}. Total 13F AUM: ${inv.portfolioValue} across ${inv.holdingsCount.toLocaleString()} equities (SEC CIK ${inv.cik}, filed ${inv.filingDate}).`;
    const invKeywords = `${inv.name} 13F, ${inv.name} holdings, ${inv.name} portfolio, ${inv.manager} portfolio, ${inv.manager} stock picks, CIK ${inv.cik}, ${inv.reportPeriod} 13F, ${top5Tickers.join(", ")}, SEC Form 13F-HR`;

    const peerManagers = TOP_100_INSTITUTIONAL_INVESTORS.filter(
      (other) => other.id !== inv.id && other.category === inv.category
    ).slice(0, 6);

    const invBreadcrumbSchema = {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: `${BASE_URL}/`,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "13F Institutional Filings",
          item: `${BASE_URL}/13f/`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: inv.name,
          item: `${BASE_URL}/13f/${inv.id}/`,
        },
      ],
    };

    const invFaqSchema = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: `What are ${inv.name}'s largest 13F stock holdings?`,
          acceptedAnswer: {
            "@type": "Answer",
            text: `As of its ${inv.reportPeriod} SEC Form 13F-HR filing (submitted ${inv.filingDate}), ${inv.name}'s largest pure-equity positions are ${top3Text}. Its Top 10 positions represent ${inv.top10ConcentrationPct}% of its disclosed U.S. equity portfolio.`,
          },
        },
        {
          "@type": "Question",
          name: `Who manages ${inv.name} and what is its SEC Form 13F portfolio value?`,
          acceptedAnswer: {
            "@type": "Answer",
            text: `${inv.name} is led by ${inv.manager} and reports ${inv.portfolioValue} across ${inv.holdingsCount.toLocaleString()} Section 13(f) equity holdings under SEC EDGAR CIK ${inv.cik}.`,
          },
        },
        {
          "@type": "Question",
          name: `When did ${inv.name} last file Form 13F-HR with the SEC?`,
          acceptedAnswer: {
            "@type": "Answer",
            text: `${inv.name} filed its ${inv.reportPeriod} Form 13F-HR report on ${inv.filingDate} under CIK ${inv.cik}. MarketIndices parses the official SEC EDGAR XML Information Table to display up to its Top 50 pure-equity holdings and quarter-over-quarter share changes.`,
          },
        },
      ],
    };

    const invDatasetSchema = {
      "@context": "https://schema.org",
      "@type": "Dataset",
      name: `${inv.name} (${inv.manager}) SEC Form 13F-HR Equity Holdings (${inv.reportPeriod})`,
      description: invDesc,
      url: `${BASE_URL}/13f/${inv.id}/`,
      license: `${BASE_URL}/terms/`,
      isAccessibleForFree: true,
      dateModified: `${toIsoDate(inv.filingDate, filings13FUpdatedDate)}T00:00:00.000Z`,
      identifier: inv.cik,
      keywords: [
        `${inv.name} 13F`,
        `${inv.manager} portfolio`,
        "SEC Form 13F-HR",
        `CIK ${inv.cik}`,
        ...top5Tickers,
      ],
      creator: {
        "@type": "Organization",
        name: "MarketIndices.xyz",
        url: `${BASE_URL}/`,
      },
      temporalCoverage: inv.reportPeriod,
      distribution: [
        {
          "@type": "DataDownload",
          encodingFormat: "application/json",
          contentUrl: `${BASE_URL}/data/13f-filings.json`,
        },
      ],
    };

    const invSemanticHtml = `
      <article style="max-width: 960px; margin: 0 auto; padding: 24px; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;">
        <nav style="margin-bottom: 16px;">
          <a href="/13f/" style="color: #00DD94; text-decoration: none; font-weight: 600; font-size: 0.9rem;">← Back to Top 100 13F Institutional Directory</a>
        </nav>
        <header>
          <h1 style="color: #00DD94;">${escapeHtml(inv.name)} – ${escapeHtml(inv.reportPeriod)} SEC Form 13F Portfolio Holdings</h1>
          <p style="color: #94a3b8; font-size: 1.05rem;">
            Lead Manager: <strong style="color: #fff;">${escapeHtml(inv.manager)}</strong> • Total 13F Equity AUM: <strong style="color: #00DD94;">${escapeHtml(inv.portfolioValue)}</strong> • ${inv.holdingsCount.toLocaleString()} Total Equities • Top 10 Concentration: ${inv.top10ConcentrationPct}% • SEC CIK: ${escapeHtml(inv.cik)} • Filed: ${escapeHtml(inv.filingDate)}
          </p>
          ${inv.description ? `<p style="color: #cbd5e1; line-height: 1.6; margin-top: 10px;">${escapeHtml(inv.description)}</p>` : ""}
        </header>
        <section style="margin-top: 24px;">
          <h2 style="color: #fff;">Top ${inv.topHoldings.length} Reported Pure-Equity Holdings (${escapeHtml(inv.reportPeriod)})</h2>
          <table style="width: 100%; border-collapse: collapse; margin-top: 12px; font-size: 0.88rem;">
            <thead>
              <tr style="border-bottom: 1px solid rgba(255, 255, 255, 0.15); text-align: left;">
                <th style="padding: 8px;">#</th>
                <th style="padding: 8px;">Ticker</th>
                <th style="padding: 8px;">Company</th>
                <th style="padding: 8px;">Weight</th>
                <th style="padding: 8px;">Market Value</th>
                <th style="padding: 8px;">Shares</th>
                <th style="padding: 8px;">QoQ Action</th>
              </tr>
            </thead>
            <tbody>
              ${inv.topHoldings
                .map(
                  (h, idx) => `
                <tr style="border-bottom: 1px solid rgba(255, 255, 255, 0.08);">
                  <td style="padding: 8px;">#${idx + 1}</td>
                  <td style="padding: 8px;"><strong>${escapeHtml(h.ticker)}</strong></td>
                  <td style="padding: 8px;">${escapeHtml(h.name)}</td>
                  <td style="padding: 8px;">${h.portfolioWeight}%</td>
                  <td style="padding: 8px;">$${(h.value / 1e6).toFixed(1)}M</td>
                  <td style="padding: 8px;">${Number(h.shares || 0).toLocaleString("en-US")}</td>
                  <td style="padding: 8px;">${escapeHtml(h.changeStatus)}${h.changePct !== undefined ? ` (${h.changePct > 0 ? "+" : ""}${h.changePct}%)` : ""}</td>
                </tr>
              `
                )
                .join("")}
            </tbody>
          </table>
        </section>
        <section style="margin-top: 28px;">
          <h2 style="color: #fff; font-size: 1.2rem;">Frequently Asked Questions About ${escapeHtml(inv.name)}'s 13F Filing</h2>
          ${invFaqSchema.mainEntity
            .map(
              (faq) => `
            <div style="margin-bottom: 14px;">
              <h3 style="color: #38bdf8; font-size: 1rem;">${escapeHtml(faq.name)}</h3>
              <p style="color: #94a3b8; font-size: 0.9rem; line-height: 1.5;">${escapeHtml(faq.acceptedAnswer.text)}</p>
            </div>
          `
            )
            .join("")}
        </section>
        ${
          peerManagers.length > 0
            ? `
        <section style="margin-top: 28px;">
          <h2 style="color: #fff; font-size: 1.2rem;">Related Institutional 13F Portfolios</h2>
          <ul style="display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 10px; list-style-type: none; padding-left: 0; margin-top: 12px;">
            ${peerManagers
              .map(
                (peer) => `
              <li style="padding: 10px 12px; border: 1px solid rgba(255, 255, 255, 0.1); border-radius: 8px;">
                <a href="/13f/${peer.id}/" style="color: #00DD94; font-weight: 700; text-decoration: none;">${escapeHtml(peer.name)}</a>
                <div style="font-size: 0.82rem; color: #94a3b8; margin-top: 2px;">${escapeHtml(peer.manager)} • ${escapeHtml(peer.portfolioValue)}</div>
              </li>
            `
              )
              .join("")}
          </ul>
        </section>`
            : ""
        }
      </article>
    `;

    const invHtml = injectHeadSchemas(
      injectPrerenderedRoot(
        applySeoMeta(baseHtml, {
          title: invTitle,
          description: invDesc,
          canonicalUrl: `${BASE_URL}/13f/${inv.id}/`,
          keywords: invKeywords,
          modifiedTime: `${toIsoDate(inv.filingDate, filings13FUpdatedDate)}T00:00:00.000Z`,
        }),
        invSemanticHtml
      ),
      [invBreadcrumbSchema, invFaqSchema, invDatasetSchema]
    );

    fs.writeFileSync(path.join(invDir, "index.html"), invHtml, "utf8");
  }
  console.log(`✓ Generated dist/13f/:investorId/index.html for ${TOP_100_INSTITUTIONAL_INVESTORS.length} institutional managers with FAQ, Dataset & Breadcrumb schemas`);

  // Generate dist/markets/index.html with markets directory prerender & structured data
  const marketsDir = path.join(distDir, "markets");
  fs.mkdirSync(marketsDir, { recursive: true });
  const marketsTitle = `World Stock Exchanges & Markets 🌐 | Live Sessions & Market Capitalization | MarketIndices`;
  const marketsDesc = `Real-time trading sessions status, countdown timers, and country market capitalization ranking across the world's top 30 financial markets and economies.`;

  const marketsBreadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: `${BASE_URL}/`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Markets",
        item: `${BASE_URL}/markets/`,
      },
    ],
  };

  const marketsFaqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "What are the core regular trading hours of the New York Stock Exchange (NYSE) and Nasdaq?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Both the NYSE and Nasdaq conduct regular equity trading from 09:30 to 16:00 Eastern Time (ET), Monday through Friday. Pre-market trading opens as early as 04:00 ET, and post-market (after-hours) trading extends until 20:00 ET.",
        },
      },
      {
        "@type": "Question",
        name: "Which world stock exchanges close for lunch breaks?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Several major Asian exchanges pause trading for lunch, including Tokyo Stock Exchange (11:30 - 12:30 JST), Shanghai & Shenzhen Stock Exchanges (11:30 - 13:00 CST), Hong Kong HKEX (12:00 - 13:00 HKT), Indonesia IDX (12:00 - 13:30 WIB), and Stock Exchange of Thailand (12:30 - 14:00 ICT). Most Western exchanges (NYSE, Nasdaq, Euronext, LSE, Deutsche Börse) trade continuously with no lunch closure.",
        },
      },
      {
        "@type": "Question",
        name: "Which stock exchanges are open on Sundays?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "The Saudi Exchange (Tadawul) and the Tel Aviv Stock Exchange (TASE) operate on a Sunday through Thursday weekly trading schedule, observing their weekend closure on Friday and Saturday.",
        },
      },
    ],
  };

  const marketsSemanticHtml = `
    <main style="max-width: 1050px; margin: 0 auto; padding: 24px; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #1e293b; line-height: 1.6;">
      <nav style="margin-bottom: 16px; font-size: 14px; color: #64748b;">
        <a href="/" style="color: #00DD94; text-decoration: none;">Home</a> &gt; <span>World Exchanges &amp; Markets</span>
      </nav>
      <header style="margin-bottom: 24px;">
        <h1 style="font-size: 30px; font-weight: 800; color: #0f172a; margin-bottom: 8px;">World Stock Exchanges &amp; Financial Markets Directory</h1>
        <p style="font-size: 16px; color: #475569;">
          Real-time session status, countdown timers, and trading hours for the top 30 world stock, derivatives, and commodities exchanges.
        </p>
      </header>

      <section style="margin-bottom: 32px;">
        <h2 style="font-size: 20px; font-weight: 700; color: #0f172a; border-bottom: 2px solid #e2e8f0; padding-bottom: 8px;">Top 30 Global Stock Exchanges &amp; Trading Hours</h2>
        <table style="width: 100%; border-collapse: collapse; margin-top: 16px; font-size: 14px;">
          <thead>
            <tr style="background: #f1f5f9; text-align: left;">
              <th style="padding: 10px; border: 1px solid #e2e8f0;">Rank</th>
              <th style="padding: 10px; border: 1px solid #e2e8f0;">Exchange</th>
              <th style="padding: 10px; border: 1px solid #e2e8f0;">MIC</th>
              <th style="padding: 10px; border: 1px solid #e2e8f0;">Country / City</th>
              <th style="padding: 10px; border: 1px solid #e2e8f0;">Timezone</th>
              <th style="padding: 10px; border: 1px solid #e2e8f0;">Trading Hours</th>
              <th style="padding: 10px; border: 1px solid #e2e8f0;">Traded Assets</th>
            </tr>
          </thead>
          <tbody>
            ${WORLD_EXCHANGES.map(ex => `
              <tr>
                <td style="padding: 8px 10px; border: 1px solid #e2e8f0; font-weight: 700;">#${ex.globalRank}</td>
                <td style="padding: 8px 10px; border: 1px solid #e2e8f0; font-weight: 600;">${ex.flag} ${escapeHtml(ex.name)}</td>
                <td style="padding: 8px 10px; border: 1px solid #e2e8f0; font-family: monospace;">${escapeHtml(ex.mic)}</td>
                <td style="padding: 8px 10px; border: 1px solid #e2e8f0;">${escapeHtml(ex.city)}, ${escapeHtml(ex.country)}</td>
                <td style="padding: 8px 10px; border: 1px solid #e2e8f0;">${escapeHtml(ex.timezoneAbbr)} (${escapeHtml(ex.timezone)})</td>
                <td style="padding: 8px 10px; border: 1px solid #e2e8f0; font-family: monospace;">${ex.regularHours.open} - ${ex.regularHours.close}${ex.lunchBreak ? ` (Lunch: ${ex.lunchBreak.start}-${ex.lunchBreak.end})` : ''}</td>
                <td style="padding: 8px 10px; border: 1px solid #e2e8f0;">${ex.assetClasses.join(", ")}</td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </section>
    </main>
  `;

  const marketsHtml = injectPrerenderedRoot(
    applySeoMeta(baseHtml, {
      title: marketsTitle,
      description: marketsDesc,
      canonicalUrl: `${BASE_URL}/markets/`,
    }),
    marketsSemanticHtml
  ).replace(
    /<\/head>/i,
    `  <script type="application/ld+json">\n${JSON.stringify(marketsBreadcrumbSchema, null, 2)}\n  </script>\n  <script type="application/ld+json">\n${JSON.stringify(marketsFaqSchema, null, 2)}\n  </script>\n</head>`
  );

  fs.writeFileSync(path.join(marketsDir, "index.html"), marketsHtml, "utf8");
  console.log("✓ Generated dist/markets/index.html with FAQ, Breadcrumbs & 30 Exchanges Directory");

  // Generate dist/terms/index.html with legal disclaimers & breadcrumbs
  const termsDir = path.join(distDir, "terms");
  fs.mkdirSync(termsDir, { recursive: true });
  const termsTitle = `Terms of Use & Financial Disclaimers | MarketIndices.xyz`;
  const termsDesc = `Terms of Use, non-advisory disclosures, data accuracy disclaimers, and intellectual property trademark attributions for MarketIndices.xyz.`;

  const termsBreadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": `${BASE_URL}/`
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Terms of Use & Disclaimers",
        "item": `${BASE_URL}/terms/`
      }
    ]
  };

  const termsPrerenderHtml = `
      <main style="max-width: 900px; margin: 0 auto; padding: 24px; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; color: #1e293b; line-height: 1.7;">
        <header style="margin-bottom: 32px;">
          <p><a href="/" style="color: #00DD94; text-decoration: none; font-weight: 600;">&larr; Back to Home</a></p>
          <h1 style="font-size: 28px; font-weight: 800; color: #0f172a; margin: 12px 0 8px;">Terms of Use &amp; Disclaimers</h1>
          <p style="color: #64748b; font-size: 14px;">Last Updated: November 2026 • MarketIndices.xyz</p>
        </header>

        <section style="margin-bottom: 24px; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px; padding: 20px;">
          <h2 style="font-size: 18px; font-weight: 700; color: #0f172a; margin-top: 0;">1. Acceptance of Terms</h2>
          <p>By accessing or using MarketIndices.xyz, you agree to comply with and be bound by these Terms of Use. If you do not agree to these terms, please discontinue your use of the website.</p>
        </section>

        <section style="margin-bottom: 24px; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px; padding: 20px;">
          <h2 style="font-size: 18px; font-weight: 700; color: #0f172a; margin-top: 0;">2. Not Financial or Investment Advice</h2>
          <p>MarketIndices.xyz is an educational, research, and directory platform only. None of the materials, indices descriptions, ETF tracking data, yield curves, macroeconomic indicators, or historical performance metrics displayed on this website constitute financial advice, investment advice, tax advice, legal counsel, or accounting advice.</p>
          <p>MarketIndices.xyz is not a registered investment advisor, broker-dealer, or fiduciary. No content on this website constitutes an endorsement, recommendation, offer, or solicitation to buy, sell, or hold any security, ETF, or financial instrument.</p>
        </section>

        <section style="margin-bottom: 24px; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px; padding: 20px;">
          <h2 style="font-size: 18px; font-weight: 700; color: #0f172a; margin-top: 0;">3. Market Data &amp; 'As-Is' Warranty Disclaimer</h2>
          <p>All data and content are provided on an &ldquo;AS IS&rdquo; and &ldquo;AS AVAILABLE&rdquo; basis without warranties of any kind. Financial markets are dynamic, and data gathered from public filings, APIs, and index providers may experience reporting lags or estimation variances. Users should independently verify all figures against primary issuer filings and official publications.</p>
        </section>

        <section style="margin-bottom: 24px; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px; padding: 20px;">
          <h2 style="font-size: 18px; font-weight: 700; color: #0f172a; margin-top: 0;">4. Intellectual Property &amp; Trademark Attributions</h2>
          <p>All product names, trademarks, registered trademarks, service marks, and trade names referenced on MarketIndices.xyz (including S&amp;P&reg;, MSCI&reg;, Nasdaq&reg;, Russell&reg;, FTSE&reg;, CRSP&reg;, ICE&reg;, STOXX&reg;, Cboe&reg;, and Bloomberg&reg;) belong to their respective proprietary holders. MarketIndices.xyz is an independent educational catalog and is not sponsored, authorized, or endorsed by any benchmark administrator or asset management firm.</p>
        </section>

        <section style="margin-bottom: 24px; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px; padding: 20px;">
          <h2 style="font-size: 18px; font-weight: 700; color: #0f172a; margin-top: 0;">5. Limitation of Liability</h2>
          <p>To the maximum extent permissible by law, MarketIndices.xyz and its maintainers shall not be liable for any direct, indirect, incidental, special, or consequential damages arising from the use of, or inability to use, this website or reliance on information presented.</p>
        </section>
      </main>`;

  let termsHtml = injectPrerenderedRoot(
    applySeoMeta(baseHtml, {
      title: termsTitle,
      description: termsDesc,
      canonicalUrl: `${BASE_URL}/terms/`,
    }),
    termsPrerenderHtml
  ).replace(
    /<\/head>/i,
    `  <script type="application/ld+json">\n${JSON.stringify(termsBreadcrumbSchema, null, 2)}\n  </script>\n</head>`
  );

  fs.writeFileSync(path.join(termsDir, "index.html"), termsHtml, "utf8");
  console.log("✓ Generated dist/terms/index.html with Terms of Use & Disclaimers");

  // Helper for generating static redirect pages on GitHub Pages with noindex
  function generateRedirectPage(targetPath, title) {
    const safeTitle = escapeHtml(title);
    const safeTarget = escapeHtml(targetPath);
    return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta http-equiv="refresh" content="0; url=${safeTarget}">
  <link rel="canonical" href="${BASE_URL}${safeTarget}">
  <meta name="robots" content="noindex, follow">
  <title>Redirecting to ${safeTitle} | MarketIndices.xyz</title>
</head>
<body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; padding: 24px; text-align: center;">
  <p>Redirecting to <a href="${safeTarget}">${safeTitle}</a>...</p>
</body>
</html>`;
  }

  // Generate clean static redirect pages for alias routes
  const exchangesDir = path.join(distDir, "exchanges");
  fs.mkdirSync(exchangesDir, { recursive: true });
  fs.writeFileSync(path.join(exchangesDir, "index.html"), generateRedirectPage("/markets/", "World Exchanges & Markets"), "utf8");
  console.log("✓ Generated dist/exchanges/index.html (redirect to /markets/ with noindex)");

  const calendarDir = path.join(distDir, "calendar");
  fs.mkdirSync(calendarDir, { recursive: true });
  fs.writeFileSync(path.join(calendarDir, "index.html"), generateRedirectPage("/events/", "Market Events Calendar"), "utf8");
  console.log("✓ Generated dist/calendar/index.html (redirect to /events/ with noindex)");

  const benchTrackerDir = path.join(distDir, "benchmark-tracker");
  fs.mkdirSync(benchTrackerDir, { recursive: true });
  fs.writeFileSync(path.join(benchTrackerDir, "index.html"), generateRedirectPage("/tracker/", "Benchmark Tracker"), "utf8");
  console.log("✓ Generated dist/benchmark-tracker/index.html (redirect to /tracker/ with noindex)");

  const filingsDir = path.join(distDir, "filings");
  fs.mkdirSync(filingsDir, { recursive: true });
  fs.writeFileSync(path.join(filingsDir, "index.html"), generateRedirectPage("/13f/", "13F Institutional Filings"), "utf8");
  console.log("✓ Generated dist/filings/index.html (redirect to /13f/ with noindex)");

  // Generate dist/stock-act/index.html for STOCK Act Congressional Trades
  const stockActDir = path.join(distDir, "stock-act");
  fs.mkdirSync(stockActDir, { recursive: true });
  const stockActTitle = `Congressional Stock Trades (U.S. House STOCK Act PTR Disclosures) 🏛️ | MarketIndices`;
  const stockActTopTickersText = stockActSummary.topTickers
    .slice(0, 6)
    .map((t) => t.ticker)
    .join(", ");
  const stockActDesc = `Track ${stockActData?.tradesCount || stockActSummary.tradesCount} official U.S. House STOCK Act Periodic Transaction Reports (PTRs) across ${stockActData?.uniqueMembersCount || 0} members and ${stockActData?.uniqueTickersCount || 0} tickers${stockActTopTickersText ? ` (most active: ${stockActTopTickersText})` : ""}. Direct official disclosures-clerk.house.gov PDF links, refreshed daily.`;
  const stockActKeywords = `STOCK Act, congressional stock trades, congress stock tracker, House PTR disclosures, politician stock trades, disclosures-clerk.house.gov${stockActTopTickersText ? `, ${stockActTopTickersText}` : ""}`;

  const stockActBreadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${BASE_URL}/` },
      {
        "@type": "ListItem",
        position: 2,
        name: "Congressional Stock Trades (STOCK Act)",
        item: `${BASE_URL}/stock-act/`,
      },
    ],
  };

  const stockActDatasetSchema = {
    "@context": "https://schema.org",
    "@type": "Dataset",
    name: "U.S. House of Representatives STOCK Act Periodic Transaction Reports (PTR) Dataset",
    description: stockActDesc,
    url: `${BASE_URL}/stock-act/`,
    license: `${BASE_URL}/terms/`,
    isAccessibleForFree: true,
    dateModified: stockActData?.updatedAt || `${stockActUpdatedDate}T00:00:00.000Z`,
    variableMeasured: [
      "Congressional Stock Purchase or Sale Disclosure",
      "Reported Transaction Amount Range",
      "Transaction Date and Filing Date",
      "Reporting Delay in Days",
    ],
    keywords: [
      "STOCK Act",
      "congressional stock trades",
      "U.S. House PTR filings",
      "politician stock disclosures",
      ...stockActSummary.topTickers.slice(0, 8).map((t) => t.ticker),
    ],
    creator: {
      "@type": "Organization",
      name: "MarketIndices.xyz",
      url: `${BASE_URL}/`,
    },
    temporalCoverage: `${stockActData?.oldestFilingDate || "2026"}/${stockActData?.latestFilingDate || stockActUpdatedDate}`,
    spatialCoverage: "United States",
    distribution: [
      {
        "@type": "DataDownload",
        encodingFormat: "application/json",
        contentUrl: `${BASE_URL}/data/stock-act-data.json`,
      },
    ],
  };

  const stockActFaqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "What is the STOCK Act and what is a Periodic Transaction Report (PTR)?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "The Stop Trading on Congressional Knowledge (STOCK) Act of 2012 requires Members of Congress to publicly disclose securities transactions exceeding $1,000 by themselves, their spouse, or dependent children within 30 days of notification (and no later than 45 days after the transaction) via a Periodic Transaction Report (PTR).",
        },
      },
      {
        "@type": "Question",
        name: "Where do MarketIndices congressional stock trade disclosures come from?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "All transactions are parsed daily directly from official U.S. House of Representatives Financial Disclosure PTR PDFs published by the Office of the Clerk at disclosures-clerk.house.gov, with every trade linking directly to its original source PDF.",
        },
      },
      {
        "@type": "Question",
        name: "Which stocks are most actively traded by U.S. House members recently?",
        acceptedAnswer: {
          "@type": "Answer",
          text: stockActSummary.topTickers.length > 0
            ? `Across ${stockActData?.tradesCount || stockActSummary.tradesCount} recent U.S. House STOCK Act PTR disclosures (latest filing ${stockActData?.latestFilingDate || stockActUpdatedDate}), the most frequently traded tickers are ${stockActSummary.topTickers.slice(0, 8).map((t) => `${t.ticker} (${t.trades} trades)`).join(", ")}.`
            : "MarketIndices tracks the most frequently purchased and sold stocks across official U.S. House STOCK Act PTR filings, refreshed daily.",
        },
      },
    ],
  };

  const stockActSemanticHtml = `
    <main style="max-width: 1080px; margin: 0 auto; padding: 24px; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #e2e8f0; line-height: 1.6;">
      <nav style="margin-bottom: 16px; font-size: 14px;">
        <a href="/" style="color: #00DD94; text-decoration: none;">Home</a> /
        <a href="/13f/" style="color: #00DD94; text-decoration: none;">13F Institutional Filings</a> /
        <span>STOCK Act Congressional Trades</span>
      </nav>
      <header style="margin-bottom: 28px;">
        <h1 style="font-size: 30px; font-weight: 800; color: #00DD94; margin-bottom: 10px;">Congressional Stock Trades (U.S. House STOCK Act PTR Disclosures)</h1>
        <p style="font-size: 16px; color: #cbd5e1;">
          Official U.S. House of Representatives Periodic Transaction Reports (PTRs) disclosed under the STOCK Act of 2012, sourced directly from <code>disclosures-clerk.house.gov</code> and refreshed daily.
        </p>
        <p style="font-size: 14px; color: #94a3b8;">
          <strong>${stockActData?.tradesCount || stockActSummary.tradesCount}</strong> Disclosed Transactions •
          <strong>${stockActData?.filingsCount || 0}</strong> Official PTR Filings •
          <strong>${stockActData?.uniqueMembersCount || stockActSummary.topMembers.length}</strong> U.S. House Members •
          <strong>${stockActData?.uniqueTickersCount || 0}</strong> Unique Tickers •
          Latest Filing: <strong>${escapeHtml(stockActData?.latestFilingDate || stockActUpdatedDate)}</strong> (${escapeHtml(stockActData?.oldestFilingDate || "")} – ${escapeHtml(stockActData?.latestFilingDate || stockActUpdatedDate)})
        </p>
      </header>

      ${
        stockActSummary.topTickers.length > 0
          ? `
      <section style="margin-bottom: 32px;">
        <h2 style="font-size: 22px; font-weight: 700; border-bottom: 1px solid rgba(255,255,255,0.15); padding-bottom: 6px;">Top 20 Most Active Congressional Tickers</h2>
        <table style="width: 100%; border-collapse: collapse; margin-top: 12px; font-size: 14px;">
          <thead>
            <tr style="border-bottom: 1px solid rgba(255,255,255,0.18); text-align: left;">
              <th style="padding: 8px;">#</th>
              <th style="padding: 8px;">Ticker</th>
              <th style="padding: 8px;">Company / Asset</th>
              <th style="padding: 8px;">Trades</th>
              <th style="padding: 8px;">Buys / Sells</th>
              <th style="padding: 8px;">Members</th>
              <th style="padding: 8px;">Est. Volume</th>
            </tr>
          </thead>
          <tbody>
            ${stockActSummary.topTickers
              .map(
                (t, idx) => `
            <tr style="border-bottom: 1px solid rgba(255,255,255,0.08);">
              <td style="padding: 8px;">#${idx + 1}</td>
              <td style="padding: 8px;"><strong>${escapeHtml(t.ticker)}</strong></td>
              <td style="padding: 8px;">${escapeHtml(t.assetName)}</td>
              <td style="padding: 8px;">${t.trades}</td>
              <td style="padding: 8px;">${t.buys} Buy / ${t.sells} Sell</td>
              <td style="padding: 8px;">${t.uniqueMembers}</td>
              <td style="padding: 8px; font-family: monospace;">${escapeHtml(formatCompactUsd(t.estVolume))}</td>
            </tr>`
              )
              .join("")}
          </tbody>
        </table>
      </section>`
          : ""
      }

      ${
        stockActSummary.topMembers.length > 0
          ? `
      <section style="margin-bottom: 32px;">
        <h2 style="font-size: 22px; font-weight: 700; border-bottom: 1px solid rgba(255,255,255,0.15); padding-bottom: 6px;">Most Active U.S. House Members by Disclosed Trades</h2>
        <table style="width: 100%; border-collapse: collapse; margin-top: 12px; font-size: 14px;">
          <thead>
            <tr style="border-bottom: 1px solid rgba(255,255,255,0.18); text-align: left;">
              <th style="padding: 8px;">Member</th>
              <th style="padding: 8px;">Party / District</th>
              <th style="padding: 8px;">Trades</th>
              <th style="padding: 8px;">Buys / Sells</th>
              <th style="padding: 8px;">Est. Volume</th>
              <th style="padding: 8px;">Latest Filing</th>
            </tr>
          </thead>
          <tbody>
            ${stockActSummary.topMembers
              .map(
                (m) => `
            <tr style="border-bottom: 1px solid rgba(255,255,255,0.08);">
              <td style="padding: 8px;"><strong>${escapeHtml(m.memberName)}</strong></td>
              <td style="padding: 8px;">${escapeHtml(m.party)}${m.district ? ` (${escapeHtml(m.district)})` : m.state ? ` (${escapeHtml(m.state)})` : ""}</td>
              <td style="padding: 8px;">${m.trades}</td>
              <td style="padding: 8px;">${m.buys} Buy / ${m.sells} Sell</td>
              <td style="padding: 8px; font-family: monospace;">${escapeHtml(formatCompactUsd(m.estVolume))}</td>
              <td style="padding: 8px;">${escapeHtml(m.latestFilingDate)}</td>
            </tr>`
              )
              .join("")}
          </tbody>
        </table>
      </section>`
          : ""
      }

      ${
        stockActSummary.recentTrades.length > 0
          ? `
      <section style="margin-bottom: 32px;">
        <h2 style="font-size: 22px; font-weight: 700; border-bottom: 1px solid rgba(255,255,255,0.15); padding-bottom: 6px;">Latest 30 Disclosed House STOCK Act PTR Transactions</h2>
        <table style="width: 100%; border-collapse: collapse; margin-top: 12px; font-size: 13px;">
          <thead>
            <tr style="border-bottom: 1px solid rgba(255,255,255,0.18); text-align: left;">
              <th style="padding: 7px;">Filed</th>
              <th style="padding: 7px;">Tx Date</th>
              <th style="padding: 7px;">Member</th>
              <th style="padding: 7px;">Ticker / Asset</th>
              <th style="padding: 7px;">Action</th>
              <th style="padding: 7px;">Amount Range</th>
              <th style="padding: 7px;">Source</th>
            </tr>
          </thead>
          <tbody>
            ${stockActSummary.recentTrades
              .map(
                (t) => `
            <tr style="border-bottom: 1px solid rgba(255,255,255,0.08);">
              <td style="padding: 7px;">${escapeHtml(t.filingDate)}</td>
              <td style="padding: 7px;">${escapeHtml(t.transactionDate)}</td>
              <td style="padding: 7px;"><strong>${escapeHtml(t.memberName)}</strong> (${escapeHtml(t.party)}-${escapeHtml(t.state)})</td>
              <td style="padding: 7px;"><strong>${escapeHtml(t.ticker || "—")}</strong> ${escapeHtml(t.assetName || "")}</td>
              <td style="padding: 7px;">${escapeHtml(t.transactionType)}</td>
              <td style="padding: 7px; font-family: monospace;">${escapeHtml(t.amountRange)}</td>
              <td style="padding: 7px;">${t.pdfUrl ? `<a href="${escapeHtml(t.pdfUrl)}" rel="noopener noreferrer">House PTR PDF</a>` : "—"}</td>
            </tr>`
              )
              .join("")}
          </tbody>
        </table>
      </section>`
          : ""
      }

      <section style="margin-top: 28px;">
        <h2 style="font-size: 20px; font-weight: 700;">Frequently Asked Questions</h2>
        ${stockActFaqSchema.mainEntity
          .map(
            (faq) => `
        <div style="margin-bottom: 14px;">
          <h3 style="font-size: 16px; font-weight: 700;">${escapeHtml(faq.name)}</h3>
          <p style="font-size: 14px; color: #cbd5e1;">${escapeHtml(faq.acceptedAnswer.text)}</p>
        </div>`
          )
          .join("")}
      </section>
    </main>`;

  let stockActHtml = injectHeadSchemas(
    injectPrerenderedRoot(
      applySeoMeta(baseHtml, {
        title: stockActTitle,
        description: stockActDesc,
        canonicalUrl: `${BASE_URL}/stock-act/`,
        keywords: stockActKeywords,
        ogTitle: "Congressional Stock Trades (U.S. House STOCK Act PTRs) | MarketIndices",
        ogDescription: stockActDesc,
        url: `${BASE_URL}/stock-act/`,
        modifiedTime: stockActData?.updatedAt || `${stockActUpdatedDate}T00:00:00.000Z`,
      }),
      stockActSemanticHtml
    ),
    [stockActBreadcrumbSchema, stockActDatasetSchema, stockActFaqSchema]
  );
  fs.writeFileSync(path.join(stockActDir, "index.html"), stockActHtml, "utf8");
  console.log(`✓ Generated dist/stock-act/index.html with ${stockActSummary.topTickers.length} top tickers, ${stockActSummary.recentTrades.length} recent trades & Dataset/FAQ schemas`);

  const congressDir = path.join(distDir, "congress");
  fs.mkdirSync(congressDir, { recursive: true });
  fs.writeFileSync(path.join(congressDir, "index.html"), generateRedirectPage("/stock-act/", "Congressional Stock Trades (STOCK act)"), "utf8");
  console.log("✓ Generated dist/congress/index.html (redirect to /stock-act/ with noindex)");

  const congressTradesDir = path.join(distDir, "congress-trades");
  fs.mkdirSync(congressTradesDir, { recursive: true });
  fs.writeFileSync(path.join(congressTradesDir, "index.html"), generateRedirectPage("/stock-act/", "Congressional Stock Trades (STOCK act)"), "utf8");
  console.log("✓ Generated dist/congress-trades/index.html (redirect to /stock-act/ with noindex)");

  const institutionalDir = path.join(distDir, "institutional");
  fs.mkdirSync(institutionalDir, { recursive: true });
  fs.writeFileSync(path.join(institutionalDir, "index.html"), generateRedirectPage("/13f/", "13F Institutional Filings"), "utf8");
  console.log("✓ Generated dist/institutional/index.html (redirect to /13f/ with noindex)");

  const termsOfUseDir = path.join(distDir, "terms-of-use");
  fs.mkdirSync(termsOfUseDir, { recursive: true });
  fs.writeFileSync(path.join(termsOfUseDir, "index.html"), generateRedirectPage("/terms/", "Terms of Use & Disclaimers"), "utf8");
  console.log("✓ Generated dist/terms-of-use/index.html (redirect to /terms/ with noindex)");

  const disclaimerDir = path.join(distDir, "disclaimer");
  fs.mkdirSync(disclaimerDir, { recursive: true });
  fs.writeFileSync(path.join(disclaimerDir, "index.html"), generateRedirectPage("/terms/", "Terms of Use & Disclaimers"), "utf8");
  console.log("✓ Generated dist/disclaimer/index.html (redirect to /terms/ with noindex)");

  // B. Create static route pages for all indices
  let generatedPages = 0;
  for (const index of INDICES_DATA) {
    const pageDir = path.join(distDir, "index", index.id);
    fs.mkdirSync(pageDir, { recursive: true });

    const provider = PROVIDERS_DATA[index.providerId] || { name: index.providerId.toUpperCase(), shortName: index.providerId.toUpperCase() };
    const providerName = provider.name;
    const pageUrl = `${BASE_URL}/index/${index.id}/`;

    // Top tracking ETF tickers for search-intent matching
    const topTickers = (index.trackingEtfs || []).map((e) => e.ticker);
    const topTickersSlice = topTickers.slice(0, 3);

    // High-CTR, high-intent title tag (with exact ETF search intent & pop emoji)
    let title;
    if (topTickersSlice.length > 0) {
      title = `${index.name} (${index.symbol}) | ${topTickersSlice.join(", ")} Tracking ETFs & Methodology 📊`;
    } else {
      title = `${index.name} (${index.symbol}) | Benchmark Guide & Methodology 📊`;
    }

    // High-intent meta description
    const etfDescSnippet = topTickers.length > 0 ? `tracking ETFs (${topTickers.slice(0, 4).join(", ")})` : "benchmark profile";
    const description = `${index.name} (${index.symbol}) ${etfDescSnippet}: methodology, constituents (${index.constituentsCount}), rebalancing schedule, and UCITS funds. ${index.summary || index.description || ""}`.slice(0, 158);

    // Identify UCITS ETFs for Irish-domiciled FAQ
    const ucitsEtfs = (index.trackingEtfs || []).filter(e =>
      e.name.toLowerCase().includes("ucits") || e.name.toLowerCase().includes("ireland")
    );

    // Generate Structured FAQs for the FAQPage Schema (Position 0 direct definitions)
    const faqs = [
      {
        question: `What ETFs track the ${index.name} (${index.symbol})?`,
        answer: (index.trackingEtfs && index.trackingEtfs.length > 0)
          ? `The ${index.name} (${index.symbol}) is tracked by ${index.trackingEtfs.length} exchange-traded fund${index.trackingEtfs.length > 1 ? "s" : ""}, led by ${index.trackingEtfs.map(e => `${e.name} (${e.ticker}${e.aum ? `, AUM: ${e.aum}` : ""})`).join("; ")}.`
          : `There are currently no passive retail ETFs directly tracking ${index.name} (${index.symbol}). It primarily serves as an institutional investment benchmark and economic performance gauge.`,
      },
      {
        question: `How is the ${index.name} (${index.symbol}) calculated and weighted?`,
        answer: `The ${index.name} uses ${index.weightingMethodology} weighting with a ${index.rebalanceFrequency} rebalancing frequency, covering a portfolio basket of ${index.constituentsCount} constituent securities.`,
      },
    ];

    if (ucitsEtfs.length > 0) {
      faqs.push({
        question: `Are there Irish-domiciled or European UCITS ETFs tracking ${index.symbol}?`,
        answer: `Yes, European and international investors can track ${index.symbol} via UCITS funds including ${ucitsEtfs.map(e => `${e.name} (${e.ticker}${e.aum ? `, AUM: ${e.aum}` : ""})`).join(", ")}. These funds generally offer 15% dividend withholding tax under the US-Ireland tax treaty.`,
      });
    }

    faqs.push({
      question: `Who manages and calculates the ${index.symbol} index?`,
      answer: `The ${index.name} is administered by ${providerName} (${provider.headquarters || "Global"}), founded in ${provider.founded || "N/A"}.`,
    });

    let pageHtml = applySeoMeta(baseHtml, {
      title,
      description,
      canonicalUrl: pageUrl,
    });

    // 1. FinancialProduct Schema
    const financialProductSchema = {
      "@context": "https://schema.org",
      "@type": "FinancialProduct",
      name: index.name,
      alternateName: [index.symbol, ...(index.altSymbols || [])],
      description: index.summary || index.description,
      url: pageUrl,
      category: index.category,
      provider: {
        "@type": "Organization",
        name: providerName,
        url: provider.website || undefined,
      },
    };

    // 2. BreadcrumbList Schema
    const breadcrumbSchema = {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: `${BASE_URL}/`,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: providerName,
          item: `${BASE_URL}/indices/?provider=${index.providerId}`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: `${index.name} (${index.symbol})`,
          item: pageUrl,
        },
      ],
    };

    // 3. FAQPage Schema
    const faqSchema = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map(f => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: f.answer,
        },
      })),
    };

    pageHtml = injectHeadSchemas(pageHtml, [
      financialProductSchema,
      breadcrumbSchema,
      faqSchema,
    ]);

    // Prerender semantic, fully accessible content inside <noscript>
    const prerenderContent = `
      <main style="max-width: 960px; margin: 0 auto; padding: 24px; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #1e293b; line-height: 1.6;">
        <nav aria-label="Breadcrumb" style="font-size: 14px; margin-bottom: 16px; color: #64748b;">
          <a href="/" style="color: #4f46e5; text-decoration: none;">Home</a> /
          <a href="/indices/?provider=${encodeURIComponent(index.providerId)}" style="color: #4f46e5; text-decoration: none;">${escapeHtml(providerName)}</a> /
          <span>${escapeHtml(index.symbol)}</span>
        </nav>

        <header style="margin-bottom: 24px;">
          <h1 style="font-size: 30px; font-weight: 800; color: #0f172a; margin-bottom: 8px;">${escapeHtml(index.name)} (${escapeHtml(index.symbol)})</h1>
          <p style="font-size: 17px; color: #334155; margin: 0;">${escapeHtml(index.summary || index.description)}</p>
        </header>

        <section style="margin-bottom: 28px; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px;">
          <h2 style="font-size: 20px; font-weight: 700; color: #0f172a; margin-top: 0; margin-bottom: 12px;">Benchmark Profile &amp; Methodology</h2>
          <ul style="list-style-type: none; padding-left: 0; margin: 0; display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 10px;">
            <li><strong>Provider:</strong> ${escapeHtml(providerName)}</li>
            <li><strong>Category:</strong> ${escapeHtml(index.category)}</li>
            <li><strong>Asset Class:</strong> ${escapeHtml(index.assetClass)}</li>
            <li><strong>Region:</strong> ${escapeHtml(index.region)}</li>
            <li><strong>Constituents:</strong> ${escapeHtml(String(index.constituentsCount))}</li>
            <li><strong>Weighting:</strong> ${escapeHtml(index.weightingMethodology)}</li>
            <li><strong>Rebalance:</strong> ${escapeHtml(index.rebalanceFrequency)}</li>
            <li><strong>Launch Year:</strong> ${escapeHtml(String(index.launchYear))}</li>
          </ul>
        </section>

        ${index.description && index.description !== index.summary ? `
        <section style="margin-bottom: 28px;">
          <h2 style="font-size: 20px; font-weight: 700; color: #0f172a; margin-bottom: 10px;">Overview &amp; Historical Context</h2>
          <p style="color: #334155; line-height: 1.7;">${escapeHtml(index.description)}</p>
        </section>
        ` : ""}

        ${index.eligibilityCriteria && index.eligibilityCriteria.length > 0 ? `
        <section style="margin-bottom: 28px;">
          <h2 style="font-size: 20px; font-weight: 700; color: #0f172a; margin-bottom: 10px;">Eligibility &amp; Selection Criteria</h2>
          <ul style="padding-left: 20px; color: #334155;">
            ${index.eligibilityCriteria.map(c => `<li style="margin-bottom: 6px;">${escapeHtml(c)}</li>`).join("")}
          </ul>
        </section>
        ` : ""}

        <section style="margin-bottom: 28px;">
          <h2 style="font-size: 20px; font-weight: 700; color: #0f172a; margin-bottom: 12px;">Tracking ETFs &amp; Investment Products</h2>
          ${(index.trackingEtfs && index.trackingEtfs.length > 0) ? `
          <div style="overflow-x: auto;">
            <table style="width: 100%; border-collapse: collapse; text-align: left; font-size: 15px;">
              <thead>
                <tr style="border-bottom: 2px solid #cbd5e1; background: #f1f5f9;">
                  <th style="padding: 10px 12px;">Ticker</th>
                  <th style="padding: 10px 12px;">Fund Name</th>
                  <th style="padding: 10px 12px;">Strategy / Type</th>
                  <th style="padding: 10px 12px;">AUM</th>
                </tr>
              </thead>
              <tbody>
                ${index.trackingEtfs.map(etf => {
                  const isActive = isActivelyManagedEtf(etf);
                  return `
                <tr style="border-bottom: 1px solid #e2e8f0;">
                  <td style="padding: 10px 12px; font-weight: 700; color: #4f46e5;">${escapeHtml(etf.ticker)}</td>
                  <td style="padding: 10px 12px;">
                    <div>${escapeHtml(etf.name)}</div>
                    ${etf.strategyNote ? `<div style="font-size: 12px; color: #64748b; margin-top: 3px; font-style: italic;">${escapeHtml(etf.strategyNote)}</div>` : ""}
                  </td>
                  <td style="padding: 10px 12px;">
                    <span style="display: inline-block; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 700; ${isActive ? 'background: rgba(245, 158, 11, 0.15); color: #b45309; border: 1px solid rgba(245, 158, 11, 0.35);' : 'background: rgba(16, 185, 129, 0.12); color: #047857; border: 1px solid rgba(16, 185, 129, 0.3);'}">
                      ${isActive ? "Active Benchmark" : "Passive Replication"}
                    </span>
                  </td>
                  <td style="padding: 10px 12px; color: #64748b;">${escapeHtml(etf.aum || "N/A")}</td>
                </tr>
                `;
                }).join("")}
              </tbody>
            </table>
          </div>
          ` : `<p style="color: #64748b;">No direct tracking ETFs listed currently.</p>`}
        </section>

        <section style="margin-bottom: 28px;">
          <h2 style="font-size: 20px; font-weight: 700; color: #0f172a; margin-bottom: 16px;">Frequently Asked Questions</h2>
          ${faqs.map(faq => `
          <div style="margin-bottom: 16px; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 14px 16px;">
            <h3 style="font-size: 16px; font-weight: 700; color: #0f172a; margin-top: 0; margin-bottom: 6px;">${escapeHtml(faq.question)}</h3>
            <p style="margin: 0; color: #334155; font-size: 15px;">${escapeHtml(faq.answer)}</p>
          </div>
          `).join("")}
        </section>

        <footer style="margin-top: 36px; padding-top: 20px; border-top: 1px solid #e2e8f0; font-size: 14px; color: #64748b;">
          <p>Explore all ${INDICES_DATA.length}+ market indices, methodology guides, and tracking ETFs on <a href="/" style="color: #4f46e5; text-decoration: none;">MarketIndices.xyz</a>.</p>
        </footer>
      </main>`;

    pageHtml = injectPrerenderedRoot(pageHtml, prerenderContent);

    fs.writeFileSync(path.join(pageDir, "index.html"), pageHtml, "utf8");
    generatedPages++;
  }

  console.log(
    `✓ Generated ${generatedPages} static route HTML pages with semantic prerendering, FAQPage & BreadcrumbList structured data`
  );
}

console.log("=========================================");
console.log("🎉 SEO Assets Generation Complete");
console.log("=========================================");
