/**
 * Automated SEC EDGAR Form 13F-HR Synchronization Script
 *
 * Programmatically connects to the U.S. Securities & Exchange Commission (SEC)
 * EDGAR submissions system, checks the latest quarterly Form 13F-HR / 13F-HR/A filings
 * for the Top 100 institutional managers, and updates public/data/13f-filings.json
 * and src/data/institutional13FData.ts when newer filings are submitted.
 *
 * Usage:
 *   npm run sync:13f
 * or in GitHub Actions workflow (.github/workflows/update-tracker.yml).
 */

import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, "..");
const dataFile = path.join(rootDir, "public", "data", "13f-filings.json");
const srcDataFile = path.join(rootDir, "src", "data", "institutional13FData.ts");

const SEC_USER_AGENT = "MarketIndices Research (contact@marketindices.xyz)";

console.log("==================================================");
console.log("🏛️  SEC EDGAR Form 13F-HR Institutional Synchronization");
console.log("==================================================");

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

/**
 * Parse an SEC Form 13F-HR XML Information Table
 * Supports namespace prefixes (e.g. <ns1:infoTable>, <infoTable>) and option contracts
 */
export function parseForm13FInfoTableXml(xmlContent, tableValueTotal = null, includeOptions = false) {
  const itemRegex = /<(?:[a-zA-Z0-9]+:)?infoTable>([\s\S]*?)<\/(?:[a-zA-Z0-9]+:)?infoTable>/gi;
  const tagExtract = (xml, tag) => {
    const m = xml.match(new RegExp(`<(?:[a-zA-Z0-9]+:)?${tag}>([^<]+)<\\/(?:[a-zA-Z0-9]+:)?${tag}>`, "i"));
    return m ? m[1].trim() : "";
  };

  const rawEntries = [];
  let match;
  let rawValueSum = 0;

  while ((match = itemRegex.exec(xmlContent)) !== null) {
    const block = match[1];
    const issuer = tagExtract(block, "nameOfIssuer");
    const title = tagExtract(block, "titleOfClass");
    const cusip = tagExtract(block, "cusip");
    const rawVal = parseFloat(tagExtract(block, "value")) || 0;
    const sshPrnamt = parseFloat(tagExtract(block, "sshPrnamt")) || 0;
    let putCall = tagExtract(block, "putCall");

    if (!putCall && /CALL/i.test(title)) putCall = "Call";
    if (!putCall && /PUT/i.test(title)) putCall = "Put";

    const isOption = Boolean(putCall);

    rawValueSum += rawVal;
    rawEntries.push({
      issuer,
      title,
      cusip,
      rawValue: rawVal,
      shares: sshPrnamt,
      isOption,
      putCall: putCall ? putCall.charAt(0).toUpperCase() + putCall.slice(1).toLowerCase() : "",
    });
  }

  // Determine multiplier: SEC 13F values are reported either in thousands ($1,000s) or exact dollars
  let multiplier = 1000;
  if (tableValueTotal && rawValueSum > 0) {
    const ratio = tableValueTotal / rawValueSum;
    if (ratio < 10) {
      multiplier = 1;
    }
  }

  const effectiveTotal = tableValueTotal || (rawValueSum * multiplier);

  // Aggregate holdings by issuer / CUSIP (+ option type if includeOptions is true)
  const aggregated = new Map();
  for (const entry of rawEntries) {
    if (entry.isOption && !includeOptions) continue;
    const optSuffix = entry.putCall ? ` (${entry.putCall})` : "";
    const key = (entry.cusip || entry.issuer.toUpperCase()) + optSuffix;
    if (!aggregated.has(key)) {
      aggregated.set(key, {
        issuer: entry.issuer + optSuffix,
        title: entry.title,
        cusip: entry.cusip,
        optionType: entry.putCall,
        value: 0,
        shares: 0,
      });
    }
    const item = aggregated.get(key);
    item.value += entry.rawValue * multiplier;
    item.shares += entry.shares;
  }

  const sorted = Array.from(aggregated.values())
    .sort((a, b) => b.value - a.value)
    .map((h) => ({
      name: h.issuer,
      cusip: h.cusip,
      shares: Math.round(h.shares),
      value: Math.round(h.value),
      portfolioWeight: effectiveTotal > 0 ? Number(((h.value / effectiveTotal) * 100).toFixed(2)) : 0,
    }));

  return {
    holdingsCount: rawEntries.length,
    equityCount: aggregated.size,
    totalPortfolioValue: effectiveTotal,
    topHoldings: sorted,
  };
}

async function checkSecFiling(cik) {
  const paddedCik = cik.padStart(10, "0");
  const url = `https://data.sec.gov/submissions/CIK${paddedCik}.json`;
  try {
    const res = await fetch(url, {
      headers: { "User-Agent": SEC_USER_AGENT },
    });
    if (!res.ok) return null;
    const data = await res.json();
    const recent = data.filings?.recent;
    if (!recent) return null;

    const forms = recent.form || [];
    const idx = forms.findIndex((f) => f === "13F-HR" || f === "13F-HR/A");
    if (idx !== -1) {
      return {
        form: forms[idx],
        filingDate: recent.filingDate[idx],
        reportDate: recent.reportDate[idx],
        accessionNumber: recent.accessionNumber[idx],
        primaryDocument: recent.primaryDocument[idx],
      };
    }
    return null;
  } catch (_err) {
    return null;
  }
}

async function main() {
  if (!fs.existsSync(dataFile)) {
    console.error("Master 13F dataset file not found at", dataFile);
    process.exit(1);
  }

  const raw = fs.readFileSync(dataFile, "utf8");
  const payload = JSON.parse(raw);
  const investors = payload.investors || [];

  console.log(`Loaded ${investors.length} institutional filers from catalog.`);

  let updatedCount = 0;
  for (let i = 0; i < investors.length; i++) {
    const inv = investors[i];
    const latest = await checkSecFiling(inv.cik);
    if (latest && latest.filingDate) {
      const isNewer = latest.filingDate > (inv.filingDate || "");
      if (isNewer) {
        const qtr = formatQuarter(latest.reportDate) || inv.reportPeriod;
        console.log(
          `✨ NEW ${latest.form} DETECTED [${inv.name}] CIK: ${inv.cik} | Previous: ${inv.filingDate} (${inv.reportPeriod}) -> Latest: ${latest.filingDate} (${qtr})`
        );
        inv.filingDate = latest.filingDate;
        inv.reportPeriod = qtr;
        updatedCount++;
      }
    }
    // Respect SEC 10 requests per second rate limit (120ms delay ~ 8 req/sec)
    await new Promise((r) => setTimeout(r, 120));
  }

  if (updatedCount > 0) {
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
};

export const TOP_100_INSTITUTIONAL_INVESTORS: InstitutionalInvestor13F[] = ${JSON.stringify(investors, null, 2)};

export const SMART_MONEY_CONSENSUS_TOP_25: ConsensusHolding[] = ${JSON.stringify(payload.consensus || [], null, 2)};
`;
      fs.writeFileSync(srcDataFile, tsContent, "utf8");
    }

    console.log("==================================================");
    console.log(
      `🎉 13F Sync Complete: Updated ${updatedCount} institutional manager filings.`
    );
    console.log("==================================================");
  } else {
    console.log("==================================================");
    console.log(
      `✓ 13F Sync Complete: All ${investors.length} institutional managers are up-to-date with SEC EDGAR. No changes needed.`
    );
    console.log("==================================================");
  }
}

main().catch((err) => {
  console.error("❌ Failed to sync 13F data:", err);
  process.exit(1);
});
