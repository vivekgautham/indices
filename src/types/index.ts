export type ProviderId =
  | "sp"
  | "ftse"
  | "msci"
  | "nasdaq"
  | "crsp"
  | "ice"
  | "marketvector"
  | "bloomberg"
  | "stoxx"
  | "euronext"
  | "six"
  | "nikkei"
  | "hangseng"
  | "nse"
  | "csi"
  | "krx"
  | "tsx"
  | "solactive"
  | "morningstar";

export interface IndexProvider {
  id: ProviderId;
  name: string;
  shortName: string;
  logoText: string;
  tagline: string;
  description: string;
  headquarters: string;
  founded: string | number;
  website: string;
  accentColor: string;
  badgeBg: string;
  keyEtfPartners: string[];
  coverage: string;
  marketShareSummary: string;
}

export type TrackingEtfType = "passive" | "active";

export interface TrackingEtf {
  ticker: string;
  name: string;
  aum?: string;
  expenseRatio?: string;
  hasStockAnalysis?: boolean;
  trackingType?: TrackingEtfType;
  strategyNote?: string;
}

export interface MarketIndex {
  id: string;
  symbol: string;
  altSymbols?: string[];
  name: string;
  providerId: ProviderId;
  category: string;
  assetClass:
    | "Equity"
    | "Fixed Income"
    | "Commodity"
    | "Volatility"
    | "Multi-Asset"
    | "Digital Asset";
  region:
    | "United States"
    | "Global"
    | "Developed Markets"
    | "Emerging Markets"
    | "Europe"
    | "Asia-Pacific"
    | "Americas";
  constituentsCount: number | string;
  weightingMethodology: string;
  rebalanceFrequency: string;
  launchYear: number | string;
  trackingEtfs: TrackingEtf[];
  summary: string;
  description: string;
  eligibilityCriteria?: string[];
  keyCharacteristics?: string[];
  tags: string[];
  officialUrl?: string;
  _searchableText?: string;
}

export type IndicesSubTab =
  | "providers"
  | "leaderboard"
  | "active-etfs"
  | "passive-etfs"
  | "broad-matrix";

export interface LeaderboardYearReturn {
  totalReturnPct: number;
  priceReturnPct: number;
  dividendContributionPct: number;
  proxyTicker: string;
}

export interface LeaderboardBenchmarkEntry {
  indexId: string;
  proxyTicker: string;
  yahooSymbol: string;
  proxyName: string;
  currency: string;
  returns: Record<string, LeaderboardYearReturn | undefined>;
}

export interface IndexLeaderboardDataset {
  updatedAt: string;
  asOfDate: string;
  currentYear: number;
  years: number[];
  region?: string;
  benchmarkCount: number;
  methodology: string;
  benchmarks: LeaderboardBenchmarkEntry[];
}

export interface FlatEtfItem {
  ticker: string;
  name: string;
  aum?: string;
  expenseRatio?: string;
  hasStockAnalysis?: boolean;
  trackingType?: TrackingEtfType;
  strategyNote?: string;
  isActive: boolean;
  issuer: string;
  indexId: string;
  indexName: string;
  indexSymbol: string;
  indexProviderId: ProviderId;
  category: string;
  assetClass: MarketIndex["assetClass"];
  region: MarketIndex["region"];
  weightingMethodology?: string;
  rebalanceFrequency?: string;
}

export * from "./institutional13F";
export * from "./stockAct";
