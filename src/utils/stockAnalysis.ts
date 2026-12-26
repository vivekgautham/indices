/**
 * Known tickers listed on the London Stock Exchange (LON) where Stock Analysis
 * provides data under the /quote/lon/<ticker>/ URL structure.
 * Maps input ticker symbols to their respective LON quote symbol.
 */
export const LON_STOCK_ANALYSIS_TICKERS: Record<string, string> = {
  // Irish-domiciled UCITS ETFs on London Stock Exchange
  CSPX: "CSPX",
  VUAA: "VUAA",
  VUSA: "VUSA",
  CNDX: "CNDX",
  EQQQ: "EQQQ",
  EQQU: "EQQU",
  EQAC: "EQQU", // EQAC (SWX/BIT) trades as EQQU on LON
  EWSP: "EWSP",
  ISPE: "ISPE",
  IUIT: "IUIT",
  XLKS: "XLKS",
  XLKT: "XLKS", // Trades as XLKS on LON
  SPY4: "SPY4",
  IJPH: "IJPH",
  ISP6: "ISP6",
  USDV: "USDV",
  R2US: "R2US",
  CIND: "CIND",
  IUES: "IUES",
  IUEN: "IUES", // iShares Energy trades as IUES on LON
  IUCS: "IUCS",
  IUIS: "IUIS",
  IUID: "IUIS", // iShares Industrials trades as IUIS on LON
  SMGB: "SMGB",
  VWRA: "VWRA",
  VWRD: "VWRD",
  VHYA: "VHYA",
  VHYD: "VHYD",
  SUAG: "SUAG",
  DTLA: "DTLA",
  IDTL: "IDTL",
  IB01: "IB01",
  IBTM: "IBTM",
  CBU0: "CBU0",
  CTYM: "CBU0", // iShares 7-10yr Acc trades as CBU0 on LON
  SSAC: "SSAC",
  IAEX: "IAEX",
  NDIA: "NDIA", // iShares MSCI India UCITS ETF on LON
  FXC: "FXC", // iShares China Large Cap UCITS ETF on LON
  HMCH: "HMCH", // HSBC MSCI China UCITS ETF on LON
  XCHA: "XCHA", // Xtrackers Harvest CSI300 Swap UCITS ETF on LON
  EXCN: "EXCN", // Franklin FTSE Emerging ex China UCITS ETF on LON
};

/**
 * Known ETF tickers listed on the Hong Kong Stock Exchange (HKG),
 * Shanghai Stock Exchange (SHA), and Shenzhen Stock Exchange (SHE)
 * where Stock Analysis provides pages under /quote/hkg/, /quote/sha/, and /quote/she/.
 */
export const HKG_STOCK_ANALYSIS_TICKERS: Record<string, string> = {
  "2800.HK": "2800",
  "3115.HK": "3115",
  "3033.HK": "3033",
  "3067.HK": "3067",
  "3032.HK": "3032",
  "3088.HK": "3088",
  "2828.HK": "2828",
  "2823.HK": "2823",
  "2822.HK": "2822",
  "3188.HK": "3188",
  "2801.HK": "2801",
  "3110.HK": "3110",
  "2806.HK": "2806",
  "2807.HK": "2807",
  "2820.HK": "2820",
  "2845.HK": "2845",
};

export const SHA_STOCK_ANALYSIS_TICKERS: Record<string, string> = {
  "510300.SH": "510300",
  "510330.SH": "510330",
  "510500.SH": "510500",
  "510050.SH": "510050",
  "588000.SH": "588000",
  "512100.SH": "512100",
  "563300.SH": "563300",
  "510880.SH": "510880",
  "512480.SH": "512480",
  "515030.SH": "515030",
  "515700.SH": "515700",
  "512800.SH": "512800",
  "512880.SH": "512880",
  "512690.SH": "512690",
  "512010.SH": "512010",
  "512050.SH": "512050",
  "563360.SH": "563360",
  "560350.SH": "560350",
  "510210.SH": "510210",
  "510760.SH": "510760",
  "510180.SH": "510180",
  "588030.SH": "588030",
  "588190.SH": "588190",
  "588120.SH": "588120",
  "512890.SH": "512890",
  "515180.SH": "515180",
  "515080.SH": "515080",
  "515070.SH": "515070",
  "562500.SH": "562500",
  "512660.SH": "512660",
  "512670.SH": "512670",
  "512680.SH": "512680",
  "515790.SH": "515790",
  "515120.SH": "515120",
  "512600.SH": "512600",
  "512400.SH": "512400",
  "517520.SH": "517520",
  "515220.SH": "515220",
  "515880.SH": "515880",
  "515050.SH": "515050",
  "515230.SH": "515230",
  "516510.SH": "516510",
  "512200.SH": "512200",
  "512980.SH": "512980",
  "513050.SH": "513050",
  "513060.SH": "513060",
};

export const SHE_STOCK_ANALYSIS_TICKERS: Record<string, string> = {
  "159915.SZ": "159915",
  "159949.SZ": "159949",
  "159845.SZ": "159845",
  "159995.SZ": "159995",
  "159338.SZ": "159338",
  "159591.SZ": "159591",
  "159943.SZ": "159943",
  "159901.SZ": "159901",
  "159819.SZ": "159819",
  "159770.SZ": "159770",
  "159857.SZ": "159857",
  "159992.SZ": "159992",
  "159928.SZ": "159928",
};

/**
 * Known ETF tickers listed on the National Stock Exchange of India (NSE)
 * where Stock Analysis provides pages under the /quote/nse/<TICKER>/ URL structure.
 * Maps input ticker symbols to their verified StockAnalysis NSE quote symbol.
 */
export const NSE_STOCK_ANALYSIS_TICKERS: Record<string, string> = {
  // Broad Market & Cap-Size Nifty / BSE ETFs
  NIFTYBEES: "NIFTYBEES",
  SBINIFTY50: "SBINIFTY50",
  HDFCNIFTY: "HDFCNIFTY",
  NIFTYIETF: "NIFTYIETF",
  JUNIORBEES: "JUNIORBEES",
  SBINEXT50: "SBINEXT50",
  NEXT50IETF: "NEXT50IETF",
  HDFCSENSEX: "HDFCSENSEX",
  SENSEXIETF: "SENSEXIETF",
  NIF100BEES: "NIF100BEES",
  HDFCNIF100: "HDFCNIF100",
  MID150BEES: "MID150BEES",
  HDFCMID150: "HDFCMID150",
  MIDCAPIETF: "MIDCAPIETF",
  MID150: "MID150",
  MOMID100: "MOMID100",
  HDFCSML250: "HDFCSML250",
  MOSMALL250: "MOSMALL250",
  MONIFTY500: "MONIFTY500",
  // Smart Beta & Factor Nifty ETFs
  MOM30IETF: "MOM30IETF",
  HDFCMOMENT: "HDFCMOMENT",
  MOMENTUM: "MOMENTUM",
  MOMENTUM50: "MOMENTUM50",
  EQUAL50: "EQUAL50",
  EQUAL50ADD: "EQUAL50ADD",
  NV20BEES: "NV20BEES",
  NV20: "NV20",
  LOWVOLIETF: "LOWVOLIETF",
  HDFCLOWVOL: "HDFCLOWVOL",
  LOWVOL1: "LOWVOL1",
  QUAL30IETF: "QUAL30IETF",
  NIFTYQLITY: "NIFTYQLITY",
  ALPHA: "ALPHA",
  // Sectoral & Thematic Nifty / BSE ETFs
  BANKBEES: "BANKBEES",
  SBIBANKNIF: "SBIBANKNIF",
  BANKIETF: "BANKIETF",
  ITBEES: "ITBEES",
  ITIETF: "ITIETF",
  FINIETF: "FINIETF",
  BFSI: "BFSI",
  PSUBNKBEES: "PSUBNKBEES",
  PSUBNKIETF: "PSUBNKIETF",
  PHARMABEES: "PHARMABEES",
  HEALTHIETF: "HEALTHIETF",
  AUTOBEES: "AUTOBEES",
  AUTOIETF: "AUTOIETF",
  FMCGIETF: "FMCGIETF",
  CONSUMBEES: "CONSUMBEES",
  MODEFENCE: "MODEFENCE",
  DEFENCE: "DEFENCE",
  METAL: "METAL",
  MOREALTY: "MOREALTY",
  INFRABEES: "INFRABEES",
  INFRAIETF: "INFRAIETF",
  // International Benchmark ETFs Listed on NSE India
  MON100: "MON100",
  MAFANG: "MAFANG",
  MASPTOP50: "MASPTOP50",
  HNGSNGBEES: "HNGSNGBEES",
};

/**
 * Known non-US ETF tickers or foreign exchange listings that do not have
 * a dedicated ETF profile page on StockAnalysis.com.
 */
const NON_STOCK_ANALYSIS_TICKERS = new Set([
  // European UCITS not on Stock Analysis
  "SX5E",
  "EXSA",
  "LYP6",
  "DAXEX",
  "CAC",
  "CSSMI",
  // Canadian TSX
  "XIU",
  "XIC",
  "VCN",
  // Tokyo Stock Exchange
  "1321.T",
  "1306.T",
  "1348.T",
  // National Stock Exchange of India (legacy tickers without Stock Analysis pages)
  "SBINIFTYJ",
  "KOTAKBKETF",
  // Korea Exchange
  "069500.KS",
]);

/**
 * Checks if a given ETF ticker has a valid Stock Analysis page.
 * Returns false if explicitly marked false, or if it matches non-US exchange patterns
 * (e.g. contains dots/numbers, longer than 5 letters, or in known international ticker list).
 */
export function hasStockAnalysisPage(
  ticker: string,
  hasStockAnalysis?: boolean
): boolean {
  if (hasStockAnalysis === false) return false;
  if (hasStockAnalysis === true) return true;

  const normalized = ticker.trim().toUpperCase();
  if (LON_STOCK_ANALYSIS_TICKERS[normalized]) {
    return true;
  }
  if (NSE_STOCK_ANALYSIS_TICKERS[normalized]) {
    return true;
  }
  if (
    HKG_STOCK_ANALYSIS_TICKERS[normalized] ||
    SHA_STOCK_ANALYSIS_TICKERS[normalized] ||
    SHE_STOCK_ANALYSIS_TICKERS[normalized]
  ) {
    return true;
  }
  if (NON_STOCK_ANALYSIS_TICKERS.has(normalized)) {
    return false;
  }
  // US ETF tickers are 1 to 5 alphabetic characters without dots or digits
  if (!/^[A-Z]{1,5}$/.test(normalized)) {
    return false;
  }

  return true;
}

/**
 * Returns the Stock Analysis URL for a given ETF ticker, or null if no valid page exists.
 * - For London Stock Exchange listings: https://stockanalysis.com/quote/lon/<TICKER>/
 * - For NSE India listings: https://stockanalysis.com/quote/nse/<TICKER>/
 * - For US ETF tickers: https://stockanalysis.com/etf/<ticker>/
 */
export function getStockAnalysisEtfUrl(
  ticker: string,
  hasStockAnalysis?: boolean,
  customUrl?: string
): string | null {
  if (customUrl) return customUrl;
  if (!hasStockAnalysisPage(ticker, hasStockAnalysis)) {
    return null;
  }

  const normalized = ticker.trim().toUpperCase();
  const lonTicker = LON_STOCK_ANALYSIS_TICKERS[normalized];
  if (lonTicker) {
    return `https://stockanalysis.com/quote/lon/${encodeURIComponent(lonTicker)}/`;
  }

  const nseTicker = NSE_STOCK_ANALYSIS_TICKERS[normalized];
  if (nseTicker) {
    return `https://stockanalysis.com/quote/nse/${encodeURIComponent(nseTicker)}/`;
  }

  const hkgTicker = HKG_STOCK_ANALYSIS_TICKERS[normalized];
  if (hkgTicker) {
    return `https://stockanalysis.com/quote/hkg/${encodeURIComponent(hkgTicker)}/`;
  }

  const shaTicker = SHA_STOCK_ANALYSIS_TICKERS[normalized];
  if (shaTicker) {
    return `https://stockanalysis.com/quote/sha/${encodeURIComponent(shaTicker)}/`;
  }

  const sheTicker = SHE_STOCK_ANALYSIS_TICKERS[normalized];
  if (sheTicker) {
    return `https://stockanalysis.com/quote/she/${encodeURIComponent(sheTicker)}/`;
  }

  return `https://stockanalysis.com/etf/${encodeURIComponent(ticker.trim().toLowerCase())}/`;
}

/**
 * Known ETF tickers to route to /etf/ on Stock Analysis.
 * All other tickers are treated as public equities/stocks routed to /stocks/.
 */
export const KNOWN_ETF_TICKERS = new Set([
  "SPY", "IVV", "VOO", "ITOT", "QQQ", "QQQM", "IWM", "VTI", "VXUS", "VWO", "EEM",
  "FXI", "PHYS", "GLD", "IAU", "SLV", "XLK", "XLF", "XLE", "XLV", "XLI",
  "XLP", "XLU", "XLB", "XLC", "XLRE", "SMH", "SOXX", "SOXL", "SOXQ",
  "BSV", "BND", "AGG", "TLT", "IEF", "SHY", "BIL", "HYG", "LQD", "DFAW",
  "DRAM", "OZEM", "STXF", "STRV", "FIV", "BKLC", "GXLC", "QQI",
]);

/**
 * Returns the Stock Analysis URL for an equity or ETF holding.
 * - For US ETFs: https://stockanalysis.com/etf/<ticker>/
 * - For Equities/Stocks: https://stockanalysis.com/stocks/<ticker>/
 */
export function getStockAnalysisHoldingUrl(ticker: string): string {
  const cleanBase = ticker.replace(/\s*\((?:Call|Put)\)/gi, "").trim().toUpperCase();
  const cleanTicker = encodeURIComponent(cleanBase.toLowerCase());
  if (KNOWN_ETF_TICKERS.has(cleanBase)) {
    return `https://stockanalysis.com/etf/${cleanTicker}/`;
  }
  return `https://stockanalysis.com/stocks/${cleanTicker}/`;
}
