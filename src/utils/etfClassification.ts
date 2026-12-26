import type { FlatEtfItem, MarketIndex, TrackingEtf } from "../types/index.ts";

/**
 * Determines whether a tracking ETF is an active benchmark / factor strategy
 * rather than a purely passive index replication fund.
 */
export function isActivelyManagedEtf(etf: TrackingEtf): boolean {
  if (etf.trackingType === "active") return true;
  if (etf.trackingType === "passive") return false;
  return /active/i.test(etf.name);
}

/**
 * Determines the fund issuer/sponsor from ETF name or ticker.
 */
export function getEtfIssuer(name: string, ticker: string): string {
  if (/dimensional/i.test(name) || /^(DFA|DF[A-Z]{2}|DISV)/i.test(ticker))
    return "Dimensional";
  if (/avantis/i.test(name)) return "Avantis";
  if (/vanguard/i.test(name)) return "Vanguard";
  if (/ishares/i.test(name)) return "iShares (BlackRock)";
  if (/spdr|state street/i.test(name)) return "SPDR (State Street)";
  if (/invesco/i.test(name)) return "Invesco";
  if (/schwab/i.test(name)) return "Charles Schwab";
  if (/fidelity/i.test(name)) return "Fidelity";
  if (
    /jpmorgan|j\.p\. morgan/i.test(name) ||
    /^(JEPI|JEPQ|JVAL|JQUA)$/i.test(ticker)
  )
    return "JPMorgan";
  if (/wisdomtree/i.test(name)) return "WisdomTree";
  if (/pacer/i.test(name)) return "Pacer";
  if (/capital group/i.test(name)) return "Capital Group";
  if (/amplify/i.test(name)) return "Amplify";
  if (/neos/i.test(name)) return "NEOS";
  if (/cambria/i.test(name)) return "Cambria";
  if (/direxion/i.test(name)) return "Direxion";
  if (/proshares/i.test(name)) return "ProShares";
  if (/vaneck/i.test(name)) return "VanEck";
  if (/global x/i.test(name)) return "Global X";
  if (/roundhill/i.test(name)) return "Roundhill";
  if (/bny mellon|\bbny\b/i.test(name)) return "BNY Mellon";
  if (/strive/i.test(name)) return "Strive";
  if (/corgi/i.test(name)) return "Corgi";
  if (/first trust/i.test(name)) return "First Trust";
  if (/dws|xtrackers/i.test(name)) return "DWS Xtrackers";
  if (/amundi/i.test(name)) return "Amundi";
  if (/nippon/i.test(name)) return "Nippon India";
  if (/\bsbi\b/i.test(name)) return "SBI Mutual Fund";
  if (/hdfc/i.test(name)) return "HDFC Mutual Fund";
  if (/icici prudential/i.test(name)) return "ICICI Prudential";
  if (/motilal oswal/i.test(name)) return "Motilal Oswal";
  if (/mirae asset/i.test(name)) return "Mirae Asset";
  if (/kotak/i.test(name)) return "Kotak Mahindra";
  if (/aditya birla/i.test(name)) return "Aditya Birla Sun Life";
  if (/\bdsp\b/i.test(name)) return "DSP Mutual Fund";
  if (/franklin/i.test(name)) return "Franklin Templeton";
  if (/columbia/i.test(name)) return "Columbia Threadneedle";
  if (/microsectors/i.test(name)) return "MicroSectors (BMO)";
  if (/kraneshares/i.test(name)) return "KraneShares";
  if (/hsbc/i.test(name)) return "HSBC Asset Management";
  if (/csop/i.test(name)) return "CSOP Asset Management";
  if (/chinaamc|china amc/i.test(name)) return "ChinaAMC";
  if (/huatai-pinebridge/i.test(name)) return "Huatai-PineBridge";
  if (/china southern/i.test(name)) return "China Southern";
  if (/e fund/i.test(name)) return "E Fund Management";
  if (/guotai/i.test(name)) return "Guotai AMC";
  if (/hang seng/i.test(name)) return "Hang Seng Investment";
  if (/penghua/i.test(name)) return "Penghua Fund";
  if (/hwabao/i.test(name)) return "Hwabao WP";
  if (/huaan/i.test(name)) return "HuaAn Funds";
  if (/fullgoal/i.test(name)) return "Fullgoal Fund";
  if (/bosera/i.test(name)) return "Bosera Funds";
  if (/yinhua/i.test(name)) return "Yinhua Fund";
  if (/dacheng/i.test(name)) return "Dacheng Fund";
  if (/\bgf\b/i.test(name)) return "GF Fund";
  if (/harvest/i.test(name)) return "Harvest Fund";
  if (/china universal/i.test(name)) return "China Universal";
  if (/tianhong/i.test(name)) return "Tianhong AMC";
  if (/ping an/i.test(name)) return "Ping An Fund";
  if (/china merchants/i.test(name)) return "China Merchants Fund";
  if (/maxwealth/i.test(name)) return "Maxwealth Fund";
  return "Other";
}

/**
 * Parses an AUM string (e.g. "$1.05T+", "$815B+", "$500M+", "€1.8B+", "A$16.5B+", "$83B+ (ETF) / $105B+ (Fund)")
 * into a standardized numeric USD-approximate value for accurate sorting and comparisons.
 */
export function parseAumValue(aumStr?: string): number {
  if (!aumStr) return 0;

  // Approximate FX conversion rates to USD for uniform comparison across international ETFs
  let fx = 1.0;
  if (/¥/i.test(aumStr)) fx = 0.0067;
  else if (/SEK/i.test(aumStr)) fx = 0.095;
  else if (/^R\d|ZAR/i.test(aumStr)) fx = 0.055;
  else if (/A\$/i.test(aumStr)) fx = 0.65;
  else if (/S\$/i.test(aumStr)) fx = 0.75;
  else if (/€/i.test(aumStr)) fx = 1.08;
  else if (/£/i.test(aumStr)) fx = 1.28;

  // Match the first numeric quantity and scale unit (T, B, M, K)
  const match = aumStr.match(/([\d.,]+)\s*([TMBK])/i);
  if (!match) return 0;
  const num = parseFloat(match[1].replace(/,/g, ""));
  if (isNaN(num)) return 0;

  const unit = match[2].toUpperCase();
  let multiplier = 1;
  if (unit === "T") multiplier = 1e12;
  else if (unit === "B") multiplier = 1e9;
  else if (unit === "M") multiplier = 1e6;
  else if (unit === "K") multiplier = 1e3;

  return num * multiplier * fx;
}

/**
 * Returns a human-friendly strategy description or tooltip note for the ETF.
 */
export function getEtfStrategyDescription(etf: TrackingEtf): string {
  if (etf.strategyNote) return etf.strategyNote;
  if (isActivelyManagedEtf(etf)) {
    return "Actively managed fund using systematic factor tilts or active selection benchmarked against this index, rather than mechanical index replication.";
  }
  return "Passive index fund designed to track and replicate the performance of this benchmark.";
}

/**
 * Flattens all tracking ETFs from market indices into a rich searchable ETF list.
 */
export function flattenEtfsFromIndices(indices: MarketIndex[]): FlatEtfItem[] {
  const result: FlatEtfItem[] = [];
  for (const idx of indices) {
    for (const etf of idx.trackingEtfs || []) {
      const isActive = isActivelyManagedEtf(etf);
      result.push({
        ...etf,
        isActive,
        issuer: getEtfIssuer(etf.name, etf.ticker),
        indexId: idx.id,
        indexName: idx.name,
        indexSymbol: idx.symbol,
        indexProviderId: idx.providerId,
        category: idx.category,
        assetClass: idx.assetClass,
        region: idx.region,
        weightingMethodology: idx.weightingMethodology,
        rebalanceFrequency: idx.rebalanceFrequency,
      });
    }
  }
  return result;
}
