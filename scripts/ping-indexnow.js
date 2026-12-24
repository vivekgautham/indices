import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, "..");

const HOST = "marketindices.xyz";
const BASE_URL = `https://${HOST}`;
const INDEXNOW_KEY = "e4f8c2a91b7d4e6093a5c8f12d6b0e7a";
const KEY_LOCATION = `${BASE_URL}/${INDEXNOW_KEY}.txt`;
const INDEXNOW_ENDPOINT = "https://api.indexnow.org/indexnow";

const isDryRun = process.argv.includes("--dry-run");
const submitAll = process.argv.includes("--all");

function readJsonSafe(relPath) {
  try {
    return JSON.parse(fs.readFileSync(path.join(rootDir, relPath), "utf8"));
  } catch {
    return null;
  }
}

function collectUrls() {
  const urls = new Set([
    `${BASE_URL}/`,
    `${BASE_URL}/indices/`,
    `${BASE_URL}/tracker/`,
    `${BASE_URL}/13f/`,
    `${BASE_URL}/stock-act/`,
    `${BASE_URL}/events/`,
    `${BASE_URL}/markets/`,
  ]);

  if (submitAll) {
    // Parse all canonical URLs from public/sitemap.xml
    const sitemapPath = path.join(rootDir, "public", "sitemap.xml");
    if (fs.existsSync(sitemapPath)) {
      const xml = fs.readFileSync(sitemapPath, "utf8");
      const matches = xml.matchAll(/<loc>(https:\/\/[^<]+)<\/loc>/g);
      for (const m of matches) {
        urls.add(m[1]);
      }
    }
  } else {
    // Include the 20 most recently filed 13F institutional portfolios
    const filings = readJsonSafe("public/data/13f-filings.json");
    if (filings && Array.isArray(filings.investors)) {
      const recentInvestors = [...filings.investors]
        .filter((inv) => inv?.id && inv?.filingDate)
        .sort((a, b) => String(b.filingDate).localeCompare(String(a.filingDate)))
        .slice(0, 20);
      for (const inv of recentInvestors) {
        urls.add(`${BASE_URL}/13f/${inv.id}/`);
      }
    }
  }

  return Array.from(urls).slice(0, 10000);
}

async function main() {
  const keyFilePath = path.join(rootDir, "public", `${INDEXNOW_KEY}.txt`);
  if (!fs.existsSync(keyFilePath)) {
    console.error(`❌ IndexNow key file missing: ${keyFilePath}`);
    process.exit(1);
  }

  const urlList = collectUrls();
  const payload = {
    host: HOST,
    key: INDEXNOW_KEY,
    keyLocation: KEY_LOCATION,
    urlList,
  };

  console.log(`📡 IndexNow submission (${urlList.length} URLs, keyLocation: ${KEY_LOCATION})`);

  if (isDryRun) {
    console.log("Dry run payload:", JSON.stringify(payload, null, 2));
    return;
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 15000);

  try {
    const res = await fetch(INDEXNOW_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json; charset=utf-8",
      },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });

    const body = await res.text().catch(() => "");
    if (res.ok || res.status === 202) {
      console.log(`✓ IndexNow accepted (${res.status}) for ${urlList.length} URLs.`);
    } else {
      console.warn(`⚠️ IndexNow returned HTTP ${res.status}: ${body.slice(0, 300)}`);
    }
  } catch (err) {
    console.warn(`⚠️ IndexNow request skipped/failed (non-fatal): ${err.message}`);
  } finally {
    clearTimeout(timeout);
  }
}

main();
