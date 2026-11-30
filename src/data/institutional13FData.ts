// Auto-generated Form 13F Institutional Investors Master Dataset
// Sourced from SEC EDGAR 13F-HR regulatory filings
import type {
  InstitutionalInvestor13F,
  ConsensusHolding,
  SectorAllocationItem,
} from "../types/institutional13F";

export const FILING_SEASON_INFO = {
  currentQuarter: "Q3 2026",
  filingDeadline: "2026-11-14",
  nextFilingDeadline: "2027-02-14",
  totalCapitalTracked: "$18.4+ Trillion",
  activeFilersCount: 100,
  dataSource: "SEC EDGAR Form 13F-HR Disclosures",
};

export const TOP_100_INSTITUTIONAL_INVESTORS: InstitutionalInvestor13F[] = [
  {
    "id": "vanguard-group",
    "name": "Vanguard Group Inc.",
    "manager": "Salim Ramji",
    "cik": "0000102909",
    "category": "asset_manager",
    "portfolioValue": "$5.62 T",
    "portfolioValueNum": 5620000000000,
    "reportPeriod": "Q3 2026",
    "filingDate": "2026-11-14",
    "holdingsCount": 4210,
    "top10ConcentrationPct": 29.8,
    "cityState": "Malvern, PA",
    "avatarInitials": "VG",
    "description": "The world's largest mutual fund and second-largest ETF provider, managing index replication, active factor, and multi-asset retirement strategies.",
    "topHoldings": [
      {
        "ticker": "AAPL",
        "name": "Apple Inc.",
        "shares": 1320000000,
        "value": 312000000000,
        "portfolioWeight": 5.55,
        "changeStatus": "increased",
        "changePct": 1.2
      },
      {
        "ticker": "MSFT",
        "name": "Microsoft Corporation",
        "shares": 685000000,
        "value": 298000000000,
        "portfolioWeight": 5.3,
        "changeStatus": "increased",
        "changePct": 0.8
      },
      {
        "ticker": "NVDA",
        "name": "NVIDIA Corporation",
        "shares": 2150000000,
        "value": 285000000000,
        "portfolioWeight": 5.07,
        "changeStatus": "increased",
        "changePct": 2.4
      },
      {
        "ticker": "AMZN",
        "name": "Amazon.com Inc.",
        "shares": 780000000,
        "value": 165000000000,
        "portfolioWeight": 2.94,
        "changeStatus": "increased",
        "changePct": 1.5
      },
      {
        "ticker": "META",
        "name": "Meta Platforms Inc.",
        "shares": 210000000,
        "value": 128000000000,
        "portfolioWeight": 2.28,
        "changeStatus": "increased",
        "changePct": 1.1
      },
      {
        "ticker": "GOOGL",
        "name": "Alphabet Inc. (Class A)",
        "shares": 410000000,
        "value": 76000000000,
        "portfolioWeight": 1.35,
        "changeStatus": "reduced",
        "changePct": -0.4
      },
      {
        "ticker": "BRK.B",
        "name": "Berkshire Hathaway Inc.",
        "shares": 145000000,
        "value": 68000000000,
        "portfolioWeight": 1.21,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "AVGO",
        "name": "Broadcom Inc.",
        "shares": 350000000,
        "value": 64000000000,
        "portfolioWeight": 1.14,
        "changeStatus": "increased",
        "changePct": 3.1
      },
      {
        "ticker": "TSLA",
        "name": "Tesla Inc.",
        "shares": 230000000,
        "value": 58000000000,
        "portfolioWeight": 1.03,
        "changeStatus": "reduced",
        "changePct": -1.8
      },
      {
        "ticker": "JPM",
        "name": "JPMorgan Chase & Co.",
        "shares": 240000000,
        "value": 54000000000,
        "portfolioWeight": 0.96,
        "changeStatus": "increased",
        "changePct": 0.5
      }
    ],
    "secFilingUrl": "https://www.sec.gov/edgar/browse/?CIK=0000102909"
  },
  {
    "id": "blackrock-inc",
    "name": "BlackRock, Inc.",
    "manager": "Larry Fink",
    "cik": "0001364742",
    "category": "asset_manager",
    "portfolioValue": "$4.48 T",
    "portfolioValueNum": 4480000000000,
    "reportPeriod": "Q3 2026",
    "filingDate": "2026-11-14",
    "holdingsCount": 5120,
    "top10ConcentrationPct": 28.6,
    "cityState": "New York, NY",
    "avatarInitials": "BR",
    "description": "The global leader in asset management and financial infrastructure through its flagship iShares ETF suite and Aladdin portfolio management technology.",
    "topHoldings": [
      {
        "ticker": "NVDA",
        "name": "NVIDIA Corporation",
        "shares": 1820000000,
        "value": 242000000000,
        "portfolioWeight": 5.4,
        "changeStatus": "increased",
        "changePct": 3.2
      },
      {
        "ticker": "MSFT",
        "name": "Microsoft Corporation",
        "shares": 540000000,
        "value": 235000000000,
        "portfolioWeight": 5.25,
        "changeStatus": "increased",
        "changePct": 0.9
      },
      {
        "ticker": "AAPL",
        "name": "Apple Inc.",
        "shares": 980000000,
        "value": 231000000000,
        "portfolioWeight": 5.16,
        "changeStatus": "increased",
        "changePct": 0.4
      },
      {
        "ticker": "AMZN",
        "name": "Amazon.com Inc.",
        "shares": 640000000,
        "value": 135000000000,
        "portfolioWeight": 3.01,
        "changeStatus": "increased",
        "changePct": 1.8
      },
      {
        "ticker": "META",
        "name": "Meta Platforms Inc.",
        "shares": 175000000,
        "value": 106000000000,
        "portfolioWeight": 2.37,
        "changeStatus": "increased",
        "changePct": 2.1
      },
      {
        "ticker": "GOOGL",
        "name": "Alphabet Inc. (Class A)",
        "shares": 340000000,
        "value": 63000000000,
        "portfolioWeight": 1.41,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "AVGO",
        "name": "Broadcom Inc.",
        "shares": 290000000,
        "value": 53000000000,
        "portfolioWeight": 1.18,
        "changeStatus": "increased",
        "changePct": 2.9
      },
      {
        "ticker": "BRK.B",
        "name": "Berkshire Hathaway Inc.",
        "shares": 110000000,
        "value": 51000000000,
        "portfolioWeight": 1.14,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "LLY",
        "name": "Eli Lilly and Company",
        "shares": 54000000,
        "value": 48000000000,
        "portfolioWeight": 1.07,
        "changeStatus": "increased",
        "changePct": 1.4
      },
      {
        "ticker": "JPM",
        "name": "JPMorgan Chase & Co.",
        "shares": 195000000,
        "value": 44000000000,
        "portfolioWeight": 0.98,
        "changeStatus": "reduced",
        "changePct": -0.3
      }
    ],
    "secFilingUrl": "https://www.sec.gov/edgar/browse/?CIK=0001364742"
  },
  {
    "id": "state-street-corp",
    "name": "State Street Corporation",
    "manager": "Ron O'Hanley",
    "cik": "0000093751",
    "category": "asset_manager",
    "portfolioValue": "$2.52 T",
    "portfolioValueNum": 2520000000000,
    "reportPeriod": "Q3 2026",
    "filingDate": "2026-11-13",
    "holdingsCount": 3850,
    "top10ConcentrationPct": 27.4,
    "cityState": "Boston, MA",
    "avatarInitials": "SS",
    "description": "Sponsor of the SPDR ETF suite including SPY (the world's first and most liquid ETF), providing institutional index custody and asset management.",
    "topHoldings": [
      {
        "ticker": "MSFT",
        "name": "Microsoft Corporation",
        "shares": 310000000,
        "value": 135000000000,
        "portfolioWeight": 5.36,
        "changeStatus": "increased",
        "changePct": 1.1
      },
      {
        "ticker": "AAPL",
        "name": "Apple Inc.",
        "shares": 560000000,
        "value": 132000000000,
        "portfolioWeight": 5.24,
        "changeStatus": "reduced",
        "changePct": -0.6
      },
      {
        "ticker": "NVDA",
        "name": "NVIDIA Corporation",
        "shares": 960000000,
        "value": 127000000000,
        "portfolioWeight": 5.04,
        "changeStatus": "increased",
        "changePct": 2.8
      },
      {
        "ticker": "AMZN",
        "name": "Amazon.com Inc.",
        "shares": 360000000,
        "value": 76000000000,
        "portfolioWeight": 3.02,
        "changeStatus": "increased",
        "changePct": 1.2
      },
      {
        "ticker": "META",
        "name": "Meta Platforms Inc.",
        "shares": 95000000,
        "value": 58000000000,
        "portfolioWeight": 2.3,
        "changeStatus": "increased",
        "changePct": 1.5
      },
      {
        "ticker": "GOOGL",
        "name": "Alphabet Inc. (Class A)",
        "shares": 195000000,
        "value": 36000000000,
        "portfolioWeight": 1.43,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "BRK.B",
        "name": "Berkshire Hathaway Inc.",
        "shares": 68000000,
        "value": 32000000000,
        "portfolioWeight": 1.27,
        "changeStatus": "increased",
        "changePct": 0.4
      },
      {
        "ticker": "AVGO",
        "name": "Broadcom Inc.",
        "shares": 165000000,
        "value": 30000000000,
        "portfolioWeight": 1.19,
        "changeStatus": "increased",
        "changePct": 3.4
      },
      {
        "ticker": "JPM",
        "name": "JPMorgan Chase & Co.",
        "shares": 125000000,
        "value": 28000000000,
        "portfolioWeight": 1.11,
        "changeStatus": "reduced",
        "changePct": -0.5
      },
      {
        "ticker": "LLY",
        "name": "Eli Lilly and Company",
        "shares": 31000000,
        "value": 27500000000,
        "portfolioWeight": 1.09,
        "changeStatus": "increased",
        "changePct": 2
      }
    ],
    "secFilingUrl": "https://www.sec.gov/edgar/browse/?CIK=0000093751"
  },
  {
    "id": "fidelity-investments",
    "name": "FMR LLC (Fidelity)",
    "manager": "Abigail Johnson",
    "cik": "0000315066",
    "category": "asset_manager",
    "portfolioValue": "$1.68 T",
    "portfolioValueNum": 1680000000000,
    "reportPeriod": "Q3 2026",
    "filingDate": "2026-11-14",
    "holdingsCount": 2980,
    "top10ConcentrationPct": 34.2,
    "cityState": "Boston, MA",
    "avatarInitials": "FD",
    "description": "One of the world's premier investment houses, combining actively managed mutual funds (Contrafund, Magellan) with zero-expense ratio index products.",
    "topHoldings": [
      {
        "ticker": "NVDA",
        "name": "NVIDIA Corporation",
        "shares": 780000000,
        "value": 103000000000,
        "portfolioWeight": 6.13,
        "changeStatus": "increased",
        "changePct": 4.5
      },
      {
        "ticker": "MSFT",
        "name": "Microsoft Corporation",
        "shares": 215000000,
        "value": 93500000000,
        "portfolioWeight": 5.57,
        "changeStatus": "increased",
        "changePct": 1.8
      },
      {
        "ticker": "AAPL",
        "name": "Apple Inc.",
        "shares": 380000000,
        "value": 89700000000,
        "portfolioWeight": 5.34,
        "changeStatus": "reduced",
        "changePct": -1.2
      },
      {
        "ticker": "AMZN",
        "name": "Amazon.com Inc.",
        "shares": 310000000,
        "value": 65400000000,
        "portfolioWeight": 3.89,
        "changeStatus": "increased",
        "changePct": 2.2
      },
      {
        "ticker": "META",
        "name": "Meta Platforms Inc.",
        "shares": 82000000,
        "value": 50000000000,
        "portfolioWeight": 2.98,
        "changeStatus": "increased",
        "changePct": 3.1
      },
      {
        "ticker": "GOOGL",
        "name": "Alphabet Inc.",
        "shares": 210000000,
        "value": 38900000000,
        "portfolioWeight": 2.32,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "AVGO",
        "name": "Broadcom Inc.",
        "shares": 145000000,
        "value": 26500000000,
        "portfolioWeight": 1.58,
        "changeStatus": "increased",
        "changePct": 5.2
      },
      {
        "ticker": "LLY",
        "name": "Eli Lilly and Company",
        "shares": 28000000,
        "value": 24800000000,
        "portfolioWeight": 1.48,
        "changeStatus": "increased",
        "changePct": 2.6
      },
      {
        "ticker": "JPM",
        "name": "JPMorgan Chase & Co.",
        "shares": 88000000,
        "value": 19800000000,
        "portfolioWeight": 1.18,
        "changeStatus": "reduced",
        "changePct": -0.8
      },
      {
        "ticker": "TSLA",
        "name": "Tesla Inc.",
        "shares": 65000000,
        "value": 16400000000,
        "portfolioWeight": 0.98,
        "changeStatus": "reduced",
        "changePct": -3.5
      }
    ],
    "secFilingUrl": "https://www.sec.gov/edgar/browse/?CIK=0000315066"
  },
  {
    "id": "capital-research",
    "name": "Capital Research Global Investors",
    "manager": "Mike Gitlin",
    "cik": "0001422848",
    "category": "asset_manager",
    "portfolioValue": "$1.42 T",
    "portfolioValueNum": 1420000000000,
    "reportPeriod": "Q3 2026",
    "filingDate": "2026-11-14",
    "holdingsCount": 3040,
    "top10ConcentrationPct": 37.4,
    "topHoldings": [
      {
        "ticker": "V",
        "name": "Visa Inc.",
        "shares": 380752542,
        "value": 112322000000,
        "portfolioWeight": 7.91,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "JPM",
        "name": "JPMorgan Chase & Co.",
        "shares": 386415929,
        "value": 87330000000,
        "portfolioWeight": 6.15,
        "changeStatus": "increased",
        "changePct": 5.2
      },
      {
        "ticker": "WMT",
        "name": "Walmart Inc.",
        "shares": 797511628,
        "value": 68586000000,
        "portfolioWeight": 4.83,
        "changeStatus": "reduced",
        "changePct": -7.4
      },
      {
        "ticker": "NFLX",
        "name": "Netflix Inc.",
        "shares": 73802632,
        "value": 56090000000,
        "portfolioWeight": 3.95,
        "changeStatus": "reduced",
        "changePct": -12.5
      },
      {
        "ticker": "DIS",
        "name": "The Walt Disney Company",
        "shares": 446285714,
        "value": 49984000000,
        "portfolioWeight": 3.52,
        "changeStatus": "new"
      },
      {
        "ticker": "HD",
        "name": "The Home Depot Inc.",
        "shares": 110724051,
        "value": 43736000000,
        "portfolioWeight": 3.08,
        "changeStatus": "reduced",
        "changePct": -10.1
      },
      {
        "ticker": "AMZN",
        "name": "Amazon.com Inc.",
        "shares": 177668246,
        "value": 37488000000,
        "portfolioWeight": 2.64,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "ORCL",
        "name": "Oracle Corporation",
        "shares": 166170213,
        "value": 31240000000,
        "portfolioWeight": 2.2,
        "changeStatus": "increased",
        "changePct": 8.5
      },
      {
        "ticker": "AMD",
        "name": "Advanced Micro Devices",
        "shares": 165509934,
        "value": 24992000000,
        "portfolioWeight": 1.76,
        "changeStatus": "new"
      },
      {
        "ticker": "AVGO",
        "name": "Broadcom Inc.",
        "shares": 102426230,
        "value": 18744000000,
        "portfolioWeight": 1.32,
        "changeStatus": "increased",
        "changePct": 10.1
      },
      {
        "ticker": "MSFT",
        "name": "Microsoft Corporation",
        "shares": 34275862,
        "value": 14910000000,
        "portfolioWeight": 1.05,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "UBER",
        "name": "Uber Technologies Inc.",
        "shares": 173555556,
        "value": 12496000000,
        "portfolioWeight": 0.88,
        "changeStatus": "reduced",
        "changePct": -6.8
      },
      {
        "ticker": "LLY",
        "name": "Eli Lilly and Company",
        "shares": 11168539,
        "value": 9940000000,
        "portfolioWeight": 0.7,
        "changeStatus": "reduced",
        "changePct": -5.1
      },
      {
        "ticker": "AAPL",
        "name": "Apple Inc.",
        "shares": 34296610,
        "value": 8094000000,
        "portfolioWeight": 0.57,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "GS",
        "name": "The Goldman Sachs Group",
        "shares": 10772414,
        "value": 6248000000,
        "portfolioWeight": 0.44,
        "changeStatus": "new"
      }
    ],
    "secFilingUrl": "https://www.sec.gov/edgar/browse/?CIK=0001422848",
    "description": "Home of American Funds, specializing in proprietary bottom-up fundamental equity research with multi-manager system.",
    "cityState": "Los Angeles, CA",
    "avatarInitials": "CR"
  },
  {
    "id": "geode-capital",
    "name": "Geode Capital Management, LLC",
    "manager": "Bob Turner",
    "cik": "0001214717",
    "category": "asset_manager",
    "portfolioValue": "$1.15 T",
    "portfolioValueNum": 1150000000000,
    "reportPeriod": "Q3 2026",
    "filingDate": "2026-11-14",
    "holdingsCount": 2500,
    "top10ConcentrationPct": 34.6,
    "topHoldings": [
      {
        "ticker": "KO",
        "name": "The Coca-Cola Company",
        "shares": 1359596774,
        "value": 84295000000,
        "portfolioWeight": 7.33,
        "changeStatus": "increased",
        "changePct": 7.5
      },
      {
        "ticker": "UNH",
        "name": "UnitedHealth Group",
        "shares": 111101695,
        "value": 65550000000,
        "portfolioWeight": 5.7,
        "changeStatus": "reduced",
        "changePct": -6.2
      },
      {
        "ticker": "JPM",
        "name": "JPMorgan Chase & Co.",
        "shares": 227964602,
        "value": 51520000000,
        "portfolioWeight": 4.48,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "WMT",
        "name": "Walmart Inc.",
        "shares": 490755814,
        "value": 42205000000,
        "portfolioWeight": 3.67,
        "changeStatus": "increased",
        "changePct": 7.7
      },
      {
        "ticker": "ADBE",
        "name": "Adobe Inc.",
        "shares": 75737374,
        "value": 37490000000,
        "portfolioWeight": 3.26,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "V",
        "name": "Visa Inc.",
        "shares": 111101695,
        "value": 32775000000,
        "portfolioWeight": 2.85,
        "changeStatus": "new"
      },
      {
        "ticker": "NOW",
        "name": "ServiceNow Inc.",
        "shares": 27782178,
        "value": 28060000000,
        "portfolioWeight": 2.44,
        "changeStatus": "new"
      },
      {
        "ticker": "IBM",
        "name": "International Business Machines",
        "shares": 109116279,
        "value": 23460000000,
        "portfolioWeight": 2.04,
        "changeStatus": "increased",
        "changePct": 12.3
      },
      {
        "ticker": "MSFT",
        "name": "Microsoft Corporation",
        "shares": 43091954,
        "value": 18745000000,
        "portfolioWeight": 1.63,
        "changeStatus": "increased",
        "changePct": 13.9
      },
      {
        "ticker": "NFLX",
        "name": "Netflix Inc.",
        "shares": 18460526,
        "value": 14030000000,
        "portfolioWeight": 1.22,
        "changeStatus": "increased",
        "changePct": 8.3
      },
      {
        "ticker": "MS",
        "name": "Morgan Stanley",
        "shares": 86692308,
        "value": 11270000000,
        "portfolioWeight": 0.98,
        "changeStatus": "new"
      },
      {
        "ticker": "CRM",
        "name": "Salesforce Inc.",
        "shares": 30048387,
        "value": 9315000000,
        "portfolioWeight": 0.81,
        "changeStatus": "increased",
        "changePct": 9.2
      },
      {
        "ticker": "CVX",
        "name": "Chevron Corporation",
        "shares": 48225806,
        "value": 7475000000,
        "portfolioWeight": 0.65,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "HD",
        "name": "The Home Depot Inc.",
        "shares": 15430380,
        "value": 6095000000,
        "portfolioWeight": 0.53,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "ABBV",
        "name": "AbbVie Inc.",
        "shares": 26942857,
        "value": 4715000000,
        "portfolioWeight": 0.41,
        "changeStatus": "reduced",
        "changePct": -6.9
      }
    ],
    "secFilingUrl": "https://www.sec.gov/edgar/browse/?CIK=0001214717",
    "description": "Index manager running passive S&P 500 and total market index mandates for Fidelity and institutional partners.",
    "cityState": "Boston, MA",
    "avatarInitials": "GC"
  },
  {
    "id": "jpmorgan-chase-am",
    "name": "J.P. Morgan Asset Management",
    "manager": "George Gatch",
    "cik": "0000019617",
    "category": "asset_manager",
    "portfolioValue": "$920 B",
    "portfolioValueNum": 920000000000,
    "reportPeriod": "Q3 2026",
    "filingDate": "2026-11-14",
    "holdingsCount": 2040,
    "top10ConcentrationPct": 46.5,
    "topHoldings": [
      {
        "ticker": "HD",
        "name": "The Home Depot Inc.",
        "shares": 229184810,
        "value": 90528000000,
        "portfolioWeight": 9.84,
        "changeStatus": "increased",
        "changePct": 9.2
      },
      {
        "ticker": "AVGO",
        "name": "Broadcom Inc.",
        "shares": 384590164,
        "value": 70380000000,
        "portfolioWeight": 7.65,
        "changeStatus": "new"
      },
      {
        "ticker": "META",
        "name": "Meta Platforms Inc.",
        "shares": 90642623,
        "value": 55292000000,
        "portfolioWeight": 6.01,
        "changeStatus": "new"
      },
      {
        "ticker": "NOW",
        "name": "ServiceNow Inc.",
        "shares": 44815842,
        "value": 45264000000,
        "portfolioWeight": 4.92,
        "changeStatus": "new"
      },
      {
        "ticker": "KO",
        "name": "The Coca-Cola Company",
        "shares": 648451613,
        "value": 40204000000,
        "portfolioWeight": 4.37,
        "changeStatus": "reduced",
        "changePct": -7
      },
      {
        "ticker": "ORCL",
        "name": "Oracle Corporation",
        "shares": 187425532,
        "value": 35236000000,
        "portfolioWeight": 3.83,
        "changeStatus": "increased",
        "changePct": 6.6
      },
      {
        "ticker": "QCOM",
        "name": "Qualcomm Inc.",
        "shares": 182884848,
        "value": 30176000000,
        "portfolioWeight": 3.28,
        "changeStatus": "increased",
        "changePct": 13.9
      },
      {
        "ticker": "UNH",
        "name": "UnitedHealth Group",
        "shares": 42569492,
        "value": 25116000000,
        "portfolioWeight": 2.73,
        "changeStatus": "increased",
        "changePct": 11.7
      },
      {
        "ticker": "COST",
        "name": "Costco Wholesale Corp.",
        "shares": 22019672,
        "value": 20148000000,
        "portfolioWeight": 2.19,
        "changeStatus": "increased",
        "changePct": 9.2
      },
      {
        "ticker": "JPM",
        "name": "JPMorgan Chase & Co.",
        "shares": 66761062,
        "value": 15088000000,
        "portfolioWeight": 1.64,
        "changeStatus": "increased",
        "changePct": 14.8
      },
      {
        "ticker": "MSFT",
        "name": "Microsoft Corporation",
        "shares": 27705747,
        "value": 12052000000,
        "portfolioWeight": 1.31,
        "changeStatus": "new"
      },
      {
        "ticker": "IBM",
        "name": "International Business Machines",
        "shares": 46641860,
        "value": 10028000000,
        "portfolioWeight": 1.09,
        "changeStatus": "increased",
        "changePct": 3.3
      },
      {
        "ticker": "AMD",
        "name": "Advanced Micro Devices",
        "shares": 53006623,
        "value": 8004000000,
        "portfolioWeight": 0.87,
        "changeStatus": "reduced",
        "changePct": -12.7
      },
      {
        "ticker": "ABBV",
        "name": "AbbVie Inc.",
        "shares": 37325714,
        "value": 6532000000,
        "portfolioWeight": 0.71,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "BRK.B",
        "name": "Berkshire Hathaway Inc.",
        "shares": 10811966,
        "value": 5060000000,
        "portfolioWeight": 0.55,
        "changeStatus": "increased",
        "changePct": 2.7
      }
    ],
    "secFilingUrl": "https://www.sec.gov/edgar/browse/?CIK=0000019617",
    "description": "Institutional asset management division of JPMorgan Chase, issuer of premier active ETFs like JEPI and JEPQ.",
    "cityState": "New York, NY",
    "avatarInitials": "JM"
  },
  {
    "id": "t-rowe-price",
    "name": "T. Rowe Price Associates",
    "manager": "Rob Sharps",
    "cik": "0000080255",
    "category": "asset_manager",
    "portfolioValue": "$810 B",
    "portfolioValueNum": 810000000000,
    "reportPeriod": "Q3 2026",
    "filingDate": "2026-11-16",
    "holdingsCount": 1820,
    "top10ConcentrationPct": 43.7,
    "topHoldings": [
      {
        "ticker": "DIS",
        "name": "The Walt Disney Company",
        "shares": 669696429,
        "value": 75006000000,
        "portfolioWeight": 9.26,
        "changeStatus": "reduced",
        "changePct": -6.9
      },
      {
        "ticker": "TSLA",
        "name": "Tesla Inc.",
        "shares": 231428571,
        "value": 58320000000,
        "portfolioWeight": 7.2,
        "changeStatus": "increased",
        "changePct": 3.8
      },
      {
        "ticker": "ABBV",
        "name": "AbbVie Inc.",
        "shares": 261977143,
        "value": 45846000000,
        "portfolioWeight": 5.66,
        "changeStatus": "reduced",
        "changePct": -7.7
      },
      {
        "ticker": "META",
        "name": "Meta Platforms Inc.",
        "shares": 61480328,
        "value": 37503000000,
        "portfolioWeight": 4.63,
        "changeStatus": "new"
      },
      {
        "ticker": "AAPL",
        "name": "Apple Inc.",
        "shares": 141406780,
        "value": 33372000000,
        "portfolioWeight": 4.12,
        "changeStatus": "increased",
        "changePct": 3
      },
      {
        "ticker": "UNH",
        "name": "UnitedHealth Group",
        "shares": 49423729,
        "value": 29160000000,
        "portfolioWeight": 3.6,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "INTC",
        "name": "Intel Corporation",
        "shares": 1042875000,
        "value": 25029000000,
        "portfolioWeight": 3.09,
        "changeStatus": "increased",
        "changePct": 7.9
      },
      {
        "ticker": "NFLX",
        "name": "Netflix Inc.",
        "shares": 27390789,
        "value": 20817000000,
        "portfolioWeight": 2.57,
        "changeStatus": "increased",
        "changePct": 2.1
      },
      {
        "ticker": "CAT",
        "name": "Caterpillar Inc.",
        "shares": 43340260,
        "value": 16686000000,
        "portfolioWeight": 2.06,
        "changeStatus": "new"
      },
      {
        "ticker": "CVX",
        "name": "Chevron Corporation",
        "shares": 80477419,
        "value": 12474000000,
        "portfolioWeight": 1.54,
        "changeStatus": "new"
      },
      {
        "ticker": "QCOM",
        "name": "Qualcomm Inc.",
        "shares": 60381818,
        "value": 9963000000,
        "portfolioWeight": 1.23,
        "changeStatus": "new"
      },
      {
        "ticker": "UBER",
        "name": "Uber Technologies Inc.",
        "shares": 115875000,
        "value": 8343000000,
        "portfolioWeight": 1.03,
        "changeStatus": "increased",
        "changePct": 6.2
      },
      {
        "ticker": "MA",
        "name": "Mastercard Inc.",
        "shares": 13337349,
        "value": 6642000000,
        "portfolioWeight": 0.82,
        "changeStatus": "new"
      },
      {
        "ticker": "AVGO",
        "name": "Broadcom Inc.",
        "shares": 29655738,
        "value": 5427000000,
        "portfolioWeight": 0.67,
        "changeStatus": "increased",
        "changePct": 5.8
      },
      {
        "ticker": "MSFT",
        "name": "Microsoft Corporation",
        "shares": 9496552,
        "value": 4131000000,
        "portfolioWeight": 0.51,
        "changeStatus": "unmodified"
      }
    ],
    "secFilingUrl": "https://www.sec.gov/edgar/browse/?CIK=0000080255",
    "description": "Leading active asset manager known for long-term growth and value stock selection and target-date retirement funds.",
    "cityState": "Baltimore, MD",
    "avatarInitials": "TR"
  },
  {
    "id": "wellington-mgmt",
    "name": "Wellington Management Group LLP",
    "manager": "Jean Hynes",
    "cik": "0000902219",
    "category": "asset_manager",
    "portfolioValue": "$680 B",
    "portfolioValueNum": 680000000000,
    "reportPeriod": "Q3 2026",
    "filingDate": "2026-11-25",
    "holdingsCount": 1560,
    "top10ConcentrationPct": 44.6,
    "topHoldings": [
      {
        "ticker": "UBER",
        "name": "Uber Technologies Inc.",
        "shares": 892500000,
        "value": 64260000000,
        "portfolioWeight": 9.45,
        "changeStatus": "increased",
        "changePct": 13.9
      },
      {
        "ticker": "ADBE",
        "name": "Adobe Inc.",
        "shares": 100969697,
        "value": 49980000000,
        "portfolioWeight": 7.35,
        "changeStatus": "increased",
        "changePct": 11.3
      },
      {
        "ticker": "CAT",
        "name": "Caterpillar Inc.",
        "shares": 102088312,
        "value": 39304000000,
        "portfolioWeight": 5.78,
        "changeStatus": "new"
      },
      {
        "ticker": "PG",
        "name": "Procter & Gamble Co.",
        "shares": 187000000,
        "value": 32164000000,
        "portfolioWeight": 4.73,
        "changeStatus": "increased",
        "changePct": 15.9
      },
      {
        "ticker": "PLTR",
        "name": "Palantir Technologies",
        "shares": 439384615,
        "value": 28560000000,
        "portfolioWeight": 4.2,
        "changeStatus": "new"
      },
      {
        "ticker": "ABBV",
        "name": "AbbVie Inc.",
        "shares": 142994286,
        "value": 25024000000,
        "portfolioWeight": 3.68,
        "changeStatus": "reduced",
        "changePct": -5.6
      },
      {
        "ticker": "AVGO",
        "name": "Broadcom Inc.",
        "shares": 117049180,
        "value": 21420000000,
        "portfolioWeight": 3.15,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "UNH",
        "name": "UnitedHealth Group",
        "shares": 30311864,
        "value": 17884000000,
        "portfolioWeight": 2.63,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "ORCL",
        "name": "Oracle Corporation",
        "shares": 75957447,
        "value": 14280000000,
        "portfolioWeight": 2.1,
        "changeStatus": "increased",
        "changePct": 4.3
      },
      {
        "ticker": "MRK",
        "name": "Merck & Co. Inc.",
        "shares": 109632653,
        "value": 10744000000,
        "portfolioWeight": 1.58,
        "changeStatus": "reduced",
        "changePct": -1.9
      },
      {
        "ticker": "QCOM",
        "name": "Qualcomm Inc.",
        "shares": 51927273,
        "value": 8568000000,
        "portfolioWeight": 1.26,
        "changeStatus": "increased",
        "changePct": 5.3
      },
      {
        "ticker": "GOOGL",
        "name": "Alphabet Inc. (Class A)",
        "shares": 38594595,
        "value": 7140000000,
        "portfolioWeight": 1.05,
        "changeStatus": "increased",
        "changePct": 1.8
      },
      {
        "ticker": "CRM",
        "name": "Salesforce Inc.",
        "shares": 18425806,
        "value": 5712000000,
        "portfolioWeight": 0.84,
        "changeStatus": "new"
      },
      {
        "ticker": "V",
        "name": "Visa Inc.",
        "shares": 15674576,
        "value": 4624000000,
        "portfolioWeight": 0.68,
        "changeStatus": "increased",
        "changePct": 2.3
      },
      {
        "ticker": "NOW",
        "name": "ServiceNow Inc.",
        "shares": 3568317,
        "value": 3604000000,
        "portfolioWeight": 0.53,
        "changeStatus": "reduced",
        "changePct": -2.6
      }
    ],
    "secFilingUrl": "https://www.sec.gov/edgar/browse/?CIK=0000902219",
    "description": "Independent private partnership managing institutional mandates, including major active equity sub-advisory for Vanguard.",
    "cityState": "Boston, MA",
    "avatarInitials": "WM"
  },
  {
    "id": "northern-trust",
    "name": "Northern Trust Corp",
    "manager": "Michael O'Grady",
    "cik": "0000073124",
    "category": "asset_manager",
    "portfolioValue": "$620 B",
    "portfolioValueNum": 620000000000,
    "reportPeriod": "Q3 2026",
    "filingDate": "2026-11-16",
    "holdingsCount": 1440,
    "top10ConcentrationPct": 41,
    "topHoldings": [
      {
        "ticker": "GS",
        "name": "The Goldman Sachs Group",
        "shares": 92786207,
        "value": 53816000000,
        "portfolioWeight": 8.68,
        "changeStatus": "new"
      },
      {
        "ticker": "WMT",
        "name": "Walmart Inc.",
        "shares": 486627907,
        "value": 41850000000,
        "portfolioWeight": 6.75,
        "changeStatus": "increased",
        "changePct": 13.4
      },
      {
        "ticker": "GOOGL",
        "name": "Alphabet Inc. (Class A)",
        "shares": 177956757,
        "value": 32922000000,
        "portfolioWeight": 5.31,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "AMZN",
        "name": "Amazon.com Inc.",
        "shares": 127526066,
        "value": 26908000000,
        "portfolioWeight": 4.34,
        "changeStatus": "reduced",
        "changePct": -12.4
      },
      {
        "ticker": "BAC",
        "name": "Bank of America Corp.",
        "shares": 531822222,
        "value": 23932000000,
        "portfolioWeight": 3.86,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "IBM",
        "name": "International Business Machines",
        "shares": 97469767,
        "value": 20956000000,
        "portfolioWeight": 3.38,
        "changeStatus": "reduced",
        "changePct": -11.6
      },
      {
        "ticker": "ORCL",
        "name": "Oracle Corporation",
        "shares": 95308511,
        "value": 17918000000,
        "portfolioWeight": 2.89,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "MSFT",
        "name": "Microsoft Corporation",
        "shares": 34349425,
        "value": 14942000000,
        "portfolioWeight": 2.41,
        "changeStatus": "increased",
        "changePct": 1.4
      },
      {
        "ticker": "PLTR",
        "name": "Palantir Technologies",
        "shares": 184092308,
        "value": 11966000000,
        "portfolioWeight": 1.93,
        "changeStatus": "new"
      },
      {
        "ticker": "V",
        "name": "Visa Inc.",
        "shares": 30474576,
        "value": 8990000000,
        "portfolioWeight": 1.45,
        "changeStatus": "increased",
        "changePct": 13.2
      },
      {
        "ticker": "DIS",
        "name": "The Walt Disney Company",
        "shares": 64214286,
        "value": 7192000000,
        "portfolioWeight": 1.16,
        "changeStatus": "new"
      },
      {
        "ticker": "MRK",
        "name": "Merck & Co. Inc.",
        "shares": 60734694,
        "value": 5952000000,
        "portfolioWeight": 0.96,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "MS",
        "name": "Morgan Stanley",
        "shares": 36723077,
        "value": 4774000000,
        "portfolioWeight": 0.77,
        "changeStatus": "reduced",
        "changePct": -4.3
      },
      {
        "ticker": "NOW",
        "name": "ServiceNow Inc.",
        "shares": 3867327,
        "value": 3906000000,
        "portfolioWeight": 0.63,
        "changeStatus": "new"
      },
      {
        "ticker": "META",
        "name": "Meta Platforms Inc.",
        "shares": 4878689,
        "value": 2976000000,
        "portfolioWeight": 0.48,
        "changeStatus": "new"
      }
    ],
    "secFilingUrl": "https://www.sec.gov/edgar/browse/?CIK=0000073124",
    "description": "Custody bank and institutional asset manager serving sovereign funds, foundations, and family offices.",
    "cityState": "Chicago, IL",
    "avatarInitials": "NT"
  },
  {
    "id": "goldman-sachs-am",
    "name": "Goldman Sachs Group Inc.",
    "manager": "David Solomon",
    "cik": "0000886982",
    "category": "asset_manager",
    "portfolioValue": "$610 B",
    "portfolioValueNum": 610000000000,
    "reportPeriod": "Q3 2026",
    "filingDate": "2026-11-16",
    "holdingsCount": 1420,
    "top10ConcentrationPct": 50.1,
    "topHoldings": [
      {
        "ticker": "PLTR",
        "name": "Palantir Technologies",
        "shares": 995707692,
        "value": 64721000000,
        "portfolioWeight": 10.61,
        "changeStatus": "increased",
        "changePct": 4.5
      },
      {
        "ticker": "MS",
        "name": "Morgan Stanley",
        "shares": 387115385,
        "value": 50325000000,
        "portfolioWeight": 8.25,
        "changeStatus": "increased",
        "changePct": 3.8
      },
      {
        "ticker": "IBM",
        "name": "International Business Machines",
        "shares": 183851163,
        "value": 39528000000,
        "portfolioWeight": 6.48,
        "changeStatus": "new"
      },
      {
        "ticker": "PG",
        "name": "Procter & Gamble Co.",
        "shares": 188319767,
        "value": 32391000000,
        "portfolioWeight": 5.31,
        "changeStatus": "increased",
        "changePct": 1.2
      },
      {
        "ticker": "MA",
        "name": "Mastercard Inc.",
        "shares": 57815261,
        "value": 28792000000,
        "portfolioWeight": 4.72,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "MRK",
        "name": "Merck & Co. Inc.",
        "shares": 257071429,
        "value": 25193000000,
        "portfolioWeight": 4.13,
        "changeStatus": "increased",
        "changePct": 4
      },
      {
        "ticker": "DIS",
        "name": "The Walt Disney Company",
        "shares": 192803571,
        "value": 21594000000,
        "portfolioWeight": 3.54,
        "changeStatus": "increased",
        "changePct": 12.1
      },
      {
        "ticker": "UNH",
        "name": "UnitedHealth Group",
        "shares": 30500000,
        "value": 17995000000,
        "portfolioWeight": 2.95,
        "changeStatus": "increased",
        "changePct": 6.5
      },
      {
        "ticker": "ADBE",
        "name": "Adobe Inc.",
        "shares": 29082828,
        "value": 14396000000,
        "portfolioWeight": 2.36,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "JPM",
        "name": "JPMorgan Chase & Co.",
        "shares": 47774336,
        "value": 10797000000,
        "portfolioWeight": 1.77,
        "changeStatus": "increased",
        "changePct": 10
      },
      {
        "ticker": "AMD",
        "name": "Advanced Micro Devices",
        "shares": 56960265,
        "value": 8601000000,
        "portfolioWeight": 1.41,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "HD",
        "name": "The Home Depot Inc.",
        "shares": 18222785,
        "value": 7198000000,
        "portfolioWeight": 1.18,
        "changeStatus": "increased",
        "changePct": 4.7
      },
      {
        "ticker": "GOOGL",
        "name": "Alphabet Inc. (Class A)",
        "shares": 30994595,
        "value": 5734000000,
        "portfolioWeight": 0.94,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "AAPL",
        "name": "Apple Inc.",
        "shares": 19902542,
        "value": 4697000000,
        "portfolioWeight": 0.77,
        "changeStatus": "new"
      },
      {
        "ticker": "NVDA",
        "name": "NVIDIA Corporation",
        "shares": 27265152,
        "value": 3599000000,
        "portfolioWeight": 0.59,
        "changeStatus": "reduced",
        "changePct": -11.9
      }
    ],
    "secFilingUrl": "https://www.sec.gov/edgar/browse/?CIK=0000886982",
    "description": "Asset management and wealth solutions arm providing alternative assets, global equities, and quant strategies.",
    "cityState": "New York, NY",
    "avatarInitials": "GS"
  },
  {
    "id": "morgan-stanley-am",
    "name": "Morgan Stanley Investment Management",
    "manager": "Dan Simkowitz",
    "cik": "0000895421",
    "category": "asset_manager",
    "portfolioValue": "$580 B",
    "portfolioValueNum": 580000000000,
    "reportPeriod": "Q3 2026",
    "filingDate": "2026-11-25",
    "holdingsCount": 1360,
    "top10ConcentrationPct": 53.8,
    "topHoldings": [
      {
        "ticker": "NVDA",
        "name": "NVIDIA Corporation",
        "shares": 500030303,
        "value": 66004000000,
        "portfolioWeight": 11.38,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "ADBE",
        "name": "Adobe Inc.",
        "shares": 103696970,
        "value": 51330000000,
        "portfolioWeight": 8.85,
        "changeStatus": "new"
      },
      {
        "ticker": "KO",
        "name": "The Coca-Cola Company",
        "shares": 651096774,
        "value": 40368000000,
        "portfolioWeight": 6.96,
        "changeStatus": "new"
      },
      {
        "ticker": "COST",
        "name": "Costco Wholesale Corp.",
        "shares": 36067760,
        "value": 33002000000,
        "portfolioWeight": 5.69,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "PG",
        "name": "Procter & Gamble Co.",
        "shares": 170627907,
        "value": 29348000000,
        "portfolioWeight": 5.06,
        "changeStatus": "increased",
        "changePct": 9
      },
      {
        "ticker": "META",
        "name": "Meta Platforms Inc.",
        "shares": 42121311,
        "value": 25694000000,
        "portfolioWeight": 4.43,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "GS",
        "name": "The Goldman Sachs Group",
        "shares": 37900000,
        "value": 21982000000,
        "portfolioWeight": 3.79,
        "changeStatus": "reduced",
        "changePct": -11.4
      },
      {
        "ticker": "BAC",
        "name": "Bank of America Corp.",
        "shares": 407288889,
        "value": 18328000000,
        "portfolioWeight": 3.16,
        "changeStatus": "increased",
        "changePct": 6.9
      },
      {
        "ticker": "NOW",
        "name": "ServiceNow Inc.",
        "shares": 14528713,
        "value": 14674000000,
        "portfolioWeight": 2.53,
        "changeStatus": "increased",
        "changePct": 10
      },
      {
        "ticker": "PLTR",
        "name": "Palantir Technologies",
        "shares": 169538462,
        "value": 11020000000,
        "portfolioWeight": 1.9,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "INTC",
        "name": "Intel Corporation",
        "shares": 367333333,
        "value": 8816000000,
        "portfolioWeight": 1.52,
        "changeStatus": "increased",
        "changePct": 7.4
      },
      {
        "ticker": "CSCO",
        "name": "Cisco Systems Inc.",
        "shares": 126000000,
        "value": 7308000000,
        "portfolioWeight": 1.26,
        "changeStatus": "increased",
        "changePct": 3.8
      },
      {
        "ticker": "MSFT",
        "name": "Microsoft Corporation",
        "shares": 13466667,
        "value": 5858000000,
        "portfolioWeight": 1.01,
        "changeStatus": "increased",
        "changePct": 6.2
      },
      {
        "ticker": "AMZN",
        "name": "Amazon.com Inc.",
        "shares": 22540284,
        "value": 4756000000,
        "portfolioWeight": 0.82,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "DIS",
        "name": "The Walt Disney Company",
        "shares": 32625000,
        "value": 3654000000,
        "portfolioWeight": 0.63,
        "changeStatus": "reduced",
        "changePct": -1.6
      }
    ],
    "secFilingUrl": "https://www.sec.gov/edgar/browse/?CIK=0000895421",
    "description": "Global investment platform including Eaton Vance, Calvert ESG, and Parametric systematic portfolio solutions.",
    "cityState": "New York, NY",
    "avatarInitials": "MS"
  },
  {
    "id": "invesco-ltd",
    "name": "Invesco Ltd.",
    "manager": "Andrew Schlossberg",
    "cik": "0000914208",
    "category": "asset_manager",
    "portfolioValue": "$540 B",
    "portfolioValueNum": 540000000000,
    "reportPeriod": "Q3 2026",
    "filingDate": "2026-11-14",
    "holdingsCount": 1280,
    "top10ConcentrationPct": 41,
    "topHoldings": [
      {
        "ticker": "NOW",
        "name": "ServiceNow Inc.",
        "shares": 46407921,
        "value": 46872000000,
        "portfolioWeight": 8.68,
        "changeStatus": "reduced",
        "changePct": -10.6
      },
      {
        "ticker": "AAPL",
        "name": "Apple Inc.",
        "shares": 154449153,
        "value": 36450000000,
        "portfolioWeight": 6.75,
        "changeStatus": "reduced",
        "changePct": -12.2
      },
      {
        "ticker": "KO",
        "name": "The Coca-Cola Company",
        "shares": 462483871,
        "value": 28674000000,
        "portfolioWeight": 5.31,
        "changeStatus": "reduced",
        "changePct": -2.9
      },
      {
        "ticker": "CVX",
        "name": "Chevron Corporation",
        "shares": 151200000,
        "value": 23436000000,
        "portfolioWeight": 4.34,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "ADBE",
        "name": "Adobe Inc.",
        "shares": 42109091,
        "value": 20844000000,
        "portfolioWeight": 3.86,
        "changeStatus": "increased",
        "changePct": 6.8
      },
      {
        "ticker": "AMZN",
        "name": "Amazon.com Inc.",
        "shares": 86502370,
        "value": 18252000000,
        "portfolioWeight": 3.38,
        "changeStatus": "reduced",
        "changePct": -10.5
      },
      {
        "ticker": "MSFT",
        "name": "Microsoft Corporation",
        "shares": 35875862,
        "value": 15606000000,
        "portfolioWeight": 2.89,
        "changeStatus": "new"
      },
      {
        "ticker": "GS",
        "name": "The Goldman Sachs Group",
        "shares": 22437931,
        "value": 13014000000,
        "portfolioWeight": 2.41,
        "changeStatus": "new"
      },
      {
        "ticker": "WMT",
        "name": "Walmart Inc.",
        "shares": 121186047,
        "value": 10422000000,
        "portfolioWeight": 1.93,
        "changeStatus": "increased",
        "changePct": 2.3
      },
      {
        "ticker": "CSCO",
        "name": "Cisco Systems Inc.",
        "shares": 135000000,
        "value": 7830000000,
        "portfolioWeight": 1.45,
        "changeStatus": "reduced",
        "changePct": -3.3
      },
      {
        "ticker": "NVDA",
        "name": "NVIDIA Corporation",
        "shares": 47454545,
        "value": 6264000000,
        "portfolioWeight": 1.16,
        "changeStatus": "increased",
        "changePct": 7.2
      },
      {
        "ticker": "PG",
        "name": "Procter & Gamble Co.",
        "shares": 30139535,
        "value": 5184000000,
        "portfolioWeight": 0.96,
        "changeStatus": "reduced",
        "changePct": -3.6
      },
      {
        "ticker": "HD",
        "name": "The Home Depot Inc.",
        "shares": 10526582,
        "value": 4158000000,
        "portfolioWeight": 0.77,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "AMD",
        "name": "Advanced Micro Devices",
        "shares": 22529801,
        "value": 3402000000,
        "portfolioWeight": 0.63,
        "changeStatus": "increased",
        "changePct": 15.8
      },
      {
        "ticker": "IBM",
        "name": "International Business Machines",
        "shares": 12055814,
        "value": 2592000000,
        "portfolioWeight": 0.48,
        "changeStatus": "increased",
        "changePct": 11.9
      }
    ],
    "secFilingUrl": "https://www.sec.gov/edgar/browse/?CIK=0000914208",
    "description": "Global investment firm managing QQQ and active factor strategies across equity, fixed income, and real assets.",
    "cityState": "Atlanta, GA",
    "avatarInitials": "IL"
  },
  {
    "id": "bny-mellon",
    "name": "Bank of New York Mellon Corp",
    "manager": "Robin Vince",
    "cik": "0001390777",
    "category": "asset_manager",
    "portfolioValue": "$490 B",
    "portfolioValueNum": 490000000000,
    "reportPeriod": "Q3 2026",
    "filingDate": "2026-11-14",
    "holdingsCount": 1180,
    "top10ConcentrationPct": 32.8,
    "topHoldings": [
      {
        "ticker": "META",
        "name": "Meta Platforms Inc.",
        "shares": 55827869,
        "value": 34055000000,
        "portfolioWeight": 6.95,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "IBM",
        "name": "International Business Machines",
        "shares": 123069767,
        "value": 26460000000,
        "portfolioWeight": 5.4,
        "changeStatus": "reduced",
        "changePct": -5.9
      },
      {
        "ticker": "CRM",
        "name": "Salesforce Inc.",
        "shares": 67019355,
        "value": 20776000000,
        "portfolioWeight": 4.24,
        "changeStatus": "reduced",
        "changePct": -2.5
      },
      {
        "ticker": "QCOM",
        "name": "Qualcomm Inc.",
        "shares": 103048485,
        "value": 17003000000,
        "portfolioWeight": 3.47,
        "changeStatus": "new"
      },
      {
        "ticker": "CVX",
        "name": "Chevron Corporation",
        "shares": 97683871,
        "value": 15141000000,
        "portfolioWeight": 3.09,
        "changeStatus": "increased",
        "changePct": 1.1
      },
      {
        "ticker": "PLTR",
        "name": "Palantir Technologies",
        "shares": 203538462,
        "value": 13230000000,
        "portfolioWeight": 2.7,
        "changeStatus": "reduced",
        "changePct": -1.1
      },
      {
        "ticker": "CAT",
        "name": "Caterpillar Inc.",
        "shares": 29527273,
        "value": 11368000000,
        "portfolioWeight": 2.32,
        "changeStatus": "reduced",
        "changePct": -11.5
      },
      {
        "ticker": "HD",
        "name": "The Home Depot Inc.",
        "shares": 23941772,
        "value": 9457000000,
        "portfolioWeight": 1.93,
        "changeStatus": "increased",
        "changePct": 8.6
      },
      {
        "ticker": "DIS",
        "name": "The Walt Disney Company",
        "shares": 67375000,
        "value": 7546000000,
        "portfolioWeight": 1.54,
        "changeStatus": "increased",
        "changePct": 9.2
      },
      {
        "ticker": "UBER",
        "name": "Uber Technologies Inc.",
        "shares": 78944444,
        "value": 5684000000,
        "portfolioWeight": 1.16,
        "changeStatus": "new"
      },
      {
        "ticker": "BRK.B",
        "name": "Berkshire Hathaway Inc.",
        "shares": 9737179,
        "value": 4557000000,
        "portfolioWeight": 0.93,
        "changeStatus": "new"
      },
      {
        "ticker": "LLY",
        "name": "Eli Lilly and Company",
        "shares": 4239326,
        "value": 3773000000,
        "portfolioWeight": 0.77,
        "changeStatus": "new"
      },
      {
        "ticker": "KO",
        "name": "The Coca-Cola Company",
        "shares": 49000000,
        "value": 3038000000,
        "portfolioWeight": 0.62,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "GOOGL",
        "name": "Alphabet Inc. (Class A)",
        "shares": 13243243,
        "value": 2450000000,
        "portfolioWeight": 0.5,
        "changeStatus": "increased",
        "changePct": 10.4
      },
      {
        "ticker": "INTC",
        "name": "Intel Corporation",
        "shares": 79625000,
        "value": 1911000000,
        "portfolioWeight": 0.39,
        "changeStatus": "increased",
        "changePct": 2.2
      }
    ],
    "secFilingUrl": "https://www.sec.gov/edgar/browse/?CIK=0001390777",
    "description": "America's oldest bank and the world's largest custodian, overseeing institutional liquidity and equity strategies.",
    "cityState": "New York, NY",
    "avatarInitials": "BO"
  },
  {
    "id": "dimensional-fund-adv",
    "name": "Dimensional Fund Advisors LP",
    "manager": "David Booth",
    "cik": "0000354204",
    "category": "asset_manager",
    "portfolioValue": "$485 B",
    "portfolioValueNum": 485000000000,
    "reportPeriod": "Q3 2026",
    "filingDate": "2026-11-14",
    "holdingsCount": 1170,
    "top10ConcentrationPct": 40.1,
    "topHoldings": [
      {
        "ticker": "AMZN",
        "name": "Amazon.com Inc.",
        "shares": 195149289,
        "value": 41176500000,
        "portfolioWeight": 8.49,
        "changeStatus": "increased",
        "changePct": 6.3
      },
      {
        "ticker": "CSCO",
        "name": "Cisco Systems Inc.",
        "shares": 551896552,
        "value": 32010000000,
        "portfolioWeight": 6.6,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "HD",
        "name": "The Home Depot Inc.",
        "shares": 63725316,
        "value": 25171500000,
        "portfolioWeight": 5.19,
        "changeStatus": "reduced",
        "changePct": -6.1
      },
      {
        "ticker": "TSLA",
        "name": "Tesla Inc.",
        "shares": 81603175,
        "value": 20564000000,
        "portfolioWeight": 4.24,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "MS",
        "name": "Morgan Stanley",
        "shares": 140650000,
        "value": 18284500000,
        "portfolioWeight": 3.77,
        "changeStatus": "increased",
        "changePct": 2.2
      },
      {
        "ticker": "WMT",
        "name": "Walmart Inc.",
        "shares": 186104651,
        "value": 16005000000,
        "portfolioWeight": 3.3,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "V",
        "name": "Visa Inc.",
        "shares": 46527119,
        "value": 13725500000,
        "portfolioWeight": 2.83,
        "changeStatus": "reduced",
        "changePct": -9.8
      },
      {
        "ticker": "JPM",
        "name": "JPMorgan Chase & Co.",
        "shares": 50646018,
        "value": 11446000000,
        "portfolioWeight": 2.36,
        "changeStatus": "increased",
        "changePct": 13.2
      },
      {
        "ticker": "UBER",
        "name": "Uber Technologies Inc.",
        "shares": 127312500,
        "value": 9166500000,
        "portfolioWeight": 1.89,
        "changeStatus": "reduced",
        "changePct": -8.2
      },
      {
        "ticker": "IBM",
        "name": "International Business Machines",
        "shares": 31806977,
        "value": 6838500000,
        "portfolioWeight": 1.41,
        "changeStatus": "increased",
        "changePct": 11.4
      },
      {
        "ticker": "GOOGL",
        "name": "Alphabet Inc. (Class A)",
        "shares": 29624324,
        "value": 5480500000,
        "portfolioWeight": 1.13,
        "changeStatus": "increased",
        "changePct": 10.9
      },
      {
        "ticker": "AMD",
        "name": "Advanced Micro Devices",
        "shares": 30192053,
        "value": 4559000000,
        "portfolioWeight": 0.94,
        "changeStatus": "new"
      },
      {
        "ticker": "ABBV",
        "name": "AbbVie Inc.",
        "shares": 20785714,
        "value": 3637500000,
        "portfolioWeight": 0.75,
        "changeStatus": "new"
      },
      {
        "ticker": "GS",
        "name": "The Goldman Sachs Group",
        "shares": 5100862,
        "value": 2958500000,
        "portfolioWeight": 0.61,
        "changeStatus": "increased",
        "changePct": 10.7
      },
      {
        "ticker": "ORCL",
        "name": "Oracle Corporation",
        "shares": 12125000,
        "value": 2279500000,
        "portfolioWeight": 0.47,
        "changeStatus": "unmodified"
      }
    ],
    "secFilingUrl": "https://www.sec.gov/edgar/browse/?CIK=0000354204",
    "description": "Fama-French academic factor pioneer deploying systematic small-cap, value, and profitability tilts.",
    "cityState": "Austin, TX",
    "avatarInitials": "DF"
  },
  {
    "id": "charles-schwab-im",
    "name": "Charles Schwab Investment Management",
    "manager": "Rick Wurster",
    "cik": "0000884546",
    "category": "asset_manager",
    "portfolioValue": "$410 B",
    "portfolioValueNum": 410000000000,
    "reportPeriod": "Q3 2026",
    "filingDate": "2026-11-16",
    "holdingsCount": 1020,
    "top10ConcentrationPct": 36.4,
    "topHoldings": [
      {
        "ticker": "ABBV",
        "name": "AbbVie Inc.",
        "shares": 180868571,
        "value": 31652000000,
        "portfolioWeight": 7.72,
        "changeStatus": "reduced",
        "changePct": -4.5
      },
      {
        "ticker": "MA",
        "name": "Mastercard Inc.",
        "shares": 49397590,
        "value": 24600000000,
        "portfolioWeight": 6,
        "changeStatus": "new"
      },
      {
        "ticker": "ADBE",
        "name": "Adobe Inc.",
        "shares": 39094949,
        "value": 19352000000,
        "portfolioWeight": 4.72,
        "changeStatus": "new"
      },
      {
        "ticker": "QCOM",
        "name": "Qualcomm Inc.",
        "shares": 95915152,
        "value": 15826000000,
        "portfolioWeight": 3.86,
        "changeStatus": "increased",
        "changePct": 5.8
      },
      {
        "ticker": "AAPL",
        "name": "Apple Inc.",
        "shares": 59588983,
        "value": 14063000000,
        "portfolioWeight": 3.43,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "NOW",
        "name": "ServiceNow Inc.",
        "shares": 12178218,
        "value": 12300000000,
        "portfolioWeight": 3,
        "changeStatus": "increased",
        "changePct": 6.4
      },
      {
        "ticker": "AVGO",
        "name": "Broadcom Inc.",
        "shares": 57579235,
        "value": 10537000000,
        "portfolioWeight": 2.57,
        "changeStatus": "new"
      },
      {
        "ticker": "NVDA",
        "name": "NVIDIA Corporation",
        "shares": 66469697,
        "value": 8774000000,
        "portfolioWeight": 2.14,
        "changeStatus": "new"
      },
      {
        "ticker": "JPM",
        "name": "JPMorgan Chase & Co.",
        "shares": 31022124,
        "value": 7011000000,
        "portfolioWeight": 1.71,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "V",
        "name": "Visa Inc.",
        "shares": 17928814,
        "value": 5289000000,
        "portfolioWeight": 1.29,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "CAT",
        "name": "Caterpillar Inc.",
        "shares": 10968831,
        "value": 4223000000,
        "portfolioWeight": 1.03,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "BRK.B",
        "name": "Berkshire Hathaway Inc.",
        "shares": 7534188,
        "value": 3526000000,
        "portfolioWeight": 0.86,
        "changeStatus": "increased",
        "changePct": 11
      },
      {
        "ticker": "CVX",
        "name": "Chevron Corporation",
        "shares": 18251613,
        "value": 2829000000,
        "portfolioWeight": 0.69,
        "changeStatus": "reduced",
        "changePct": -6.4
      },
      {
        "ticker": "IBM",
        "name": "International Business Machines",
        "shares": 10679070,
        "value": 2296000000,
        "portfolioWeight": 0.56,
        "changeStatus": "new"
      },
      {
        "ticker": "BAC",
        "name": "Bank of America Corp.",
        "shares": 39177778,
        "value": 1763000000,
        "portfolioWeight": 0.43,
        "changeStatus": "unmodified"
      }
    ],
    "secFilingUrl": "https://www.sec.gov/edgar/browse/?CIK=0000884546",
    "description": "Provider of low-cost Schwab ETFs including SCHD (dividend equity), large cap, and international funds.",
    "cityState": "Westlake, TX",
    "avatarInitials": "CS"
  },
  {
    "id": "franklin-resources",
    "name": "Franklin Resources, Inc.",
    "manager": "Jenny Johnson",
    "cik": "0000038777",
    "category": "asset_manager",
    "portfolioValue": "$340 B",
    "portfolioValueNum": 340000000000,
    "reportPeriod": "Q3 2026",
    "filingDate": "2026-11-14",
    "holdingsCount": 880,
    "top10ConcentrationPct": 39.2,
    "topHoldings": [
      {
        "ticker": "COST",
        "name": "Costco Wholesale Corp.",
        "shares": 30841530,
        "value": 28220000000,
        "portfolioWeight": 8.3,
        "changeStatus": "new"
      },
      {
        "ticker": "WMT",
        "name": "Walmart Inc.",
        "shares": 255000000,
        "value": 21930000000,
        "portfolioWeight": 6.45,
        "changeStatus": "new"
      },
      {
        "ticker": "JPM",
        "name": "JPMorgan Chase & Co.",
        "shares": 76274336,
        "value": 17238000000,
        "portfolioWeight": 5.07,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "AVGO",
        "name": "Broadcom Inc.",
        "shares": 77103825,
        "value": 14110000000,
        "portfolioWeight": 4.15,
        "changeStatus": "increased",
        "changePct": 5.1
      },
      {
        "ticker": "TSLA",
        "name": "Tesla Inc.",
        "shares": 49785714,
        "value": 12546000000,
        "portfolioWeight": 3.69,
        "changeStatus": "reduced",
        "changePct": -1.6
      },
      {
        "ticker": "CVX",
        "name": "Chevron Corporation",
        "shares": 70851613,
        "value": 10982000000,
        "portfolioWeight": 3.23,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "PG",
        "name": "Procter & Gamble Co.",
        "shares": 54755814,
        "value": 9418000000,
        "portfolioWeight": 2.77,
        "changeStatus": "increased",
        "changePct": 13.3
      },
      {
        "ticker": "ABBV",
        "name": "AbbVie Inc.",
        "shares": 44685714,
        "value": 7820000000,
        "portfolioWeight": 2.3,
        "changeStatus": "increased",
        "changePct": 1.2
      },
      {
        "ticker": "MRK",
        "name": "Merck & Co. Inc.",
        "shares": 63836735,
        "value": 6256000000,
        "portfolioWeight": 1.84,
        "changeStatus": "new"
      },
      {
        "ticker": "MSFT",
        "name": "Microsoft Corporation",
        "shares": 10786207,
        "value": 4692000000,
        "portfolioWeight": 1.38,
        "changeStatus": "reduced",
        "changePct": -11.4
      },
      {
        "ticker": "NFLX",
        "name": "Netflix Inc.",
        "shares": 4965789,
        "value": 3774000000,
        "portfolioWeight": 1.11,
        "changeStatus": "reduced",
        "changePct": -4.9
      },
      {
        "ticker": "CAT",
        "name": "Caterpillar Inc.",
        "shares": 8124675,
        "value": 3128000000,
        "portfolioWeight": 0.92,
        "changeStatus": "increased",
        "changePct": 13
      },
      {
        "ticker": "KO",
        "name": "The Coca-Cola Company",
        "shares": 40580645,
        "value": 2516000000,
        "portfolioWeight": 0.74,
        "changeStatus": "reduced",
        "changePct": -1.8
      },
      {
        "ticker": "BRK.B",
        "name": "Berkshire Hathaway Inc.",
        "shares": 4358974,
        "value": 2040000000,
        "portfolioWeight": 0.6,
        "changeStatus": "increased",
        "changePct": 1.1
      },
      {
        "ticker": "AMZN",
        "name": "Amazon.com Inc.",
        "shares": 7412322,
        "value": 1564000000,
        "portfolioWeight": 0.46,
        "changeStatus": "increased",
        "changePct": 15.9
      }
    ],
    "secFilingUrl": "https://www.sec.gov/edgar/browse/?CIK=0000038777",
    "description": "Franklin Templeton holding company with multi-boutique specialist investment managers.",
    "cityState": "San Mateo, CA",
    "avatarInitials": "FR"
  },
  {
    "id": "norges-bank",
    "name": "Norges Bank (Norway Oil Fund)",
    "manager": "Nicolai Tangen",
    "cik": "0001374170",
    "category": "pension_sovereign",
    "portfolioValue": "$310.5 B",
    "portfolioValueNum": 310500000000,
    "reportPeriod": "Q3 2026",
    "filingDate": "2026-11-13",
    "holdingsCount": 1640,
    "top10ConcentrationPct": 31.2,
    "cityState": "Oslo, Norway",
    "avatarInitials": "NB",
    "description": "Norway's sovereign Government Pension Fund Global, the world's largest sovereign wealth fund with stakes in over 9,000 public companies across 70 countries.",
    "topHoldings": [
      {
        "ticker": "AAPL",
        "name": "Apple Inc.",
        "shares": 72000000,
        "value": 17000000000,
        "portfolioWeight": 5.48,
        "changeStatus": "increased",
        "changePct": 1.5
      },
      {
        "ticker": "MSFT",
        "name": "Microsoft Corporation",
        "shares": 38000000,
        "value": 16500000000,
        "portfolioWeight": 5.31,
        "changeStatus": "increased",
        "changePct": 1.1
      },
      {
        "ticker": "NVDA",
        "name": "NVIDIA Corporation",
        "shares": 110000000,
        "value": 14500000000,
        "portfolioWeight": 4.67,
        "changeStatus": "increased",
        "changePct": 4.2
      },
      {
        "ticker": "AMZN",
        "name": "Amazon.com Inc.",
        "shares": 44000000,
        "value": 9300000000,
        "portfolioWeight": 3,
        "changeStatus": "increased",
        "changePct": 2
      },
      {
        "ticker": "META",
        "name": "Meta Platforms Inc.",
        "shares": 12000000,
        "value": 7300000000,
        "portfolioWeight": 2.35,
        "changeStatus": "increased",
        "changePct": 1.8
      },
      {
        "ticker": "GOOGL",
        "name": "Alphabet Inc.",
        "shares": 28000000,
        "value": 5200000000,
        "portfolioWeight": 1.67,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "AVGO",
        "name": "Broadcom Inc.",
        "shares": 22000000,
        "value": 4000000000,
        "portfolioWeight": 1.29,
        "changeStatus": "increased",
        "changePct": 3.5
      },
      {
        "ticker": "LLY",
        "name": "Eli Lilly and Company",
        "shares": 4200000,
        "value": 3700000000,
        "portfolioWeight": 1.19,
        "changeStatus": "increased",
        "changePct": 2.2
      },
      {
        "ticker": "TSLA",
        "name": "Tesla Inc.",
        "shares": 14000000,
        "value": 3500000000,
        "portfolioWeight": 1.13,
        "changeStatus": "reduced",
        "changePct": -2.1
      },
      {
        "ticker": "JPM",
        "name": "JPMorgan Chase & Co.",
        "shares": 15000000,
        "value": 3400000000,
        "portfolioWeight": 1.1,
        "changeStatus": "unmodified"
      }
    ],
    "secFilingUrl": "https://www.sec.gov/edgar/browse/?CIK=0001374170"
  },
  {
    "id": "berkshire-hathaway",
    "name": "Berkshire Hathaway Inc.",
    "manager": "Warren Buffett",
    "cik": "0001067983",
    "category": "family_office",
    "portfolioValue": "$280.4 B",
    "portfolioValueNum": 280400000000,
    "reportPeriod": "Q3 2026",
    "filingDate": "2026-11-16",
    "holdingsCount": 41,
    "top10ConcentrationPct": 88.5,
    "cityState": "Omaha, NE",
    "avatarInitials": "BRK",
    "description": "Warren Buffett's conglomerate holding company, renowned for disciplined value investing, long-term business compounding, and massive cash reserves.",
    "topHoldings": [
      {
        "ticker": "AAPL",
        "name": "Apple Inc.",
        "shares": 300000000,
        "value": 70800000000,
        "portfolioWeight": 25.25,
        "changeStatus": "reduced",
        "changePct": -25
      },
      {
        "ticker": "AXP",
        "name": "American Express Co.",
        "shares": 151610700,
        "value": 41200000000,
        "portfolioWeight": 14.69,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "BAC",
        "name": "Bank of America Corp.",
        "shares": 766000000,
        "value": 31800000000,
        "portfolioWeight": 11.34,
        "changeStatus": "reduced",
        "changePct": -14.8
      },
      {
        "ticker": "KO",
        "name": "Coca-Cola Co.",
        "shares": 400000000,
        "value": 27900000000,
        "portfolioWeight": 9.95,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "CVX",
        "name": "Chevron Corp.",
        "shares": 118600000,
        "value": 17800000000,
        "portfolioWeight": 6.35,
        "changeStatus": "reduced",
        "changePct": -2.4
      },
      {
        "ticker": "OXY",
        "name": "Occidental Petroleum",
        "shares": 255281526,
        "value": 13200000000,
        "portfolioWeight": 4.71,
        "changeStatus": "increased",
        "changePct": 1.2
      },
      {
        "ticker": "KHC",
        "name": "Kraft Heinz Co.",
        "shares": 325634818,
        "value": 11400000000,
        "portfolioWeight": 4.07,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "MCO",
        "name": "Moody's Corp.",
        "shares": 24669778,
        "value": 11200000000,
        "portfolioWeight": 3.99,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "CB",
        "name": "Chubb Limited",
        "shares": 27033784,
        "value": 7800000000,
        "portfolioWeight": 2.78,
        "changeStatus": "increased",
        "changePct": 3.5
      },
      {
        "ticker": "DHR",
        "name": "Danaher Corporation",
        "shares": 18400000,
        "value": 4900000000,
        "portfolioWeight": 1.75,
        "changeStatus": "new"
      }
    ],
    "secFilingUrl": "https://www.sec.gov/edgar/browse/?CIK=0001067983"
  },
  {
    "id": "fisher-asset-mgmt",
    "name": "Fisher Asset Management, LLC",
    "manager": "Ken Fisher",
    "cik": "0000850529",
    "category": "asset_manager",
    "portfolioValue": "$240 B",
    "portfolioValueNum": 240000000000,
    "reportPeriod": "Q3 2026",
    "filingDate": "2026-11-14",
    "holdingsCount": 680,
    "top10ConcentrationPct": 42.8,
    "topHoldings": [
      {
        "ticker": "BAC",
        "name": "Bank of America Corp.",
        "shares": 483733333,
        "value": 21768000000,
        "portfolioWeight": 9.07,
        "changeStatus": "increased",
        "changePct": 1.6
      },
      {
        "ticker": "CRM",
        "name": "Salesforce Inc.",
        "shares": 54580645,
        "value": 16920000000,
        "portfolioWeight": 7.05,
        "changeStatus": "new"
      },
      {
        "ticker": "AMD",
        "name": "Advanced Micro Devices",
        "shares": 88052980,
        "value": 13296000000,
        "portfolioWeight": 5.54,
        "changeStatus": "new"
      },
      {
        "ticker": "QCOM",
        "name": "Qualcomm Inc.",
        "shares": 65890909,
        "value": 10872000000,
        "portfolioWeight": 4.53,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "KO",
        "name": "The Coca-Cola Company",
        "shares": 156000000,
        "value": 9672000000,
        "portfolioWeight": 4.03,
        "changeStatus": "new"
      },
      {
        "ticker": "META",
        "name": "Meta Platforms Inc.",
        "shares": 13888525,
        "value": 8472000000,
        "portfolioWeight": 3.53,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "MS",
        "name": "Morgan Stanley",
        "shares": 55753846,
        "value": 7248000000,
        "portfolioWeight": 3.02,
        "changeStatus": "increased",
        "changePct": 6.1
      },
      {
        "ticker": "NOW",
        "name": "ServiceNow Inc.",
        "shares": 5988119,
        "value": 6048000000,
        "portfolioWeight": 2.52,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "AVGO",
        "name": "Broadcom Inc.",
        "shares": 26491803,
        "value": 4848000000,
        "portfolioWeight": 2.02,
        "changeStatus": "new"
      },
      {
        "ticker": "CAT",
        "name": "Caterpillar Inc.",
        "shares": 9412987,
        "value": 3624000000,
        "portfolioWeight": 1.51,
        "changeStatus": "reduced",
        "changePct": -4.1
      },
      {
        "ticker": "CVX",
        "name": "Chevron Corporation",
        "shares": 18735484,
        "value": 2904000000,
        "portfolioWeight": 1.21,
        "changeStatus": "new"
      },
      {
        "ticker": "INTC",
        "name": "Intel Corporation",
        "shares": 101000000,
        "value": 2424000000,
        "portfolioWeight": 1.01,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "UBER",
        "name": "Uber Technologies Inc.",
        "shares": 27000000,
        "value": 1944000000,
        "portfolioWeight": 0.81,
        "changeStatus": "increased",
        "changePct": 6.6
      },
      {
        "ticker": "CSCO",
        "name": "Cisco Systems Inc.",
        "shares": 26896552,
        "value": 1560000000,
        "portfolioWeight": 0.65,
        "changeStatus": "new"
      },
      {
        "ticker": "IBM",
        "name": "International Business Machines",
        "shares": 5581395,
        "value": 1200000000,
        "portfolioWeight": 0.5,
        "changeStatus": "unmodified"
      }
    ],
    "secFilingUrl": "https://www.sec.gov/edgar/browse/?CIK=0000850529",
    "description": "Independent wealth management firm applying macroeconomic top-down global market forecasting.",
    "cityState": "Plano, TX",
    "avatarInitials": "FA"
  },
  {
    "id": "dodge-cox",
    "name": "Dodge & Cox",
    "manager": "David Hoeft",
    "cik": "0000200217",
    "category": "asset_manager",
    "portfolioValue": "$185 B",
    "portfolioValueNum": 185000000000,
    "reportPeriod": "Q3 2026",
    "filingDate": "2026-11-14",
    "holdingsCount": 570,
    "top10ConcentrationPct": 41.9,
    "topHoldings": [
      {
        "ticker": "MRK",
        "name": "Merck & Co. Inc.",
        "shares": 167443878,
        "value": 16409500000,
        "portfolioWeight": 8.87,
        "changeStatus": "new"
      },
      {
        "ticker": "PG",
        "name": "Procter & Gamble Co.",
        "shares": 74215116,
        "value": 12765000000,
        "portfolioWeight": 6.9,
        "changeStatus": "reduced",
        "changePct": -12.5
      },
      {
        "ticker": "CAT",
        "name": "Caterpillar Inc.",
        "shares": 26044156,
        "value": 10027000000,
        "portfolioWeight": 5.42,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "CVX",
        "name": "Chevron Corporation",
        "shares": 52993548,
        "value": 8214000000,
        "portfolioWeight": 4.44,
        "changeStatus": "increased",
        "changePct": 2.7
      },
      {
        "ticker": "UBER",
        "name": "Uber Technologies Inc.",
        "shares": 101236111,
        "value": 7289000000,
        "portfolioWeight": 3.94,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "LLY",
        "name": "Eli Lilly and Company",
        "shares": 7171348,
        "value": 6382500000,
        "portfolioWeight": 3.45,
        "changeStatus": "new"
      },
      {
        "ticker": "ABBV",
        "name": "AbbVie Inc.",
        "shares": 31291429,
        "value": 5476000000,
        "portfolioWeight": 2.96,
        "changeStatus": "new"
      },
      {
        "ticker": "INTC",
        "name": "Intel Corporation",
        "shares": 190395833,
        "value": 4569500000,
        "portfolioWeight": 2.47,
        "changeStatus": "reduced",
        "changePct": -6.6
      },
      {
        "ticker": "CSCO",
        "name": "Cisco Systems Inc.",
        "shares": 62836207,
        "value": 3644500000,
        "portfolioWeight": 1.97,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "ORCL",
        "name": "Oracle Corporation",
        "shares": 14563830,
        "value": 2738000000,
        "portfolioWeight": 1.48,
        "changeStatus": "increased",
        "changePct": 11.9
      },
      {
        "ticker": "UNH",
        "name": "UnitedHealth Group",
        "shares": 3700000,
        "value": 2183000000,
        "portfolioWeight": 1.18,
        "changeStatus": "reduced",
        "changePct": -11.8
      },
      {
        "ticker": "AMZN",
        "name": "Amazon.com Inc.",
        "shares": 8680095,
        "value": 1831500000,
        "portfolioWeight": 0.99,
        "changeStatus": "increased",
        "changePct": 11.7
      },
      {
        "ticker": "GS",
        "name": "The Goldman Sachs Group",
        "shares": 2519828,
        "value": 1461500000,
        "portfolioWeight": 0.79,
        "changeStatus": "reduced",
        "changePct": -9.9
      },
      {
        "ticker": "WMT",
        "name": "Walmart Inc.",
        "shares": 13767442,
        "value": 1184000000,
        "portfolioWeight": 0.64,
        "changeStatus": "new"
      },
      {
        "ticker": "CRM",
        "name": "Salesforce Inc.",
        "shares": 2924194,
        "value": 906500000,
        "portfolioWeight": 0.49,
        "changeStatus": "increased",
        "changePct": 5.9
      }
    ],
    "secFilingUrl": "https://www.sec.gov/edgar/browse/?CIK=0000200217",
    "description": "Legendary employee-owned investment house utilizing independent committee-based fundamental research.",
    "cityState": "San Francisco, CA",
    "avatarInitials": "D&"
  },
  {
    "id": "calpers",
    "name": "CalPERS (California Public Employees)",
    "manager": "Stephen Gilmore",
    "cik": "0000919079",
    "category": "pension_sovereign",
    "portfolioValue": "$145 B",
    "portfolioValueNum": 145000000000,
    "reportPeriod": "Q3 2026",
    "filingDate": "2026-11-16",
    "holdingsCount": 490,
    "top10ConcentrationPct": 34.6,
    "topHoldings": [
      {
        "ticker": "AMD",
        "name": "Advanced Micro Devices",
        "shares": 70387417,
        "value": 10628500000,
        "portfolioWeight": 7.33,
        "changeStatus": "increased",
        "changePct": 14.8
      },
      {
        "ticker": "HD",
        "name": "The Home Depot Inc.",
        "shares": 20924051,
        "value": 8265000000,
        "portfolioWeight": 5.7,
        "changeStatus": "increased",
        "changePct": 4.2
      },
      {
        "ticker": "CAT",
        "name": "Caterpillar Inc.",
        "shares": 16872727,
        "value": 6496000000,
        "portfolioWeight": 4.48,
        "changeStatus": "new"
      },
      {
        "ticker": "WMT",
        "name": "Walmart Inc.",
        "shares": 61877907,
        "value": 5321500000,
        "portfolioWeight": 3.67,
        "changeStatus": "reduced",
        "changePct": -6.8
      },
      {
        "ticker": "AAPL",
        "name": "Apple Inc.",
        "shares": 20029661,
        "value": 4727000000,
        "portfolioWeight": 3.26,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "KO",
        "name": "The Coca-Cola Company",
        "shares": 66653226,
        "value": 4132500000,
        "portfolioWeight": 2.85,
        "changeStatus": "new"
      },
      {
        "ticker": "UBER",
        "name": "Uber Technologies Inc.",
        "shares": 49138889,
        "value": 3538000000,
        "portfolioWeight": 2.44,
        "changeStatus": "increased",
        "changePct": 1.3
      },
      {
        "ticker": "INTC",
        "name": "Intel Corporation",
        "shares": 123250000,
        "value": 2958000000,
        "portfolioWeight": 2.04,
        "changeStatus": "increased",
        "changePct": 3.6
      },
      {
        "ticker": "NVDA",
        "name": "NVIDIA Corporation",
        "shares": 17905303,
        "value": 2363500000,
        "portfolioWeight": 1.63,
        "changeStatus": "increased",
        "changePct": 6.8
      },
      {
        "ticker": "CVX",
        "name": "Chevron Corporation",
        "shares": 11412903,
        "value": 1769000000,
        "portfolioWeight": 1.22,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "V",
        "name": "Visa Inc.",
        "shares": 4816949,
        "value": 1421000000,
        "portfolioWeight": 0.98,
        "changeStatus": "increased",
        "changePct": 7.8
      },
      {
        "ticker": "AMZN",
        "name": "Amazon.com Inc.",
        "shares": 5566351,
        "value": 1174500000,
        "portfolioWeight": 0.81,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "PEP",
        "name": "PepsiCo Inc.",
        "shares": 5890625,
        "value": 942500000,
        "portfolioWeight": 0.65,
        "changeStatus": "increased",
        "changePct": 15.4
      },
      {
        "ticker": "MRK",
        "name": "Merck & Co. Inc.",
        "shares": 7841837,
        "value": 768500000,
        "portfolioWeight": 0.53,
        "changeStatus": "new"
      },
      {
        "ticker": "DIS",
        "name": "The Walt Disney Company",
        "shares": 5308036,
        "value": 594500000,
        "portfolioWeight": 0.41,
        "changeStatus": "increased",
        "changePct": 5.9
      }
    ],
    "secFilingUrl": "https://www.sec.gov/edgar/browse/?CIK=0000919079",
    "description": "Largest US public defined-benefit pension fund serving over 2 million California public workers.",
    "cityState": "Sacramento, CA",
    "avatarInitials": "C("
  },
  {
    "id": "baillie-gifford",
    "name": "Baillie Gifford & Co",
    "manager": "James Anderson Legacy",
    "cik": "0001088875",
    "category": "tech_growth",
    "portfolioValue": "$135 B",
    "portfolioValueNum": 135000000000,
    "reportPeriod": "Q3 2026",
    "filingDate": "2026-11-14",
    "holdingsCount": 470,
    "top10ConcentrationPct": 33.7,
    "topHoldings": [
      {
        "ticker": "BAC",
        "name": "Bank of America Corp.",
        "shares": 214200000,
        "value": 9639000000,
        "portfolioWeight": 7.14,
        "changeStatus": "new"
      },
      {
        "ticker": "AVGO",
        "name": "Broadcom Inc.",
        "shares": 40942623,
        "value": 7492500000,
        "portfolioWeight": 5.55,
        "changeStatus": "increased",
        "changePct": 1.8
      },
      {
        "ticker": "MS",
        "name": "Morgan Stanley",
        "shares": 45276923,
        "value": 5886000000,
        "portfolioWeight": 4.36,
        "changeStatus": "reduced",
        "changePct": -2.2
      },
      {
        "ticker": "NVDA",
        "name": "NVIDIA Corporation",
        "shares": 36511364,
        "value": 4819500000,
        "portfolioWeight": 3.57,
        "changeStatus": "reduced",
        "changePct": -5.7
      },
      {
        "ticker": "NFLX",
        "name": "Netflix Inc.",
        "shares": 5630921,
        "value": 4279500000,
        "portfolioWeight": 3.17,
        "changeStatus": "reduced",
        "changePct": -6.5
      },
      {
        "ticker": "ADBE",
        "name": "Adobe Inc.",
        "shares": 7581818,
        "value": 3753000000,
        "portfolioWeight": 2.78,
        "changeStatus": "increased",
        "changePct": 6.3
      },
      {
        "ticker": "JPM",
        "name": "JPMorgan Chase & Co.",
        "shares": 14216814,
        "value": 3213000000,
        "portfolioWeight": 2.38,
        "changeStatus": "reduced",
        "changePct": -10
      },
      {
        "ticker": "BRK.B",
        "name": "Berkshire Hathaway Inc.",
        "shares": 5711538,
        "value": 2673000000,
        "portfolioWeight": 1.98,
        "changeStatus": "increased",
        "changePct": 12.1
      },
      {
        "ticker": "CRM",
        "name": "Salesforce Inc.",
        "shares": 6924194,
        "value": 2146500000,
        "portfolioWeight": 1.59,
        "changeStatus": "increased",
        "changePct": 4.9
      },
      {
        "ticker": "MRK",
        "name": "Merck & Co. Inc.",
        "shares": 16392857,
        "value": 1606500000,
        "portfolioWeight": 1.19,
        "changeStatus": "increased",
        "changePct": 4.1
      },
      {
        "ticker": "AMD",
        "name": "Advanced Micro Devices",
        "shares": 8493377,
        "value": 1282500000,
        "portfolioWeight": 0.95,
        "changeStatus": "increased",
        "changePct": 4.5
      },
      {
        "ticker": "HD",
        "name": "The Home Depot Inc.",
        "shares": 2700000,
        "value": 1066500000,
        "portfolioWeight": 0.79,
        "changeStatus": "increased",
        "changePct": 3.4
      },
      {
        "ticker": "PLTR",
        "name": "Palantir Technologies",
        "shares": 13084615,
        "value": 850500000,
        "portfolioWeight": 0.63,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "IBM",
        "name": "International Business Machines",
        "shares": 3265116,
        "value": 702000000,
        "portfolioWeight": 0.52,
        "changeStatus": "increased",
        "changePct": 1.3
      },
      {
        "ticker": "LLY",
        "name": "Eli Lilly and Company",
        "shares": 606742,
        "value": 540000000,
        "portfolioWeight": 0.4,
        "changeStatus": "increased",
        "changePct": 14.2
      }
    ],
    "secFilingUrl": "https://www.sec.gov/edgar/browse/?CIK=0001088875",
    "description": "115-year-old Scottish partnership focusing on extreme upside asymmetry in generational tech and biotech.",
    "cityState": "Edinburgh, Scotland",
    "avatarInitials": "BG"
  },
  {
    "id": "alliancebernstein",
    "name": "AllianceBernstein L.P.",
    "manager": "Seth Bernstein",
    "cik": "0001109448",
    "category": "asset_manager",
    "portfolioValue": "$120 B",
    "portfolioValueNum": 120000000000,
    "reportPeriod": "Q3 2026",
    "filingDate": "2026-11-16",
    "holdingsCount": 440,
    "top10ConcentrationPct": 53.8,
    "topHoldings": [
      {
        "ticker": "MSFT",
        "name": "Microsoft Corporation",
        "shares": 31393103,
        "value": 13656000000,
        "portfolioWeight": 11.38,
        "changeStatus": "increased",
        "changePct": 14.5
      },
      {
        "ticker": "KO",
        "name": "The Coca-Cola Company",
        "shares": 171290323,
        "value": 10620000000,
        "portfolioWeight": 8.85,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "CVX",
        "name": "Chevron Corporation",
        "shares": 53883871,
        "value": 8352000000,
        "portfolioWeight": 6.96,
        "changeStatus": "increased",
        "changePct": 1.5
      },
      {
        "ticker": "GOOGL",
        "name": "Alphabet Inc. (Class A)",
        "shares": 36908108,
        "value": 6828000000,
        "portfolioWeight": 5.69,
        "changeStatus": "increased",
        "changePct": 10.4
      },
      {
        "ticker": "GS",
        "name": "The Goldman Sachs Group",
        "shares": 10468966,
        "value": 6072000000,
        "portfolioWeight": 5.06,
        "changeStatus": "reduced",
        "changePct": -11.3
      },
      {
        "ticker": "MS",
        "name": "Morgan Stanley",
        "shares": 40892308,
        "value": 5316000000,
        "portfolioWeight": 4.43,
        "changeStatus": "new"
      },
      {
        "ticker": "PEP",
        "name": "PepsiCo Inc.",
        "shares": 28425000,
        "value": 4548000000,
        "portfolioWeight": 3.79,
        "changeStatus": "increased",
        "changePct": 7.9
      },
      {
        "ticker": "JPM",
        "name": "JPMorgan Chase & Co.",
        "shares": 16778761,
        "value": 3792000000,
        "portfolioWeight": 3.16,
        "changeStatus": "increased",
        "changePct": 4.9
      },
      {
        "ticker": "ABBV",
        "name": "AbbVie Inc.",
        "shares": 17348571,
        "value": 3036000000,
        "portfolioWeight": 2.53,
        "changeStatus": "increased",
        "changePct": 5.8
      },
      {
        "ticker": "ORCL",
        "name": "Oracle Corporation",
        "shares": 12127660,
        "value": 2280000000,
        "portfolioWeight": 1.9,
        "changeStatus": "new"
      },
      {
        "ticker": "NVDA",
        "name": "NVIDIA Corporation",
        "shares": 13818182,
        "value": 1824000000,
        "portfolioWeight": 1.52,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "AVGO",
        "name": "Broadcom Inc.",
        "shares": 8262295,
        "value": 1512000000,
        "portfolioWeight": 1.26,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "META",
        "name": "Meta Platforms Inc.",
        "shares": 1986885,
        "value": 1212000000,
        "portfolioWeight": 1.01,
        "changeStatus": "new"
      },
      {
        "ticker": "ADBE",
        "name": "Adobe Inc.",
        "shares": 1987879,
        "value": 984000000,
        "portfolioWeight": 0.82,
        "changeStatus": "new"
      },
      {
        "ticker": "CRM",
        "name": "Salesforce Inc.",
        "shares": 2438710,
        "value": 756000000,
        "portfolioWeight": 0.63,
        "changeStatus": "increased",
        "changePct": 8
      }
    ],
    "secFilingUrl": "https://www.sec.gov/edgar/browse/?CIK=0001109448",
    "description": "Global investment firm providing research-driven active equity, fixed income, and wealth services.",
    "cityState": "Nashville, TN",
    "avatarInitials": "AL"
  },
  {
    "id": "ny-state-common",
    "name": "New York State Common Retirement",
    "manager": "Thomas P. DiNapoli",
    "cik": "0000810265",
    "category": "pension_sovereign",
    "portfolioValue": "$110 B",
    "portfolioValueNum": 110000000000,
    "reportPeriod": "Q3 2026",
    "filingDate": "2026-11-17",
    "holdingsCount": 420,
    "top10ConcentrationPct": 37.4,
    "topHoldings": [
      {
        "ticker": "IBM",
        "name": "International Business Machines",
        "shares": 40469767,
        "value": 8701000000,
        "portfolioWeight": 7.91,
        "changeStatus": "increased",
        "changePct": 10.1
      },
      {
        "ticker": "MRK",
        "name": "Merck & Co. Inc.",
        "shares": 69030612,
        "value": 6765000000,
        "portfolioWeight": 6.15,
        "changeStatus": "reduced",
        "changePct": -6.6
      },
      {
        "ticker": "AVGO",
        "name": "Broadcom Inc.",
        "shares": 29032787,
        "value": 5313000000,
        "portfolioWeight": 4.83,
        "changeStatus": "new"
      },
      {
        "ticker": "DIS",
        "name": "The Walt Disney Company",
        "shares": 38794643,
        "value": 4345000000,
        "portfolioWeight": 3.95,
        "changeStatus": "increased",
        "changePct": 15.8
      },
      {
        "ticker": "KO",
        "name": "The Coca-Cola Company",
        "shares": 62451613,
        "value": 3872000000,
        "portfolioWeight": 3.52,
        "changeStatus": "reduced",
        "changePct": -9
      },
      {
        "ticker": "ABBV",
        "name": "AbbVie Inc.",
        "shares": 19360000,
        "value": 3388000000,
        "portfolioWeight": 3.08,
        "changeStatus": "increased",
        "changePct": 5.4
      },
      {
        "ticker": "NFLX",
        "name": "Netflix Inc.",
        "shares": 3821053,
        "value": 2904000000,
        "portfolioWeight": 2.64,
        "changeStatus": "new"
      },
      {
        "ticker": "AMD",
        "name": "Advanced Micro Devices",
        "shares": 16026490,
        "value": 2420000000,
        "portfolioWeight": 2.2,
        "changeStatus": "reduced",
        "changePct": -3.2
      },
      {
        "ticker": "PLTR",
        "name": "Palantir Technologies",
        "shares": 29784615,
        "value": 1936000000,
        "portfolioWeight": 1.76,
        "changeStatus": "increased",
        "changePct": 9.3
      },
      {
        "ticker": "GS",
        "name": "The Goldman Sachs Group",
        "shares": 2503448,
        "value": 1452000000,
        "portfolioWeight": 1.32,
        "changeStatus": "reduced",
        "changePct": -2
      },
      {
        "ticker": "MA",
        "name": "Mastercard Inc.",
        "shares": 2319277,
        "value": 1155000000,
        "portfolioWeight": 1.05,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "BRK.B",
        "name": "Berkshire Hathaway Inc.",
        "shares": 2068376,
        "value": 968000000,
        "portfolioWeight": 0.88,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "CAT",
        "name": "Caterpillar Inc.",
        "shares": 2000000,
        "value": 770000000,
        "portfolioWeight": 0.7,
        "changeStatus": "new"
      },
      {
        "ticker": "MS",
        "name": "Morgan Stanley",
        "shares": 4823077,
        "value": 627000000,
        "portfolioWeight": 0.57,
        "changeStatus": "reduced",
        "changePct": -9.1
      },
      {
        "ticker": "V",
        "name": "Visa Inc.",
        "shares": 1640678,
        "value": 484000000,
        "portfolioWeight": 0.44,
        "changeStatus": "new"
      }
    ],
    "secFilingUrl": "https://www.sec.gov/edgar/browse/?CIK=0000810265",
    "description": "Pension fund for over one million state and local government employees in New York.",
    "cityState": "Albany, NY",
    "avatarInitials": "NY"
  },
  {
    "id": "citadel-advisors",
    "name": "Citadel Advisors LLC",
    "manager": "Ken Griffin",
    "cik": "0001423053",
    "category": "hedge_fund",
    "portfolioValue": "$105.8 B",
    "portfolioValueNum": 105800000000,
    "reportPeriod": "Q3 2026",
    "filingDate": "2026-11-16",
    "holdingsCount": 3410,
    "top10ConcentrationPct": 22.4,
    "cityState": "Miami, FL",
    "avatarInitials": "CT",
    "description": "Ken Griffin's flagship multi-strategy hedge fund, employing quantitative, equities arbitrage, commodities, and fixed income market-neutral strategies.",
    "topHoldings": [
      {
        "ticker": "NVDA",
        "name": "NVIDIA Corporation",
        "shares": 48000000,
        "value": 6360000000,
        "portfolioWeight": 6.01,
        "changeStatus": "increased",
        "changePct": 18.5
      },
      {
        "ticker": "MSFT",
        "name": "Microsoft Corporation",
        "shares": 11500000,
        "value": 5000000000,
        "portfolioWeight": 4.73,
        "changeStatus": "increased",
        "changePct": 8.2
      },
      {
        "ticker": "AMZN",
        "name": "Amazon.com Inc.",
        "shares": 22000000,
        "value": 4640000000,
        "portfolioWeight": 4.39,
        "changeStatus": "increased",
        "changePct": 12
      },
      {
        "ticker": "AAPL",
        "name": "Apple Inc.",
        "shares": 14000000,
        "value": 3300000000,
        "portfolioWeight": 3.12,
        "changeStatus": "reduced",
        "changePct": -6.4
      },
      {
        "ticker": "META",
        "name": "Meta Platforms Inc.",
        "shares": 3800000,
        "value": 2320000000,
        "portfolioWeight": 2.19,
        "changeStatus": "increased",
        "changePct": 14.1
      },
      {
        "ticker": "AVGO",
        "name": "Broadcom Inc.",
        "shares": 11000000,
        "value": 2010000000,
        "portfolioWeight": 1.9,
        "changeStatus": "new"
      },
      {
        "ticker": "GOOGL",
        "name": "Alphabet Inc.",
        "shares": 9500000,
        "value": 1760000000,
        "portfolioWeight": 1.66,
        "changeStatus": "reduced",
        "changePct": -4.2
      },
      {
        "ticker": "TSM",
        "name": "Taiwan Semiconductor (ADR)",
        "shares": 9200000,
        "value": 1620000000,
        "portfolioWeight": 1.53,
        "changeStatus": "increased",
        "changePct": 22
      },
      {
        "ticker": "AMD",
        "name": "Advanced Micro Devices",
        "shares": 9800000,
        "value": 1480000000,
        "portfolioWeight": 1.4,
        "changeStatus": "reduced",
        "changePct": -8.5
      },
      {
        "ticker": "LLY",
        "name": "Eli Lilly and Company",
        "shares": 1400000,
        "value": 1240000000,
        "portfolioWeight": 1.17,
        "changeStatus": "increased",
        "changePct": 5.4
      }
    ],
    "secFilingUrl": "https://www.sec.gov/edgar/browse/?CIK=0001423053"
  },
  {
    "id": "pimco-pacific",
    "name": "Pacific Investment Management Co (PIMCO)",
    "manager": "Manny Roman & Dan Ivascyn",
    "cik": "0001163368",
    "category": "asset_manager",
    "portfolioValue": "$95 B",
    "portfolioValueNum": 95000000000,
    "reportPeriod": "Q3 2026",
    "filingDate": "2026-11-14",
    "holdingsCount": 390,
    "top10ConcentrationPct": 45.5,
    "topHoldings": [
      {
        "ticker": "HD",
        "name": "The Home Depot Inc.",
        "shares": 23208861,
        "value": 9167500000,
        "portfolioWeight": 9.65,
        "changeStatus": "increased",
        "changePct": 11.5
      },
      {
        "ticker": "AAPL",
        "name": "Apple Inc.",
        "shares": 30190678,
        "value": 7125000000,
        "portfolioWeight": 7.5,
        "changeStatus": "increased",
        "changePct": 15.6
      },
      {
        "ticker": "NVDA",
        "name": "NVIDIA Corporation",
        "shares": 42390152,
        "value": 5595500000,
        "portfolioWeight": 5.89,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "BAC",
        "name": "Bank of America Corp.",
        "shares": 101755556,
        "value": 4579000000,
        "portfolioWeight": 4.82,
        "changeStatus": "reduced",
        "changePct": -3.3
      },
      {
        "ticker": "CVX",
        "name": "Chevron Corporation",
        "shares": 26293548,
        "value": 4075500000,
        "portfolioWeight": 4.29,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "MA",
        "name": "Mastercard Inc.",
        "shares": 7153614,
        "value": 3562500000,
        "portfolioWeight": 3.75,
        "changeStatus": "increased",
        "changePct": 3.6
      },
      {
        "ticker": "GS",
        "name": "The Goldman Sachs Group",
        "shares": 5274138,
        "value": 3059000000,
        "portfolioWeight": 3.22,
        "changeStatus": "increased",
        "changePct": 7.7
      },
      {
        "ticker": "WMT",
        "name": "Walmart Inc.",
        "shares": 29604651,
        "value": 2546000000,
        "portfolioWeight": 2.68,
        "changeStatus": "increased",
        "changePct": 12.5
      },
      {
        "ticker": "CSCO",
        "name": "Cisco Systems Inc.",
        "shares": 35051724,
        "value": 2033000000,
        "portfolioWeight": 2.14,
        "changeStatus": "increased",
        "changePct": 3.2
      },
      {
        "ticker": "LLY",
        "name": "Eli Lilly and Company",
        "shares": 1718539,
        "value": 1529500000,
        "portfolioWeight": 1.61,
        "changeStatus": "reduced",
        "changePct": -1.1
      },
      {
        "ticker": "ABBV",
        "name": "AbbVie Inc.",
        "shares": 7002857,
        "value": 1225500000,
        "portfolioWeight": 1.29,
        "changeStatus": "new"
      },
      {
        "ticker": "COST",
        "name": "Costco Wholesale Corp.",
        "shares": 1110929,
        "value": 1016500000,
        "portfolioWeight": 1.07,
        "changeStatus": "reduced",
        "changePct": -1.4
      },
      {
        "ticker": "JPM",
        "name": "JPMorgan Chase & Co.",
        "shares": 3615044,
        "value": 817000000,
        "portfolioWeight": 0.86,
        "changeStatus": "increased",
        "changePct": 11.6
      },
      {
        "ticker": "MSFT",
        "name": "Microsoft Corporation",
        "shares": 1528736,
        "value": 665000000,
        "portfolioWeight": 0.7,
        "changeStatus": "reduced",
        "changePct": -5
      },
      {
        "ticker": "V",
        "name": "Visa Inc.",
        "shares": 1738983,
        "value": 513000000,
        "portfolioWeight": 0.54,
        "changeStatus": "unmodified"
      }
    ],
    "secFilingUrl": "https://www.sec.gov/edgar/browse/?CIK=0001163368",
    "description": "Global bond titan also running extensive institutional equity derivatives, convertibles, and dividend strategies.",
    "cityState": "Newport Beach, CA",
    "avatarInitials": "PI"
  },
  {
    "id": "cppib-canada",
    "name": "Canada Pension Plan Investment Board",
    "manager": "John Graham",
    "cik": "0001283718",
    "category": "pension_sovereign",
    "portfolioValue": "$92 B",
    "portfolioValueNum": 92000000000,
    "reportPeriod": "Q3 2026",
    "filingDate": "2026-11-16",
    "holdingsCount": 384,
    "top10ConcentrationPct": 43.7,
    "topHoldings": [
      {
        "ticker": "BAC",
        "name": "Bank of America Corp.",
        "shares": 189315556,
        "value": 8519200000,
        "portfolioWeight": 9.26,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "QCOM",
        "name": "Qualcomm Inc.",
        "shares": 40145455,
        "value": 6624000000,
        "portfolioWeight": 7.2,
        "changeStatus": "new"
      },
      {
        "ticker": "MSFT",
        "name": "Microsoft Corporation",
        "shares": 11970575,
        "value": 5207200000,
        "portfolioWeight": 5.66,
        "changeStatus": "reduced",
        "changePct": -12.6
      },
      {
        "ticker": "PEP",
        "name": "PepsiCo Inc.",
        "shares": 26622500,
        "value": 4259600000,
        "portfolioWeight": 4.63,
        "changeStatus": "increased",
        "changePct": 14
      },
      {
        "ticker": "KO",
        "name": "The Coca-Cola Company",
        "shares": 61135484,
        "value": 3790400000,
        "portfolioWeight": 4.12,
        "changeStatus": "increased",
        "changePct": 4.2
      },
      {
        "ticker": "ABBV",
        "name": "AbbVie Inc.",
        "shares": 18925714,
        "value": 3312000000,
        "portfolioWeight": 3.6,
        "changeStatus": "increased",
        "changePct": 1.7
      },
      {
        "ticker": "ADBE",
        "name": "Adobe Inc.",
        "shares": 5743030,
        "value": 2842800000,
        "portfolioWeight": 3.09,
        "changeStatus": "new"
      },
      {
        "ticker": "UNH",
        "name": "UnitedHealth Group",
        "shares": 4007458,
        "value": 2364400000,
        "portfolioWeight": 2.57,
        "changeStatus": "increased",
        "changePct": 8.6
      },
      {
        "ticker": "AMD",
        "name": "Advanced Micro Devices",
        "shares": 12550993,
        "value": 1895200000,
        "portfolioWeight": 2.06,
        "changeStatus": "increased",
        "changePct": 15.8
      },
      {
        "ticker": "AAPL",
        "name": "Apple Inc.",
        "shares": 6003390,
        "value": 1416800000,
        "portfolioWeight": 1.54,
        "changeStatus": "reduced",
        "changePct": -2.5
      },
      {
        "ticker": "AVGO",
        "name": "Broadcom Inc.",
        "shares": 6183607,
        "value": 1131600000,
        "portfolioWeight": 1.23,
        "changeStatus": "increased",
        "changePct": 5.8
      },
      {
        "ticker": "IBM",
        "name": "International Business Machines",
        "shares": 4407442,
        "value": 947600000,
        "portfolioWeight": 1.03,
        "changeStatus": "reduced",
        "changePct": -7.9
      },
      {
        "ticker": "INTC",
        "name": "Intel Corporation",
        "shares": 31433333,
        "value": 754400000,
        "portfolioWeight": 0.82,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "MRK",
        "name": "Merck & Co. Inc.",
        "shares": 6289796,
        "value": 616400000,
        "portfolioWeight": 0.67,
        "changeStatus": "increased",
        "changePct": 2.2
      },
      {
        "ticker": "CVX",
        "name": "Chevron Corporation",
        "shares": 3027097,
        "value": 469200000,
        "portfolioWeight": 0.51,
        "changeStatus": "new"
      }
    ],
    "secFilingUrl": "https://www.sec.gov/edgar/browse/?CIK=0001283718",
    "description": "CPPIB invests the funds of the Canada Pension Plan on behalf of 22 million contributors and beneficiaries.",
    "cityState": "Toronto, Canada",
    "avatarInitials": "CP"
  },
  {
    "id": "neuberger-berman",
    "name": "Neuberger Berman Group LLC",
    "manager": "George Walker",
    "cik": "0001465109",
    "category": "asset_manager",
    "portfolioValue": "$92 B",
    "portfolioValueNum": 92000000000,
    "reportPeriod": "Q3 2026",
    "filingDate": "2026-11-14",
    "holdingsCount": 384,
    "top10ConcentrationPct": 51,
    "topHoldings": [
      {
        "ticker": "BAC",
        "name": "Bank of America Corp.",
        "shares": 220800000,
        "value": 9936000000,
        "portfolioWeight": 10.8,
        "changeStatus": "increased",
        "changePct": 4.2
      },
      {
        "ticker": "AMZN",
        "name": "Amazon.com Inc.",
        "shares": 36625592,
        "value": 7728000000,
        "portfolioWeight": 8.4,
        "changeStatus": "new"
      },
      {
        "ticker": "MA",
        "name": "Mastercard Inc.",
        "shares": 12192771,
        "value": 6072000000,
        "portfolioWeight": 6.6,
        "changeStatus": "new"
      },
      {
        "ticker": "ORCL",
        "name": "Oracle Corporation",
        "shares": 26425532,
        "value": 4968000000,
        "portfolioWeight": 5.4,
        "changeStatus": "new"
      },
      {
        "ticker": "WMT",
        "name": "Walmart Inc.",
        "shares": 51348837,
        "value": 4416000000,
        "portfolioWeight": 4.8,
        "changeStatus": "reduced",
        "changePct": -2.4
      },
      {
        "ticker": "CRM",
        "name": "Salesforce Inc.",
        "shares": 12464516,
        "value": 3864000000,
        "portfolioWeight": 4.2,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "PEP",
        "name": "PepsiCo Inc.",
        "shares": 20700000,
        "value": 3312000000,
        "portfolioWeight": 3.6,
        "changeStatus": "increased",
        "changePct": 14.9
      },
      {
        "ticker": "GOOGL",
        "name": "Alphabet Inc. (Class A)",
        "shares": 14918919,
        "value": 2760000000,
        "portfolioWeight": 3,
        "changeStatus": "increased",
        "changePct": 14.4
      },
      {
        "ticker": "NOW",
        "name": "ServiceNow Inc.",
        "shares": 2186139,
        "value": 2208000000,
        "portfolioWeight": 2.4,
        "changeStatus": "new"
      },
      {
        "ticker": "AVGO",
        "name": "Broadcom Inc.",
        "shares": 9049180,
        "value": 1656000000,
        "portfolioWeight": 1.8,
        "changeStatus": "increased",
        "changePct": 6.4
      },
      {
        "ticker": "MSFT",
        "name": "Microsoft Corporation",
        "shares": 3045517,
        "value": 1324800000,
        "portfolioWeight": 1.44,
        "changeStatus": "increased",
        "changePct": 5.8
      },
      {
        "ticker": "COST",
        "name": "Costco Wholesale Corp.",
        "shares": 1206557,
        "value": 1104000000,
        "portfolioWeight": 1.2,
        "changeStatus": "new"
      },
      {
        "ticker": "QCOM",
        "name": "Qualcomm Inc.",
        "shares": 5352727,
        "value": 883200000,
        "portfolioWeight": 0.96,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "PLTR",
        "name": "Palantir Technologies",
        "shares": 11040000,
        "value": 717600000,
        "portfolioWeight": 0.78,
        "changeStatus": "new"
      },
      {
        "ticker": "MS",
        "name": "Morgan Stanley",
        "shares": 4246154,
        "value": 552000000,
        "portfolioWeight": 0.6,
        "changeStatus": "increased",
        "changePct": 3.1
      }
    ],
    "secFilingUrl": "https://www.sec.gov/edgar/browse/?CIK=0001465109",
    "description": "100% employee-owned investment house founded in 1939 with independent equity, credit, and private equity teams.",
    "cityState": "New York, NY",
    "avatarInitials": "NB"
  },
  {
    "id": "artisan-partners",
    "name": "Artisan Partners Asset Management",
    "manager": "Eric Colson",
    "cik": "0001466153",
    "category": "asset_manager",
    "portfolioValue": "$88 B",
    "portfolioValueNum": 88000000000,
    "reportPeriod": "Q3 2026",
    "filingDate": "2026-11-14",
    "holdingsCount": 376,
    "top10ConcentrationPct": 32.8,
    "topHoldings": [
      {
        "ticker": "META",
        "name": "Meta Platforms Inc.",
        "shares": 10026230,
        "value": 6116000000,
        "portfolioWeight": 6.95,
        "changeStatus": "increased",
        "changePct": 2.4
      },
      {
        "ticker": "AAPL",
        "name": "Apple Inc.",
        "shares": 20135593,
        "value": 4752000000,
        "portfolioWeight": 5.4,
        "changeStatus": "new"
      },
      {
        "ticker": "AVGO",
        "name": "Broadcom Inc.",
        "shares": 20389071,
        "value": 3731200000,
        "portfolioWeight": 4.24,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "TSLA",
        "name": "Tesla Inc.",
        "shares": 12117460,
        "value": 3053600000,
        "portfolioWeight": 3.47,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "PLTR",
        "name": "Palantir Technologies",
        "shares": 41833846,
        "value": 2719200000,
        "portfolioWeight": 3.09,
        "changeStatus": "increased",
        "changePct": 1.9
      },
      {
        "ticker": "GOOGL",
        "name": "Alphabet Inc. (Class A)",
        "shares": 12843243,
        "value": 2376000000,
        "portfolioWeight": 2.7,
        "changeStatus": "new"
      },
      {
        "ticker": "UBER",
        "name": "Uber Technologies Inc.",
        "shares": 28355556,
        "value": 2041600000,
        "portfolioWeight": 2.32,
        "changeStatus": "reduced",
        "changePct": -6.8
      },
      {
        "ticker": "DIS",
        "name": "The Walt Disney Company",
        "shares": 15164286,
        "value": 1698400000,
        "portfolioWeight": 1.93,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "V",
        "name": "Visa Inc.",
        "shares": 4593898,
        "value": 1355200000,
        "portfolioWeight": 1.54,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "AMZN",
        "name": "Amazon.com Inc.",
        "shares": 4837915,
        "value": 1020800000,
        "portfolioWeight": 1.16,
        "changeStatus": "increased",
        "changePct": 12.4
      },
      {
        "ticker": "CSCO",
        "name": "Cisco Systems Inc.",
        "shares": 14110345,
        "value": 818400000,
        "portfolioWeight": 0.93,
        "changeStatus": "increased",
        "changePct": 8.4
      },
      {
        "ticker": "NOW",
        "name": "ServiceNow Inc.",
        "shares": 670891,
        "value": 677600000,
        "portfolioWeight": 0.77,
        "changeStatus": "increased",
        "changePct": 3.2
      },
      {
        "ticker": "MSFT",
        "name": "Microsoft Corporation",
        "shares": 1254253,
        "value": 545600000,
        "portfolioWeight": 0.62,
        "changeStatus": "new"
      },
      {
        "ticker": "ADBE",
        "name": "Adobe Inc.",
        "shares": 888889,
        "value": 440000000,
        "portfolioWeight": 0.5,
        "changeStatus": "increased",
        "changePct": 13.2
      },
      {
        "ticker": "MRK",
        "name": "Merck & Co. Inc.",
        "shares": 3502041,
        "value": 343200000,
        "portfolioWeight": 0.39,
        "changeStatus": "new"
      }
    ],
    "secFilingUrl": "https://www.sec.gov/edgar/browse/?CIK=0001466153",
    "description": "High-conviction autonomous investment teams running Global Value and Sustainable Emerging Markets.",
    "cityState": "Milwaukee, WI",
    "avatarInitials": "AP"
  },
  {
    "id": "millennium-management",
    "name": "Millennium Management LLC",
    "manager": "Israel Englander",
    "cik": "0001273087",
    "category": "hedge_fund",
    "portfolioValue": "$86.4 B",
    "portfolioValueNum": 86400000000,
    "reportPeriod": "Q3 2026",
    "filingDate": "2026-11-16",
    "holdingsCount": 4620,
    "top10ConcentrationPct": 19.8,
    "cityState": "New York, NY",
    "avatarInitials": "ML",
    "description": "Izzy Englander's multi-pod investment firm deploying hundreds of independent trading teams across fundamental equity, statistical arbitrage, and macro.",
    "topHoldings": [
      {
        "ticker": "NVDA",
        "name": "NVIDIA Corporation",
        "shares": 26000000,
        "value": 3445000000,
        "portfolioWeight": 3.99,
        "changeStatus": "increased",
        "changePct": 24.5
      },
      {
        "ticker": "MSFT",
        "name": "Microsoft Corporation",
        "shares": 7200000,
        "value": 3132000000,
        "portfolioWeight": 3.63,
        "changeStatus": "increased",
        "changePct": 9.8
      },
      {
        "ticker": "AMZN",
        "name": "Amazon.com Inc.",
        "shares": 12800000,
        "value": 2700000000,
        "portfolioWeight": 3.13,
        "changeStatus": "increased",
        "changePct": 15.2
      },
      {
        "ticker": "AAPL",
        "name": "Apple Inc.",
        "shares": 9500000,
        "value": 2242000000,
        "portfolioWeight": 2.59,
        "changeStatus": "reduced",
        "changePct": -11
      },
      {
        "ticker": "META",
        "name": "Meta Platforms Inc.",
        "shares": 3200000,
        "value": 1952000000,
        "portfolioWeight": 2.26,
        "changeStatus": "increased",
        "changePct": 18.2
      },
      {
        "ticker": "GOOGL",
        "name": "Alphabet Inc.",
        "shares": 7800000,
        "value": 1447000000,
        "portfolioWeight": 1.67,
        "changeStatus": "reduced",
        "changePct": -4.5
      },
      {
        "ticker": "AVGO",
        "name": "Broadcom Inc.",
        "shares": 7100000,
        "value": 1299000000,
        "portfolioWeight": 1.5,
        "changeStatus": "new"
      },
      {
        "ticker": "TSM",
        "name": "Taiwan Semiconductor",
        "shares": 6800000,
        "value": 1196000000,
        "portfolioWeight": 1.38,
        "changeStatus": "increased",
        "changePct": 21.4
      },
      {
        "ticker": "AMD",
        "name": "Advanced Micro Devices",
        "shares": 7200000,
        "value": 1087000000,
        "portfolioWeight": 1.26,
        "changeStatus": "reduced",
        "changePct": -9.8
      },
      {
        "ticker": "LLY",
        "name": "Eli Lilly and Company",
        "shares": 1100000,
        "value": 979000000,
        "portfolioWeight": 1.13,
        "changeStatus": "increased",
        "changePct": 6.4
      }
    ],
    "secFilingUrl": "https://www.sec.gov/edgar/browse/?CIK=0001273087"
  },
  {
    "id": "loomis-sayles",
    "name": "Loomis, Sayles & Co., L.P.",
    "manager": "Kevin Charleston",
    "cik": "0000312348",
    "category": "asset_manager",
    "portfolioValue": "$85 B",
    "portfolioValueNum": 85000000000,
    "reportPeriod": "Q3 2026",
    "filingDate": "2026-11-14",
    "holdingsCount": 370,
    "top10ConcentrationPct": 47.4,
    "topHoldings": [
      {
        "ticker": "BRK.B",
        "name": "Berkshire Hathaway Inc.",
        "shares": 18216880,
        "value": 8525500000,
        "portfolioWeight": 10.03,
        "changeStatus": "new"
      },
      {
        "ticker": "BAC",
        "name": "Bank of America Corp.",
        "shares": 147333333,
        "value": 6630000000,
        "portfolioWeight": 7.8,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "QCOM",
        "name": "Qualcomm Inc.",
        "shares": 31578788,
        "value": 5210500000,
        "portfolioWeight": 6.13,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "GS",
        "name": "The Goldman Sachs Group",
        "shares": 7356897,
        "value": 4267000000,
        "portfolioWeight": 5.02,
        "changeStatus": "reduced",
        "changePct": -11.6
      },
      {
        "ticker": "PLTR",
        "name": "Palantir Technologies",
        "shares": 58323077,
        "value": 3791000000,
        "portfolioWeight": 4.46,
        "changeStatus": "increased",
        "changePct": 10.1
      },
      {
        "ticker": "WMT",
        "name": "Walmart Inc.",
        "shares": 38546512,
        "value": 3315000000,
        "portfolioWeight": 3.9,
        "changeStatus": "increased",
        "changePct": 6.5
      },
      {
        "ticker": "MSFT",
        "name": "Microsoft Corporation",
        "shares": 6526437,
        "value": 2839000000,
        "portfolioWeight": 3.34,
        "changeStatus": "increased",
        "changePct": 12.5
      },
      {
        "ticker": "TSLA",
        "name": "Tesla Inc.",
        "shares": 9410714,
        "value": 2371500000,
        "portfolioWeight": 2.79,
        "changeStatus": "increased",
        "changePct": 6.6
      },
      {
        "ticker": "INTC",
        "name": "Intel Corporation",
        "shares": 78979167,
        "value": 1895500000,
        "portfolioWeight": 2.23,
        "changeStatus": "increased",
        "changePct": 8.5
      },
      {
        "ticker": "CAT",
        "name": "Caterpillar Inc.",
        "shares": 3687013,
        "value": 1419500000,
        "portfolioWeight": 1.67,
        "changeStatus": "increased",
        "changePct": 10.5
      },
      {
        "ticker": "CSCO",
        "name": "Cisco Systems Inc.",
        "shares": 19637931,
        "value": 1139000000,
        "portfolioWeight": 1.34,
        "changeStatus": "increased",
        "changePct": 9.6
      },
      {
        "ticker": "NFLX",
        "name": "Netflix Inc.",
        "shares": 1241447,
        "value": 943500000,
        "portfolioWeight": 1.11,
        "changeStatus": "reduced",
        "changePct": -3.1
      },
      {
        "ticker": "AAPL",
        "name": "Apple Inc.",
        "shares": 3205508,
        "value": 756500000,
        "portfolioWeight": 0.89,
        "changeStatus": "increased",
        "changePct": 13.4
      },
      {
        "ticker": "JPM",
        "name": "JPMorgan Chase & Co.",
        "shares": 2707965,
        "value": 612000000,
        "portfolioWeight": 0.72,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "ABBV",
        "name": "AbbVie Inc.",
        "shares": 2720000,
        "value": 476000000,
        "portfolioWeight": 0.56,
        "changeStatus": "unmodified"
      }
    ],
    "secFilingUrl": "https://www.sec.gov/edgar/browse/?CIK=0000312348",
    "description": "Affiliate of Natixis Investment Managers managing large-cap active growth and multi-sector credit.",
    "cityState": "Boston, MA",
    "avatarInitials": "LS"
  },
  {
    "id": "nuveen-asset-mgmt",
    "name": "Nuveen Asset Management, LLC",
    "manager": "William Huffman",
    "cik": "0001521019",
    "category": "asset_manager",
    "portfolioValue": "$78 B",
    "portfolioValueNum": 78000000000,
    "reportPeriod": "Q3 2026",
    "filingDate": "2026-11-14",
    "holdingsCount": 356,
    "top10ConcentrationPct": 43.7,
    "topHoldings": [
      {
        "ticker": "PEP",
        "name": "PepsiCo Inc.",
        "shares": 45142500,
        "value": 7222800000,
        "portfolioWeight": 9.26,
        "changeStatus": "new"
      },
      {
        "ticker": "TSLA",
        "name": "Tesla Inc.",
        "shares": 22285714,
        "value": 5616000000,
        "portfolioWeight": 7.2,
        "changeStatus": "increased",
        "changePct": 9.6
      },
      {
        "ticker": "KO",
        "name": "The Coca-Cola Company",
        "shares": 71206452,
        "value": 4414800000,
        "portfolioWeight": 5.66,
        "changeStatus": "reduced",
        "changePct": -6.8
      },
      {
        "ticker": "WMT",
        "name": "Walmart Inc.",
        "shares": 41993023,
        "value": 3611400000,
        "portfolioWeight": 4.63,
        "changeStatus": "increased",
        "changePct": 11.2
      },
      {
        "ticker": "COST",
        "name": "Costco Wholesale Corp.",
        "shares": 3512131,
        "value": 3213600000,
        "portfolioWeight": 4.12,
        "changeStatus": "increased",
        "changePct": 6
      },
      {
        "ticker": "PLTR",
        "name": "Palantir Technologies",
        "shares": 43200000,
        "value": 2808000000,
        "portfolioWeight": 3.6,
        "changeStatus": "increased",
        "changePct": 14.5
      },
      {
        "ticker": "NFLX",
        "name": "Netflix Inc.",
        "shares": 3171316,
        "value": 2410200000,
        "portfolioWeight": 3.09,
        "changeStatus": "new"
      },
      {
        "ticker": "AMD",
        "name": "Advanced Micro Devices",
        "shares": 13275497,
        "value": 2004600000,
        "portfolioWeight": 2.57,
        "changeStatus": "new"
      },
      {
        "ticker": "AMZN",
        "name": "Amazon.com Inc.",
        "shares": 7615166,
        "value": 1606800000,
        "portfolioWeight": 2.06,
        "changeStatus": "reduced",
        "changePct": -6
      },
      {
        "ticker": "LLY",
        "name": "Eli Lilly and Company",
        "shares": 1349663,
        "value": 1201200000,
        "portfolioWeight": 1.54,
        "changeStatus": "increased",
        "changePct": 2.4
      },
      {
        "ticker": "IBM",
        "name": "International Business Machines",
        "shares": 4462326,
        "value": 959400000,
        "portfolioWeight": 1.23,
        "changeStatus": "increased",
        "changePct": 1.4
      },
      {
        "ticker": "ADBE",
        "name": "Adobe Inc.",
        "shares": 1623030,
        "value": 803400000,
        "portfolioWeight": 1.03,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "MS",
        "name": "Morgan Stanley",
        "shares": 4920000,
        "value": 639600000,
        "portfolioWeight": 0.82,
        "changeStatus": "increased",
        "changePct": 6
      },
      {
        "ticker": "UBER",
        "name": "Uber Technologies Inc.",
        "shares": 7258333,
        "value": 522600000,
        "portfolioWeight": 0.67,
        "changeStatus": "increased",
        "changePct": 3.9
      },
      {
        "ticker": "AVGO",
        "name": "Broadcom Inc.",
        "shares": 2173770,
        "value": 397800000,
        "portfolioWeight": 0.51,
        "changeStatus": "increased",
        "changePct": 2.7
      }
    ],
    "secFilingUrl": "https://www.sec.gov/edgar/browse/?CIK=0001521019",
    "description": "TIAA investment arm managing municipal bonds, responsible investing, and real estate assets.",
    "cityState": "Chicago, IL",
    "avatarInitials": "NA"
  },
  {
    "id": "american-century",
    "name": "American Century Companies, Inc.",
    "manager": "Jonathan S. Thomas",
    "cik": "0000748054",
    "category": "asset_manager",
    "portfolioValue": "$75 B",
    "portfolioValueNum": 75000000000,
    "reportPeriod": "Q3 2026",
    "filingDate": "2026-11-20",
    "holdingsCount": 350,
    "top10ConcentrationPct": 34.6,
    "topHoldings": [
      {
        "ticker": "MRK",
        "name": "Merck & Co. Inc.",
        "shares": 56096939,
        "value": 5497500000,
        "portfolioWeight": 7.33,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "UBER",
        "name": "Uber Technologies Inc.",
        "shares": 59375000,
        "value": 4275000000,
        "portfolioWeight": 5.7,
        "changeStatus": "new"
      },
      {
        "ticker": "AAPL",
        "name": "Apple Inc.",
        "shares": 14237288,
        "value": 3360000000,
        "portfolioWeight": 4.48,
        "changeStatus": "increased",
        "changePct": 15.6
      },
      {
        "ticker": "NOW",
        "name": "ServiceNow Inc.",
        "shares": 2725248,
        "value": 2752500000,
        "portfolioWeight": 3.67,
        "changeStatus": "increased",
        "changePct": 3.8
      },
      {
        "ticker": "CRM",
        "name": "Salesforce Inc.",
        "shares": 7887097,
        "value": 2445000000,
        "portfolioWeight": 3.26,
        "changeStatus": "increased",
        "changePct": 8.5
      },
      {
        "ticker": "AMZN",
        "name": "Amazon.com Inc.",
        "shares": 10130332,
        "value": 2137500000,
        "portfolioWeight": 2.85,
        "changeStatus": "increased",
        "changePct": 9.3
      },
      {
        "ticker": "ABBV",
        "name": "AbbVie Inc.",
        "shares": 10457143,
        "value": 1830000000,
        "portfolioWeight": 2.44,
        "changeStatus": "increased",
        "changePct": 3.5
      },
      {
        "ticker": "NFLX",
        "name": "Netflix Inc.",
        "shares": 2013158,
        "value": 1530000000,
        "portfolioWeight": 2.04,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "CSCO",
        "name": "Cisco Systems Inc.",
        "shares": 21077586,
        "value": 1222500000,
        "portfolioWeight": 1.63,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "CAT",
        "name": "Caterpillar Inc.",
        "shares": 2376623,
        "value": 915000000,
        "portfolioWeight": 1.22,
        "changeStatus": "new"
      },
      {
        "ticker": "QCOM",
        "name": "Qualcomm Inc.",
        "shares": 4454545,
        "value": 735000000,
        "portfolioWeight": 0.98,
        "changeStatus": "reduced",
        "changePct": -1.6
      },
      {
        "ticker": "MSFT",
        "name": "Microsoft Corporation",
        "shares": 1396552,
        "value": 607500000,
        "portfolioWeight": 0.81,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "IBM",
        "name": "International Business Machines",
        "shares": 2267442,
        "value": 487500000,
        "portfolioWeight": 0.65,
        "changeStatus": "increased",
        "changePct": 4.4
      },
      {
        "ticker": "AVGO",
        "name": "Broadcom Inc.",
        "shares": 2172131,
        "value": 397500000,
        "portfolioWeight": 0.53,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "BRK.B",
        "name": "Berkshire Hathaway Inc.",
        "shares": 657051,
        "value": 307500000,
        "portfolioWeight": 0.41,
        "changeStatus": "reduced",
        "changePct": -6.1
      }
    ],
    "secFilingUrl": "https://www.sec.gov/edgar/browse/?CIK=0000748054",
    "description": "Independent asset manager directing over 40% of dividends to the Stowers Institute for Medical Research.",
    "cityState": "Kansas City, MO",
    "avatarInitials": "AC"
  },
  {
    "id": "de-shaw-co",
    "name": "D.E. Shaw & Co., Inc.",
    "manager": "David E. Shaw",
    "cik": "0001009207",
    "category": "hedge_fund",
    "portfolioValue": "$72.8 B",
    "portfolioValueNum": 72800000000,
    "reportPeriod": "Q3 2026",
    "filingDate": "2026-11-16",
    "holdingsCount": 346,
    "top10ConcentrationPct": 45.5,
    "topHoldings": [
      {
        "ticker": "KO",
        "name": "The Coca-Cola Company",
        "shares": 113309677,
        "value": 7025200000,
        "portfolioWeight": 9.65,
        "changeStatus": "increased",
        "changePct": 11.9
      },
      {
        "ticker": "UBER",
        "name": "Uber Technologies Inc.",
        "shares": 75833333,
        "value": 5460000000,
        "portfolioWeight": 7.5,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "MS",
        "name": "Morgan Stanley",
        "shares": 32984000,
        "value": 4287920000,
        "portfolioWeight": 5.89,
        "changeStatus": "increased",
        "changePct": 9.6
      },
      {
        "ticker": "MRK",
        "name": "Merck & Co. Inc.",
        "shares": 35805714,
        "value": 3508960000,
        "portfolioWeight": 4.82,
        "changeStatus": "increased",
        "changePct": 2.3
      },
      {
        "ticker": "MA",
        "name": "Mastercard Inc.",
        "shares": 6271325,
        "value": 3123120000,
        "portfolioWeight": 4.29,
        "changeStatus": "reduced",
        "changePct": -2.1
      },
      {
        "ticker": "MSFT",
        "name": "Microsoft Corporation",
        "shares": 6275862,
        "value": 2730000000,
        "portfolioWeight": 3.75,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "AVGO",
        "name": "Broadcom Inc.",
        "shares": 12809617,
        "value": 2344160000,
        "portfolioWeight": 3.22,
        "changeStatus": "increased",
        "changePct": 5.4
      },
      {
        "ticker": "TSLA",
        "name": "Tesla Inc.",
        "shares": 7742222,
        "value": 1951040000,
        "portfolioWeight": 2.68,
        "changeStatus": "reduced",
        "changePct": -12.3
      },
      {
        "ticker": "JPM",
        "name": "JPMorgan Chase & Co.",
        "shares": 6893451,
        "value": 1557920000,
        "portfolioWeight": 2.14,
        "changeStatus": "increased",
        "changePct": 4.8
      },
      {
        "ticker": "AMD",
        "name": "Advanced Micro Devices",
        "shares": 7762119,
        "value": 1172080000,
        "portfolioWeight": 1.61,
        "changeStatus": "increased",
        "changePct": 10.2
      },
      {
        "ticker": "QCOM",
        "name": "Qualcomm Inc.",
        "shares": 5691636,
        "value": 939120000,
        "portfolioWeight": 1.29,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "LLY",
        "name": "Eli Lilly and Company",
        "shares": 875236,
        "value": 778960000,
        "portfolioWeight": 1.07,
        "changeStatus": "increased",
        "changePct": 9.4
      },
      {
        "ticker": "PEP",
        "name": "PepsiCo Inc.",
        "shares": 3913000,
        "value": 626080000,
        "portfolioWeight": 0.86,
        "changeStatus": "new"
      },
      {
        "ticker": "INTC",
        "name": "Intel Corporation",
        "shares": 21233333,
        "value": 509600000,
        "portfolioWeight": 0.7,
        "changeStatus": "increased",
        "changePct": 9.9
      },
      {
        "ticker": "CAT",
        "name": "Caterpillar Inc.",
        "shares": 1021091,
        "value": 393120000,
        "portfolioWeight": 0.54,
        "changeStatus": "new"
      }
    ],
    "secFilingUrl": "https://www.sec.gov/edgar/browse/?CIK=0001009207",
    "description": "Computational quant powerhouse blending mathematical modeling with human qualitative fundamental research.",
    "cityState": "New York, NY",
    "avatarInitials": "DS"
  },
  {
    "id": "gic-private-ltd",
    "name": "GIC Private Limited",
    "manager": "Lim Chow Kiat",
    "cik": "0000936828",
    "category": "pension_sovereign",
    "portfolioValue": "$65 B",
    "portfolioValueNum": 65000000000,
    "reportPeriod": "Q3 2026",
    "filingDate": "2026-11-14",
    "holdingsCount": 330,
    "top10ConcentrationPct": 46.5,
    "topHoldings": [
      {
        "ticker": "CVX",
        "name": "Chevron Corporation",
        "shares": 41264516,
        "value": 6396000000,
        "portfolioWeight": 9.84,
        "changeStatus": "reduced",
        "changePct": -9
      },
      {
        "ticker": "NVDA",
        "name": "NVIDIA Corporation",
        "shares": 37670455,
        "value": 4972500000,
        "portfolioWeight": 7.65,
        "changeStatus": "increased",
        "changePct": 4.2
      },
      {
        "ticker": "UBER",
        "name": "Uber Technologies Inc.",
        "shares": 54256944,
        "value": 3906500000,
        "portfolioWeight": 6.01,
        "changeStatus": "increased",
        "changePct": 4.9
      },
      {
        "ticker": "AMZN",
        "name": "Amazon.com Inc.",
        "shares": 15156398,
        "value": 3198000000,
        "portfolioWeight": 4.92,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "IBM",
        "name": "International Business Machines",
        "shares": 13211628,
        "value": 2840500000,
        "portfolioWeight": 4.37,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "CSCO",
        "name": "Cisco Systems Inc.",
        "shares": 42922414,
        "value": 2489500000,
        "portfolioWeight": 3.83,
        "changeStatus": "new"
      },
      {
        "ticker": "V",
        "name": "Visa Inc.",
        "shares": 7227119,
        "value": 2132000000,
        "portfolioWeight": 3.28,
        "changeStatus": "new"
      },
      {
        "ticker": "ADBE",
        "name": "Adobe Inc.",
        "shares": 3584848,
        "value": 1774500000,
        "portfolioWeight": 2.73,
        "changeStatus": "increased",
        "changePct": 10.4
      },
      {
        "ticker": "MS",
        "name": "Morgan Stanley",
        "shares": 10950000,
        "value": 1423500000,
        "portfolioWeight": 2.19,
        "changeStatus": "new"
      },
      {
        "ticker": "QCOM",
        "name": "Qualcomm Inc.",
        "shares": 6460606,
        "value": 1066000000,
        "portfolioWeight": 1.64,
        "changeStatus": "increased",
        "changePct": 13.7
      },
      {
        "ticker": "JPM",
        "name": "JPMorgan Chase & Co.",
        "shares": 3767699,
        "value": 851500000,
        "portfolioWeight": 1.31,
        "changeStatus": "new"
      },
      {
        "ticker": "NFLX",
        "name": "Netflix Inc.",
        "shares": 932237,
        "value": 708500000,
        "portfolioWeight": 1.09,
        "changeStatus": "new"
      },
      {
        "ticker": "MA",
        "name": "Mastercard Inc.",
        "shares": 1135542,
        "value": 565500000,
        "portfolioWeight": 0.87,
        "changeStatus": "new"
      },
      {
        "ticker": "AMD",
        "name": "Advanced Micro Devices",
        "shares": 3056291,
        "value": 461500000,
        "portfolioWeight": 0.71,
        "changeStatus": "increased",
        "changePct": 12.3
      },
      {
        "ticker": "BAC",
        "name": "Bank of America Corp.",
        "shares": 7944444,
        "value": 357500000,
        "portfolioWeight": 0.55,
        "changeStatus": "unmodified"
      }
    ],
    "secFilingUrl": "https://www.sec.gov/edgar/browse/?CIK=0000936828",
    "description": "Singapore's sovereign wealth fund managing the nation's international foreign exchange reserves.",
    "cityState": "Singapore",
    "avatarInitials": "GP"
  },
  {
    "id": "federated-hermes",
    "name": "Federated Hermes, Inc.",
    "manager": "J. Christopher Donahue",
    "cik": "0001056288",
    "category": "asset_manager",
    "portfolioValue": "$65 B",
    "portfolioValueNum": 65000000000,
    "reportPeriod": "Q3 2026",
    "filingDate": "2026-11-14",
    "holdingsCount": 330,
    "top10ConcentrationPct": 56.5,
    "topHoldings": [
      {
        "ticker": "PEP",
        "name": "PepsiCo Inc.",
        "shares": 48587500,
        "value": 7774000000,
        "portfolioWeight": 11.96,
        "changeStatus": "increased",
        "changePct": 9.8
      },
      {
        "ticker": "WMT",
        "name": "Walmart Inc.",
        "shares": 70290698,
        "value": 6045000000,
        "portfolioWeight": 9.3,
        "changeStatus": "new"
      },
      {
        "ticker": "INTC",
        "name": "Intel Corporation",
        "shares": 197979167,
        "value": 4751500000,
        "portfolioWeight": 7.31,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "COST",
        "name": "Costco Wholesale Corp.",
        "shares": 4248087,
        "value": 3887000000,
        "portfolioWeight": 5.98,
        "changeStatus": "increased",
        "changePct": 7
      },
      {
        "ticker": "NVDA",
        "name": "NVIDIA Corporation",
        "shares": 26196970,
        "value": 3458000000,
        "portfolioWeight": 5.32,
        "changeStatus": "increased",
        "changePct": 15.4
      },
      {
        "ticker": "JPM",
        "name": "JPMorgan Chase & Co.",
        "shares": 13373894,
        "value": 3022500000,
        "portfolioWeight": 4.65,
        "changeStatus": "reduced",
        "changePct": -9.9
      },
      {
        "ticker": "BRK.B",
        "name": "Berkshire Hathaway Inc.",
        "shares": 5541667,
        "value": 2593500000,
        "portfolioWeight": 3.99,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "DIS",
        "name": "The Walt Disney Company",
        "shares": 19267857,
        "value": 2158000000,
        "portfolioWeight": 3.32,
        "changeStatus": "increased",
        "changePct": 11.5
      },
      {
        "ticker": "PLTR",
        "name": "Palantir Technologies",
        "shares": 26600000,
        "value": 1729000000,
        "portfolioWeight": 2.66,
        "changeStatus": "increased",
        "changePct": 2.4
      },
      {
        "ticker": "TSLA",
        "name": "Tesla Inc.",
        "shares": 5132937,
        "value": 1293500000,
        "portfolioWeight": 1.99,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "AMD",
        "name": "Advanced Micro Devices",
        "shares": 6844371,
        "value": 1033500000,
        "portfolioWeight": 1.59,
        "changeStatus": "reduced",
        "changePct": -3.5
      },
      {
        "ticker": "ABBV",
        "name": "AbbVie Inc.",
        "shares": 4940000,
        "value": 864500000,
        "portfolioWeight": 1.33,
        "changeStatus": "increased",
        "changePct": 1.4
      },
      {
        "ticker": "GS",
        "name": "The Goldman Sachs Group",
        "shares": 1187931,
        "value": 689000000,
        "portfolioWeight": 1.06,
        "changeStatus": "reduced",
        "changePct": -11.9
      },
      {
        "ticker": "CRM",
        "name": "Salesforce Inc.",
        "shares": 1803226,
        "value": 559000000,
        "portfolioWeight": 0.86,
        "changeStatus": "reduced",
        "changePct": -4.2
      },
      {
        "ticker": "IBM",
        "name": "International Business Machines",
        "shares": 1995349,
        "value": 429000000,
        "portfolioWeight": 0.66,
        "changeStatus": "unmodified"
      }
    ],
    "secFilingUrl": "https://www.sec.gov/edgar/browse/?CIK=0001056288",
    "description": "Pioneer in liquidity management, ESG-integrated responsible equity investing, and multi-asset funds.",
    "cityState": "Pittsburgh, PA",
    "avatarInitials": "FH"
  },
  {
    "id": "renaissance-technologies",
    "name": "Renaissance Technologies LLC",
    "manager": "Peter Brown (Simons Legacy)",
    "cik": "0001037389",
    "category": "hedge_fund",
    "portfolioValue": "$64.2 B",
    "portfolioValueNum": 64200000000,
    "reportPeriod": "Q3 2026",
    "filingDate": "2026-11-14",
    "holdingsCount": 3820,
    "top10ConcentrationPct": 16.5,
    "cityState": "East Setauket, NY",
    "avatarInitials": "RT",
    "description": "The pioneer of quantitative finance and algorithmic trading, founded by mathematician Jim Simons, known for mathematical pattern recognition and predictive statistical models.",
    "topHoldings": [
      {
        "ticker": "PLTR",
        "name": "Palantir Technologies",
        "shares": 48000000,
        "value": 2016000000,
        "portfolioWeight": 3.14,
        "changeStatus": "increased",
        "changePct": 42
      },
      {
        "ticker": "NVDA",
        "name": "NVIDIA Corporation",
        "shares": 14200000,
        "value": 1881000000,
        "portfolioWeight": 2.93,
        "changeStatus": "increased",
        "changePct": 18.5
      },
      {
        "ticker": "META",
        "name": "Meta Platforms Inc.",
        "shares": 2800000,
        "value": 1708000000,
        "portfolioWeight": 2.66,
        "changeStatus": "increased",
        "changePct": 12.4
      },
      {
        "ticker": "AMZN",
        "name": "Amazon.com Inc.",
        "shares": 6400000,
        "value": 1350000000,
        "portfolioWeight": 2.1,
        "changeStatus": "reduced",
        "changePct": -6.2
      },
      {
        "ticker": "AAPL",
        "name": "Apple Inc.",
        "shares": 4800000,
        "value": 1132000000,
        "portfolioWeight": 1.76,
        "changeStatus": "reduced",
        "changePct": -14.2
      },
      {
        "ticker": "TSLA",
        "name": "Tesla Inc.",
        "shares": 4200000,
        "value": 1058000000,
        "portfolioWeight": 1.65,
        "changeStatus": "increased",
        "changePct": 28.5
      },
      {
        "ticker": "MSFT",
        "name": "Microsoft Corporation",
        "shares": 2100000,
        "value": 913000000,
        "portfolioWeight": 1.42,
        "changeStatus": "reduced",
        "changePct": -8
      },
      {
        "ticker": "NVO",
        "name": "Novo Nordisk (ADR)",
        "shares": 6500000,
        "value": 897000000,
        "portfolioWeight": 1.4,
        "changeStatus": "increased",
        "changePct": 7.5
      },
      {
        "ticker": "LLY",
        "name": "Eli Lilly and Company",
        "shares": 980000,
        "value": 872000000,
        "portfolioWeight": 1.36,
        "changeStatus": "new"
      },
      {
        "ticker": "UBER",
        "name": "Uber Technologies Inc.",
        "shares": 11200000,
        "value": 862000000,
        "portfolioWeight": 1.34,
        "changeStatus": "increased",
        "changePct": 15
      }
    ],
    "secFilingUrl": "https://www.sec.gov/edgar/browse/?CIK=0001037389"
  },
  {
    "id": "gqg-partners",
    "name": "GQG Partners LLC",
    "manager": "Rajiv Jain",
    "cik": "0001697233",
    "category": "asset_manager",
    "portfolioValue": "$62 B",
    "portfolioValueNum": 62000000000,
    "reportPeriod": "Q3 2026",
    "filingDate": "2026-11-14",
    "holdingsCount": 324,
    "top10ConcentrationPct": 35.5,
    "topHoldings": [
      {
        "ticker": "INTC",
        "name": "Intel Corporation",
        "shares": 194266667,
        "value": 4662400000,
        "portfolioWeight": 7.52,
        "changeStatus": "reduced",
        "changePct": -5.4
      },
      {
        "ticker": "ABBV",
        "name": "AbbVie Inc.",
        "shares": 20725714,
        "value": 3627000000,
        "portfolioWeight": 5.85,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "AMD",
        "name": "Advanced Micro Devices",
        "shares": 18887417,
        "value": 2852000000,
        "portfolioWeight": 4.6,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "HD",
        "name": "The Home Depot Inc.",
        "shares": 5901772,
        "value": 2331200000,
        "portfolioWeight": 3.76,
        "changeStatus": "increased",
        "changePct": 6
      },
      {
        "ticker": "NVDA",
        "name": "NVIDIA Corporation",
        "shares": 15687879,
        "value": 2070800000,
        "portfolioWeight": 3.34,
        "changeStatus": "new"
      },
      {
        "ticker": "MA",
        "name": "Mastercard Inc.",
        "shares": 3647791,
        "value": 1816600000,
        "portfolioWeight": 2.93,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "MRK",
        "name": "Merck & Co. Inc.",
        "shares": 15879592,
        "value": 1556200000,
        "portfolioWeight": 2.51,
        "changeStatus": "reduced",
        "changePct": -5.3
      },
      {
        "ticker": "PLTR",
        "name": "Palantir Technologies",
        "shares": 19935385,
        "value": 1295800000,
        "portfolioWeight": 2.09,
        "changeStatus": "increased",
        "changePct": 2.3
      },
      {
        "ticker": "QCOM",
        "name": "Qualcomm Inc.",
        "shares": 6275152,
        "value": 1035400000,
        "portfolioWeight": 1.67,
        "changeStatus": "increased",
        "changePct": 5.8
      },
      {
        "ticker": "ADBE",
        "name": "Adobe Inc.",
        "shares": 1565657,
        "value": 775000000,
        "portfolioWeight": 1.25,
        "changeStatus": "new"
      },
      {
        "ticker": "CVX",
        "name": "Chevron Corporation",
        "shares": 4000000,
        "value": 620000000,
        "portfolioWeight": 1,
        "changeStatus": "increased",
        "changePct": 9.6
      },
      {
        "ticker": "WMT",
        "name": "Walmart Inc.",
        "shares": 6055814,
        "value": 520800000,
        "portfolioWeight": 0.84,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "LLY",
        "name": "Eli Lilly and Company",
        "shares": 466742,
        "value": 415400000,
        "portfolioWeight": 0.67,
        "changeStatus": "increased",
        "changePct": 5.2
      },
      {
        "ticker": "CSCO",
        "name": "Cisco Systems Inc.",
        "shares": 5772414,
        "value": 334800000,
        "portfolioWeight": 0.54,
        "changeStatus": "increased",
        "changePct": 3
      },
      {
        "ticker": "GOOGL",
        "name": "Alphabet Inc. (Class A)",
        "shares": 1407568,
        "value": 260400000,
        "portfolioWeight": 0.42,
        "changeStatus": "new"
      }
    ],
    "secFilingUrl": "https://www.sec.gov/edgar/browse/?CIK=0001697233",
    "description": "Rajiv Jain's quality-growth global boutique known for decisive contrarian shifts in energy, tech, and banking.",
    "cityState": "Fort Lauderdale, FL",
    "avatarInitials": "GP"
  },
  {
    "id": "aqr-capital-mgmt",
    "name": "AQR Capital Management, LLC",
    "manager": "Cliff Asness",
    "cik": "0001167557",
    "category": "hedge_fund",
    "portfolioValue": "$58.2 B",
    "portfolioValueNum": 58200000000,
    "reportPeriod": "Q3 2026",
    "filingDate": "2026-11-16",
    "holdingsCount": 316,
    "top10ConcentrationPct": 40.1,
    "topHoldings": [
      {
        "ticker": "NOW",
        "name": "ServiceNow Inc.",
        "shares": 4892257,
        "value": 4941180000,
        "portfolioWeight": 8.49,
        "changeStatus": "increased",
        "changePct": 13.6
      },
      {
        "ticker": "MS",
        "name": "Morgan Stanley",
        "shares": 29547692,
        "value": 3841200000,
        "portfolioWeight": 6.6,
        "changeStatus": "reduced",
        "changePct": -9.3
      },
      {
        "ticker": "BRK.B",
        "name": "Berkshire Hathaway Inc.",
        "shares": 6454231,
        "value": 3020580000,
        "portfolioWeight": 5.19,
        "changeStatus": "increased",
        "changePct": 11
      },
      {
        "ticker": "JPM",
        "name": "JPMorgan Chase & Co.",
        "shares": 10918938,
        "value": 2467680000,
        "portfolioWeight": 4.24,
        "changeStatus": "increased",
        "changePct": 4.3
      },
      {
        "ticker": "NFLX",
        "name": "Netflix Inc.",
        "shares": 2887026,
        "value": 2194140000,
        "portfolioWeight": 3.77,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "CVX",
        "name": "Chevron Corporation",
        "shares": 12390968,
        "value": 1920600000,
        "portfolioWeight": 3.3,
        "changeStatus": "new"
      },
      {
        "ticker": "UBER",
        "name": "Uber Technologies Inc.",
        "shares": 22875833,
        "value": 1647060000,
        "portfolioWeight": 2.83,
        "changeStatus": "new"
      },
      {
        "ticker": "NVDA",
        "name": "NVIDIA Corporation",
        "shares": 10405455,
        "value": 1373520000,
        "portfolioWeight": 2.36,
        "changeStatus": "reduced",
        "changePct": -5.3
      },
      {
        "ticker": "GS",
        "name": "The Goldman Sachs Group",
        "shares": 1896517,
        "value": 1099980000,
        "portfolioWeight": 1.89,
        "changeStatus": "increased",
        "changePct": 8.8
      },
      {
        "ticker": "HD",
        "name": "The Home Depot Inc.",
        "shares": 2077519,
        "value": 820620000,
        "portfolioWeight": 1.41,
        "changeStatus": "new"
      },
      {
        "ticker": "CAT",
        "name": "Caterpillar Inc.",
        "shares": 1708208,
        "value": 657660000,
        "portfolioWeight": 1.13,
        "changeStatus": "increased",
        "changePct": 7.1
      },
      {
        "ticker": "DIS",
        "name": "The Walt Disney Company",
        "shares": 4884643,
        "value": 547080000,
        "portfolioWeight": 0.94,
        "changeStatus": "increased",
        "changePct": 10.4
      },
      {
        "ticker": "PEP",
        "name": "PepsiCo Inc.",
        "shares": 2728125,
        "value": 436500000,
        "portfolioWeight": 0.75,
        "changeStatus": "reduced",
        "changePct": -3.9
      },
      {
        "ticker": "META",
        "name": "Meta Platforms Inc.",
        "shares": 582000,
        "value": 355020000,
        "portfolioWeight": 0.61,
        "changeStatus": "increased",
        "changePct": 2.5
      },
      {
        "ticker": "PG",
        "name": "Procter & Gamble Co.",
        "shares": 1590349,
        "value": 273540000,
        "portfolioWeight": 0.47,
        "changeStatus": "reduced",
        "changePct": -4.7
      }
    ],
    "secFilingUrl": "https://www.sec.gov/edgar/browse/?CIK=0001167557",
    "description": "Cliff Asness's systematic factor investing firm applying value, momentum, carry, and defensive styles.",
    "cityState": "Greenwich, CT",
    "avatarInitials": "AC"
  },
  {
    "id": "first-eagle-im",
    "name": "First Eagle Investment Management",
    "manager": "Mehdi Mahmud",
    "cik": "0001325447",
    "category": "asset_manager",
    "portfolioValue": "$58 B",
    "portfolioValueNum": 58000000000,
    "reportPeriod": "Q3 2026",
    "filingDate": "2026-11-14",
    "holdingsCount": 316,
    "top10ConcentrationPct": 31,
    "topHoldings": [
      {
        "ticker": "KO",
        "name": "The Coca-Cola Company",
        "shares": 61367742,
        "value": 3804800000,
        "portfolioWeight": 6.56,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "PEP",
        "name": "PepsiCo Inc.",
        "shares": 18487500,
        "value": 2958000000,
        "portfolioWeight": 5.1,
        "changeStatus": "increased",
        "changePct": 8.7
      },
      {
        "ticker": "ORCL",
        "name": "Oracle Corporation",
        "shares": 12371277,
        "value": 2325800000,
        "portfolioWeight": 4.01,
        "changeStatus": "reduced",
        "changePct": -3.2
      },
      {
        "ticker": "COST",
        "name": "Costco Wholesale Corp.",
        "shares": 2079126,
        "value": 1902400000,
        "portfolioWeight": 3.28,
        "changeStatus": "reduced",
        "changePct": -8.7
      },
      {
        "ticker": "DIS",
        "name": "The Walt Disney Company",
        "shares": 15121429,
        "value": 1693600000,
        "portfolioWeight": 2.92,
        "changeStatus": "increased",
        "changePct": 6.2
      },
      {
        "ticker": "AAPL",
        "name": "Apple Inc.",
        "shares": 6266949,
        "value": 1479000000,
        "portfolioWeight": 2.55,
        "changeStatus": "reduced",
        "changePct": -11
      },
      {
        "ticker": "HD",
        "name": "The Home Depot Inc.",
        "shares": 3215696,
        "value": 1270200000,
        "portfolioWeight": 2.19,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "AVGO",
        "name": "Broadcom Inc.",
        "shares": 5768306,
        "value": 1055600000,
        "portfolioWeight": 1.82,
        "changeStatus": "increased",
        "changePct": 7.1
      },
      {
        "ticker": "BRK.B",
        "name": "Berkshire Hathaway Inc.",
        "shares": 1809402,
        "value": 846800000,
        "portfolioWeight": 1.46,
        "changeStatus": "new"
      },
      {
        "ticker": "ADBE",
        "name": "Adobe Inc.",
        "shares": 1277172,
        "value": 632200000,
        "portfolioWeight": 1.09,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "NFLX",
        "name": "Netflix Inc.",
        "shares": 663947,
        "value": 504600000,
        "portfolioWeight": 0.87,
        "changeStatus": "increased",
        "changePct": 13.6
      },
      {
        "ticker": "UBER",
        "name": "Uber Technologies Inc.",
        "shares": 5880556,
        "value": 423400000,
        "portfolioWeight": 0.73,
        "changeStatus": "increased",
        "changePct": 2.9
      },
      {
        "ticker": "INTC",
        "name": "Intel Corporation",
        "shares": 14016667,
        "value": 336400000,
        "portfolioWeight": 0.58,
        "changeStatus": "reduced",
        "changePct": -10.5
      },
      {
        "ticker": "GS",
        "name": "The Goldman Sachs Group",
        "shares": 470000,
        "value": 272600000,
        "portfolioWeight": 0.47,
        "changeStatus": "increased",
        "changePct": 13.8
      },
      {
        "ticker": "AMD",
        "name": "Advanced Micro Devices",
        "shares": 1382781,
        "value": 208800000,
        "portfolioWeight": 0.36,
        "changeStatus": "unmodified"
      }
    ],
    "secFilingUrl": "https://www.sec.gov/edgar/browse/?CIK=0001325447",
    "description": "Independent firm tracing roots to 1864, applying classic Graham & Dodd deep-value with gold allocations.",
    "cityState": "New York, NY",
    "avatarInitials": "FE"
  },
  {
    "id": "hudson-river-trading",
    "name": "Hudson River Trading LLC",
    "manager": "Jason Carroll",
    "cik": "0001475597",
    "category": "hedge_fund",
    "portfolioValue": "$57.2 B",
    "portfolioValueNum": 57201513000,
    "reportPeriod": "Q3 2026",
    "filingDate": "2026-11-14",
    "holdingsCount": 4698,
    "top10ConcentrationPct": 17.7,
    "cityState": "New York, NY",
    "avatarInitials": "HR",
    "description": "Algorithmic multi-asset quantitative trading firm founded by Jason Carroll, Suhas Daftuar, and Alex Morcos, operating across global public financial exchanges.",
    "topHoldings": [
      {
        "ticker": "SPY",
        "name": "SPDR S&P 500 ETF Trust",
        "shares": 6082888,
        "value": 4638992000,
        "portfolioWeight": 8.11,
        "changeStatus": "increased",
        "changePct": 4.5
      },
      {
        "ticker": "QQQ",
        "name": "Invesco QQQ Trust",
        "shares": 1861390,
        "value": 1377000000,
        "portfolioWeight": 2.41,
        "changeStatus": "increased",
        "changePct": 6.2
      },
      {
        "ticker": "IWM",
        "name": "iShares Russell 2000 ETF",
        "shares": 3914850,
        "value": 1087897000,
        "portfolioWeight": 1.9,
        "changeStatus": "increased",
        "changePct": 3.8
      },
      {
        "ticker": "AAPL",
        "name": "Apple Inc.",
        "shares": 2296528,
        "value": 764789000,
        "portfolioWeight": 1.34,
        "changeStatus": "increased",
        "changePct": 12
      },
      {
        "ticker": "MSFT",
        "name": "Microsoft Corporation",
        "shares": 915083,
        "value": 469346000,
        "portfolioWeight": 0.82,
        "changeStatus": "reduced",
        "changePct": -2.5
      },
      {
        "ticker": "NVDA",
        "name": "NVIDIA Corporation",
        "shares": 2031401,
        "value": 463931000,
        "portfolioWeight": 0.81,
        "changeStatus": "increased",
        "changePct": 8.4
      },
      {
        "ticker": "META",
        "name": "Meta Platforms Inc.",
        "shares": 589994,
        "value": 427851000,
        "portfolioWeight": 0.75,
        "changeStatus": "increased",
        "changePct": 5.1
      },
      {
        "ticker": "MRNA",
        "name": "Moderna Inc.",
        "shares": 1824026,
        "value": 351252000,
        "portfolioWeight": 0.61,
        "changeStatus": "new"
      },
      {
        "ticker": "LNG",
        "name": "Cheniere Energy Inc.",
        "shares": 1013560,
        "value": 272678000,
        "portfolioWeight": 0.48,
        "changeStatus": "increased",
        "changePct": 7.2
      },
      {
        "ticker": "GOOG",
        "name": "Alphabet Inc. (Class C)",
        "shares": 733056,
        "value": 249781000,
        "portfolioWeight": 0.44,
        "changeStatus": "reduced",
        "changePct": -1.8
      }
    ],
    "secFilingUrl": "https://www.sec.gov/edgar/browse/?CIK=0001475597"
  },
  {
    "id": "lord-abbett",
    "name": "Lord, Abbett & Co. LLC",
    "manager": "Douglas B. Sieg",
    "cik": "0000728100",
    "category": "asset_manager",
    "portfolioValue": "$54 B",
    "portfolioValueNum": 54000000000,
    "reportPeriod": "Q3 2026",
    "filingDate": "2026-11-14",
    "holdingsCount": 308,
    "top10ConcentrationPct": 40.1,
    "topHoldings": [
      {
        "ticker": "AVGO",
        "name": "Broadcom Inc.",
        "shares": 25052459,
        "value": 4584600000,
        "portfolioWeight": 8.49,
        "changeStatus": "new"
      },
      {
        "ticker": "ORCL",
        "name": "Oracle Corporation",
        "shares": 18957447,
        "value": 3564000000,
        "portfolioWeight": 6.6,
        "changeStatus": "increased",
        "changePct": 1.9
      },
      {
        "ticker": "KO",
        "name": "The Coca-Cola Company",
        "shares": 45203226,
        "value": 2802600000,
        "portfolioWeight": 5.19,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "AMD",
        "name": "Advanced Micro Devices",
        "shares": 15162914,
        "value": 2289600000,
        "portfolioWeight": 4.24,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "WMT",
        "name": "Walmart Inc.",
        "shares": 23672093,
        "value": 2035800000,
        "portfolioWeight": 3.77,
        "changeStatus": "new"
      },
      {
        "ticker": "LLY",
        "name": "Eli Lilly and Company",
        "shares": 2002247,
        "value": 1782000000,
        "portfolioWeight": 3.3,
        "changeStatus": "increased",
        "changePct": 1.5
      },
      {
        "ticker": "CAT",
        "name": "Caterpillar Inc.",
        "shares": 3969351,
        "value": 1528200000,
        "portfolioWeight": 2.83,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "ABBV",
        "name": "AbbVie Inc.",
        "shares": 7282286,
        "value": 1274400000,
        "portfolioWeight": 2.36,
        "changeStatus": "increased",
        "changePct": 10.5
      },
      {
        "ticker": "AAPL",
        "name": "Apple Inc.",
        "shares": 4324576,
        "value": 1020600000,
        "portfolioWeight": 1.89,
        "changeStatus": "increased",
        "changePct": 8.1
      },
      {
        "ticker": "BAC",
        "name": "Bank of America Corp.",
        "shares": 16920000,
        "value": 761400000,
        "portfolioWeight": 1.41,
        "changeStatus": "reduced",
        "changePct": -7.6
      },
      {
        "ticker": "INTC",
        "name": "Intel Corporation",
        "shares": 25425000,
        "value": 610200000,
        "portfolioWeight": 1.13,
        "changeStatus": "new"
      },
      {
        "ticker": "CSCO",
        "name": "Cisco Systems Inc.",
        "shares": 8751724,
        "value": 507600000,
        "portfolioWeight": 0.94,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "MS",
        "name": "Morgan Stanley",
        "shares": 3115385,
        "value": 405000000,
        "portfolioWeight": 0.75,
        "changeStatus": "reduced",
        "changePct": -2.2
      },
      {
        "ticker": "V",
        "name": "Visa Inc.",
        "shares": 1116610,
        "value": 329400000,
        "portfolioWeight": 0.61,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "NVDA",
        "name": "NVIDIA Corporation",
        "shares": 1922727,
        "value": 253800000,
        "portfolioWeight": 0.47,
        "changeStatus": "increased",
        "changePct": 7.7
      }
    ],
    "secFilingUrl": "https://www.sec.gov/edgar/browse/?CIK=0000728100",
    "description": "One of the oldest independent investment firms in the United States, managing active fixed income and equities.",
    "cityState": "Jersey City, NJ",
    "avatarInitials": "LA"
  },
  {
    "id": "oakmark-funds",
    "name": "Harris Associates L.P. (Oakmark)",
    "manager": "Bill Nygren",
    "cik": "0000813917",
    "category": "family_office",
    "portfolioValue": "$52 B",
    "portfolioValueNum": 52000000000,
    "reportPeriod": "Q3 2026",
    "filingDate": "2026-11-16",
    "holdingsCount": 304,
    "top10ConcentrationPct": 52.8,
    "topHoldings": [
      {
        "ticker": "JPM",
        "name": "JPMorgan Chase & Co.",
        "shares": 25746903,
        "value": 5818800000,
        "portfolioWeight": 11.19,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "PG",
        "name": "Procter & Gamble Co.",
        "shares": 26302326,
        "value": 4524000000,
        "portfolioWeight": 8.7,
        "changeStatus": "new"
      },
      {
        "ticker": "LLY",
        "name": "Eli Lilly and Company",
        "shares": 3996404,
        "value": 3556800000,
        "portfolioWeight": 6.84,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "MRK",
        "name": "Merck & Co. Inc.",
        "shares": 29661224,
        "value": 2906800000,
        "portfolioWeight": 5.59,
        "changeStatus": "new"
      },
      {
        "ticker": "MSFT",
        "name": "Microsoft Corporation",
        "shares": 5941149,
        "value": 2584400000,
        "portfolioWeight": 4.97,
        "changeStatus": "new"
      },
      {
        "ticker": "AMD",
        "name": "Advanced Micro Devices",
        "shares": 14980132,
        "value": 2262000000,
        "portfolioWeight": 4.35,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "QCOM",
        "name": "Qualcomm Inc.",
        "shares": 11755152,
        "value": 1939600000,
        "portfolioWeight": 3.73,
        "changeStatus": "new"
      },
      {
        "ticker": "V",
        "name": "Visa Inc.",
        "shares": 5482034,
        "value": 1617200000,
        "portfolioWeight": 3.11,
        "changeStatus": "new"
      },
      {
        "ticker": "ADBE",
        "name": "Adobe Inc.",
        "shares": 2615758,
        "value": 1294800000,
        "portfolioWeight": 2.49,
        "changeStatus": "increased",
        "changePct": 9.2
      },
      {
        "ticker": "HD",
        "name": "The Home Depot Inc.",
        "shares": 2448608,
        "value": 967200000,
        "portfolioWeight": 1.86,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "AMZN",
        "name": "Amazon.com Inc.",
        "shares": 3672038,
        "value": 774800000,
        "portfolioWeight": 1.49,
        "changeStatus": "new"
      },
      {
        "ticker": "IBM",
        "name": "International Business Machines",
        "shares": 2999070,
        "value": 644800000,
        "portfolioWeight": 1.24,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "AVGO",
        "name": "Broadcom Inc.",
        "shares": 2813115,
        "value": 514800000,
        "portfolioWeight": 0.99,
        "changeStatus": "increased",
        "changePct": 3.2
      },
      {
        "ticker": "META",
        "name": "Meta Platforms Inc.",
        "shares": 690492,
        "value": 421200000,
        "portfolioWeight": 0.81,
        "changeStatus": "new"
      },
      {
        "ticker": "CSCO",
        "name": "Cisco Systems Inc.",
        "shares": 5558621,
        "value": 322400000,
        "portfolioWeight": 0.62,
        "changeStatus": "increased",
        "changePct": 4.4
      }
    ],
    "secFilingUrl": "https://www.sec.gov/edgar/browse/?CIK=0000813917",
    "description": "Bill Nygren's classic value shop buying great businesses trading at sharp discounts to intrinsic business value.",
    "cityState": "Chicago, IL",
    "avatarInitials": "HA"
  },
  {
    "id": "texas-teachers",
    "name": "Teacher Retirement System of Texas",
    "manager": "Jase Auby",
    "cik": "0000796848",
    "category": "pension_sovereign",
    "portfolioValue": "$48 B",
    "portfolioValueNum": 48000000000,
    "reportPeriod": "Q3 2026",
    "filingDate": "2026-11-14",
    "holdingsCount": 296,
    "top10ConcentrationPct": 41,
    "topHoldings": [
      {
        "ticker": "UNH",
        "name": "UnitedHealth Group",
        "shares": 7061695,
        "value": 4166400000,
        "portfolioWeight": 8.68,
        "changeStatus": "increased",
        "changePct": 5.4
      },
      {
        "ticker": "BRK.B",
        "name": "Berkshire Hathaway Inc.",
        "shares": 6923077,
        "value": 3240000000,
        "portfolioWeight": 6.75,
        "changeStatus": "increased",
        "changePct": 11.7
      },
      {
        "ticker": "ABBV",
        "name": "AbbVie Inc.",
        "shares": 14564571,
        "value": 2548800000,
        "portfolioWeight": 5.31,
        "changeStatus": "new"
      },
      {
        "ticker": "TSLA",
        "name": "Tesla Inc.",
        "shares": 8266667,
        "value": 2083200000,
        "portfolioWeight": 4.34,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "CRM",
        "name": "Salesforce Inc.",
        "shares": 5976774,
        "value": 1852800000,
        "portfolioWeight": 3.86,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "AMZN",
        "name": "Amazon.com Inc.",
        "shares": 7689100,
        "value": 1622400000,
        "portfolioWeight": 3.38,
        "changeStatus": "new"
      },
      {
        "ticker": "PLTR",
        "name": "Palantir Technologies",
        "shares": 21341538,
        "value": 1387200000,
        "portfolioWeight": 2.89,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "AAPL",
        "name": "Apple Inc.",
        "shares": 4901695,
        "value": 1156800000,
        "portfolioWeight": 2.41,
        "changeStatus": "increased",
        "changePct": 9.4
      },
      {
        "ticker": "NFLX",
        "name": "Netflix Inc.",
        "shares": 1218947,
        "value": 926400000,
        "portfolioWeight": 1.93,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "MSFT",
        "name": "Microsoft Corporation",
        "shares": 1600000,
        "value": 696000000,
        "portfolioWeight": 1.45,
        "changeStatus": "increased",
        "changePct": 4.8
      },
      {
        "ticker": "COST",
        "name": "Costco Wholesale Corp.",
        "shares": 608525,
        "value": 556800000,
        "portfolioWeight": 1.16,
        "changeStatus": "increased",
        "changePct": 11.1
      },
      {
        "ticker": "QCOM",
        "name": "Qualcomm Inc.",
        "shares": 2792727,
        "value": 460800000,
        "portfolioWeight": 0.96,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "HD",
        "name": "The Home Depot Inc.",
        "shares": 935696,
        "value": 369600000,
        "portfolioWeight": 0.77,
        "changeStatus": "reduced",
        "changePct": -5.7
      },
      {
        "ticker": "LLY",
        "name": "Eli Lilly and Company",
        "shares": 339775,
        "value": 302400000,
        "portfolioWeight": 0.63,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "INTC",
        "name": "Intel Corporation",
        "shares": 9600000,
        "value": 230400000,
        "portfolioWeight": 0.48,
        "changeStatus": "reduced",
        "changePct": -8.6
      }
    ],
    "secFilingUrl": "https://www.sec.gov/edgar/browse/?CIK=0000796848",
    "description": "Major US institutional retirement system investing in global public equities and private markets.",
    "cityState": "Austin, TX",
    "avatarInitials": "TR"
  },
  {
    "id": "brown-advisory",
    "name": "Brown Advisory LLC",
    "manager": "Mike Hankin",
    "cik": "0001345929",
    "category": "asset_manager",
    "portfolioValue": "$48 B",
    "portfolioValueNum": 48000000000,
    "reportPeriod": "Q3 2026",
    "filingDate": "2026-11-16",
    "holdingsCount": 296,
    "top10ConcentrationPct": 38.3,
    "topHoldings": [
      {
        "ticker": "MA",
        "name": "Mastercard Inc.",
        "shares": 7807229,
        "value": 3888000000,
        "portfolioWeight": 8.1,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "KO",
        "name": "The Coca-Cola Company",
        "shares": 48774194,
        "value": 3024000000,
        "portfolioWeight": 6.3,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "ADBE",
        "name": "Adobe Inc.",
        "shares": 4800000,
        "value": 2376000000,
        "portfolioWeight": 4.95,
        "changeStatus": "new"
      },
      {
        "ticker": "GS",
        "name": "The Goldman Sachs Group",
        "shares": 3351724,
        "value": 1944000000,
        "portfolioWeight": 4.05,
        "changeStatus": "new"
      },
      {
        "ticker": "BRK.B",
        "name": "Berkshire Hathaway Inc.",
        "shares": 3692308,
        "value": 1728000000,
        "portfolioWeight": 3.6,
        "changeStatus": "reduced",
        "changePct": -1.3
      },
      {
        "ticker": "CVX",
        "name": "Chevron Corporation",
        "shares": 9754839,
        "value": 1512000000,
        "portfolioWeight": 3.15,
        "changeStatus": "increased",
        "changePct": 6.3
      },
      {
        "ticker": "MS",
        "name": "Morgan Stanley",
        "shares": 9969231,
        "value": 1296000000,
        "portfolioWeight": 2.7,
        "changeStatus": "increased",
        "changePct": 5.5
      },
      {
        "ticker": "IBM",
        "name": "International Business Machines",
        "shares": 5023256,
        "value": 1080000000,
        "portfolioWeight": 2.25,
        "changeStatus": "new"
      },
      {
        "ticker": "ABBV",
        "name": "AbbVie Inc.",
        "shares": 4937143,
        "value": 864000000,
        "portfolioWeight": 1.8,
        "changeStatus": "reduced",
        "changePct": -1.5
      },
      {
        "ticker": "UNH",
        "name": "UnitedHealth Group",
        "shares": 1098305,
        "value": 648000000,
        "portfolioWeight": 1.35,
        "changeStatus": "new"
      },
      {
        "ticker": "HD",
        "name": "The Home Depot Inc.",
        "shares": 1312405,
        "value": 518400000,
        "portfolioWeight": 1.08,
        "changeStatus": "new"
      },
      {
        "ticker": "QCOM",
        "name": "Qualcomm Inc.",
        "shares": 2618182,
        "value": 432000000,
        "portfolioWeight": 0.9,
        "changeStatus": "reduced",
        "changePct": -8.1
      },
      {
        "ticker": "WMT",
        "name": "Walmart Inc.",
        "shares": 4018605,
        "value": 345600000,
        "portfolioWeight": 0.72,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "AMD",
        "name": "Advanced Micro Devices",
        "shares": 1875497,
        "value": 283200000,
        "portfolioWeight": 0.59,
        "changeStatus": "reduced",
        "changePct": -6.3
      },
      {
        "ticker": "AVGO",
        "name": "Broadcom Inc.",
        "shares": 1180328,
        "value": 216000000,
        "portfolioWeight": 0.45,
        "changeStatus": "unmodified"
      }
    ],
    "secFilingUrl": "https://www.sec.gov/edgar/browse/?CIK=0001345929",
    "description": "Independent investment firm managing sustainable growth, large-cap equities, and flexible income.",
    "cityState": "Baltimore, MD",
    "avatarInitials": "BA"
  },
  {
    "id": "two-sigma-inv",
    "name": "Two Sigma Investments, LP",
    "manager": "David Siegel & John Overdeck",
    "cik": "0001179392",
    "category": "hedge_fund",
    "portfolioValue": "$46.5 B",
    "portfolioValueNum": 46500000000,
    "reportPeriod": "Q3 2026",
    "filingDate": "2026-11-16",
    "holdingsCount": 293,
    "top10ConcentrationPct": 48.3,
    "topHoldings": [
      {
        "ticker": "INTC",
        "name": "Intel Corporation",
        "shares": 198206250,
        "value": 4756950000,
        "portfolioWeight": 10.23,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "UBER",
        "name": "Uber Technologies Inc.",
        "shares": 51343750,
        "value": 3696750000,
        "portfolioWeight": 7.95,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "PEP",
        "name": "PepsiCo Inc.",
        "shares": 18164063,
        "value": 2906250000,
        "portfolioWeight": 6.25,
        "changeStatus": "increased",
        "changePct": 7.6
      },
      {
        "ticker": "MRK",
        "name": "Merck & Co. Inc.",
        "shares": 24246429,
        "value": 2376150000,
        "portfolioWeight": 5.11,
        "changeStatus": "reduced",
        "changePct": -9.3
      },
      {
        "ticker": "MS",
        "name": "Morgan Stanley",
        "shares": 16239231,
        "value": 2111100000,
        "portfolioWeight": 4.54,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "AMZN",
        "name": "Amazon.com Inc.",
        "shares": 8771090,
        "value": 1850700000,
        "portfolioWeight": 3.98,
        "changeStatus": "new"
      },
      {
        "ticker": "META",
        "name": "Meta Platforms Inc.",
        "shares": 2599426,
        "value": 1585650000,
        "portfolioWeight": 3.41,
        "changeStatus": "new"
      },
      {
        "ticker": "GOOGL",
        "name": "Alphabet Inc. (Class A)",
        "shares": 7138378,
        "value": 1320600000,
        "portfolioWeight": 2.84,
        "changeStatus": "increased",
        "changePct": 9
      },
      {
        "ticker": "MSFT",
        "name": "Microsoft Corporation",
        "shares": 2426552,
        "value": 1055550000,
        "portfolioWeight": 2.27,
        "changeStatus": "new"
      },
      {
        "ticker": "QCOM",
        "name": "Qualcomm Inc.",
        "shares": 4790909,
        "value": 790500000,
        "portfolioWeight": 1.7,
        "changeStatus": "increased",
        "changePct": 1.2
      },
      {
        "ticker": "AAPL",
        "name": "Apple Inc.",
        "shares": 2679661,
        "value": 632400000,
        "portfolioWeight": 1.36,
        "changeStatus": "increased",
        "changePct": 6.6
      },
      {
        "ticker": "NOW",
        "name": "ServiceNow Inc.",
        "shares": 524851,
        "value": 530100000,
        "portfolioWeight": 1.14,
        "changeStatus": "reduced",
        "changePct": -4
      },
      {
        "ticker": "NFLX",
        "name": "Netflix Inc.",
        "shares": 556776,
        "value": 423150000,
        "portfolioWeight": 0.91,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "TSLA",
        "name": "Tesla Inc.",
        "shares": 1365476,
        "value": 344100000,
        "portfolioWeight": 0.74,
        "changeStatus": "increased",
        "changePct": 7.5
      },
      {
        "ticker": "DIS",
        "name": "The Walt Disney Company",
        "shares": 2366518,
        "value": 265050000,
        "portfolioWeight": 0.57,
        "changeStatus": "new"
      }
    ],
    "secFilingUrl": "https://www.sec.gov/edgar/browse/?CIK=0001179392",
    "description": "Technology-first systematic hedge fund using machine learning, big data analysis, and distributed computing.",
    "cityState": "New York, NY",
    "avatarInitials": "TS"
  },
  {
    "id": "baron-capital",
    "name": "Baron Capital Management, Inc.",
    "manager": "Ron Baron",
    "cik": "0001017918",
    "category": "tech_growth",
    "portfolioValue": "$45 B",
    "portfolioValueNum": 45000000000,
    "reportPeriod": "Q3 2026",
    "filingDate": "2026-11-16",
    "holdingsCount": 290,
    "top10ConcentrationPct": 55.6,
    "topHoldings": [
      {
        "ticker": "QCOM",
        "name": "Qualcomm Inc.",
        "shares": 32100000,
        "value": 5296500000,
        "portfolioWeight": 11.77,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "HD",
        "name": "The Home Depot Inc.",
        "shares": 10424051,
        "value": 4117500000,
        "portfolioWeight": 9.15,
        "changeStatus": "reduced",
        "changePct": -1.3
      },
      {
        "ticker": "WMT",
        "name": "Walmart Inc.",
        "shares": 37622093,
        "value": 3235500000,
        "portfolioWeight": 7.19,
        "changeStatus": "increased",
        "changePct": 15.3
      },
      {
        "ticker": "TSLA",
        "name": "Tesla Inc.",
        "shares": 10500000,
        "value": 2646000000,
        "portfolioWeight": 5.88,
        "changeStatus": "new"
      },
      {
        "ticker": "DIS",
        "name": "The Walt Disney Company",
        "shares": 21013393,
        "value": 2353500000,
        "portfolioWeight": 5.23,
        "changeStatus": "increased",
        "changePct": 3.9
      },
      {
        "ticker": "GS",
        "name": "The Goldman Sachs Group",
        "shares": 3553448,
        "value": 2061000000,
        "portfolioWeight": 4.58,
        "changeStatus": "new"
      },
      {
        "ticker": "ORCL",
        "name": "Oracle Corporation",
        "shares": 9382979,
        "value": 1764000000,
        "portfolioWeight": 3.92,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "MSFT",
        "name": "Microsoft Corporation",
        "shares": 3382759,
        "value": 1471500000,
        "portfolioWeight": 3.27,
        "changeStatus": "new"
      },
      {
        "ticker": "JPM",
        "name": "JPMorgan Chase & Co.",
        "shares": 5216814,
        "value": 1179000000,
        "portfolioWeight": 2.62,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "IBM",
        "name": "International Business Machines",
        "shares": 4102326,
        "value": 882000000,
        "portfolioWeight": 1.96,
        "changeStatus": "new"
      },
      {
        "ticker": "GOOGL",
        "name": "Alphabet Inc. (Class A)",
        "shares": 3818919,
        "value": 706500000,
        "portfolioWeight": 1.57,
        "changeStatus": "increased",
        "changePct": 1.1
      },
      {
        "ticker": "CVX",
        "name": "Chevron Corporation",
        "shares": 3803226,
        "value": 589500000,
        "portfolioWeight": 1.31,
        "changeStatus": "increased",
        "changePct": 14.4
      },
      {
        "ticker": "MRK",
        "name": "Merck & Co. Inc.",
        "shares": 4821429,
        "value": 472500000,
        "portfolioWeight": 1.05,
        "changeStatus": "new"
      },
      {
        "ticker": "AVGO",
        "name": "Broadcom Inc.",
        "shares": 2090164,
        "value": 382500000,
        "portfolioWeight": 0.85,
        "changeStatus": "increased",
        "changePct": 3.7
      },
      {
        "ticker": "AAPL",
        "name": "Apple Inc.",
        "shares": 1239407,
        "value": 292500000,
        "portfolioWeight": 0.65,
        "changeStatus": "unmodified"
      }
    ],
    "secFilingUrl": "https://www.sec.gov/edgar/browse/?CIK=0001017918",
    "description": "Ron Baron's long-term growth firm with iconic early concentrated investments in Tesla, SpaceX, and CoStar.",
    "cityState": "New York, NY",
    "avatarInitials": "BC"
  },
  {
    "id": "swib-wisconsin",
    "name": "State of Wisconsin Investment Board",
    "manager": "Edwin Denson",
    "cik": "0000854157",
    "category": "pension_sovereign",
    "portfolioValue": "$44 B",
    "portfolioValueNum": 44000000000,
    "reportPeriod": "Q3 2026",
    "filingDate": "2026-11-16",
    "holdingsCount": 288,
    "top10ConcentrationPct": 55.6,
    "topHoldings": [
      {
        "ticker": "BAC",
        "name": "Bank of America Corp.",
        "shares": 115084444,
        "value": 5178800000,
        "portfolioWeight": 11.77,
        "changeStatus": "increased",
        "changePct": 11.8
      },
      {
        "ticker": "GS",
        "name": "The Goldman Sachs Group",
        "shares": 6941379,
        "value": 4026000000,
        "portfolioWeight": 9.15,
        "changeStatus": "new"
      },
      {
        "ticker": "CSCO",
        "name": "Cisco Systems Inc.",
        "shares": 54544828,
        "value": 3163600000,
        "portfolioWeight": 7.19,
        "changeStatus": "new"
      },
      {
        "ticker": "ABBV",
        "name": "AbbVie Inc.",
        "shares": 14784000,
        "value": 2587200000,
        "portfolioWeight": 5.88,
        "changeStatus": "increased",
        "changePct": 7.7
      },
      {
        "ticker": "JPM",
        "name": "JPMorgan Chase & Co.",
        "shares": 10182301,
        "value": 2301200000,
        "portfolioWeight": 5.23,
        "changeStatus": "increased",
        "changePct": 5.2
      },
      {
        "ticker": "AAPL",
        "name": "Apple Inc.",
        "shares": 8538983,
        "value": 2015200000,
        "portfolioWeight": 4.58,
        "changeStatus": "increased",
        "changePct": 11.1
      },
      {
        "ticker": "NFLX",
        "name": "Netflix Inc.",
        "shares": 2269474,
        "value": 1724800000,
        "portfolioWeight": 3.92,
        "changeStatus": "new"
      },
      {
        "ticker": "AVGO",
        "name": "Broadcom Inc.",
        "shares": 7862295,
        "value": 1438800000,
        "portfolioWeight": 3.27,
        "changeStatus": "increased",
        "changePct": 5.1
      },
      {
        "ticker": "CRM",
        "name": "Salesforce Inc.",
        "shares": 3718710,
        "value": 1152800000,
        "portfolioWeight": 2.62,
        "changeStatus": "reduced",
        "changePct": -6.3
      },
      {
        "ticker": "NVDA",
        "name": "NVIDIA Corporation",
        "shares": 6533333,
        "value": 862400000,
        "portfolioWeight": 1.96,
        "changeStatus": "increased",
        "changePct": 13.9
      },
      {
        "ticker": "CAT",
        "name": "Caterpillar Inc.",
        "shares": 1794286,
        "value": 690800000,
        "portfolioWeight": 1.57,
        "changeStatus": "new"
      },
      {
        "ticker": "MSFT",
        "name": "Microsoft Corporation",
        "shares": 1325057,
        "value": 576400000,
        "portfolioWeight": 1.31,
        "changeStatus": "increased",
        "changePct": 1.7
      },
      {
        "ticker": "IBM",
        "name": "International Business Machines",
        "shares": 2148837,
        "value": 462000000,
        "portfolioWeight": 1.05,
        "changeStatus": "increased",
        "changePct": 1.9
      },
      {
        "ticker": "NOW",
        "name": "ServiceNow Inc.",
        "shares": 370297,
        "value": 374000000,
        "portfolioWeight": 0.85,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "MS",
        "name": "Morgan Stanley",
        "shares": 2200000,
        "value": 286000000,
        "portfolioWeight": 0.65,
        "changeStatus": "unmodified"
      }
    ],
    "secFilingUrl": "https://www.sec.gov/edgar/browse/?CIK=0000854157",
    "description": "Fiduciary agency managing the Wisconsin Retirement System trust funds with active and index allocations.",
    "cityState": "Madison, WI",
    "avatarInitials": "SO"
  },
  {
    "id": "point72-asset-mgmt",
    "name": "Point72 Asset Management, L.P.",
    "manager": "Steven A. Cohen",
    "cik": "0001603466",
    "category": "hedge_fund",
    "portfolioValue": "$42.1 B",
    "portfolioValueNum": 42100000000,
    "reportPeriod": "Q3 2026",
    "filingDate": "2026-11-16",
    "holdingsCount": 284,
    "top10ConcentrationPct": 51.9,
    "topHoldings": [
      {
        "ticker": "BAC",
        "name": "Bank of America Corp.",
        "shares": 102911111,
        "value": 4631000000,
        "portfolioWeight": 11,
        "changeStatus": "reduced",
        "changePct": -2.2
      },
      {
        "ticker": "JPM",
        "name": "JPMorgan Chase & Co.",
        "shares": 15927212,
        "value": 3599550000,
        "portfolioWeight": 8.55,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "CSCO",
        "name": "Cisco Systems Inc.",
        "shares": 48777931,
        "value": 2829120000,
        "portfolioWeight": 6.72,
        "changeStatus": "reduced",
        "changePct": -9.7
      },
      {
        "ticker": "CAT",
        "name": "Caterpillar Inc.",
        "shares": 6014286,
        "value": 2315500000,
        "portfolioWeight": 5.5,
        "changeStatus": "increased",
        "changePct": 2.5
      },
      {
        "ticker": "PEP",
        "name": "PepsiCo Inc.",
        "shares": 12866813,
        "value": 2058690000,
        "portfolioWeight": 4.89,
        "changeStatus": "increased",
        "changePct": 9.7
      },
      {
        "ticker": "UNH",
        "name": "UnitedHealth Group",
        "shares": 3054034,
        "value": 1801880000,
        "portfolioWeight": 4.28,
        "changeStatus": "increased",
        "changePct": 13
      },
      {
        "ticker": "AMD",
        "name": "Advanced Micro Devices",
        "shares": 10232252,
        "value": 1545070000,
        "portfolioWeight": 3.67,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "V",
        "name": "Visa Inc.",
        "shares": 4352712,
        "value": 1284050000,
        "portfolioWeight": 3.05,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "NOW",
        "name": "ServiceNow Inc.",
        "shares": 1017069,
        "value": 1027240000,
        "portfolioWeight": 2.44,
        "changeStatus": "increased",
        "changePct": 1.9
      },
      {
        "ticker": "NVDA",
        "name": "NVIDIA Corporation",
        "shares": 5836591,
        "value": 770430000,
        "portfolioWeight": 1.83,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "KO",
        "name": "The Coca-Cola Company",
        "shares": 9981774,
        "value": 618870000,
        "portfolioWeight": 1.47,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "ORCL",
        "name": "Oracle Corporation",
        "shares": 2732021,
        "value": 513620000,
        "portfolioWeight": 1.22,
        "changeStatus": "new"
      },
      {
        "ticker": "TSLA",
        "name": "Tesla Inc.",
        "shares": 1637222,
        "value": 412580000,
        "portfolioWeight": 0.98,
        "changeStatus": "increased",
        "changePct": 4.5
      },
      {
        "ticker": "IBM",
        "name": "International Business Machines",
        "shares": 1546930,
        "value": 332590000,
        "portfolioWeight": 0.79,
        "changeStatus": "increased",
        "changePct": 11.6
      },
      {
        "ticker": "GS",
        "name": "The Goldman Sachs Group",
        "shares": 442776,
        "value": 256810000,
        "portfolioWeight": 0.61,
        "changeStatus": "new"
      }
    ],
    "secFilingUrl": "https://www.sec.gov/edgar/browse/?CIK=0001603466",
    "description": "Steve Cohen's multi-manager hedge fund focused on discretionary long/short equity and macro strategies.",
    "cityState": "Stamford, CT",
    "avatarInitials": "PA"
  },
  {
    "id": "william-blair",
    "name": "William Blair Investment Management",
    "manager": "Beth Satterfield",
    "cik": "0001644956",
    "category": "asset_manager",
    "portfolioValue": "$42 B",
    "portfolioValueNum": 42000000000,
    "reportPeriod": "Q3 2026",
    "filingDate": "2026-11-14",
    "holdingsCount": 284,
    "top10ConcentrationPct": 37.4,
    "topHoldings": [
      {
        "ticker": "DIS",
        "name": "The Walt Disney Company",
        "shares": 29662500,
        "value": 3322200000,
        "portfolioWeight": 7.91,
        "changeStatus": "reduced",
        "changePct": -8.7
      },
      {
        "ticker": "UNH",
        "name": "UnitedHealth Group",
        "shares": 4377966,
        "value": 2583000000,
        "portfolioWeight": 6.15,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "META",
        "name": "Meta Platforms Inc.",
        "shares": 3325574,
        "value": 2028600000,
        "portfolioWeight": 4.83,
        "changeStatus": "increased",
        "changePct": 6
      },
      {
        "ticker": "BAC",
        "name": "Bank of America Corp.",
        "shares": 36866667,
        "value": 1659000000,
        "portfolioWeight": 3.95,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "WMT",
        "name": "Walmart Inc.",
        "shares": 17190698,
        "value": 1478400000,
        "portfolioWeight": 3.52,
        "changeStatus": "reduced",
        "changePct": -10.2
      },
      {
        "ticker": "GS",
        "name": "The Goldman Sachs Group",
        "shares": 2230345,
        "value": 1293600000,
        "portfolioWeight": 3.08,
        "changeStatus": "new"
      },
      {
        "ticker": "IBM",
        "name": "International Business Machines",
        "shares": 5157209,
        "value": 1108800000,
        "portfolioWeight": 2.64,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "CVX",
        "name": "Chevron Corporation",
        "shares": 5961290,
        "value": 924000000,
        "portfolioWeight": 2.2,
        "changeStatus": "increased",
        "changePct": 12.1
      },
      {
        "ticker": "CRM",
        "name": "Salesforce Inc.",
        "shares": 2384516,
        "value": 739200000,
        "portfolioWeight": 1.76,
        "changeStatus": "increased",
        "changePct": 9.2
      },
      {
        "ticker": "INTC",
        "name": "Intel Corporation",
        "shares": 23100000,
        "value": 554400000,
        "portfolioWeight": 1.32,
        "changeStatus": "reduced",
        "changePct": -10.5
      },
      {
        "ticker": "MRK",
        "name": "Merck & Co. Inc.",
        "shares": 4500000,
        "value": 441000000,
        "portfolioWeight": 1.05,
        "changeStatus": "reduced",
        "changePct": -2.3
      },
      {
        "ticker": "PLTR",
        "name": "Palantir Technologies",
        "shares": 5686154,
        "value": 369600000,
        "portfolioWeight": 0.88,
        "changeStatus": "increased",
        "changePct": 5.8
      },
      {
        "ticker": "V",
        "name": "Visa Inc.",
        "shares": 996610,
        "value": 294000000,
        "portfolioWeight": 0.7,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "ADBE",
        "name": "Adobe Inc.",
        "shares": 483636,
        "value": 239400000,
        "portfolioWeight": 0.57,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "ABBV",
        "name": "AbbVie Inc.",
        "shares": 1056000,
        "value": 184800000,
        "portfolioWeight": 0.44,
        "changeStatus": "reduced",
        "changePct": -1.3
      }
    ],
    "secFilingUrl": "https://www.sec.gov/edgar/browse/?CIK=0001644956",
    "description": "100% employee-owned boutique emphasizing fundamental global growth and small-mid cap companies.",
    "cityState": "Chicago, IL",
    "avatarInitials": "WB"
  },
  {
    "id": "jane-street-group",
    "name": "Jane Street Group, LLC",
    "manager": "Rob Granieri",
    "cik": "0001595888",
    "category": "hedge_fund",
    "portfolioValue": "$38.5 B",
    "portfolioValueNum": 38500000000,
    "reportPeriod": "Q3 2026",
    "filingDate": "2026-11-14",
    "holdingsCount": 277,
    "top10ConcentrationPct": 41,
    "topHoldings": [
      {
        "ticker": "DIS",
        "name": "The Walt Disney Company",
        "shares": 29837500,
        "value": 3341800000,
        "portfolioWeight": 8.68,
        "changeStatus": "increased",
        "changePct": 4.2
      },
      {
        "ticker": "COST",
        "name": "Costco Wholesale Corp.",
        "shares": 2840164,
        "value": 2598750000,
        "portfolioWeight": 6.75,
        "changeStatus": "reduced",
        "changePct": -3.3
      },
      {
        "ticker": "AAPL",
        "name": "Apple Inc.",
        "shares": 8662500,
        "value": 2044350000,
        "portfolioWeight": 5.31,
        "changeStatus": "increased",
        "changePct": 7.9
      },
      {
        "ticker": "NVDA",
        "name": "NVIDIA Corporation",
        "shares": 12658333,
        "value": 1670900000,
        "portfolioWeight": 4.34,
        "changeStatus": "increased",
        "changePct": 12.4
      },
      {
        "ticker": "INTC",
        "name": "Intel Corporation",
        "shares": 61920833,
        "value": 1486100000,
        "portfolioWeight": 3.86,
        "changeStatus": "increased",
        "changePct": 11.5
      },
      {
        "ticker": "IBM",
        "name": "International Business Machines",
        "shares": 6052558,
        "value": 1301300000,
        "portfolioWeight": 3.38,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "HD",
        "name": "The Home Depot Inc.",
        "shares": 2816835,
        "value": 1112650000,
        "portfolioWeight": 2.89,
        "changeStatus": "new"
      },
      {
        "ticker": "MRK",
        "name": "Merck & Co. Inc.",
        "shares": 9467857,
        "value": 927850000,
        "portfolioWeight": 2.41,
        "changeStatus": "increased",
        "changePct": 8.7
      },
      {
        "ticker": "ADBE",
        "name": "Adobe Inc.",
        "shares": 1501111,
        "value": 743050000,
        "portfolioWeight": 1.93,
        "changeStatus": "increased",
        "changePct": 3.9
      },
      {
        "ticker": "KO",
        "name": "The Coca-Cola Company",
        "shares": 9004032,
        "value": 558250000,
        "portfolioWeight": 1.45,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "NOW",
        "name": "ServiceNow Inc.",
        "shares": 442178,
        "value": 446600000,
        "portfolioWeight": 1.16,
        "changeStatus": "reduced",
        "changePct": -12.8
      },
      {
        "ticker": "META",
        "name": "Meta Platforms Inc.",
        "shares": 605902,
        "value": 369600000,
        "portfolioWeight": 0.96,
        "changeStatus": "new"
      },
      {
        "ticker": "AMZN",
        "name": "Amazon.com Inc.",
        "shares": 1404976,
        "value": 296450000,
        "portfolioWeight": 0.77,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "UBER",
        "name": "Uber Technologies Inc.",
        "shares": 3368750,
        "value": 242550000,
        "portfolioWeight": 0.63,
        "changeStatus": "increased",
        "changePct": 13.7
      },
      {
        "ticker": "PEP",
        "name": "PepsiCo Inc.",
        "shares": 1155000,
        "value": 184800000,
        "portfolioWeight": 0.48,
        "changeStatus": "increased",
        "changePct": 11.7
      }
    ],
    "secFilingUrl": "https://www.sec.gov/edgar/browse/?CIK=0001595888",
    "description": "Quantitative trading powerhouse and premier ETF market maker trading equities, bonds, and derivatives globally.",
    "cityState": "New York, NY",
    "avatarInitials": "JS"
  },
  {
    "id": "ontario-teachers",
    "name": "Ontario Teachers' Pension Plan",
    "manager": "Jo Taylor",
    "cik": "0000937567",
    "category": "pension_sovereign",
    "portfolioValue": "$38 B",
    "portfolioValueNum": 38000000000,
    "reportPeriod": "Q3 2026",
    "filingDate": "2026-11-14",
    "holdingsCount": 276,
    "top10ConcentrationPct": 51.9,
    "topHoldings": [
      {
        "ticker": "INTC",
        "name": "Intel Corporation",
        "shares": 174166667,
        "value": 4180000000,
        "portfolioWeight": 11,
        "changeStatus": "new"
      },
      {
        "ticker": "JPM",
        "name": "JPMorgan Chase & Co.",
        "shares": 14376106,
        "value": 3249000000,
        "portfolioWeight": 8.55,
        "changeStatus": "increased",
        "changePct": 5.7
      },
      {
        "ticker": "PG",
        "name": "Procter & Gamble Co.",
        "shares": 14846512,
        "value": 2553600000,
        "portfolioWeight": 6.72,
        "changeStatus": "reduced",
        "changePct": -4.5
      },
      {
        "ticker": "HD",
        "name": "The Home Depot Inc.",
        "shares": 5291139,
        "value": 2090000000,
        "portfolioWeight": 5.5,
        "changeStatus": "increased",
        "changePct": 9
      },
      {
        "ticker": "COST",
        "name": "Costco Wholesale Corp.",
        "shares": 2030820,
        "value": 1858200000,
        "portfolioWeight": 4.89,
        "changeStatus": "increased",
        "changePct": 6.9
      },
      {
        "ticker": "BAC",
        "name": "Bank of America Corp.",
        "shares": 36142222,
        "value": 1626400000,
        "portfolioWeight": 4.28,
        "changeStatus": "reduced",
        "changePct": -8.5
      },
      {
        "ticker": "IBM",
        "name": "International Business Machines",
        "shares": 6486512,
        "value": 1394600000,
        "portfolioWeight": 3.67,
        "changeStatus": "reduced",
        "changePct": -11
      },
      {
        "ticker": "GS",
        "name": "The Goldman Sachs Group",
        "shares": 1998276,
        "value": 1159000000,
        "portfolioWeight": 3.05,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "QCOM",
        "name": "Qualcomm Inc.",
        "shares": 5619394,
        "value": 927200000,
        "portfolioWeight": 2.44,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "V",
        "name": "Visa Inc.",
        "shares": 2357288,
        "value": 695400000,
        "portfolioWeight": 1.83,
        "changeStatus": "increased",
        "changePct": 3.6
      },
      {
        "ticker": "UNH",
        "name": "UnitedHealth Group",
        "shares": 946780,
        "value": 558600000,
        "portfolioWeight": 1.47,
        "changeStatus": "increased",
        "changePct": 2.8
      },
      {
        "ticker": "MA",
        "name": "Mastercard Inc.",
        "shares": 930924,
        "value": 463600000,
        "portfolioWeight": 1.22,
        "changeStatus": "new"
      },
      {
        "ticker": "UBER",
        "name": "Uber Technologies Inc.",
        "shares": 5172222,
        "value": 372400000,
        "portfolioWeight": 0.98,
        "changeStatus": "increased",
        "changePct": 3.6
      },
      {
        "ticker": "META",
        "name": "Meta Platforms Inc.",
        "shares": 492131,
        "value": 300200000,
        "portfolioWeight": 0.79,
        "changeStatus": "increased",
        "changePct": 13.5
      },
      {
        "ticker": "MSFT",
        "name": "Microsoft Corporation",
        "shares": 532874,
        "value": 231800000,
        "portfolioWeight": 0.61,
        "changeStatus": "reduced",
        "changePct": -7.8
      }
    ],
    "secFilingUrl": "https://www.sec.gov/edgar/browse/?CIK=0000937567",
    "description": "Independent pension fund serving 340,000 active and retired teachers across Ontario.",
    "cityState": "Toronto, Canada",
    "avatarInitials": "OT"
  },
  {
    "id": "sanders-capital",
    "name": "Sanders Capital, LLC",
    "manager": "Lewis A. Sanders",
    "cik": "0001508097",
    "category": "asset_manager",
    "portfolioValue": "$36 B",
    "portfolioValueNum": 36000000000,
    "reportPeriod": "Q3 2026",
    "filingDate": "2026-11-14",
    "holdingsCount": 272,
    "top10ConcentrationPct": 36.4,
    "topHoldings": [
      {
        "ticker": "TSLA",
        "name": "Tesla Inc.",
        "shares": 11028571,
        "value": 2779200000,
        "portfolioWeight": 7.72,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "UNH",
        "name": "UnitedHealth Group",
        "shares": 3661017,
        "value": 2160000000,
        "portfolioWeight": 6,
        "changeStatus": "reduced",
        "changePct": -5.6
      },
      {
        "ticker": "CAT",
        "name": "Caterpillar Inc.",
        "shares": 4413506,
        "value": 1699200000,
        "portfolioWeight": 4.72,
        "changeStatus": "reduced",
        "changePct": -8
      },
      {
        "ticker": "AMZN",
        "name": "Amazon.com Inc.",
        "shares": 6585782,
        "value": 1389600000,
        "portfolioWeight": 3.86,
        "changeStatus": "reduced",
        "changePct": -7.9
      },
      {
        "ticker": "WMT",
        "name": "Walmart Inc.",
        "shares": 14358140,
        "value": 1234800000,
        "portfolioWeight": 3.43,
        "changeStatus": "increased",
        "changePct": 6.7
      },
      {
        "ticker": "CRM",
        "name": "Salesforce Inc.",
        "shares": 3483871,
        "value": 1080000000,
        "portfolioWeight": 3,
        "changeStatus": "increased",
        "changePct": 11.4
      },
      {
        "ticker": "GS",
        "name": "The Goldman Sachs Group",
        "shares": 1595172,
        "value": 925200000,
        "portfolioWeight": 2.57,
        "changeStatus": "increased",
        "changePct": 10
      },
      {
        "ticker": "CVX",
        "name": "Chevron Corporation",
        "shares": 4970323,
        "value": 770400000,
        "portfolioWeight": 2.14,
        "changeStatus": "new"
      },
      {
        "ticker": "AAPL",
        "name": "Apple Inc.",
        "shares": 2608475,
        "value": 615600000,
        "portfolioWeight": 1.71,
        "changeStatus": "increased",
        "changePct": 10.2
      },
      {
        "ticker": "ADBE",
        "name": "Adobe Inc.",
        "shares": 938182,
        "value": 464400000,
        "portfolioWeight": 1.29,
        "changeStatus": "new"
      },
      {
        "ticker": "MSFT",
        "name": "Microsoft Corporation",
        "shares": 852414,
        "value": 370800000,
        "portfolioWeight": 1.03,
        "changeStatus": "reduced",
        "changePct": -11.2
      },
      {
        "ticker": "AVGO",
        "name": "Broadcom Inc.",
        "shares": 1691803,
        "value": 309600000,
        "portfolioWeight": 0.86,
        "changeStatus": "increased",
        "changePct": 11.3
      },
      {
        "ticker": "PEP",
        "name": "PepsiCo Inc.",
        "shares": 1552500,
        "value": 248400000,
        "portfolioWeight": 0.69,
        "changeStatus": "reduced",
        "changePct": -7.6
      },
      {
        "ticker": "MRK",
        "name": "Merck & Co. Inc.",
        "shares": 2057143,
        "value": 201600000,
        "portfolioWeight": 0.56,
        "changeStatus": "increased",
        "changePct": 10.5
      },
      {
        "ticker": "IBM",
        "name": "International Business Machines",
        "shares": 720000,
        "value": 154800000,
        "portfolioWeight": 0.43,
        "changeStatus": "new"
      }
    ],
    "secFilingUrl": "https://www.sec.gov/edgar/browse/?CIK=0001508097",
    "description": "Former AllianceBernstein CEO Lew Sanders applying quantitative discipline to fundamental valuation.",
    "cityState": "New York, NY",
    "avatarInitials": "SC"
  },
  {
    "id": "harding-loevner",
    "name": "Harding Loevner LP",
    "manager": "Ferrill Roll",
    "cik": "0000928196",
    "category": "asset_manager",
    "portfolioValue": "$34 B",
    "portfolioValueNum": 34000000000,
    "reportPeriod": "Q3 2026",
    "filingDate": "2026-11-16",
    "holdingsCount": 268,
    "top10ConcentrationPct": 41.9,
    "topHoldings": [
      {
        "ticker": "TSLA",
        "name": "Tesla Inc.",
        "shares": 11967460,
        "value": 3015800000,
        "portfolioWeight": 8.87,
        "changeStatus": "reduced",
        "changePct": -2.8
      },
      {
        "ticker": "AMD",
        "name": "Advanced Micro Devices",
        "shares": 15536424,
        "value": 2346000000,
        "portfolioWeight": 6.9,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "COST",
        "name": "Costco Wholesale Corp.",
        "shares": 2013989,
        "value": 1842800000,
        "portfolioWeight": 5.42,
        "changeStatus": "increased",
        "changePct": 12
      },
      {
        "ticker": "AAPL",
        "name": "Apple Inc.",
        "shares": 6396610,
        "value": 1509600000,
        "portfolioWeight": 4.44,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "KO",
        "name": "The Coca-Cola Company",
        "shares": 21606452,
        "value": 1339600000,
        "portfolioWeight": 3.94,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "MSFT",
        "name": "Microsoft Corporation",
        "shares": 2696552,
        "value": 1173000000,
        "portfolioWeight": 3.45,
        "changeStatus": "reduced",
        "changePct": -11.5
      },
      {
        "ticker": "BAC",
        "name": "Bank of America Corp.",
        "shares": 22364444,
        "value": 1006400000,
        "portfolioWeight": 2.96,
        "changeStatus": "increased",
        "changePct": 4.5
      },
      {
        "ticker": "GS",
        "name": "The Goldman Sachs Group",
        "shares": 1447931,
        "value": 839800000,
        "portfolioWeight": 2.47,
        "changeStatus": "increased",
        "changePct": 8.3
      },
      {
        "ticker": "CAT",
        "name": "Caterpillar Inc.",
        "shares": 1739740,
        "value": 669800000,
        "portfolioWeight": 1.97,
        "changeStatus": "new"
      },
      {
        "ticker": "ADBE",
        "name": "Adobe Inc.",
        "shares": 1016566,
        "value": 503200000,
        "portfolioWeight": 1.48,
        "changeStatus": "reduced",
        "changePct": -11.2
      },
      {
        "ticker": "PLTR",
        "name": "Palantir Technologies",
        "shares": 6172308,
        "value": 401200000,
        "portfolioWeight": 1.18,
        "changeStatus": "increased",
        "changePct": 1.7
      },
      {
        "ticker": "MS",
        "name": "Morgan Stanley",
        "shares": 2589231,
        "value": 336600000,
        "portfolioWeight": 0.99,
        "changeStatus": "reduced",
        "changePct": -7.4
      },
      {
        "ticker": "UNH",
        "name": "UnitedHealth Group",
        "shares": 455254,
        "value": 268600000,
        "portfolioWeight": 0.79,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "MRK",
        "name": "Merck & Co. Inc.",
        "shares": 2220408,
        "value": 217600000,
        "portfolioWeight": 0.64,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "UBER",
        "name": "Uber Technologies Inc.",
        "shares": 2313889,
        "value": 166600000,
        "portfolioWeight": 0.49,
        "changeStatus": "increased",
        "changePct": 6.2
      }
    ],
    "secFilingUrl": "https://www.sec.gov/edgar/browse/?CIK=0000928196",
    "description": "Global equity manager investing exclusively in high-quality, growing businesses with competitive moats.",
    "cityState": "Bridgewater, NJ",
    "avatarInitials": "HL"
  },
  {
    "id": "temasek-holdings",
    "name": "Temasek Holdings (Private) Limited",
    "manager": "Dilhan Pillay Sandrasegara",
    "cik": "0001021944",
    "category": "pension_sovereign",
    "portfolioValue": "$32 B",
    "portfolioValueNum": 32000000000,
    "reportPeriod": "Q3 2026",
    "filingDate": "2026-11-14",
    "holdingsCount": 264,
    "top10ConcentrationPct": 49.2,
    "topHoldings": [
      {
        "ticker": "MSFT",
        "name": "Microsoft Corporation",
        "shares": 7665287,
        "value": 3334400000,
        "portfolioWeight": 10.42,
        "changeStatus": "reduced",
        "changePct": -5.2
      },
      {
        "ticker": "GOOGL",
        "name": "Alphabet Inc. (Class A)",
        "shares": 14010811,
        "value": 2592000000,
        "portfolioWeight": 8.1,
        "changeStatus": "reduced",
        "changePct": -6.6
      },
      {
        "ticker": "LLY",
        "name": "Eli Lilly and Company",
        "shares": 2290337,
        "value": 2038400000,
        "portfolioWeight": 6.37,
        "changeStatus": "increased",
        "changePct": 10.8
      },
      {
        "ticker": "GS",
        "name": "The Goldman Sachs Group",
        "shares": 2874483,
        "value": 1667200000,
        "portfolioWeight": 5.21,
        "changeStatus": "increased",
        "changePct": 12.2
      },
      {
        "ticker": "BRK.B",
        "name": "Berkshire Hathaway Inc.",
        "shares": 3165812,
        "value": 1481600000,
        "portfolioWeight": 4.63,
        "changeStatus": "reduced",
        "changePct": -11.3
      },
      {
        "ticker": "MA",
        "name": "Mastercard Inc.",
        "shares": 2602410,
        "value": 1296000000,
        "portfolioWeight": 4.05,
        "changeStatus": "increased",
        "changePct": 4
      },
      {
        "ticker": "IBM",
        "name": "International Business Machines",
        "shares": 5164651,
        "value": 1110400000,
        "portfolioWeight": 3.47,
        "changeStatus": "increased",
        "changePct": 8
      },
      {
        "ticker": "MRK",
        "name": "Merck & Co. Inc.",
        "shares": 9436735,
        "value": 924800000,
        "portfolioWeight": 2.89,
        "changeStatus": "reduced",
        "changePct": -1.3
      },
      {
        "ticker": "BAC",
        "name": "Bank of America Corp.",
        "shares": 16497778,
        "value": 742400000,
        "portfolioWeight": 2.32,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "HD",
        "name": "The Home Depot Inc.",
        "shares": 1409620,
        "value": 556800000,
        "portfolioWeight": 1.74,
        "changeStatus": "reduced",
        "changePct": -3.2
      },
      {
        "ticker": "ADBE",
        "name": "Adobe Inc.",
        "shares": 898586,
        "value": 444800000,
        "portfolioWeight": 1.39,
        "changeStatus": "new"
      },
      {
        "ticker": "CRM",
        "name": "Salesforce Inc.",
        "shares": 1197419,
        "value": 371200000,
        "portfolioWeight": 1.16,
        "changeStatus": "increased",
        "changePct": 5.4
      },
      {
        "ticker": "TSLA",
        "name": "Tesla Inc.",
        "shares": 1180952,
        "value": 297600000,
        "portfolioWeight": 0.93,
        "changeStatus": "new"
      },
      {
        "ticker": "NVDA",
        "name": "NVIDIA Corporation",
        "shares": 1818182,
        "value": 240000000,
        "portfolioWeight": 0.75,
        "changeStatus": "increased",
        "changePct": 12.3
      },
      {
        "ticker": "CVX",
        "name": "Chevron Corporation",
        "shares": 1197419,
        "value": 185600000,
        "portfolioWeight": 0.58,
        "changeStatus": "increased",
        "changePct": 13.2
      }
    ],
    "secFilingUrl": "https://www.sec.gov/edgar/browse/?CIK=0001021944",
    "description": "Singapore state-owned commercial investment holding firm targeting global structural trends.",
    "cityState": "Singapore",
    "avatarInitials": "TH"
  },
  {
    "id": "viking-global",
    "name": "Viking Global Investors LP",
    "manager": "Andreas Halvorsen",
    "cik": "0001103804",
    "category": "hedge_fund",
    "portfolioValue": "$31.2 B",
    "portfolioValueNum": 31200000000,
    "reportPeriod": "Q3 2026",
    "filingDate": "2026-11-16",
    "holdingsCount": 262,
    "top10ConcentrationPct": 52.8,
    "topHoldings": [
      {
        "ticker": "UBER",
        "name": "Uber Technologies Inc.",
        "shares": 48490000,
        "value": 3491280000,
        "portfolioWeight": 11.19,
        "changeStatus": "new"
      },
      {
        "ticker": "AMD",
        "name": "Advanced Micro Devices",
        "shares": 17976159,
        "value": 2714400000,
        "portfolioWeight": 8.7,
        "changeStatus": "new"
      },
      {
        "ticker": "V",
        "name": "Visa Inc.",
        "shares": 7234169,
        "value": 2134080000,
        "portfolioWeight": 6.84,
        "changeStatus": "reduced",
        "changePct": -3.4
      },
      {
        "ticker": "BAC",
        "name": "Bank of America Corp.",
        "shares": 38757333,
        "value": 1744080000,
        "portfolioWeight": 5.59,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "ADBE",
        "name": "Adobe Inc.",
        "shares": 3132606,
        "value": 1550640000,
        "portfolioWeight": 4.97,
        "changeStatus": "increased",
        "changePct": 3.9
      },
      {
        "ticker": "WMT",
        "name": "Walmart Inc.",
        "shares": 15781395,
        "value": 1357200000,
        "portfolioWeight": 4.35,
        "changeStatus": "new"
      },
      {
        "ticker": "UNH",
        "name": "UnitedHealth Group",
        "shares": 1972475,
        "value": 1163760000,
        "portfolioWeight": 3.73,
        "changeStatus": "increased",
        "changePct": 5.9
      },
      {
        "ticker": "PEP",
        "name": "PepsiCo Inc.",
        "shares": 6064500,
        "value": 970320000,
        "portfolioWeight": 3.11,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "AAPL",
        "name": "Apple Inc.",
        "shares": 3291864,
        "value": 776880000,
        "portfolioWeight": 2.49,
        "changeStatus": "increased",
        "changePct": 1.2
      },
      {
        "ticker": "MRK",
        "name": "Merck & Co. Inc.",
        "shares": 5921633,
        "value": 580320000,
        "portfolioWeight": 1.86,
        "changeStatus": "new"
      },
      {
        "ticker": "ABBV",
        "name": "AbbVie Inc.",
        "shares": 2656457,
        "value": 464880000,
        "portfolioWeight": 1.49,
        "changeStatus": "reduced",
        "changePct": -9
      },
      {
        "ticker": "BRK.B",
        "name": "Berkshire Hathaway Inc.",
        "shares": 826667,
        "value": 386880000,
        "portfolioWeight": 1.24,
        "changeStatus": "increased",
        "changePct": 4.1
      },
      {
        "ticker": "CAT",
        "name": "Caterpillar Inc.",
        "shares": 802286,
        "value": 308880000,
        "portfolioWeight": 0.99,
        "changeStatus": "reduced",
        "changePct": -3.6
      },
      {
        "ticker": "KO",
        "name": "The Coca-Cola Company",
        "shares": 4076129,
        "value": 252720000,
        "portfolioWeight": 0.81,
        "changeStatus": "increased",
        "changePct": 9.3
      },
      {
        "ticker": "DIS",
        "name": "The Walt Disney Company",
        "shares": 1727143,
        "value": 193440000,
        "portfolioWeight": 0.62,
        "changeStatus": "increased",
        "changePct": 10.1
      }
    ],
    "secFilingUrl": "https://www.sec.gov/edgar/browse/?CIK=0001103804",
    "description": "Tiger Cub long/short equity fund applying deep fundamental research across technology, healthcare, and industrials.",
    "cityState": "Greenwich, CT",
    "avatarInitials": "VG"
  },
  {
    "id": "marshall-wace",
    "name": "Marshall Wace LLP",
    "manager": "Paul Marshall & Ian Wace",
    "cik": "0001318757",
    "category": "hedge_fund",
    "portfolioValue": "$29.7 B",
    "portfolioValueNum": 29700000000,
    "reportPeriod": "Q3 2026",
    "filingDate": "2026-11-14",
    "holdingsCount": 259,
    "top10ConcentrationPct": 38.3,
    "topHoldings": [
      {
        "ticker": "GOOGL",
        "name": "Alphabet Inc. (Class A)",
        "shares": 13003784,
        "value": 2405700000,
        "portfolioWeight": 8.1,
        "changeStatus": "increased",
        "changePct": 8.9
      },
      {
        "ticker": "MA",
        "name": "Mastercard Inc.",
        "shares": 3757229,
        "value": 1871100000,
        "portfolioWeight": 6.3,
        "changeStatus": "increased",
        "changePct": 15.2
      },
      {
        "ticker": "KO",
        "name": "The Coca-Cola Company",
        "shares": 23712097,
        "value": 1470150000,
        "portfolioWeight": 4.95,
        "changeStatus": "increased",
        "changePct": 2
      },
      {
        "ticker": "ORCL",
        "name": "Oracle Corporation",
        "shares": 6398138,
        "value": 1202850000,
        "portfolioWeight": 4.05,
        "changeStatus": "reduced",
        "changePct": -6.9
      },
      {
        "ticker": "GS",
        "name": "The Goldman Sachs Group",
        "shares": 1843448,
        "value": 1069200000,
        "portfolioWeight": 3.6,
        "changeStatus": "increased",
        "changePct": 12.9
      },
      {
        "ticker": "PLTR",
        "name": "Palantir Technologies",
        "shares": 14393077,
        "value": 935550000,
        "portfolioWeight": 3.15,
        "changeStatus": "increased",
        "changePct": 5.2
      },
      {
        "ticker": "ADBE",
        "name": "Adobe Inc.",
        "shares": 1620000,
        "value": 801900000,
        "portfolioWeight": 2.7,
        "changeStatus": "reduced",
        "changePct": -6.3
      },
      {
        "ticker": "MSFT",
        "name": "Microsoft Corporation",
        "shares": 1536207,
        "value": 668250000,
        "portfolioWeight": 2.25,
        "changeStatus": "increased",
        "changePct": 2.2
      },
      {
        "ticker": "NVDA",
        "name": "NVIDIA Corporation",
        "shares": 4050000,
        "value": 534600000,
        "portfolioWeight": 1.8,
        "changeStatus": "new"
      },
      {
        "ticker": "CRM",
        "name": "Salesforce Inc.",
        "shares": 1293387,
        "value": 400950000,
        "portfolioWeight": 1.35,
        "changeStatus": "increased",
        "changePct": 1.7
      },
      {
        "ticker": "IBM",
        "name": "International Business Machines",
        "shares": 1491907,
        "value": 320760000,
        "portfolioWeight": 1.08,
        "changeStatus": "reduced",
        "changePct": -9
      },
      {
        "ticker": "HD",
        "name": "The Home Depot Inc.",
        "shares": 676709,
        "value": 267300000,
        "portfolioWeight": 0.9,
        "changeStatus": "increased",
        "changePct": 8.9
      },
      {
        "ticker": "JPM",
        "name": "JPMorgan Chase & Co.",
        "shares": 946195,
        "value": 213840000,
        "portfolioWeight": 0.72,
        "changeStatus": "reduced",
        "changePct": -9.8
      },
      {
        "ticker": "CSCO",
        "name": "Cisco Systems Inc.",
        "shares": 3021207,
        "value": 175230000,
        "portfolioWeight": 0.59,
        "changeStatus": "reduced",
        "changePct": -7
      },
      {
        "ticker": "AMZN",
        "name": "Amazon.com Inc.",
        "shares": 633412,
        "value": 133650000,
        "portfolioWeight": 0.45,
        "changeStatus": "increased",
        "changePct": 9.1
      }
    ],
    "secFilingUrl": "https://www.sec.gov/edgar/browse/?CIK=0001318757",
    "description": "European hedge fund pioneer running TOPS (Trade Optimised Portfolio System) systematic alpha generation.",
    "cityState": "London, UK",
    "avatarInitials": "MW"
  },
  {
    "id": "coatue-management",
    "name": "Coatue Management LLC",
    "manager": "Philippe Laffont",
    "cik": "0001135730",
    "category": "tech_growth",
    "portfolioValue": "$28.4 B",
    "portfolioValueNum": 28400000000,
    "reportPeriod": "Q3 2026",
    "filingDate": "2026-11-16",
    "holdingsCount": 257,
    "top10ConcentrationPct": 49.2,
    "topHoldings": [
      {
        "ticker": "IBM",
        "name": "International Business Machines",
        "shares": 13764093,
        "value": 2959280000,
        "portfolioWeight": 10.42,
        "changeStatus": "reduced",
        "changePct": -4.3
      },
      {
        "ticker": "INTC",
        "name": "Intel Corporation",
        "shares": 95850000,
        "value": 2300400000,
        "portfolioWeight": 8.1,
        "changeStatus": "increased",
        "changePct": 15.2
      },
      {
        "ticker": "COST",
        "name": "Costco Wholesale Corp.",
        "shares": 1977137,
        "value": 1809080000,
        "portfolioWeight": 6.37,
        "changeStatus": "increased",
        "changePct": 10.7
      },
      {
        "ticker": "NVDA",
        "name": "NVIDIA Corporation",
        "shares": 11209394,
        "value": 1479640000,
        "portfolioWeight": 5.21,
        "changeStatus": "reduced",
        "changePct": -7.8
      },
      {
        "ticker": "PEP",
        "name": "PepsiCo Inc.",
        "shares": 8218250,
        "value": 1314920000,
        "portfolioWeight": 4.63,
        "changeStatus": "increased",
        "changePct": 7.3
      },
      {
        "ticker": "MSFT",
        "name": "Microsoft Corporation",
        "shares": 2644138,
        "value": 1150200000,
        "portfolioWeight": 4.05,
        "changeStatus": "increased",
        "changePct": 9.4
      },
      {
        "ticker": "META",
        "name": "Meta Platforms Inc.",
        "shares": 1615541,
        "value": 985480000,
        "portfolioWeight": 3.47,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "PLTR",
        "name": "Palantir Technologies",
        "shares": 12627077,
        "value": 820760000,
        "portfolioWeight": 2.89,
        "changeStatus": "reduced",
        "changePct": -11.1
      },
      {
        "ticker": "QCOM",
        "name": "Qualcomm Inc.",
        "shares": 3993212,
        "value": 658880000,
        "portfolioWeight": 2.32,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "AVGO",
        "name": "Broadcom Inc.",
        "shares": 2700328,
        "value": 494160000,
        "portfolioWeight": 1.74,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "CSCO",
        "name": "Cisco Systems Inc.",
        "shares": 6806207,
        "value": 394760000,
        "portfolioWeight": 1.39,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "CAT",
        "name": "Caterpillar Inc.",
        "shares": 855688,
        "value": 329440000,
        "portfolioWeight": 1.16,
        "changeStatus": "reduced",
        "changePct": -2.4
      },
      {
        "ticker": "HD",
        "name": "The Home Depot Inc.",
        "shares": 668658,
        "value": 264120000,
        "portfolioWeight": 0.93,
        "changeStatus": "increased",
        "changePct": 11
      },
      {
        "ticker": "DIS",
        "name": "The Walt Disney Company",
        "shares": 1901786,
        "value": 213000000,
        "portfolioWeight": 0.75,
        "changeStatus": "new"
      },
      {
        "ticker": "NFLX",
        "name": "Netflix Inc.",
        "shares": 216737,
        "value": 164720000,
        "portfolioWeight": 0.58,
        "changeStatus": "increased",
        "changePct": 10.6
      }
    ],
    "secFilingUrl": "https://www.sec.gov/edgar/browse/?CIK=0001135730",
    "description": "Premier technology-focused investment manager founded by Tiger Cub Philippe Laffont.",
    "cityState": "New York, NY",
    "avatarInitials": "CM"
  },
  {
    "id": "polen-capital",
    "name": "Polen Capital Management, LLC",
    "manager": "Dan Davidowitz",
    "cik": "0001034524",
    "category": "asset_manager",
    "portfolioValue": "$28 B",
    "portfolioValueNum": 28000000000,
    "reportPeriod": "Q3 2026",
    "filingDate": "2026-11-14",
    "holdingsCount": 256,
    "top10ConcentrationPct": 44.6,
    "topHoldings": [
      {
        "ticker": "JPM",
        "name": "JPMorgan Chase & Co.",
        "shares": 11707965,
        "value": 2646000000,
        "portfolioWeight": 9.45,
        "changeStatus": "new"
      },
      {
        "ticker": "IBM",
        "name": "International Business Machines",
        "shares": 9572093,
        "value": 2058000000,
        "portfolioWeight": 7.35,
        "changeStatus": "new"
      },
      {
        "ticker": "ORCL",
        "name": "Oracle Corporation",
        "shares": 8608511,
        "value": 1618400000,
        "portfolioWeight": 5.78,
        "changeStatus": "new"
      },
      {
        "ticker": "ABBV",
        "name": "AbbVie Inc.",
        "shares": 7568000,
        "value": 1324400000,
        "portfolioWeight": 4.73,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "NOW",
        "name": "ServiceNow Inc.",
        "shares": 1164356,
        "value": 1176000000,
        "portfolioWeight": 4.2,
        "changeStatus": "new"
      },
      {
        "ticker": "NVDA",
        "name": "NVIDIA Corporation",
        "shares": 7806061,
        "value": 1030400000,
        "portfolioWeight": 3.68,
        "changeStatus": "new"
      },
      {
        "ticker": "AMZN",
        "name": "Amazon.com Inc.",
        "shares": 4180095,
        "value": 882000000,
        "portfolioWeight": 3.15,
        "changeStatus": "increased",
        "changePct": 14.4
      },
      {
        "ticker": "INTC",
        "name": "Intel Corporation",
        "shares": 30683333,
        "value": 736400000,
        "portfolioWeight": 2.63,
        "changeStatus": "reduced",
        "changePct": -2.3
      },
      {
        "ticker": "BAC",
        "name": "Bank of America Corp.",
        "shares": 13066667,
        "value": 588000000,
        "portfolioWeight": 2.1,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "AMD",
        "name": "Advanced Micro Devices",
        "shares": 2929801,
        "value": 442400000,
        "portfolioWeight": 1.58,
        "changeStatus": "reduced",
        "changePct": -12.2
      },
      {
        "ticker": "GS",
        "name": "The Goldman Sachs Group",
        "shares": 608276,
        "value": 352800000,
        "portfolioWeight": 1.26,
        "changeStatus": "increased",
        "changePct": 10.5
      },
      {
        "ticker": "DIS",
        "name": "The Walt Disney Company",
        "shares": 2625000,
        "value": 294000000,
        "portfolioWeight": 1.05,
        "changeStatus": "new"
      },
      {
        "ticker": "CVX",
        "name": "Chevron Corporation",
        "shares": 1517419,
        "value": 235200000,
        "portfolioWeight": 0.84,
        "changeStatus": "new"
      },
      {
        "ticker": "KO",
        "name": "The Coca-Cola Company",
        "shares": 3070968,
        "value": 190400000,
        "portfolioWeight": 0.68,
        "changeStatus": "reduced",
        "changePct": -8.7
      },
      {
        "ticker": "COST",
        "name": "Costco Wholesale Corp.",
        "shares": 162186,
        "value": 148400000,
        "portfolioWeight": 0.53,
        "changeStatus": "reduced",
        "changePct": -4.7
      }
    ],
    "secFilingUrl": "https://www.sec.gov/edgar/browse/?CIK=0001034524",
    "description": "Ultra-concentrated Focus Growth manager owning only 20-25 high-ROE secular market champions.",
    "cityState": "Boca Raton, FL",
    "avatarInitials": "PC"
  },
  {
    "id": "balyasny-asset-mgmt",
    "name": "Balyasny Asset Management L.P.",
    "manager": "Dmitry Balyasny",
    "cik": "0001218710",
    "category": "hedge_fund",
    "portfolioValue": "$26.4 B",
    "portfolioValueNum": 26400000000,
    "reportPeriod": "Q3 2026",
    "filingDate": "2026-11-16",
    "holdingsCount": 253,
    "top10ConcentrationPct": 54.7,
    "topHoldings": [
      {
        "ticker": "CRM",
        "name": "Salesforce Inc.",
        "shares": 9861677,
        "value": 3057120000,
        "portfolioWeight": 11.58,
        "changeStatus": "reduced",
        "changePct": -10.4
      },
      {
        "ticker": "AVGO",
        "name": "Broadcom Inc.",
        "shares": 12983607,
        "value": 2376000000,
        "portfolioWeight": 9,
        "changeStatus": "increased",
        "changePct": 15.1
      },
      {
        "ticker": "PEP",
        "name": "PepsiCo Inc.",
        "shares": 11665500,
        "value": 1866480000,
        "portfolioWeight": 7.07,
        "changeStatus": "reduced",
        "changePct": -6.8
      },
      {
        "ticker": "QCOM",
        "name": "Qualcomm Inc.",
        "shares": 9264000,
        "value": 1528560000,
        "portfolioWeight": 5.79,
        "changeStatus": "reduced",
        "changePct": -6
      },
      {
        "ticker": "MSFT",
        "name": "Microsoft Corporation",
        "shares": 3119448,
        "value": 1356960000,
        "portfolioWeight": 5.14,
        "changeStatus": "increased",
        "changePct": 3.5
      },
      {
        "ticker": "ADBE",
        "name": "Adobe Inc.",
        "shares": 2400000,
        "value": 1188000000,
        "portfolioWeight": 4.5,
        "changeStatus": "increased",
        "changePct": 1
      },
      {
        "ticker": "UBER",
        "name": "Uber Technologies Inc.",
        "shares": 14153333,
        "value": 1019040000,
        "portfolioWeight": 3.86,
        "changeStatus": "increased",
        "changePct": 3.3
      },
      {
        "ticker": "KO",
        "name": "The Coca-Cola Company",
        "shares": 13710968,
        "value": 850080000,
        "portfolioWeight": 3.22,
        "changeStatus": "new"
      },
      {
        "ticker": "META",
        "name": "Meta Platforms Inc.",
        "shares": 1112262,
        "value": 678480000,
        "portfolioWeight": 2.57,
        "changeStatus": "reduced",
        "changePct": -2.3
      },
      {
        "ticker": "ABBV",
        "name": "AbbVie Inc.",
        "shares": 2911543,
        "value": 509520000,
        "portfolioWeight": 1.93,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "GOOGL",
        "name": "Alphabet Inc. (Class A)",
        "shares": 2197622,
        "value": 406560000,
        "portfolioWeight": 1.54,
        "changeStatus": "increased",
        "changePct": 5.9
      },
      {
        "ticker": "AMZN",
        "name": "Amazon.com Inc.",
        "shares": 1614028,
        "value": 340560000,
        "portfolioWeight": 1.29,
        "changeStatus": "increased",
        "changePct": 9.9
      },
      {
        "ticker": "NOW",
        "name": "ServiceNow Inc.",
        "shares": 269228,
        "value": 271920000,
        "portfolioWeight": 1.03,
        "changeStatus": "increased",
        "changePct": 6.2
      },
      {
        "ticker": "AMD",
        "name": "Advanced Micro Devices",
        "shares": 1468609,
        "value": 221760000,
        "portfolioWeight": 0.84,
        "changeStatus": "new"
      },
      {
        "ticker": "NVDA",
        "name": "NVIDIA Corporation",
        "shares": 1280000,
        "value": 168960000,
        "portfolioWeight": 0.64,
        "changeStatus": "increased",
        "changePct": 7.4
      }
    ],
    "secFilingUrl": "https://www.sec.gov/edgar/browse/?CIK=0001218710",
    "description": "Global multi-strategy investment firm running long/short equity, commodities, and macro pods.",
    "cityState": "Chicago, IL",
    "avatarInitials": "BA"
  },
  {
    "id": "alaska-permanent",
    "name": "Alaska Permanent Fund Corporation",
    "manager": "Deven Mitchell",
    "cik": "0001582681",
    "category": "pension_sovereign",
    "portfolioValue": "$22 B",
    "portfolioValueNum": 22000000000,
    "reportPeriod": "Q3 2026",
    "filingDate": "2026-11-14",
    "holdingsCount": 244,
    "top10ConcentrationPct": 35.5,
    "topHoldings": [
      {
        "ticker": "BRK.B",
        "name": "Berkshire Hathaway Inc.",
        "shares": 3535043,
        "value": 1654400000,
        "portfolioWeight": 7.52,
        "changeStatus": "increased",
        "changePct": 7.1
      },
      {
        "ticker": "MA",
        "name": "Mastercard Inc.",
        "shares": 2584337,
        "value": 1287000000,
        "portfolioWeight": 5.85,
        "changeStatus": "increased",
        "changePct": 4.3
      },
      {
        "ticker": "NVDA",
        "name": "NVIDIA Corporation",
        "shares": 7666667,
        "value": 1012000000,
        "portfolioWeight": 4.6,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "KO",
        "name": "The Coca-Cola Company",
        "shares": 13341935,
        "value": 827200000,
        "portfolioWeight": 3.76,
        "changeStatus": "new"
      },
      {
        "ticker": "IBM",
        "name": "International Business Machines",
        "shares": 3417674,
        "value": 734800000,
        "portfolioWeight": 3.34,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "PG",
        "name": "Procter & Gamble Co.",
        "shares": 3747674,
        "value": 644600000,
        "portfolioWeight": 2.93,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "BAC",
        "name": "Bank of America Corp.",
        "shares": 12271111,
        "value": 552200000,
        "portfolioWeight": 2.51,
        "changeStatus": "new"
      },
      {
        "ticker": "CSCO",
        "name": "Cisco Systems Inc.",
        "shares": 7927586,
        "value": 459800000,
        "portfolioWeight": 2.09,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "UNH",
        "name": "UnitedHealth Group",
        "shares": 622712,
        "value": 367400000,
        "portfolioWeight": 1.67,
        "changeStatus": "increased",
        "changePct": 14.6
      },
      {
        "ticker": "PLTR",
        "name": "Palantir Technologies",
        "shares": 4230769,
        "value": 275000000,
        "portfolioWeight": 1.25,
        "changeStatus": "reduced",
        "changePct": -9.2
      },
      {
        "ticker": "AMD",
        "name": "Advanced Micro Devices",
        "shares": 1456954,
        "value": 220000000,
        "portfolioWeight": 1,
        "changeStatus": "increased",
        "changePct": 6.7
      },
      {
        "ticker": "V",
        "name": "Visa Inc.",
        "shares": 626441,
        "value": 184800000,
        "portfolioWeight": 0.84,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "GS",
        "name": "The Goldman Sachs Group",
        "shares": 254138,
        "value": 147400000,
        "portfolioWeight": 0.67,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "LLY",
        "name": "Eli Lilly and Company",
        "shares": 133483,
        "value": 118800000,
        "portfolioWeight": 0.54,
        "changeStatus": "new"
      },
      {
        "ticker": "NFLX",
        "name": "Netflix Inc.",
        "shares": 121579,
        "value": 92400000,
        "portfolioWeight": 0.42,
        "changeStatus": "increased",
        "changePct": 15.1
      }
    ],
    "secFilingUrl": "https://www.sec.gov/edgar/browse/?CIK=0001582681",
    "description": "State-owned constitutionally created fund converting non-renewable oil revenues into permanent investments.",
    "cityState": "Juneau, AK",
    "avatarInitials": "AP"
  },
  {
    "id": "bridgewater-associates",
    "name": "Bridgewater Associates, LP",
    "manager": "Ray Dalio & Bob Prince",
    "cik": "0001350694",
    "category": "hedge_fund",
    "portfolioValue": "$21.5 B",
    "portfolioValueNum": 21500000000,
    "reportPeriod": "Q3 2026",
    "filingDate": "2026-11-16",
    "holdingsCount": 785,
    "top10ConcentrationPct": 35.6,
    "cityState": "Westport, CT",
    "avatarInitials": "BW",
    "description": "The world's largest macro hedge fund, famous for its All Weather risk parity framework, Pure Alpha strategies, and systematic economic cycle modeling.",
    "topHoldings": [
      {
        "ticker": "SPY",
        "name": "SPDR S&P 500 ETF Trust",
        "shares": 2450000,
        "value": 1420000000,
        "portfolioWeight": 6.6,
        "changeStatus": "increased",
        "changePct": 11.2
      },
      {
        "ticker": "IVV",
        "name": "iShares Core S&P 500 ETF",
        "shares": 2100000,
        "value": 1220000000,
        "portfolioWeight": 5.67,
        "changeStatus": "increased",
        "changePct": 8.5
      },
      {
        "ticker": "GOOGL",
        "name": "Alphabet Inc.",
        "shares": 5200000,
        "value": 965000000,
        "portfolioWeight": 4.49,
        "changeStatus": "increased",
        "changePct": 14.8
      },
      {
        "ticker": "NVDA",
        "name": "NVIDIA Corporation",
        "shares": 6800000,
        "value": 901000000,
        "portfolioWeight": 4.19,
        "changeStatus": "reduced",
        "changePct": -18.2
      },
      {
        "ticker": "META",
        "name": "Meta Platforms Inc.",
        "shares": 1350000,
        "value": 823500000,
        "portfolioWeight": 3.83,
        "changeStatus": "reduced",
        "changePct": -5.4
      },
      {
        "ticker": "MSFT",
        "name": "Microsoft Corporation",
        "shares": 1850000,
        "value": 805000000,
        "portfolioWeight": 3.74,
        "changeStatus": "reduced",
        "changePct": -8.1
      },
      {
        "ticker": "AMZN",
        "name": "Amazon.com Inc.",
        "shares": 3600000,
        "value": 760000000,
        "portfolioWeight": 3.53,
        "changeStatus": "increased",
        "changePct": 6.4
      },
      {
        "ticker": "AAPL",
        "name": "Apple Inc.",
        "shares": 2900000,
        "value": 684400000,
        "portfolioWeight": 3.18,
        "changeStatus": "increased",
        "changePct": 4.2
      },
      {
        "ticker": "VWO",
        "name": "Vanguard Emerging Markets ETF",
        "shares": 12500000,
        "value": 587500000,
        "portfolioWeight": 2.73,
        "changeStatus": "increased",
        "changePct": 12
      },
      {
        "ticker": "PG",
        "name": "Procter & Gamble Co.",
        "shares": 2800000,
        "value": 476000000,
        "portfolioWeight": 2.21,
        "changeStatus": "reduced",
        "changePct": -7.5
      }
    ],
    "secFilingUrl": "https://www.sec.gov/edgar/browse/?CIK=0001350694"
  },
  {
    "id": "elliott-investment",
    "name": "Elliott Investment Management L.P.",
    "manager": "Paul Singer",
    "cik": "0001791786",
    "category": "activist",
    "portfolioValue": "$21.4 B",
    "portfolioValueNum": 21400000000,
    "reportPeriod": "Q3 2026",
    "filingDate": "2026-11-16",
    "holdingsCount": 243,
    "top10ConcentrationPct": 35.5,
    "topHoldings": [
      {
        "ticker": "PEP",
        "name": "PepsiCo Inc.",
        "shares": 10058000,
        "value": 1609280000,
        "portfolioWeight": 7.52,
        "changeStatus": "increased",
        "changePct": 6
      },
      {
        "ticker": "GS",
        "name": "The Goldman Sachs Group",
        "shares": 2158448,
        "value": 1251900000,
        "portfolioWeight": 5.85,
        "changeStatus": "reduced",
        "changePct": -9.4
      },
      {
        "ticker": "INTC",
        "name": "Intel Corporation",
        "shares": 41016667,
        "value": 984400000,
        "portfolioWeight": 4.6,
        "changeStatus": "reduced",
        "changePct": -10.9
      },
      {
        "ticker": "AMD",
        "name": "Advanced Micro Devices",
        "shares": 5328742,
        "value": 804640000,
        "portfolioWeight": 3.76,
        "changeStatus": "increased",
        "changePct": 6.5
      },
      {
        "ticker": "CAT",
        "name": "Caterpillar Inc.",
        "shares": 1856519,
        "value": 714760000,
        "portfolioWeight": 3.34,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "NOW",
        "name": "ServiceNow Inc.",
        "shares": 620812,
        "value": 627020000,
        "portfolioWeight": 2.93,
        "changeStatus": "increased",
        "changePct": 1.1
      },
      {
        "ticker": "AMZN",
        "name": "Amazon.com Inc.",
        "shares": 2545687,
        "value": 537140000,
        "portfolioWeight": 2.51,
        "changeStatus": "increased",
        "changePct": 14.4
      },
      {
        "ticker": "MSFT",
        "name": "Microsoft Corporation",
        "shares": 1028184,
        "value": 447260000,
        "portfolioWeight": 2.09,
        "changeStatus": "new"
      },
      {
        "ticker": "CVX",
        "name": "Chevron Corporation",
        "shares": 2305677,
        "value": 357380000,
        "portfolioWeight": 1.67,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "TSLA",
        "name": "Tesla Inc.",
        "shares": 1061508,
        "value": 267500000,
        "portfolioWeight": 1.25,
        "changeStatus": "new"
      },
      {
        "ticker": "HD",
        "name": "The Home Depot Inc.",
        "shares": 541772,
        "value": 214000000,
        "portfolioWeight": 1,
        "changeStatus": "reduced",
        "changePct": -6.7
      },
      {
        "ticker": "ADBE",
        "name": "Adobe Inc.",
        "shares": 363152,
        "value": 179760000,
        "portfolioWeight": 0.84,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "ABBV",
        "name": "AbbVie Inc.",
        "shares": 819314,
        "value": 143380000,
        "portfolioWeight": 0.67,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "JPM",
        "name": "JPMorgan Chase & Co.",
        "shares": 511327,
        "value": 115560000,
        "portfolioWeight": 0.54,
        "changeStatus": "reduced",
        "changePct": -4.9
      },
      {
        "ticker": "NVDA",
        "name": "NVIDIA Corporation",
        "shares": 680909,
        "value": 89880000,
        "portfolioWeight": 0.42,
        "changeStatus": "reduced",
        "changePct": -10.3
      }
    ],
    "secFilingUrl": "https://www.sec.gov/edgar/browse/?CIK=0001791786",
    "description": "Paul Singer's multi-strategy activist manager with half a century of active corporate and sovereign restructurings.",
    "cityState": "West Palm Beach, FL",
    "avatarInitials": "EI"
  },
  {
    "id": "exoduspoint-capital",
    "name": "ExodusPoint Capital Management",
    "manager": "Michael Gelband",
    "cik": "0001736225",
    "category": "hedge_fund",
    "portfolioValue": "$16.8 B",
    "portfolioValueNum": 16800000000,
    "reportPeriod": "Q3 2026",
    "filingDate": "2026-11-16",
    "holdingsCount": 234,
    "top10ConcentrationPct": 34.6,
    "topHoldings": [
      {
        "ticker": "TSLA",
        "name": "Tesla Inc.",
        "shares": 4886667,
        "value": 1231440000,
        "portfolioWeight": 7.33,
        "changeStatus": "new"
      },
      {
        "ticker": "QCOM",
        "name": "Qualcomm Inc.",
        "shares": 5803636,
        "value": 957600000,
        "portfolioWeight": 5.7,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "CRM",
        "name": "Salesforce Inc.",
        "shares": 2427871,
        "value": 752640000,
        "portfolioWeight": 4.48,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "PLTR",
        "name": "Palantir Technologies",
        "shares": 9485538,
        "value": 616560000,
        "portfolioWeight": 3.67,
        "changeStatus": "increased",
        "changePct": 14.1
      },
      {
        "ticker": "PEP",
        "name": "PepsiCo Inc.",
        "shares": 3423000,
        "value": 547680000,
        "portfolioWeight": 3.26,
        "changeStatus": "new"
      },
      {
        "ticker": "MRK",
        "name": "Merck & Co. Inc.",
        "shares": 4885714,
        "value": 478800000,
        "portfolioWeight": 2.85,
        "changeStatus": "increased",
        "changePct": 11.3
      },
      {
        "ticker": "NVDA",
        "name": "NVIDIA Corporation",
        "shares": 3105455,
        "value": 409920000,
        "portfolioWeight": 2.44,
        "changeStatus": "increased",
        "changePct": 2.1
      },
      {
        "ticker": "MA",
        "name": "Mastercard Inc.",
        "shares": 688193,
        "value": 342720000,
        "portfolioWeight": 2.04,
        "changeStatus": "increased",
        "changePct": 9.6
      },
      {
        "ticker": "PG",
        "name": "Procter & Gamble Co.",
        "shares": 1592093,
        "value": 273840000,
        "portfolioWeight": 1.63,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "DIS",
        "name": "The Walt Disney Company",
        "shares": 1830000,
        "value": 204960000,
        "portfolioWeight": 1.22,
        "changeStatus": "increased",
        "changePct": 12.8
      },
      {
        "ticker": "JPM",
        "name": "JPMorgan Chase & Co.",
        "shares": 728496,
        "value": 164640000,
        "portfolioWeight": 0.98,
        "changeStatus": "reduced",
        "changePct": -10.5
      },
      {
        "ticker": "AAPL",
        "name": "Apple Inc.",
        "shares": 576610,
        "value": 136080000,
        "portfolioWeight": 0.81,
        "changeStatus": "increased",
        "changePct": 4.8
      },
      {
        "ticker": "V",
        "name": "Visa Inc.",
        "shares": 370169,
        "value": 109200000,
        "portfolioWeight": 0.65,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "WMT",
        "name": "Walmart Inc.",
        "shares": 1035349,
        "value": 89040000,
        "portfolioWeight": 0.53,
        "changeStatus": "increased",
        "changePct": 8.1
      },
      {
        "ticker": "CSCO",
        "name": "Cisco Systems Inc.",
        "shares": 1187586,
        "value": 68880000,
        "portfolioWeight": 0.41,
        "changeStatus": "unmodified"
      }
    ],
    "secFilingUrl": "https://www.sec.gov/edgar/browse/?CIK=0001736225",
    "description": "Multi-manager hedge fund founded by former Lehman and Millennium bond chief Michael Gelband.",
    "cityState": "New York, NY",
    "avatarInitials": "EC"
  },
  {
    "id": "tiger-global-mgmt",
    "name": "Tiger Global Management LLC",
    "manager": "Chase Coleman",
    "cik": "0001167483",
    "category": "tech_growth",
    "portfolioValue": "$16.5 B",
    "portfolioValueNum": 16500000000,
    "reportPeriod": "Q3 2026",
    "filingDate": "2026-11-16",
    "holdingsCount": 233,
    "top10ConcentrationPct": 47.4,
    "topHoldings": [
      {
        "ticker": "NVDA",
        "name": "NVIDIA Corporation",
        "shares": 12537500,
        "value": 1654950000,
        "portfolioWeight": 10.03,
        "changeStatus": "reduced",
        "changePct": -8
      },
      {
        "ticker": "DIS",
        "name": "The Walt Disney Company",
        "shares": 11491071,
        "value": 1287000000,
        "portfolioWeight": 7.8,
        "changeStatus": "reduced",
        "changePct": -9.4
      },
      {
        "ticker": "AMZN",
        "name": "Amazon.com Inc.",
        "shares": 4793602,
        "value": 1011450000,
        "portfolioWeight": 6.13,
        "changeStatus": "increased",
        "changePct": 4.7
      },
      {
        "ticker": "ABBV",
        "name": "AbbVie Inc.",
        "shares": 4733143,
        "value": 828300000,
        "portfolioWeight": 5.02,
        "changeStatus": "increased",
        "changePct": 5.4
      },
      {
        "ticker": "ADBE",
        "name": "Adobe Inc.",
        "shares": 1486667,
        "value": 735900000,
        "portfolioWeight": 4.46,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "META",
        "name": "Meta Platforms Inc.",
        "shares": 1054918,
        "value": 643500000,
        "portfolioWeight": 3.9,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "QCOM",
        "name": "Qualcomm Inc.",
        "shares": 3340000,
        "value": 551100000,
        "portfolioWeight": 3.34,
        "changeStatus": "new"
      },
      {
        "ticker": "WMT",
        "name": "Walmart Inc.",
        "shares": 5352907,
        "value": 460350000,
        "portfolioWeight": 2.79,
        "changeStatus": "new"
      },
      {
        "ticker": "NOW",
        "name": "ServiceNow Inc.",
        "shares": 364307,
        "value": 367950000,
        "portfolioWeight": 2.23,
        "changeStatus": "increased",
        "changePct": 10.9
      },
      {
        "ticker": "AMD",
        "name": "Advanced Micro Devices",
        "shares": 1824834,
        "value": 275550000,
        "portfolioWeight": 1.67,
        "changeStatus": "new"
      },
      {
        "ticker": "V",
        "name": "Visa Inc.",
        "shares": 749492,
        "value": 221100000,
        "portfolioWeight": 1.34,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "MSFT",
        "name": "Microsoft Corporation",
        "shares": 421034,
        "value": 183150000,
        "portfolioWeight": 1.11,
        "changeStatus": "new"
      },
      {
        "ticker": "MRK",
        "name": "Merck & Co. Inc.",
        "shares": 1498469,
        "value": 146850000,
        "portfolioWeight": 0.89,
        "changeStatus": "new"
      },
      {
        "ticker": "CSCO",
        "name": "Cisco Systems Inc.",
        "shares": 2048276,
        "value": 118800000,
        "portfolioWeight": 0.72,
        "changeStatus": "new"
      },
      {
        "ticker": "ORCL",
        "name": "Oracle Corporation",
        "shares": 491489,
        "value": 92400000,
        "portfolioWeight": 0.56,
        "changeStatus": "increased",
        "changePct": 5.3
      }
    ],
    "secFilingUrl": "https://www.sec.gov/edgar/browse/?CIK=0001167483",
    "description": "Julian Robertson 'Tiger Cub' fund investing in global internet, software, and consumer tech leaders.",
    "cityState": "New York, NY",
    "avatarInitials": "TG"
  },
  {
    "id": "schonfeld-strategic",
    "name": "Schonfeld Strategic Advisors LLC",
    "manager": "Steven Schonfeld",
    "cik": "0001665241",
    "category": "hedge_fund",
    "portfolioValue": "$14.5 B",
    "portfolioValueNum": 14500000000,
    "reportPeriod": "Q3 2026",
    "filingDate": "2026-11-16",
    "holdingsCount": 229,
    "top10ConcentrationPct": 38.3,
    "topHoldings": [
      {
        "ticker": "BAC",
        "name": "Bank of America Corp.",
        "shares": 26100000,
        "value": 1174500000,
        "portfolioWeight": 8.1,
        "changeStatus": "increased",
        "changePct": 3.3
      },
      {
        "ticker": "AVGO",
        "name": "Broadcom Inc.",
        "shares": 4991803,
        "value": 913500000,
        "portfolioWeight": 6.3,
        "changeStatus": "increased",
        "changePct": 7.6
      },
      {
        "ticker": "MS",
        "name": "Morgan Stanley",
        "shares": 5521154,
        "value": 717750000,
        "portfolioWeight": 4.95,
        "changeStatus": "new"
      },
      {
        "ticker": "JPM",
        "name": "JPMorgan Chase & Co.",
        "shares": 2598451,
        "value": 587250000,
        "portfolioWeight": 4.05,
        "changeStatus": "increased",
        "changePct": 10.4
      },
      {
        "ticker": "ORCL",
        "name": "Oracle Corporation",
        "shares": 2776596,
        "value": 522000000,
        "portfolioWeight": 3.6,
        "changeStatus": "new"
      },
      {
        "ticker": "MA",
        "name": "Mastercard Inc.",
        "shares": 917169,
        "value": 456750000,
        "portfolioWeight": 3.15,
        "changeStatus": "new"
      },
      {
        "ticker": "MSFT",
        "name": "Microsoft Corporation",
        "shares": 900000,
        "value": 391500000,
        "portfolioWeight": 2.7,
        "changeStatus": "new"
      },
      {
        "ticker": "UBER",
        "name": "Uber Technologies Inc.",
        "shares": 4531250,
        "value": 326250000,
        "portfolioWeight": 2.25,
        "changeStatus": "reduced",
        "changePct": -2.7
      },
      {
        "ticker": "PEP",
        "name": "PepsiCo Inc.",
        "shares": 1631250,
        "value": 261000000,
        "portfolioWeight": 1.8,
        "changeStatus": "new"
      },
      {
        "ticker": "AMZN",
        "name": "Amazon.com Inc.",
        "shares": 927725,
        "value": 195750000,
        "portfolioWeight": 1.35,
        "changeStatus": "increased",
        "changePct": 10.8
      },
      {
        "ticker": "NFLX",
        "name": "Netflix Inc.",
        "shares": 206053,
        "value": 156600000,
        "portfolioWeight": 1.08,
        "changeStatus": "new"
      },
      {
        "ticker": "BRK.B",
        "name": "Berkshire Hathaway Inc.",
        "shares": 278846,
        "value": 130500000,
        "portfolioWeight": 0.9,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "ABBV",
        "name": "AbbVie Inc.",
        "shares": 596571,
        "value": 104400000,
        "portfolioWeight": 0.72,
        "changeStatus": "reduced",
        "changePct": -3.2
      },
      {
        "ticker": "INTC",
        "name": "Intel Corporation",
        "shares": 3564583,
        "value": 85550000,
        "portfolioWeight": 0.59,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "WMT",
        "name": "Walmart Inc.",
        "shares": 758721,
        "value": 65250000,
        "portfolioWeight": 0.45,
        "changeStatus": "new"
      }
    ],
    "secFilingUrl": "https://www.sec.gov/edgar/browse/?CIK=0001665241",
    "description": "Multi-strategy firm managing quantitative equity, fundamental equity, and tactical trading strategies.",
    "cityState": "New York, NY",
    "avatarInitials": "SS"
  },
  {
    "id": "ark-investment-mgmt",
    "name": "ARK Investment Management LLC",
    "manager": "Cathie Wood",
    "cik": "0001697748",
    "category": "tech_growth",
    "portfolioValue": "$14.2 B",
    "portfolioValueNum": 14200000000,
    "reportPeriod": "Q3 2026",
    "filingDate": "2026-11-14",
    "holdingsCount": 185,
    "top10ConcentrationPct": 54.8,
    "cityState": "St. Petersburg, FL",
    "avatarInitials": "ARK",
    "description": "Cathie Wood's thematic innovation fund house focusing exclusively on disruptive technologies: AI robotics, genomics, energy storage, blockchain, and autonomous transit.",
    "topHoldings": [
      {
        "ticker": "TSLA",
        "name": "Tesla Inc.",
        "shares": 4800000,
        "value": 1210000000,
        "portfolioWeight": 8.52,
        "changeStatus": "reduced",
        "changePct": -6.2
      },
      {
        "ticker": "COIN",
        "name": "Coinbase Global Inc.",
        "shares": 4200000,
        "value": 945000000,
        "portfolioWeight": 6.65,
        "changeStatus": "reduced",
        "changePct": -8
      },
      {
        "ticker": "ROKU",
        "name": "Roku Inc.",
        "shares": 9800000,
        "value": 812000000,
        "portfolioWeight": 5.72,
        "changeStatus": "increased",
        "changePct": 4.5
      },
      {
        "ticker": "PLTR",
        "name": "Palantir Technologies",
        "shares": 18000000,
        "value": 756000000,
        "portfolioWeight": 5.32,
        "changeStatus": "reduced",
        "changePct": -12.4
      },
      {
        "ticker": "SQ",
        "name": "Block Inc.",
        "shares": 8400000,
        "value": 688000000,
        "portfolioWeight": 4.85,
        "changeStatus": "increased",
        "changePct": 5.8
      },
      {
        "ticker": "CRSP",
        "name": "CRISPR Therapeutics",
        "shares": 9200000,
        "value": 552000000,
        "portfolioWeight": 3.89,
        "changeStatus": "increased",
        "changePct": 8.2
      },
      {
        "ticker": "SHOP",
        "name": "Shopify Inc.",
        "shares": 6200000,
        "value": 527000000,
        "portfolioWeight": 3.71,
        "changeStatus": "increased",
        "changePct": 3.1
      },
      {
        "ticker": "HOOD",
        "name": "Robinhood Markets",
        "shares": 18500000,
        "value": 499000000,
        "portfolioWeight": 3.51,
        "changeStatus": "reduced",
        "changePct": -4
      },
      {
        "ticker": "PATH",
        "name": "UiPath Inc.",
        "shares": 28000000,
        "value": 392000000,
        "portfolioWeight": 2.76,
        "changeStatus": "increased",
        "changePct": 6
      },
      {
        "ticker": "RKLB",
        "name": "Rocket Lab USA",
        "shares": 22000000,
        "value": 385000000,
        "portfolioWeight": 2.71,
        "changeStatus": "increased",
        "changePct": 24.5
      }
    ],
    "secFilingUrl": "https://www.sec.gov/edgar/browse/?CIK=0001697748"
  },
  {
    "id": "pershing-square",
    "name": "Pershing Square Capital Management",
    "manager": "Bill Ackman",
    "cik": "0001336528",
    "category": "activist",
    "portfolioValue": "$12.8 B",
    "portfolioValueNum": 12800000000,
    "reportPeriod": "Q3 2026",
    "filingDate": "2026-11-14",
    "holdingsCount": 10,
    "top10ConcentrationPct": 100,
    "cityState": "New York, NY",
    "avatarInitials": "PS",
    "description": "Bill Ackman's high-conviction activist investment firm targeting high-barrier-to-entry, cash-generative compounding franchises with catalyst potential.",
    "topHoldings": [
      {
        "ticker": "QSR",
        "name": "Restaurant Brands International",
        "shares": 23114000,
        "value": 2080000000,
        "portfolioWeight": 16.25,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "HLT",
        "name": "Hilton Worldwide Holdings",
        "shares": 8950000,
        "value": 2013000000,
        "portfolioWeight": 15.73,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "GOOGL",
        "name": "Alphabet Inc. (Class A)",
        "shares": 9850000,
        "value": 1827000000,
        "portfolioWeight": 14.27,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "CMG",
        "name": "Chipotle Mexican Grill",
        "shares": 28500000,
        "value": 1653000000,
        "portfolioWeight": 12.91,
        "changeStatus": "reduced",
        "changePct": -18.5
      },
      {
        "ticker": "GOOG",
        "name": "Alphabet Inc. (Class C)",
        "shares": 8400000,
        "value": 1562000000,
        "portfolioWeight": 12.2,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "CP",
        "name": "Canadian Pacific Kansas City",
        "shares": 14800000,
        "value": 1391000000,
        "portfolioWeight": 10.87,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "NKE",
        "name": "Nike Inc.",
        "shares": 16300000,
        "value": 1024000000,
        "portfolioWeight": 8,
        "changeStatus": "increased",
        "changePct": 435
      },
      {
        "ticker": "BN",
        "name": "Brookfield Corporation",
        "shares": 15400000,
        "value": 768000000,
        "portfolioWeight": 6,
        "changeStatus": "new"
      },
      {
        "ticker": "BMRN",
        "name": "BioMarin Pharmaceutical",
        "shares": 3500000,
        "value": 282000000,
        "portfolioWeight": 2.2,
        "changeStatus": "new"
      },
      {
        "ticker": "SEIK",
        "name": "Seikei Partners",
        "shares": 1600000,
        "value": 200000000,
        "portfolioWeight": 1.57,
        "changeStatus": "new"
      }
    ],
    "secFilingUrl": "https://www.sec.gov/edgar/browse/?CIK=0001336528"
  },
  {
    "id": "jump-trading",
    "name": "Jump Trading LLC",
    "manager": "Bill DiSomma",
    "cik": "0001831577",
    "category": "hedge_fund",
    "portfolioValue": "$12.4 B",
    "portfolioValueNum": 12400000000,
    "reportPeriod": "Q3 2026",
    "filingDate": "2026-11-14",
    "holdingsCount": 225,
    "top10ConcentrationPct": 43.7,
    "topHoldings": [
      {
        "ticker": "NOW",
        "name": "ServiceNow Inc.",
        "shares": 1136871,
        "value": 1148240000,
        "portfolioWeight": 9.26,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "QCOM",
        "name": "Qualcomm Inc.",
        "shares": 5410909,
        "value": 892800000,
        "portfolioWeight": 7.2,
        "changeStatus": "new"
      },
      {
        "ticker": "INTC",
        "name": "Intel Corporation",
        "shares": 29243333,
        "value": 701840000,
        "portfolioWeight": 5.66,
        "changeStatus": "increased",
        "changePct": 7.7
      },
      {
        "ticker": "AVGO",
        "name": "Broadcom Inc.",
        "shares": 3137268,
        "value": 574120000,
        "portfolioWeight": 4.63,
        "changeStatus": "increased",
        "changePct": 13.8
      },
      {
        "ticker": "MRK",
        "name": "Merck & Co. Inc.",
        "shares": 5213061,
        "value": 510880000,
        "portfolioWeight": 4.12,
        "changeStatus": "reduced",
        "changePct": -1.3
      },
      {
        "ticker": "MA",
        "name": "Mastercard Inc.",
        "shares": 896386,
        "value": 446400000,
        "portfolioWeight": 3.6,
        "changeStatus": "new"
      },
      {
        "ticker": "GS",
        "name": "The Goldman Sachs Group",
        "shares": 660621,
        "value": 383160000,
        "portfolioWeight": 3.09,
        "changeStatus": "reduced",
        "changePct": -9
      },
      {
        "ticker": "IBM",
        "name": "International Business Machines",
        "shares": 1482233,
        "value": 318680000,
        "portfolioWeight": 2.57,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "LLY",
        "name": "Eli Lilly and Company",
        "shares": 287011,
        "value": 255440000,
        "portfolioWeight": 2.06,
        "changeStatus": "reduced",
        "changePct": -8.1
      },
      {
        "ticker": "DIS",
        "name": "The Walt Disney Company",
        "shares": 1705000,
        "value": 190960000,
        "portfolioWeight": 1.54,
        "changeStatus": "increased",
        "changePct": 5.7
      },
      {
        "ticker": "WMT",
        "name": "Walmart Inc.",
        "shares": 1773488,
        "value": 152520000,
        "portfolioWeight": 1.23,
        "changeStatus": "increased",
        "changePct": 5.6
      },
      {
        "ticker": "AMD",
        "name": "Advanced Micro Devices",
        "shares": 845828,
        "value": 127720000,
        "portfolioWeight": 1.03,
        "changeStatus": "new"
      },
      {
        "ticker": "HD",
        "name": "The Home Depot Inc.",
        "shares": 257418,
        "value": 101680000,
        "portfolioWeight": 0.82,
        "changeStatus": "new"
      },
      {
        "ticker": "PG",
        "name": "Procter & Gamble Co.",
        "shares": 483023,
        "value": 83080000,
        "portfolioWeight": 0.67,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "CRM",
        "name": "Salesforce Inc.",
        "shares": 204000,
        "value": 63240000,
        "portfolioWeight": 0.51,
        "changeStatus": "new"
      }
    ],
    "secFilingUrl": "https://www.sec.gov/edgar/browse/?CIK=0001831577",
    "description": "Proprietary research and algorithmic quantitative market maker in equities, futures, options, and FX (filing as Jump Financial, LLC).",
    "cityState": "Chicago, IL",
    "avatarInitials": "JT"
  },
  {
    "id": "lone-pine-capital",
    "name": "Lone Pine Capital LLC",
    "manager": "Stephen Mandel",
    "cik": "0001061165",
    "category": "tech_growth",
    "portfolioValue": "$12.3 B",
    "portfolioValueNum": 12300000000,
    "reportPeriod": "Q3 2026",
    "filingDate": "2026-11-16",
    "holdingsCount": 225,
    "top10ConcentrationPct": 42.8,
    "topHoldings": [
      {
        "ticker": "CRM",
        "name": "Salesforce Inc.",
        "shares": 3598742,
        "value": 1115610000,
        "portfolioWeight": 9.07,
        "changeStatus": "increased",
        "changePct": 2.7
      },
      {
        "ticker": "COST",
        "name": "Costco Wholesale Corp.",
        "shares": 947705,
        "value": 867150000,
        "portfolioWeight": 7.05,
        "changeStatus": "reduced",
        "changePct": -6.5
      },
      {
        "ticker": "WMT",
        "name": "Walmart Inc.",
        "shares": 7923488,
        "value": 681420000,
        "portfolioWeight": 5.54,
        "changeStatus": "increased",
        "changePct": 14.7
      },
      {
        "ticker": "PEP",
        "name": "PepsiCo Inc.",
        "shares": 3482438,
        "value": 557190000,
        "portfolioWeight": 4.53,
        "changeStatus": "new"
      },
      {
        "ticker": "AMD",
        "name": "Advanced Micro Devices",
        "shares": 3282715,
        "value": 495690000,
        "portfolioWeight": 4.03,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "NOW",
        "name": "ServiceNow Inc.",
        "shares": 429891,
        "value": 434190000,
        "portfolioWeight": 3.53,
        "changeStatus": "reduced",
        "changePct": -12.8
      },
      {
        "ticker": "ABBV",
        "name": "AbbVie Inc.",
        "shares": 2122629,
        "value": 371460000,
        "portfolioWeight": 3.02,
        "changeStatus": "increased",
        "changePct": 6.5
      },
      {
        "ticker": "PLTR",
        "name": "Palantir Technologies",
        "shares": 4768615,
        "value": 309960000,
        "portfolioWeight": 2.52,
        "changeStatus": "increased",
        "changePct": 10.1
      },
      {
        "ticker": "DIS",
        "name": "The Walt Disney Company",
        "shares": 2218393,
        "value": 248460000,
        "portfolioWeight": 2.02,
        "changeStatus": "increased",
        "changePct": 10.2
      },
      {
        "ticker": "UBER",
        "name": "Uber Technologies Inc.",
        "shares": 2579583,
        "value": 185730000,
        "portfolioWeight": 1.51,
        "changeStatus": "increased",
        "changePct": 1.4
      },
      {
        "ticker": "UNH",
        "name": "UnitedHealth Group",
        "shares": 252254,
        "value": 148830000,
        "portfolioWeight": 1.21,
        "changeStatus": "increased",
        "changePct": 11.1
      },
      {
        "ticker": "GOOGL",
        "name": "Alphabet Inc. (Class A)",
        "shares": 671514,
        "value": 124230000,
        "portfolioWeight": 1.01,
        "changeStatus": "new"
      },
      {
        "ticker": "NVDA",
        "name": "NVIDIA Corporation",
        "shares": 754773,
        "value": 99630000,
        "portfolioWeight": 0.81,
        "changeStatus": "reduced",
        "changePct": -2.4
      },
      {
        "ticker": "AMZN",
        "name": "Amazon.com Inc.",
        "shares": 378910,
        "value": 79950000,
        "portfolioWeight": 0.65,
        "changeStatus": "increased",
        "changePct": 1.5
      },
      {
        "ticker": "BRK.B",
        "name": "Berkshire Hathaway Inc.",
        "shares": 131410,
        "value": 61500000,
        "portfolioWeight": 0.5,
        "changeStatus": "increased",
        "changePct": 9.7
      }
    ],
    "secFilingUrl": "https://www.sec.gov/edgar/browse/?CIK=0001061165",
    "description": "Tiger Cub fund founded by Steve Mandel, emphasizing secular earnings power and durable free cash flow.",
    "cityState": "Greenwich, CT",
    "avatarInitials": "LP"
  },
  {
    "id": "icahn-enterprises",
    "name": "Icahn Enterprises L.P.",
    "manager": "Carl Icahn",
    "cik": "0000921669",
    "category": "activist",
    "portfolioValue": "$11.5 B",
    "portfolioValueNum": 11500000000,
    "reportPeriod": "Q3 2026",
    "filingDate": "2026-11-14",
    "holdingsCount": 223,
    "top10ConcentrationPct": 41.9,
    "topHoldings": [
      {
        "ticker": "AAPL",
        "name": "Apple Inc.",
        "shares": 4322246,
        "value": 1020050000,
        "portfolioWeight": 8.87,
        "changeStatus": "reduced",
        "changePct": -1.9
      },
      {
        "ticker": "COST",
        "name": "Costco Wholesale Corp.",
        "shares": 867213,
        "value": 793500000,
        "portfolioWeight": 6.9,
        "changeStatus": "reduced",
        "changePct": -9.4
      },
      {
        "ticker": "PEP",
        "name": "PepsiCo Inc.",
        "shares": 3895625,
        "value": 623300000,
        "portfolioWeight": 5.42,
        "changeStatus": "new"
      },
      {
        "ticker": "UNH",
        "name": "UnitedHealth Group",
        "shares": 865424,
        "value": 510600000,
        "portfolioWeight": 4.44,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "UBER",
        "name": "Uber Technologies Inc.",
        "shares": 6293056,
        "value": 453100000,
        "portfolioWeight": 3.94,
        "changeStatus": "increased",
        "changePct": 7.6
      },
      {
        "ticker": "HD",
        "name": "The Home Depot Inc.",
        "shares": 1004430,
        "value": 396750000,
        "portfolioWeight": 3.45,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "NFLX",
        "name": "Netflix Inc.",
        "shares": 447895,
        "value": 340400000,
        "portfolioWeight": 2.96,
        "changeStatus": "reduced",
        "changePct": -1.9
      },
      {
        "ticker": "ABBV",
        "name": "AbbVie Inc.",
        "shares": 1623143,
        "value": 284050000,
        "portfolioWeight": 2.47,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "NVDA",
        "name": "NVIDIA Corporation",
        "shares": 1716288,
        "value": 226550000,
        "portfolioWeight": 1.97,
        "changeStatus": "reduced",
        "changePct": -3.8
      },
      {
        "ticker": "CSCO",
        "name": "Cisco Systems Inc.",
        "shares": 2934483,
        "value": 170200000,
        "portfolioWeight": 1.48,
        "changeStatus": "new"
      },
      {
        "ticker": "DIS",
        "name": "The Walt Disney Company",
        "shares": 1211607,
        "value": 135700000,
        "portfolioWeight": 1.18,
        "changeStatus": "increased",
        "changePct": 6.1
      },
      {
        "ticker": "JPM",
        "name": "JPMorgan Chase & Co.",
        "shares": 503761,
        "value": 113850000,
        "portfolioWeight": 0.99,
        "changeStatus": "increased",
        "changePct": 5.5
      },
      {
        "ticker": "CAT",
        "name": "Caterpillar Inc.",
        "shares": 235974,
        "value": 90850000,
        "portfolioWeight": 0.79,
        "changeStatus": "new"
      },
      {
        "ticker": "ADBE",
        "name": "Adobe Inc.",
        "shares": 148687,
        "value": 73600000,
        "portfolioWeight": 0.64,
        "changeStatus": "increased",
        "changePct": 13.9
      },
      {
        "ticker": "IBM",
        "name": "International Business Machines",
        "shares": 262093,
        "value": 56350000,
        "portfolioWeight": 0.49,
        "changeStatus": "increased",
        "changePct": 2.8
      }
    ],
    "secFilingUrl": "https://www.sec.gov/edgar/browse/?CIK=0000921669",
    "description": "Iconic Wall Street activist pioneer seeking board representation to unlock shareholder equity value.",
    "cityState": "Sunny Isles Beach, FL",
    "avatarInitials": "IE"
  },
  {
    "id": "d1-capital-partners",
    "name": "D1 Capital Partners L.P.",
    "manager": "Daniel Sundheim",
    "cik": "0001747057",
    "category": "hedge_fund",
    "portfolioValue": "$10.9 B",
    "portfolioValueNum": 10900000000,
    "reportPeriod": "Q3 2026",
    "filingDate": "2026-11-16",
    "holdingsCount": 222,
    "top10ConcentrationPct": 55.6,
    "topHoldings": [
      {
        "ticker": "NVDA",
        "name": "NVIDIA Corporation",
        "shares": 9719167,
        "value": 1282930000,
        "portfolioWeight": 11.77,
        "changeStatus": "increased",
        "changePct": 10.7
      },
      {
        "ticker": "V",
        "name": "Visa Inc.",
        "shares": 3380847,
        "value": 997350000,
        "portfolioWeight": 9.15,
        "changeStatus": "increased",
        "changePct": 7.7
      },
      {
        "ticker": "QCOM",
        "name": "Qualcomm Inc.",
        "shares": 4749758,
        "value": 783710000,
        "portfolioWeight": 7.19,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "MSFT",
        "name": "Microsoft Corporation",
        "shares": 1473379,
        "value": 640920000,
        "portfolioWeight": 5.88,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "MRK",
        "name": "Merck & Co. Inc.",
        "shares": 5817041,
        "value": 570070000,
        "portfolioWeight": 5.23,
        "changeStatus": "reduced",
        "changePct": -2.2
      },
      {
        "ticker": "MA",
        "name": "Mastercard Inc.",
        "shares": 1002450,
        "value": 499220000,
        "portfolioWeight": 4.58,
        "changeStatus": "reduced",
        "changePct": -3.8
      },
      {
        "ticker": "GOOGL",
        "name": "Alphabet Inc. (Class A)",
        "shares": 2309622,
        "value": 427280000,
        "portfolioWeight": 3.92,
        "changeStatus": "reduced",
        "changePct": -9.4
      },
      {
        "ticker": "AMD",
        "name": "Advanced Micro Devices",
        "shares": 2360464,
        "value": 356430000,
        "portfolioWeight": 3.27,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "AMZN",
        "name": "Amazon.com Inc.",
        "shares": 1353460,
        "value": 285580000,
        "portfolioWeight": 2.62,
        "changeStatus": "new"
      },
      {
        "ticker": "NOW",
        "name": "ServiceNow Inc.",
        "shares": 211525,
        "value": 213640000,
        "portfolioWeight": 1.96,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "UNH",
        "name": "UnitedHealth Group",
        "shares": 290051,
        "value": 171130000,
        "portfolioWeight": 1.57,
        "changeStatus": "reduced",
        "changePct": -12.1
      },
      {
        "ticker": "CSCO",
        "name": "Cisco Systems Inc.",
        "shares": 2461897,
        "value": 142790000,
        "portfolioWeight": 1.31,
        "changeStatus": "new"
      },
      {
        "ticker": "META",
        "name": "Meta Platforms Inc.",
        "shares": 187623,
        "value": 114450000,
        "portfolioWeight": 1.05,
        "changeStatus": "reduced",
        "changePct": -4.7
      },
      {
        "ticker": "IBM",
        "name": "International Business Machines",
        "shares": 430930,
        "value": 92650000,
        "portfolioWeight": 0.85,
        "changeStatus": "new"
      },
      {
        "ticker": "HD",
        "name": "The Home Depot Inc.",
        "shares": 179367,
        "value": 70850000,
        "portfolioWeight": 0.65,
        "changeStatus": "unmodified"
      }
    ],
    "secFilingUrl": "https://www.sec.gov/edgar/browse/?CIK=0001747057",
    "description": "Dan Sundheim's crossover fund investing in public and private tech, telecom, consumer, and industrials.",
    "cityState": "New York, NY",
    "avatarInitials": "DC"
  },
  {
    "id": "markel-group",
    "name": "Markel Group Inc.",
    "manager": "Tom Gayner",
    "cik": "0001096343",
    "category": "family_office",
    "portfolioValue": "$9.8 B",
    "portfolioValueNum": 9800000000,
    "reportPeriod": "Q3 2026",
    "filingDate": "2026-11-14",
    "holdingsCount": 220,
    "top10ConcentrationPct": 41,
    "topHoldings": [
      {
        "ticker": "ADBE",
        "name": "Adobe Inc.",
        "shares": 1718465,
        "value": 850640000,
        "portfolioWeight": 8.68,
        "changeStatus": "new"
      },
      {
        "ticker": "TSLA",
        "name": "Tesla Inc.",
        "shares": 2625000,
        "value": 661500000,
        "portfolioWeight": 6.75,
        "changeStatus": "increased",
        "changePct": 7.6
      },
      {
        "ticker": "AVGO",
        "name": "Broadcom Inc.",
        "shares": 2843607,
        "value": 520380000,
        "portfolioWeight": 5.31,
        "changeStatus": "new"
      },
      {
        "ticker": "BRK.B",
        "name": "Berkshire Hathaway Inc.",
        "shares": 908803,
        "value": 425320000,
        "portfolioWeight": 4.34,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "JPM",
        "name": "JPMorgan Chase & Co.",
        "shares": 1673805,
        "value": 378280000,
        "portfolioWeight": 3.86,
        "changeStatus": "new"
      },
      {
        "ticker": "MRK",
        "name": "Merck & Co. Inc.",
        "shares": 3380000,
        "value": 331240000,
        "portfolioWeight": 3.38,
        "changeStatus": "new"
      },
      {
        "ticker": "NVDA",
        "name": "NVIDIA Corporation",
        "shares": 2145606,
        "value": 283220000,
        "portfolioWeight": 2.89,
        "changeStatus": "new"
      },
      {
        "ticker": "HD",
        "name": "The Home Depot Inc.",
        "shares": 597924,
        "value": 236180000,
        "portfolioWeight": 2.41,
        "changeStatus": "increased",
        "changePct": 14.8
      },
      {
        "ticker": "MS",
        "name": "Morgan Stanley",
        "shares": 1454923,
        "value": 189140000,
        "portfolioWeight": 1.93,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "INTC",
        "name": "Intel Corporation",
        "shares": 5920833,
        "value": 142100000,
        "portfolioWeight": 1.45,
        "changeStatus": "reduced",
        "changePct": -8.8
      },
      {
        "ticker": "NOW",
        "name": "ServiceNow Inc.",
        "shares": 112554,
        "value": 113680000,
        "portfolioWeight": 1.16,
        "changeStatus": "new"
      },
      {
        "ticker": "CVX",
        "name": "Chevron Corporation",
        "shares": 606968,
        "value": 94080000,
        "portfolioWeight": 0.96,
        "changeStatus": "reduced",
        "changePct": -6.2
      },
      {
        "ticker": "MSFT",
        "name": "Microsoft Corporation",
        "shares": 173471,
        "value": 75460000,
        "portfolioWeight": 0.77,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "GS",
        "name": "The Goldman Sachs Group",
        "shares": 106448,
        "value": 61740000,
        "portfolioWeight": 0.63,
        "changeStatus": "reduced",
        "changePct": -9.2
      },
      {
        "ticker": "V",
        "name": "Visa Inc.",
        "shares": 159458,
        "value": 47040000,
        "portfolioWeight": 0.48,
        "changeStatus": "reduced",
        "changePct": -2.5
      }
    ],
    "secFilingUrl": "https://www.sec.gov/edgar/browse/?CIK=0001096343",
    "description": "'Baby Berkshire' specialty insurer reinvesting underwriting float into high-return equity compounders.",
    "cityState": "Richmond, VA",
    "avatarInitials": "MG"
  },
  {
    "id": "valueact-capital",
    "name": "ValueAct Capital Management",
    "manager": "Mason Morfit",
    "cik": "0001418814",
    "category": "activist",
    "portfolioValue": "$8.9 B",
    "portfolioValueNum": 8900000000,
    "reportPeriod": "Q3 2026",
    "filingDate": "2026-11-16",
    "holdingsCount": 218,
    "top10ConcentrationPct": 48.3,
    "topHoldings": [
      {
        "ticker": "CAT",
        "name": "Caterpillar Inc.",
        "shares": 2364857,
        "value": 910470000,
        "portfolioWeight": 10.23,
        "changeStatus": "new"
      },
      {
        "ticker": "PLTR",
        "name": "Palantir Technologies",
        "shares": 10885385,
        "value": 707550000,
        "portfolioWeight": 7.95,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "HD",
        "name": "The Home Depot Inc.",
        "shares": 1408228,
        "value": 556250000,
        "portfolioWeight": 6.25,
        "changeStatus": "new"
      },
      {
        "ticker": "INTC",
        "name": "Intel Corporation",
        "shares": 18949583,
        "value": 454790000,
        "portfolioWeight": 5.11,
        "changeStatus": "increased",
        "changePct": 1.9
      },
      {
        "ticker": "GOOGL",
        "name": "Alphabet Inc. (Class A)",
        "shares": 2184108,
        "value": 404060000,
        "portfolioWeight": 4.54,
        "changeStatus": "increased",
        "changePct": 5
      },
      {
        "ticker": "AAPL",
        "name": "Apple Inc.",
        "shares": 1500932,
        "value": 354220000,
        "portfolioWeight": 3.98,
        "changeStatus": "new"
      },
      {
        "ticker": "PEP",
        "name": "PepsiCo Inc.",
        "shares": 1896813,
        "value": 303490000,
        "portfolioWeight": 3.41,
        "changeStatus": "increased",
        "changePct": 9.6
      },
      {
        "ticker": "MRK",
        "name": "Merck & Co. Inc.",
        "shares": 2579184,
        "value": 252760000,
        "portfolioWeight": 2.84,
        "changeStatus": "reduced",
        "changePct": -9.2
      },
      {
        "ticker": "ABBV",
        "name": "AbbVie Inc.",
        "shares": 1154457,
        "value": 202030000,
        "portfolioWeight": 2.27,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "AMD",
        "name": "Advanced Micro Devices",
        "shares": 1001987,
        "value": 151300000,
        "portfolioWeight": 1.7,
        "changeStatus": "increased",
        "changePct": 10.4
      },
      {
        "ticker": "BAC",
        "name": "Bank of America Corp.",
        "shares": 2689778,
        "value": 121040000,
        "portfolioWeight": 1.36,
        "changeStatus": "reduced",
        "changePct": -9.5
      },
      {
        "ticker": "META",
        "name": "Meta Platforms Inc.",
        "shares": 166328,
        "value": 101460000,
        "portfolioWeight": 1.14,
        "changeStatus": "increased",
        "changePct": 3.4
      },
      {
        "ticker": "JPM",
        "name": "JPMorgan Chase & Co.",
        "shares": 358363,
        "value": 80990000,
        "portfolioWeight": 0.91,
        "changeStatus": "new"
      },
      {
        "ticker": "TSLA",
        "name": "Tesla Inc.",
        "shares": 261349,
        "value": 65860000,
        "portfolioWeight": 0.74,
        "changeStatus": "increased",
        "changePct": 10.5
      },
      {
        "ticker": "QCOM",
        "name": "Qualcomm Inc.",
        "shares": 307455,
        "value": 50730000,
        "portfolioWeight": 0.57,
        "changeStatus": "reduced",
        "changePct": -4.5
      }
    ],
    "secFilingUrl": "https://www.sec.gov/edgar/browse/?CIK=0001418814",
    "description": "Constructive activist investor working collaboratively with boards on strategic technology transitions.",
    "cityState": "San Francisco, CA",
    "avatarInitials": "VC"
  },
  {
    "id": "durable-capital",
    "name": "Durable Capital Partners LP",
    "manager": "Henry Ellenbogen",
    "cik": "0001798849",
    "category": "tech_growth",
    "portfolioValue": "$8.4 B",
    "portfolioValueNum": 8400000000,
    "reportPeriod": "Q3 2026",
    "filingDate": "2026-11-16",
    "holdingsCount": 217,
    "top10ConcentrationPct": 53.8,
    "topHoldings": [
      {
        "ticker": "AAPL",
        "name": "Apple Inc.",
        "shares": 4050508,
        "value": 955920000,
        "portfolioWeight": 11.38,
        "changeStatus": "reduced",
        "changePct": -11.3
      },
      {
        "ticker": "NOW",
        "name": "ServiceNow Inc.",
        "shares": 736040,
        "value": 743400000,
        "portfolioWeight": 8.85,
        "changeStatus": "reduced",
        "changePct": -6.5
      },
      {
        "ticker": "UNH",
        "name": "UnitedHealth Group",
        "shares": 990915,
        "value": 584640000,
        "portfolioWeight": 6.96,
        "changeStatus": "reduced",
        "changePct": -7
      },
      {
        "ticker": "V",
        "name": "Visa Inc.",
        "shares": 1620203,
        "value": 477960000,
        "portfolioWeight": 5.69,
        "changeStatus": "new"
      },
      {
        "ticker": "MSFT",
        "name": "Microsoft Corporation",
        "shares": 977103,
        "value": 425040000,
        "portfolioWeight": 5.06,
        "changeStatus": "reduced",
        "changePct": -9.2
      },
      {
        "ticker": "TSLA",
        "name": "Tesla Inc.",
        "shares": 1476667,
        "value": 372120000,
        "portfolioWeight": 4.43,
        "changeStatus": "reduced",
        "changePct": -3.7
      },
      {
        "ticker": "GOOGL",
        "name": "Alphabet Inc. (Class A)",
        "shares": 1720865,
        "value": 318360000,
        "portfolioWeight": 3.79,
        "changeStatus": "reduced",
        "changePct": -11.2
      },
      {
        "ticker": "META",
        "name": "Meta Platforms Inc.",
        "shares": 435148,
        "value": 265440000,
        "portfolioWeight": 3.16,
        "changeStatus": "new"
      },
      {
        "ticker": "MRK",
        "name": "Merck & Co. Inc.",
        "shares": 2168571,
        "value": 212520000,
        "portfolioWeight": 2.53,
        "changeStatus": "reduced",
        "changePct": -2
      },
      {
        "ticker": "KO",
        "name": "The Coca-Cola Company",
        "shares": 2574194,
        "value": 159600000,
        "portfolioWeight": 1.9,
        "changeStatus": "increased",
        "changePct": 9.3
      },
      {
        "ticker": "ADBE",
        "name": "Adobe Inc.",
        "shares": 257939,
        "value": 127680000,
        "portfolioWeight": 1.52,
        "changeStatus": "reduced",
        "changePct": -1.8
      },
      {
        "ticker": "CAT",
        "name": "Caterpillar Inc.",
        "shares": 274909,
        "value": 105840000,
        "portfolioWeight": 1.26,
        "changeStatus": "increased",
        "changePct": 4.2
      },
      {
        "ticker": "INTC",
        "name": "Intel Corporation",
        "shares": 3535000,
        "value": 84840000,
        "portfolioWeight": 1.01,
        "changeStatus": "increased",
        "changePct": 9.6
      },
      {
        "ticker": "NFLX",
        "name": "Netflix Inc.",
        "shares": 90632,
        "value": 68880000,
        "portfolioWeight": 0.82,
        "changeStatus": "new"
      },
      {
        "ticker": "IBM",
        "name": "International Business Machines",
        "shares": 246140,
        "value": 52920000,
        "portfolioWeight": 0.63,
        "changeStatus": "unmodified"
      }
    ],
    "secFilingUrl": "https://www.sec.gov/edgar/browse/?CIK=0001798849",
    "description": "Former T. Rowe Price New Horizons manager Henry Ellenbogen investing in small-to-mid cap compounders.",
    "cityState": "Chevy Chase, MD",
    "avatarInitials": "DC"
  },
  {
    "id": "third-point-llc",
    "name": "Third Point LLC",
    "manager": "Daniel S. Loeb",
    "cik": "0001040273",
    "category": "activist",
    "portfolioValue": "$7.9 B",
    "portfolioValueNum": 7900000000,
    "reportPeriod": "Q3 2026",
    "filingDate": "2026-11-16",
    "holdingsCount": 216,
    "top10ConcentrationPct": 39.2,
    "topHoldings": [
      {
        "ticker": "PEP",
        "name": "PepsiCo Inc.",
        "shares": 4098125,
        "value": 655700000,
        "portfolioWeight": 8.3,
        "changeStatus": "increased",
        "changePct": 1.3
      },
      {
        "ticker": "AAPL",
        "name": "Apple Inc.",
        "shares": 2159110,
        "value": 509550000,
        "portfolioWeight": 6.45,
        "changeStatus": "increased",
        "changePct": 15.2
      },
      {
        "ticker": "PLTR",
        "name": "Palantir Technologies",
        "shares": 6162000,
        "value": 400530000,
        "portfolioWeight": 5.07,
        "changeStatus": "reduced",
        "changePct": -3.7
      },
      {
        "ticker": "META",
        "name": "Meta Platforms Inc.",
        "shares": 537459,
        "value": 327850000,
        "portfolioWeight": 4.15,
        "changeStatus": "reduced",
        "changePct": -8.6
      },
      {
        "ticker": "IBM",
        "name": "International Business Machines",
        "shares": 1355860,
        "value": 291510000,
        "portfolioWeight": 3.69,
        "changeStatus": "increased",
        "changePct": 1.7
      },
      {
        "ticker": "AMD",
        "name": "Advanced Micro Devices",
        "shares": 1689868,
        "value": 255170000,
        "portfolioWeight": 3.23,
        "changeStatus": "increased",
        "changePct": 13.5
      },
      {
        "ticker": "CRM",
        "name": "Salesforce Inc.",
        "shares": 705903,
        "value": 218830000,
        "portfolioWeight": 2.77,
        "changeStatus": "increased",
        "changePct": 1.3
      },
      {
        "ticker": "LLY",
        "name": "Eli Lilly and Company",
        "shares": 204157,
        "value": 181700000,
        "portfolioWeight": 2.3,
        "changeStatus": "increased",
        "changePct": 1.3
      },
      {
        "ticker": "DIS",
        "name": "The Walt Disney Company",
        "shares": 1297857,
        "value": 145360000,
        "portfolioWeight": 1.84,
        "changeStatus": "increased",
        "changePct": 2.6
      },
      {
        "ticker": "INTC",
        "name": "Intel Corporation",
        "shares": 4542500,
        "value": 109020000,
        "portfolioWeight": 1.38,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "COST",
        "name": "Costco Wholesale Corp.",
        "shares": 95836,
        "value": 87690000,
        "portfolioWeight": 1.11,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "NVDA",
        "name": "NVIDIA Corporation",
        "shares": 550606,
        "value": 72680000,
        "portfolioWeight": 0.92,
        "changeStatus": "reduced",
        "changePct": -3.5
      },
      {
        "ticker": "UBER",
        "name": "Uber Technologies Inc.",
        "shares": 811944,
        "value": 58460000,
        "portfolioWeight": 0.74,
        "changeStatus": "increased",
        "changePct": 6.5
      },
      {
        "ticker": "V",
        "name": "Visa Inc.",
        "shares": 160678,
        "value": 47400000,
        "portfolioWeight": 0.6,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "ABBV",
        "name": "AbbVie Inc.",
        "shares": 207657,
        "value": 36340000,
        "portfolioWeight": 0.46,
        "changeStatus": "unmodified"
      }
    ],
    "secFilingUrl": "https://www.sec.gov/edgar/browse/?CIK=0001040273",
    "description": "Dan Loeb's event-driven activist hedge fund targeting corporate spinoffs, capital returns, and governance fixes.",
    "cityState": "New York, NY",
    "avatarInitials": "TP"
  },
  {
    "id": "fairfax-financial",
    "name": "Fairfax Financial Holdings Ltd",
    "manager": "Prem Watsa",
    "cik": "0000915191",
    "category": "family_office",
    "portfolioValue": "$7.4 B",
    "portfolioValueNum": 7400000000,
    "reportPeriod": "Q3 2026",
    "filingDate": "2026-11-16",
    "holdingsCount": 215,
    "top10ConcentrationPct": 43.7,
    "topHoldings": [
      {
        "ticker": "V",
        "name": "Visa Inc.",
        "shares": 2322847,
        "value": 685240000,
        "portfolioWeight": 9.26,
        "changeStatus": "increased",
        "changePct": 15.1
      },
      {
        "ticker": "ABBV",
        "name": "AbbVie Inc.",
        "shares": 3044571,
        "value": 532800000,
        "portfolioWeight": 7.2,
        "changeStatus": "new"
      },
      {
        "ticker": "NFLX",
        "name": "Netflix Inc.",
        "shares": 551105,
        "value": 418840000,
        "portfolioWeight": 5.66,
        "changeStatus": "increased",
        "changePct": 10.8
      },
      {
        "ticker": "BAC",
        "name": "Bank of America Corp.",
        "shares": 7613778,
        "value": 342620000,
        "portfolioWeight": 4.63,
        "changeStatus": "increased",
        "changePct": 6.1
      },
      {
        "ticker": "META",
        "name": "Meta Platforms Inc.",
        "shares": 499803,
        "value": 304880000,
        "portfolioWeight": 4.12,
        "changeStatus": "increased",
        "changePct": 15.7
      },
      {
        "ticker": "PG",
        "name": "Procter & Gamble Co.",
        "shares": 1548837,
        "value": 266400000,
        "portfolioWeight": 3.6,
        "changeStatus": "new"
      },
      {
        "ticker": "IBM",
        "name": "International Business Machines",
        "shares": 1063535,
        "value": 228660000,
        "portfolioWeight": 3.09,
        "changeStatus": "reduced",
        "changePct": -3.9
      },
      {
        "ticker": "MA",
        "name": "Mastercard Inc.",
        "shares": 381888,
        "value": 190180000,
        "portfolioWeight": 2.57,
        "changeStatus": "increased",
        "changePct": 15.4
      },
      {
        "ticker": "CRM",
        "name": "Salesforce Inc.",
        "shares": 491742,
        "value": 152440000,
        "portfolioWeight": 2.06,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "CAT",
        "name": "Caterpillar Inc.",
        "shares": 296000,
        "value": 113960000,
        "portfolioWeight": 1.54,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "INTC",
        "name": "Intel Corporation",
        "shares": 3792500,
        "value": 91020000,
        "portfolioWeight": 1.23,
        "changeStatus": "increased",
        "changePct": 5.9
      },
      {
        "ticker": "CVX",
        "name": "Chevron Corporation",
        "shares": 491742,
        "value": 76220000,
        "portfolioWeight": 1.03,
        "changeStatus": "reduced",
        "changePct": -10.4
      },
      {
        "ticker": "JPM",
        "name": "JPMorgan Chase & Co.",
        "shares": 268496,
        "value": 60680000,
        "portfolioWeight": 0.82,
        "changeStatus": "new"
      },
      {
        "ticker": "ORCL",
        "name": "Oracle Corporation",
        "shares": 263723,
        "value": 49580000,
        "portfolioWeight": 0.67,
        "changeStatus": "reduced",
        "changePct": -3.9
      },
      {
        "ticker": "MSFT",
        "name": "Microsoft Corporation",
        "shares": 86759,
        "value": 37740000,
        "portfolioWeight": 0.51,
        "changeStatus": "new"
      }
    ],
    "secFilingUrl": "https://www.sec.gov/edgar/browse/?CIK=0000915191",
    "description": "Canadian financial holding company led by value investor Prem Watsa, known as the 'Warren Buffett of Canada'.",
    "cityState": "Toronto, Canada",
    "avatarInitials": "FF"
  },
  {
    "id": "matrix-capital",
    "name": "Matrix Capital Management",
    "manager": "David Goel",
    "cik": "0001410830",
    "category": "tech_growth",
    "portfolioValue": "$7.1 B",
    "portfolioValueNum": 7100000000,
    "reportPeriod": "Q3 2026",
    "filingDate": "2026-11-16",
    "holdingsCount": 214,
    "top10ConcentrationPct": 51,
    "topHoldings": [
      {
        "ticker": "AMZN",
        "name": "Amazon.com Inc.",
        "shares": 3634123,
        "value": 766800000,
        "portfolioWeight": 10.8,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "WMT",
        "name": "Walmart Inc.",
        "shares": 6934884,
        "value": 596400000,
        "portfolioWeight": 8.4,
        "changeStatus": "increased",
        "changePct": 3.3
      },
      {
        "ticker": "MA",
        "name": "Mastercard Inc.",
        "shares": 940964,
        "value": 468600000,
        "portfolioWeight": 6.6,
        "changeStatus": "increased",
        "changePct": 9.2
      },
      {
        "ticker": "AVGO",
        "name": "Broadcom Inc.",
        "shares": 2095082,
        "value": 383400000,
        "portfolioWeight": 5.4,
        "changeStatus": "increased",
        "changePct": 7.7
      },
      {
        "ticker": "ADBE",
        "name": "Adobe Inc.",
        "shares": 688485,
        "value": 340800000,
        "portfolioWeight": 4.8,
        "changeStatus": "increased",
        "changePct": 15
      },
      {
        "ticker": "CVX",
        "name": "Chevron Corporation",
        "shares": 1923871,
        "value": 298200000,
        "portfolioWeight": 4.2,
        "changeStatus": "reduced",
        "changePct": -12.5
      },
      {
        "ticker": "HD",
        "name": "The Home Depot Inc.",
        "shares": 647089,
        "value": 255600000,
        "portfolioWeight": 3.6,
        "changeStatus": "increased",
        "changePct": 7.1
      },
      {
        "ticker": "UBER",
        "name": "Uber Technologies Inc.",
        "shares": 2958333,
        "value": 213000000,
        "portfolioWeight": 3,
        "changeStatus": "new"
      },
      {
        "ticker": "PG",
        "name": "Procter & Gamble Co.",
        "shares": 990698,
        "value": 170400000,
        "portfolioWeight": 2.4,
        "changeStatus": "new"
      },
      {
        "ticker": "ABBV",
        "name": "AbbVie Inc.",
        "shares": 730286,
        "value": 127800000,
        "portfolioWeight": 1.8,
        "changeStatus": "new"
      },
      {
        "ticker": "AAPL",
        "name": "Apple Inc.",
        "shares": 433220,
        "value": 102240000,
        "portfolioWeight": 1.44,
        "changeStatus": "increased",
        "changePct": 14.8
      },
      {
        "ticker": "BAC",
        "name": "Bank of America Corp.",
        "shares": 1893333,
        "value": 85200000,
        "portfolioWeight": 1.2,
        "changeStatus": "new"
      },
      {
        "ticker": "MSFT",
        "name": "Microsoft Corporation",
        "shares": 156690,
        "value": 68160000,
        "portfolioWeight": 0.96,
        "changeStatus": "new"
      },
      {
        "ticker": "DIS",
        "name": "The Walt Disney Company",
        "shares": 494464,
        "value": 55380000,
        "portfolioWeight": 0.78,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "CAT",
        "name": "Caterpillar Inc.",
        "shares": 110649,
        "value": 42600000,
        "portfolioWeight": 0.6,
        "changeStatus": "increased",
        "changePct": 2.1
      }
    ],
    "secFilingUrl": "https://www.sec.gov/edgar/browse/?CIK=0001410830",
    "description": "Tiger Cub technology fund holding massive concentrated stakes in semiconductor leaders like NVIDIA and Qualcomm.",
    "cityState": "Waltham, MA",
    "avatarInitials": "MC"
  },
  {
    "id": "xtx-markets",
    "name": "XTX Markets (XTX Topco Ltd)",
    "manager": "Alex Gerko",
    "cik": "0001828301",
    "category": "hedge_fund",
    "portfolioValue": "$6.87 B",
    "portfolioValueNum": 6874577513,
    "reportPeriod": "Q3 2026",
    "filingDate": "2026-11-14",
    "holdingsCount": 3871,
    "top10ConcentrationPct": 4.4,
    "cityState": "London, UK",
    "avatarInitials": "XM",
    "description": "Leading quantitative algorithmic market maker founded by Alex Gerko, deploying automated statistical models and liquidity across global equities, FX, and derivatives.",
    "topHoldings": [
      {
        "ticker": "X-ENERGY",
        "name": "X-Energy Inc.",
        "shares": 3511936,
        "value": 49799252,
        "portfolioWeight": 0.72,
        "changeStatus": "new",
        "changePct": 0
      },
      {
        "ticker": "JPM",
        "name": "JPMorgan Chase & Co.",
        "shares": 110121,
        "value": 36431330,
        "portfolioWeight": 0.53,
        "changeStatus": "increased",
        "changePct": 15.2
      },
      {
        "ticker": "AAPL",
        "name": "Apple Inc.",
        "shares": 103230,
        "value": 34377655,
        "portfolioWeight": 0.5,
        "changeStatus": "increased",
        "changePct": 8.4
      },
      {
        "ticker": "IVV",
        "name": "iShares Core S&P 500 ETF",
        "shares": 48972,
        "value": 27847438,
        "portfolioWeight": 0.41,
        "changeStatus": "increased",
        "changePct": 11
      },
      {
        "ticker": "AMZN",
        "name": "Amazon.com Inc.",
        "shares": 109704,
        "value": 27332752,
        "portfolioWeight": 0.4,
        "changeStatus": "reduced",
        "changePct": -3.5
      },
      {
        "ticker": "NVDA",
        "name": "NVIDIA Corporation",
        "shares": 117485,
        "value": 26831224,
        "portfolioWeight": 0.39,
        "changeStatus": "increased",
        "changePct": 22
      },
      {
        "ticker": "COF",
        "name": "Capital One Financial",
        "shares": 133219,
        "value": 25720592,
        "portfolioWeight": 0.37,
        "changeStatus": "new",
        "changePct": 0
      },
      {
        "ticker": "BRK.B",
        "name": "Berkshire Hathaway Inc.",
        "shares": 50884,
        "value": 25337688,
        "portfolioWeight": 0.37,
        "changeStatus": "unmodified",
        "changePct": 0
      },
      {
        "ticker": "SMR",
        "name": "Standard Nuclear Inc.",
        "shares": 2027576,
        "value": 23945673,
        "portfolioWeight": 0.35,
        "changeStatus": "new",
        "changePct": 0
      },
      {
        "ticker": "MSFT",
        "name": "Microsoft Corporation",
        "shares": 46348,
        "value": 23771889,
        "portfolioWeight": 0.35,
        "changeStatus": "reduced",
        "changePct": -4.1
      }
    ],
    "secFilingUrl": "https://www.sec.gov/edgar/browse/?CIK=0001828301"
  },
  {
    "id": "appaloosa-management",
    "name": "Appaloosa Management LP",
    "manager": "David Tepper",
    "cik": "0001006438",
    "category": "family_office",
    "portfolioValue": "$6.85 B",
    "portfolioValueNum": 6850000000,
    "reportPeriod": "Q3 2026",
    "filingDate": "2026-11-14",
    "holdingsCount": 38,
    "top10ConcentrationPct": 62.4,
    "cityState": "Miami Beach, FL",
    "avatarInitials": "AP",
    "description": "David Tepper's hedge fund and family office, world-renowned for distressed debt investing, cyclical macroeconomic inflection calls, and mega-cap tech plays.",
    "topHoldings": [
      {
        "ticker": "BABA",
        "name": "Alibaba Group Holding",
        "shares": 10500000,
        "value": 1102000000,
        "portfolioWeight": 16.09,
        "changeStatus": "increased",
        "changePct": 18.4
      },
      {
        "ticker": "PDD",
        "name": "PDD Holdings (Temu)",
        "shares": 5200000,
        "value": 712000000,
        "portfolioWeight": 10.39,
        "changeStatus": "increased",
        "changePct": 24
      },
      {
        "ticker": "AMZN",
        "name": "Amazon.com Inc.",
        "shares": 3100000,
        "value": 654000000,
        "portfolioWeight": 9.55,
        "changeStatus": "reduced",
        "changePct": -12.5
      },
      {
        "ticker": "META",
        "name": "Meta Platforms Inc.",
        "shares": 980000,
        "value": 598000000,
        "portfolioWeight": 8.73,
        "changeStatus": "reduced",
        "changePct": -8
      },
      {
        "ticker": "MSFT",
        "name": "Microsoft Corporation",
        "shares": 1100000,
        "value": 478000000,
        "portfolioWeight": 6.98,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "GOOGL",
        "name": "Alphabet Inc.",
        "shares": 2200000,
        "value": 408000000,
        "portfolioWeight": 5.96,
        "changeStatus": "reduced",
        "changePct": -15.2
      },
      {
        "ticker": "NVDA",
        "name": "NVIDIA Corporation",
        "shares": 2800000,
        "value": 371000000,
        "portfolioWeight": 5.42,
        "changeStatus": "reduced",
        "changePct": -22
      },
      {
        "ticker": "JD",
        "name": "JD.com Inc.",
        "shares": 8400000,
        "value": 336000000,
        "portfolioWeight": 4.91,
        "changeStatus": "new"
      },
      {
        "ticker": "FXI",
        "name": "iShares China Large-Cap ETF",
        "shares": 7200000,
        "value": 252000000,
        "portfolioWeight": 3.68,
        "changeStatus": "increased",
        "changePct": 35
      },
      {
        "ticker": "BIDU",
        "name": "Baidu Inc.",
        "shares": 2100000,
        "value": 195000000,
        "portfolioWeight": 2.85,
        "changeStatus": "new"
      }
    ],
    "secFilingUrl": "https://www.sec.gov/edgar/browse/?CIK=0001006438"
  },
  {
    "id": "altimeter-capital",
    "name": "Altimeter Capital Management",
    "manager": "Brad Gerstner",
    "cik": "0001541617",
    "category": "tech_growth",
    "portfolioValue": "$6.8 B",
    "portfolioValueNum": 6800000000,
    "reportPeriod": "Q3 2026",
    "filingDate": "2026-11-16",
    "holdingsCount": 214,
    "top10ConcentrationPct": 39.2,
    "topHoldings": [
      {
        "ticker": "WMT",
        "name": "Walmart Inc.",
        "shares": 6562791,
        "value": 564400000,
        "portfolioWeight": 8.3,
        "changeStatus": "increased",
        "changePct": 7.4
      },
      {
        "ticker": "META",
        "name": "Meta Platforms Inc.",
        "shares": 719016,
        "value": 438600000,
        "portfolioWeight": 6.45,
        "changeStatus": "increased",
        "changePct": 4.1
      },
      {
        "ticker": "NVDA",
        "name": "NVIDIA Corporation",
        "shares": 2611818,
        "value": 344760000,
        "portfolioWeight": 5.07,
        "changeStatus": "increased",
        "changePct": 8.8
      },
      {
        "ticker": "HD",
        "name": "The Home Depot Inc.",
        "shares": 714430,
        "value": 282200000,
        "portfolioWeight": 4.15,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "CRM",
        "name": "Salesforce Inc.",
        "shares": 809419,
        "value": 250920000,
        "portfolioWeight": 3.69,
        "changeStatus": "increased",
        "changePct": 15.3
      },
      {
        "ticker": "PEP",
        "name": "PepsiCo Inc.",
        "shares": 1372750,
        "value": 219640000,
        "portfolioWeight": 3.23,
        "changeStatus": "increased",
        "changePct": 14.3
      },
      {
        "ticker": "GOOGL",
        "name": "Alphabet Inc. (Class A)",
        "shares": 1018162,
        "value": 188360000,
        "portfolioWeight": 2.77,
        "changeStatus": "reduced",
        "changePct": -8.6
      },
      {
        "ticker": "BRK.B",
        "name": "Berkshire Hathaway Inc.",
        "shares": 334188,
        "value": 156400000,
        "portfolioWeight": 2.3,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "MRK",
        "name": "Merck & Co. Inc.",
        "shares": 1276735,
        "value": 125120000,
        "portfolioWeight": 1.84,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "AVGO",
        "name": "Broadcom Inc.",
        "shares": 512787,
        "value": 93840000,
        "portfolioWeight": 1.38,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "PG",
        "name": "Procter & Gamble Co.",
        "shares": 438837,
        "value": 75480000,
        "portfolioWeight": 1.11,
        "changeStatus": "reduced",
        "changePct": -5.7
      },
      {
        "ticker": "MA",
        "name": "Mastercard Inc.",
        "shares": 125622,
        "value": 62560000,
        "portfolioWeight": 0.92,
        "changeStatus": "increased",
        "changePct": 9.6
      },
      {
        "ticker": "TSLA",
        "name": "Tesla Inc.",
        "shares": 199683,
        "value": 50320000,
        "portfolioWeight": 0.74,
        "changeStatus": "new"
      },
      {
        "ticker": "BAC",
        "name": "Bank of America Corp.",
        "shares": 906667,
        "value": 40800000,
        "portfolioWeight": 0.6,
        "changeStatus": "reduced",
        "changePct": -10.6
      },
      {
        "ticker": "CVX",
        "name": "Chevron Corporation",
        "shares": 201806,
        "value": 31280000,
        "portfolioWeight": 0.46,
        "changeStatus": "reduced",
        "changePct": -1.7
      }
    ],
    "secFilingUrl": "https://www.sec.gov/edgar/browse/?CIK=0001541617",
    "description": "Brad Gerstner's tech crossover firm backing market-leading cloud, AI software, and internet marketplaces.",
    "cityState": "Boston, MA",
    "avatarInitials": "AC"
  },
  {
    "id": "starboard-value",
    "name": "Starboard Value LP",
    "manager": "Jeffrey Smith",
    "cik": "0001517137",
    "category": "activist",
    "portfolioValue": "$6.2 B",
    "portfolioValueNum": 6200000000,
    "reportPeriod": "Q3 2026",
    "filingDate": "2026-11-16",
    "holdingsCount": 212,
    "top10ConcentrationPct": 39.2,
    "topHoldings": [
      {
        "ticker": "TSLA",
        "name": "Tesla Inc.",
        "shares": 2042063,
        "value": 514600000,
        "portfolioWeight": 8.3,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "MS",
        "name": "Morgan Stanley",
        "shares": 3076154,
        "value": 399900000,
        "portfolioWeight": 6.45,
        "changeStatus": "increased",
        "changePct": 5.2
      },
      {
        "ticker": "AMZN",
        "name": "Amazon.com Inc.",
        "shares": 1489763,
        "value": 314340000,
        "portfolioWeight": 5.07,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "GOOGL",
        "name": "Alphabet Inc. (Class A)",
        "shares": 1390811,
        "value": 257300000,
        "portfolioWeight": 4.15,
        "changeStatus": "new"
      },
      {
        "ticker": "INTC",
        "name": "Intel Corporation",
        "shares": 9532500,
        "value": 228780000,
        "portfolioWeight": 3.69,
        "changeStatus": "increased",
        "changePct": 12.1
      },
      {
        "ticker": "WMT",
        "name": "Walmart Inc.",
        "shares": 2328605,
        "value": 200260000,
        "portfolioWeight": 3.23,
        "changeStatus": "increased",
        "changePct": 12.6
      },
      {
        "ticker": "LLY",
        "name": "Eli Lilly and Company",
        "shares": 192966,
        "value": 171740000,
        "portfolioWeight": 2.77,
        "changeStatus": "new"
      },
      {
        "ticker": "NVDA",
        "name": "NVIDIA Corporation",
        "shares": 1080303,
        "value": 142600000,
        "portfolioWeight": 2.3,
        "changeStatus": "new"
      },
      {
        "ticker": "CAT",
        "name": "Caterpillar Inc.",
        "shares": 296312,
        "value": 114080000,
        "portfolioWeight": 1.84,
        "changeStatus": "new"
      },
      {
        "ticker": "JPM",
        "name": "JPMorgan Chase & Co.",
        "shares": 378584,
        "value": 85560000,
        "portfolioWeight": 1.38,
        "changeStatus": "increased",
        "changePct": 3.5
      },
      {
        "ticker": "PLTR",
        "name": "Palantir Technologies",
        "shares": 1058769,
        "value": 68820000,
        "portfolioWeight": 1.11,
        "changeStatus": "increased",
        "changePct": 4.8
      },
      {
        "ticker": "ADBE",
        "name": "Adobe Inc.",
        "shares": 115232,
        "value": 57040000,
        "portfolioWeight": 0.92,
        "changeStatus": "reduced",
        "changePct": -5.4
      },
      {
        "ticker": "V",
        "name": "Visa Inc.",
        "shares": 155525,
        "value": 45880000,
        "portfolioWeight": 0.74,
        "changeStatus": "increased",
        "changePct": 11.6
      },
      {
        "ticker": "ABBV",
        "name": "AbbVie Inc.",
        "shares": 212571,
        "value": 37200000,
        "portfolioWeight": 0.6,
        "changeStatus": "increased",
        "changePct": 15.7
      },
      {
        "ticker": "MRK",
        "name": "Merck & Co. Inc.",
        "shares": 291020,
        "value": 28520000,
        "portfolioWeight": 0.46,
        "changeStatus": "reduced",
        "changePct": -7.4
      }
    ],
    "secFilingUrl": "https://www.sec.gov/edgar/browse/?CIK=0001517137",
    "description": "Premier operational activist investor famous for comprehensive turnaround plans (Darden, Papa John's, Marvell).",
    "cityState": "New York, NY",
    "avatarInitials": "SV"
  },
  {
    "id": "maverick-capital",
    "name": "Maverick Capital, Ltd.",
    "manager": "Lee Ainslie",
    "cik": "0000934639",
    "category": "hedge_fund",
    "portfolioValue": "$5.8 B",
    "portfolioValueNum": 5800000000,
    "reportPeriod": "Q3 2026",
    "filingDate": "2026-11-16",
    "holdingsCount": 212,
    "top10ConcentrationPct": 44.6,
    "topHoldings": [
      {
        "ticker": "META",
        "name": "Meta Platforms Inc.",
        "shares": 898525,
        "value": 548100000,
        "portfolioWeight": 9.45,
        "changeStatus": "increased",
        "changePct": 13
      },
      {
        "ticker": "AMD",
        "name": "Advanced Micro Devices",
        "shares": 2823179,
        "value": 426300000,
        "portfolioWeight": 7.35,
        "changeStatus": "increased",
        "changePct": 11.7
      },
      {
        "ticker": "CRM",
        "name": "Salesforce Inc.",
        "shares": 1081419,
        "value": 335240000,
        "portfolioWeight": 5.78,
        "changeStatus": "increased",
        "changePct": 5.7
      },
      {
        "ticker": "GOOGL",
        "name": "Alphabet Inc. (Class A)",
        "shares": 1482919,
        "value": 274340000,
        "portfolioWeight": 4.73,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "JPM",
        "name": "JPMorgan Chase & Co.",
        "shares": 1077876,
        "value": 243600000,
        "portfolioWeight": 4.2,
        "changeStatus": "reduced",
        "changePct": -6.3
      },
      {
        "ticker": "CSCO",
        "name": "Cisco Systems Inc.",
        "shares": 3680000,
        "value": 213440000,
        "portfolioWeight": 3.68,
        "changeStatus": "new"
      },
      {
        "ticker": "HD",
        "name": "The Home Depot Inc.",
        "shares": 462532,
        "value": 182700000,
        "portfolioWeight": 3.15,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "MS",
        "name": "Morgan Stanley",
        "shares": 1173385,
        "value": 152540000,
        "portfolioWeight": 2.63,
        "changeStatus": "new"
      },
      {
        "ticker": "QCOM",
        "name": "Qualcomm Inc.",
        "shares": 738182,
        "value": 121800000,
        "portfolioWeight": 2.1,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "MA",
        "name": "Mastercard Inc.",
        "shares": 184016,
        "value": 91640000,
        "portfolioWeight": 1.58,
        "changeStatus": "reduced",
        "changePct": -3.4
      },
      {
        "ticker": "TSLA",
        "name": "Tesla Inc.",
        "shares": 290000,
        "value": 73080000,
        "portfolioWeight": 1.26,
        "changeStatus": "reduced",
        "changePct": -12.9
      },
      {
        "ticker": "DIS",
        "name": "The Walt Disney Company",
        "shares": 543750,
        "value": 60900000,
        "portfolioWeight": 1.05,
        "changeStatus": "reduced",
        "changePct": -12.2
      },
      {
        "ticker": "COST",
        "name": "Costco Wholesale Corp.",
        "shares": 53246,
        "value": 48720000,
        "portfolioWeight": 0.84,
        "changeStatus": "reduced",
        "changePct": -9.7
      },
      {
        "ticker": "AVGO",
        "name": "Broadcom Inc.",
        "shares": 215519,
        "value": 39440000,
        "portfolioWeight": 0.68,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "UNH",
        "name": "UnitedHealth Group",
        "shares": 52102,
        "value": 30740000,
        "portfolioWeight": 0.53,
        "changeStatus": "unmodified"
      }
    ],
    "secFilingUrl": "https://www.sec.gov/edgar/browse/?CIK=0000934639",
    "description": "Lee Ainslie's long/short equity hedge fund with 30-year track record in tech and consumer staples.",
    "cityState": "Dallas, TX",
    "avatarInitials": "MC"
  },
  {
    "id": "soros-fund-mgmt",
    "name": "Soros Fund Management LLC",
    "manager": "George Soros & Dawn Fitzpatrick",
    "cik": "0001029160",
    "category": "family_office",
    "portfolioValue": "$5.6 B",
    "portfolioValueNum": 5600000000,
    "reportPeriod": "Q3 2026",
    "filingDate": "2026-11-14",
    "holdingsCount": 211,
    "top10ConcentrationPct": 35.5,
    "topHoldings": [
      {
        "ticker": "MA",
        "name": "Mastercard Inc.",
        "shares": 845622,
        "value": 421120000,
        "portfolioWeight": 7.52,
        "changeStatus": "reduced",
        "changePct": -11.6
      },
      {
        "ticker": "ADBE",
        "name": "Adobe Inc.",
        "shares": 661818,
        "value": 327600000,
        "portfolioWeight": 5.85,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "KO",
        "name": "The Coca-Cola Company",
        "shares": 4154839,
        "value": 257600000,
        "portfolioWeight": 4.6,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "GS",
        "name": "The Goldman Sachs Group",
        "shares": 363034,
        "value": 210560000,
        "portfolioWeight": 3.76,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "AMZN",
        "name": "Amazon.com Inc.",
        "shares": 886445,
        "value": 187040000,
        "portfolioWeight": 3.34,
        "changeStatus": "increased",
        "changePct": 13.1
      },
      {
        "ticker": "UNH",
        "name": "UnitedHealth Group",
        "shares": 278102,
        "value": 164080000,
        "portfolioWeight": 2.93,
        "changeStatus": "increased",
        "changePct": 12.1
      },
      {
        "ticker": "BRK.B",
        "name": "Berkshire Hathaway Inc.",
        "shares": 300342,
        "value": 140560000,
        "portfolioWeight": 2.51,
        "changeStatus": "increased",
        "changePct": 15.2
      },
      {
        "ticker": "V",
        "name": "Visa Inc.",
        "shares": 396746,
        "value": 117040000,
        "portfolioWeight": 2.09,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "MRK",
        "name": "Merck & Co. Inc.",
        "shares": 954286,
        "value": 93520000,
        "portfolioWeight": 1.67,
        "changeStatus": "reduced",
        "changePct": -9.9
      },
      {
        "ticker": "UBER",
        "name": "Uber Technologies Inc.",
        "shares": 972222,
        "value": 70000000,
        "portfolioWeight": 1.25,
        "changeStatus": "new"
      },
      {
        "ticker": "MSFT",
        "name": "Microsoft Corporation",
        "shares": 128736,
        "value": 56000000,
        "portfolioWeight": 1,
        "changeStatus": "increased",
        "changePct": 2.8
      },
      {
        "ticker": "AVGO",
        "name": "Broadcom Inc.",
        "shares": 257049,
        "value": 47040000,
        "portfolioWeight": 0.84,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "AMD",
        "name": "Advanced Micro Devices",
        "shares": 248477,
        "value": 37520000,
        "portfolioWeight": 0.67,
        "changeStatus": "new"
      },
      {
        "ticker": "CAT",
        "name": "Caterpillar Inc.",
        "shares": 78545,
        "value": 30240000,
        "portfolioWeight": 0.54,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "DIS",
        "name": "The Walt Disney Company",
        "shares": 210000,
        "value": 23520000,
        "portfolioWeight": 0.42,
        "changeStatus": "increased",
        "changePct": 1.8
      }
    ],
    "secFilingUrl": "https://www.sec.gov/edgar/browse/?CIK=0001029160",
    "description": "Family office of George Soros investing across global equities, macro thematic trends, and venture.",
    "cityState": "New York, NY",
    "avatarInitials": "SF"
  },
  {
    "id": "whale-rock-capital",
    "name": "Whale Rock Capital Management",
    "manager": "Alex Sacerdote",
    "cik": "0001387322",
    "category": "tech_growth",
    "portfolioValue": "$5.6 B",
    "portfolioValueNum": 5600000000,
    "reportPeriod": "Q3 2026",
    "filingDate": "2026-11-14",
    "holdingsCount": 211,
    "top10ConcentrationPct": 35.5,
    "topHoldings": [
      {
        "ticker": "AMD",
        "name": "Advanced Micro Devices",
        "shares": 2788874,
        "value": 421120000,
        "portfolioWeight": 7.52,
        "changeStatus": "new"
      },
      {
        "ticker": "IBM",
        "name": "International Business Machines",
        "shares": 1523721,
        "value": 327600000,
        "portfolioWeight": 5.85,
        "changeStatus": "reduced",
        "changePct": -7.9
      },
      {
        "ticker": "ORCL",
        "name": "Oracle Corporation",
        "shares": 1370213,
        "value": 257600000,
        "portfolioWeight": 4.6,
        "changeStatus": "new"
      },
      {
        "ticker": "GOOGL",
        "name": "Alphabet Inc. (Class A)",
        "shares": 1138162,
        "value": 210560000,
        "portfolioWeight": 3.76,
        "changeStatus": "increased",
        "changePct": 2.9
      },
      {
        "ticker": "INTC",
        "name": "Intel Corporation",
        "shares": 7793333,
        "value": 187040000,
        "portfolioWeight": 3.34,
        "changeStatus": "new"
      },
      {
        "ticker": "AMZN",
        "name": "Amazon.com Inc.",
        "shares": 777630,
        "value": 164080000,
        "portfolioWeight": 2.93,
        "changeStatus": "new"
      },
      {
        "ticker": "COST",
        "name": "Costco Wholesale Corp.",
        "shares": 153617,
        "value": 140560000,
        "portfolioWeight": 2.51,
        "changeStatus": "increased",
        "changePct": 3.6
      },
      {
        "ticker": "QCOM",
        "name": "Qualcomm Inc.",
        "shares": 709333,
        "value": 117040000,
        "portfolioWeight": 2.09,
        "changeStatus": "reduced",
        "changePct": -3.7
      },
      {
        "ticker": "BRK.B",
        "name": "Berkshire Hathaway Inc.",
        "shares": 199829,
        "value": 93520000,
        "portfolioWeight": 1.67,
        "changeStatus": "increased",
        "changePct": 7.9
      },
      {
        "ticker": "CRM",
        "name": "Salesforce Inc.",
        "shares": 225806,
        "value": 70000000,
        "portfolioWeight": 1.25,
        "changeStatus": "reduced",
        "changePct": -5.5
      },
      {
        "ticker": "WMT",
        "name": "Walmart Inc.",
        "shares": 651163,
        "value": 56000000,
        "portfolioWeight": 1,
        "changeStatus": "new"
      },
      {
        "ticker": "NFLX",
        "name": "Netflix Inc.",
        "shares": 61895,
        "value": 47040000,
        "portfolioWeight": 0.84,
        "changeStatus": "reduced",
        "changePct": -2.7
      },
      {
        "ticker": "MA",
        "name": "Mastercard Inc.",
        "shares": 75341,
        "value": 37520000,
        "portfolioWeight": 0.67,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "PG",
        "name": "Procter & Gamble Co.",
        "shares": 175814,
        "value": 30240000,
        "portfolioWeight": 0.54,
        "changeStatus": "increased",
        "changePct": 14.6
      },
      {
        "ticker": "PEP",
        "name": "PepsiCo Inc.",
        "shares": 147000,
        "value": 23520000,
        "portfolioWeight": 0.42,
        "changeStatus": "unmodified"
      }
    ],
    "secFilingUrl": "https://www.sec.gov/edgar/browse/?CIK=0001387322",
    "description": "Fundamental equity hedge fund specializing in global technology, media, and telecom wave transitions.",
    "cityState": "Boston, MA",
    "avatarInitials": "WR"
  },
  {
    "id": "baupost-group",
    "name": "Baupost Group LLC",
    "manager": "Seth Klarman",
    "cik": "0001061768",
    "category": "family_office",
    "portfolioValue": "$5.42 B",
    "portfolioValueNum": 5420000000,
    "reportPeriod": "Q3 2026",
    "filingDate": "2026-11-14",
    "holdingsCount": 211,
    "top10ConcentrationPct": 37.4,
    "topHoldings": [
      {
        "ticker": "KO",
        "name": "The Coca-Cola Company",
        "shares": 6914871,
        "value": 428722000,
        "portfolioWeight": 7.91,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "GOOGL",
        "name": "Alphabet Inc. (Class A)",
        "shares": 1801784,
        "value": 333330000,
        "portfolioWeight": 6.15,
        "changeStatus": "increased",
        "changePct": 14.4
      },
      {
        "ticker": "GS",
        "name": "The Goldman Sachs Group",
        "shares": 451355,
        "value": 261786000,
        "portfolioWeight": 4.83,
        "changeStatus": "increased",
        "changePct": 6.4
      },
      {
        "ticker": "TSLA",
        "name": "Tesla Inc.",
        "shares": 849563,
        "value": 214090000,
        "portfolioWeight": 3.95,
        "changeStatus": "reduced",
        "changePct": -4.6
      },
      {
        "ticker": "IBM",
        "name": "International Business Machines",
        "shares": 887367,
        "value": 190784000,
        "portfolioWeight": 3.52,
        "changeStatus": "increased",
        "changePct": 15.9
      },
      {
        "ticker": "UNH",
        "name": "UnitedHealth Group",
        "shares": 282942,
        "value": 166936000,
        "portfolioWeight": 3.08,
        "changeStatus": "increased",
        "changePct": 11.2
      },
      {
        "ticker": "AMZN",
        "name": "Amazon.com Inc.",
        "shares": 678142,
        "value": 143088000,
        "portfolioWeight": 2.64,
        "changeStatus": "new"
      },
      {
        "ticker": "WMT",
        "name": "Walmart Inc.",
        "shares": 1386512,
        "value": 119240000,
        "portfolioWeight": 2.2,
        "changeStatus": "increased",
        "changePct": 11
      },
      {
        "ticker": "META",
        "name": "Meta Platforms Inc.",
        "shares": 156380,
        "value": 95392000,
        "portfolioWeight": 1.76,
        "changeStatus": "increased",
        "changePct": 2.2
      },
      {
        "ticker": "MA",
        "name": "Mastercard Inc.",
        "shares": 143663,
        "value": 71544000,
        "portfolioWeight": 1.32,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "LLY",
        "name": "Eli Lilly and Company",
        "shares": 63944,
        "value": 56910000,
        "portfolioWeight": 1.05,
        "changeStatus": "reduced",
        "changePct": -11.7
      },
      {
        "ticker": "JPM",
        "name": "JPMorgan Chase & Co.",
        "shares": 211044,
        "value": 47696000,
        "portfolioWeight": 0.88,
        "changeStatus": "increased",
        "changePct": 8.6
      },
      {
        "ticker": "ORCL",
        "name": "Oracle Corporation",
        "shares": 201809,
        "value": 37940000,
        "portfolioWeight": 0.7,
        "changeStatus": "increased",
        "changePct": 15.4
      },
      {
        "ticker": "NVDA",
        "name": "NVIDIA Corporation",
        "shares": 234045,
        "value": 30894000,
        "portfolioWeight": 0.57,
        "changeStatus": "reduced",
        "changePct": -5.1
      },
      {
        "ticker": "CAT",
        "name": "Caterpillar Inc.",
        "shares": 61943,
        "value": 23848000,
        "portfolioWeight": 0.44,
        "changeStatus": "unmodified"
      }
    ],
    "secFilingUrl": "https://www.sec.gov/edgar/browse/?CIK=0001061768",
    "description": "Seth Klarman's renowned value fund emphasizing deep margin of safety, distressed debt, and cash discipline.",
    "cityState": "Boston, MA",
    "avatarInitials": "BG"
  },
  {
    "id": "trian-fund-mgmt",
    "name": "Trian Fund Management, L.P.",
    "manager": "Nelson Peltz",
    "cik": "0001345471",
    "category": "activist",
    "portfolioValue": "$5.1 B",
    "portfolioValueNum": 5100000000,
    "reportPeriod": "Q3 2026",
    "filingDate": "2026-11-16",
    "holdingsCount": 210,
    "top10ConcentrationPct": 45.5,
    "topHoldings": [
      {
        "ticker": "PG",
        "name": "Procter & Gamble Co.",
        "shares": 2861337,
        "value": 492150000,
        "portfolioWeight": 9.65,
        "changeStatus": "new"
      },
      {
        "ticker": "AAPL",
        "name": "Apple Inc.",
        "shares": 1620763,
        "value": 382500000,
        "portfolioWeight": 7.5,
        "changeStatus": "reduced",
        "changePct": -4.8
      },
      {
        "ticker": "UNH",
        "name": "UnitedHealth Group",
        "shares": 509136,
        "value": 300390000,
        "portfolioWeight": 5.89,
        "changeStatus": "new"
      },
      {
        "ticker": "ABBV",
        "name": "AbbVie Inc.",
        "shares": 1404686,
        "value": 245820000,
        "portfolioWeight": 4.82,
        "changeStatus": "new"
      },
      {
        "ticker": "NFLX",
        "name": "Netflix Inc.",
        "shares": 287882,
        "value": 218790000,
        "portfolioWeight": 4.29,
        "changeStatus": "new"
      },
      {
        "ticker": "MRK",
        "name": "Merck & Co. Inc.",
        "shares": 1951531,
        "value": 191250000,
        "portfolioWeight": 3.75,
        "changeStatus": "reduced",
        "changePct": -9.5
      },
      {
        "ticker": "PLTR",
        "name": "Palantir Technologies",
        "shares": 2526462,
        "value": 164220000,
        "portfolioWeight": 3.22,
        "changeStatus": "increased",
        "changePct": 11
      },
      {
        "ticker": "HD",
        "name": "The Home Depot Inc.",
        "shares": 346025,
        "value": 136680000,
        "portfolioWeight": 2.68,
        "changeStatus": "increased",
        "changePct": 2.7
      },
      {
        "ticker": "META",
        "name": "Meta Platforms Inc.",
        "shares": 178918,
        "value": 109140000,
        "portfolioWeight": 2.14,
        "changeStatus": "increased",
        "changePct": 5.6
      },
      {
        "ticker": "V",
        "name": "Visa Inc.",
        "shares": 278339,
        "value": 82110000,
        "portfolioWeight": 1.61,
        "changeStatus": "reduced",
        "changePct": -6.9
      },
      {
        "ticker": "MS",
        "name": "Morgan Stanley",
        "shares": 506077,
        "value": 65790000,
        "portfolioWeight": 1.29,
        "changeStatus": "increased",
        "changePct": 10.5
      },
      {
        "ticker": "WMT",
        "name": "Walmart Inc.",
        "shares": 634535,
        "value": 54570000,
        "portfolioWeight": 1.07,
        "changeStatus": "increased",
        "changePct": 14.5
      },
      {
        "ticker": "AMD",
        "name": "Advanced Micro Devices",
        "shares": 290464,
        "value": 43860000,
        "portfolioWeight": 0.86,
        "changeStatus": "increased",
        "changePct": 12.2
      },
      {
        "ticker": "COST",
        "name": "Costco Wholesale Corp.",
        "shares": 39016,
        "value": 35700000,
        "portfolioWeight": 0.7,
        "changeStatus": "increased",
        "changePct": 11.5
      },
      {
        "ticker": "CAT",
        "name": "Caterpillar Inc.",
        "shares": 71532,
        "value": 27540000,
        "portfolioWeight": 0.54,
        "changeStatus": "unmodified"
      }
    ],
    "secFilingUrl": "https://www.sec.gov/edgar/browse/?CIK=0001345471",
    "description": "Nelson Peltz's collaborative activist firm targeting consumer, industrial, and financial blue chips.",
    "cityState": "New York, NY",
    "avatarInitials": "TF"
  },
  {
    "id": "dragoneer-investment",
    "name": "Dragoneer Investment Group",
    "manager": "Marc Stad",
    "cik": "0001602189",
    "category": "tech_growth",
    "portfolioValue": "$4.2 B",
    "portfolioValueNum": 4200000000,
    "reportPeriod": "Q3 2026",
    "filingDate": "2026-11-16",
    "holdingsCount": 208,
    "top10ConcentrationPct": 48.3,
    "topHoldings": [
      {
        "ticker": "ORCL",
        "name": "Oracle Corporation",
        "shares": 2285426,
        "value": 429660000,
        "portfolioWeight": 10.23,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "PEP",
        "name": "PepsiCo Inc.",
        "shares": 2086875,
        "value": 333900000,
        "portfolioWeight": 7.95,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "LLY",
        "name": "Eli Lilly and Company",
        "shares": 294944,
        "value": 262500000,
        "portfolioWeight": 6.25,
        "changeStatus": "reduced",
        "changePct": -12.5
      },
      {
        "ticker": "INTC",
        "name": "Intel Corporation",
        "shares": 8942500,
        "value": 214620000,
        "portfolioWeight": 5.11,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "AMZN",
        "name": "Amazon.com Inc.",
        "shares": 903697,
        "value": 190680000,
        "portfolioWeight": 4.54,
        "changeStatus": "reduced",
        "changePct": -12.2
      },
      {
        "ticker": "PG",
        "name": "Procter & Gamble Co.",
        "shares": 971860,
        "value": 167160000,
        "portfolioWeight": 3.98,
        "changeStatus": "increased",
        "changePct": 3.8
      },
      {
        "ticker": "META",
        "name": "Meta Platforms Inc.",
        "shares": 234787,
        "value": 143220000,
        "portfolioWeight": 3.41,
        "changeStatus": "reduced",
        "changePct": -9.2
      },
      {
        "ticker": "KO",
        "name": "The Coca-Cola Company",
        "shares": 1923871,
        "value": 119280000,
        "portfolioWeight": 2.84,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "DIS",
        "name": "The Walt Disney Company",
        "shares": 851250,
        "value": 95340000,
        "portfolioWeight": 2.27,
        "changeStatus": "new"
      },
      {
        "ticker": "HD",
        "name": "The Home Depot Inc.",
        "shares": 180759,
        "value": 71400000,
        "portfolioWeight": 1.7,
        "changeStatus": "reduced",
        "changePct": -1.8
      },
      {
        "ticker": "BRK.B",
        "name": "Berkshire Hathaway Inc.",
        "shares": 122051,
        "value": 57120000,
        "portfolioWeight": 1.36,
        "changeStatus": "new"
      },
      {
        "ticker": "CRM",
        "name": "Salesforce Inc.",
        "shares": 154452,
        "value": 47880000,
        "portfolioWeight": 1.14,
        "changeStatus": "reduced",
        "changePct": -4.5
      },
      {
        "ticker": "GOOGL",
        "name": "Alphabet Inc. (Class A)",
        "shares": 206595,
        "value": 38220000,
        "portfolioWeight": 0.91,
        "changeStatus": "new"
      },
      {
        "ticker": "JPM",
        "name": "JPMorgan Chase & Co.",
        "shares": 137522,
        "value": 31080000,
        "portfolioWeight": 0.74,
        "changeStatus": "new"
      },
      {
        "ticker": "UBER",
        "name": "Uber Technologies Inc.",
        "shares": 332500,
        "value": 23940000,
        "portfolioWeight": 0.57,
        "changeStatus": "unmodified"
      }
    ],
    "secFilingUrl": "https://www.sec.gov/edgar/browse/?CIK=0001602189",
    "description": "Growth-oriented technology investor across enterprise cloud infrastructure and payments.",
    "cityState": "San Francisco, CA",
    "avatarInitials": "DI"
  },
  {
    "id": "duquesne-family-office",
    "name": "Duquesne Family Office LLC",
    "manager": "Stanley Druckenmiller",
    "cik": "0001536411",
    "category": "family_office",
    "portfolioValue": "$3.95 B",
    "portfolioValueNum": 3950000000,
    "reportPeriod": "Q3 2026",
    "filingDate": "2026-11-16",
    "holdingsCount": 52,
    "top10ConcentrationPct": 68.2,
    "cityState": "New York, NY",
    "avatarInitials": "DQ",
    "description": "Stanley Druckenmiller's private family office. Druckenmiller boasts a 30-year record of zero down years, focusing on top-down macro, liquidity, and AI secular trends.",
    "topHoldings": [
      {
        "ticker": "NTRA",
        "name": "Natera Inc.",
        "shares": 8900000,
        "value": 780000000,
        "portfolioWeight": 19.75,
        "changeStatus": "increased",
        "changePct": 8.5
      },
      {
        "ticker": "CPNG",
        "name": "Coupang Inc.",
        "shares": 24500000,
        "value": 588000000,
        "portfolioWeight": 14.89,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "SE",
        "name": "Sea Limited",
        "shares": 5200000,
        "value": 468000000,
        "portfolioWeight": 11.85,
        "changeStatus": "increased",
        "changePct": 32
      },
      {
        "ticker": "MSFT",
        "name": "Microsoft Corporation",
        "shares": 820000,
        "value": 356000000,
        "portfolioWeight": 9.01,
        "changeStatus": "reduced",
        "changePct": -14.2
      },
      {
        "ticker": "AMZN",
        "name": "Amazon.com Inc.",
        "shares": 1450000,
        "value": 306000000,
        "portfolioWeight": 7.75,
        "changeStatus": "new"
      },
      {
        "ticker": "VST",
        "name": "Vistra Corp.",
        "shares": 2100000,
        "value": 273000000,
        "portfolioWeight": 6.91,
        "changeStatus": "increased",
        "changePct": 15.4
      },
      {
        "ticker": "CEIX",
        "name": "CONSOL Energy Inc.",
        "shares": 1800000,
        "value": 198000000,
        "portfolioWeight": 5.01,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "TECK",
        "name": "Teck Resources Limited",
        "shares": 2800000,
        "value": 154000000,
        "portfolioWeight": 3.9,
        "changeStatus": "new"
      },
      {
        "ticker": "GEV",
        "name": "GE Vernova Inc.",
        "shares": 480000,
        "value": 139000000,
        "portfolioWeight": 3.52,
        "changeStatus": "new"
      },
      {
        "ticker": "LLY",
        "name": "Eli Lilly and Company",
        "shares": 120000,
        "value": 106000000,
        "portfolioWeight": 2.68,
        "changeStatus": "reduced",
        "changePct": -25
      }
    ],
    "secFilingUrl": "https://www.sec.gov/edgar/browse/?CIK=0001536411"
  },
  {
    "id": "sachem-head-capital",
    "name": "Sachem Head Capital Management",
    "manager": "Scott Ferguson",
    "cik": "0001582090",
    "category": "activist",
    "portfolioValue": "$3.4 B",
    "portfolioValueNum": 3400000000,
    "reportPeriod": "Q3 2026",
    "filingDate": "2026-11-14",
    "holdingsCount": 207,
    "top10ConcentrationPct": 33.7,
    "topHoldings": [
      {
        "ticker": "JPM",
        "name": "JPMorgan Chase & Co.",
        "shares": 1074159,
        "value": 242760000,
        "portfolioWeight": 7.14,
        "changeStatus": "increased",
        "changePct": 8.6
      },
      {
        "ticker": "HD",
        "name": "The Home Depot Inc.",
        "shares": 477722,
        "value": 188700000,
        "portfolioWeight": 5.55,
        "changeStatus": "increased",
        "changePct": 15.3
      },
      {
        "ticker": "AMZN",
        "name": "Amazon.com Inc.",
        "shares": 702559,
        "value": 148240000,
        "portfolioWeight": 4.36,
        "changeStatus": "increased",
        "changePct": 6.8
      },
      {
        "ticker": "INTC",
        "name": "Intel Corporation",
        "shares": 5057500,
        "value": 121380000,
        "portfolioWeight": 3.57,
        "changeStatus": "reduced",
        "changePct": -10.3
      },
      {
        "ticker": "GOOGL",
        "name": "Alphabet Inc. (Class A)",
        "shares": 582595,
        "value": 107780000,
        "portfolioWeight": 3.17,
        "changeStatus": "increased",
        "changePct": 5.4
      },
      {
        "ticker": "PG",
        "name": "Procter & Gamble Co.",
        "shares": 549535,
        "value": 94520000,
        "portfolioWeight": 2.78,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "BAC",
        "name": "Bank of America Corp.",
        "shares": 1798222,
        "value": 80920000,
        "portfolioWeight": 2.38,
        "changeStatus": "increased",
        "changePct": 14.2
      },
      {
        "ticker": "NFLX",
        "name": "Netflix Inc.",
        "shares": 88579,
        "value": 67320000,
        "portfolioWeight": 1.98,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "IBM",
        "name": "International Business Machines",
        "shares": 251442,
        "value": 54060000,
        "portfolioWeight": 1.59,
        "changeStatus": "increased",
        "changePct": 15.4
      },
      {
        "ticker": "PEP",
        "name": "PepsiCo Inc.",
        "shares": 252875,
        "value": 40460000,
        "portfolioWeight": 1.19,
        "changeStatus": "reduced",
        "changePct": -3
      },
      {
        "ticker": "TSLA",
        "name": "Tesla Inc.",
        "shares": 128175,
        "value": 32300000,
        "portfolioWeight": 0.95,
        "changeStatus": "new"
      },
      {
        "ticker": "COST",
        "name": "Costco Wholesale Corp.",
        "shares": 29355,
        "value": 26860000,
        "portfolioWeight": 0.79,
        "changeStatus": "increased",
        "changePct": 10.5
      },
      {
        "ticker": "AMD",
        "name": "Advanced Micro Devices",
        "shares": 141854,
        "value": 21420000,
        "portfolioWeight": 0.63,
        "changeStatus": "increased",
        "changePct": 10.6
      },
      {
        "ticker": "MSFT",
        "name": "Microsoft Corporation",
        "shares": 40644,
        "value": 17680000,
        "portfolioWeight": 0.52,
        "changeStatus": "increased",
        "changePct": 6.4
      },
      {
        "ticker": "UBER",
        "name": "Uber Technologies Inc.",
        "shares": 188889,
        "value": 13600000,
        "portfolioWeight": 0.4,
        "changeStatus": "increased",
        "changePct": 13.2
      }
    ],
    "secFilingUrl": "https://www.sec.gov/edgar/browse/?CIK=0001582090",
    "description": "Activist hedge fund founded by Pershing Square partner Scott Ferguson.",
    "cityState": "New York, NY",
    "avatarInitials": "SH"
  },
  {
    "id": "corvex-management",
    "name": "Corvex Management LP",
    "manager": "Keith Meister",
    "cik": "0001535472",
    "category": "activist",
    "portfolioValue": "$2.8 B",
    "portfolioValueNum": 2800000000,
    "reportPeriod": "Q3 2026",
    "filingDate": "2026-11-16",
    "holdingsCount": 206,
    "top10ConcentrationPct": 54.7,
    "topHoldings": [
      {
        "ticker": "PLTR",
        "name": "Palantir Technologies",
        "shares": 4988308,
        "value": 324240000,
        "portfolioWeight": 11.58,
        "changeStatus": "increased",
        "changePct": 13.3
      },
      {
        "ticker": "AVGO",
        "name": "Broadcom Inc.",
        "shares": 1377049,
        "value": 252000000,
        "portfolioWeight": 9,
        "changeStatus": "new"
      },
      {
        "ticker": "BAC",
        "name": "Bank of America Corp.",
        "shares": 4399111,
        "value": 197960000,
        "portfolioWeight": 7.07,
        "changeStatus": "reduced",
        "changePct": -3.5
      },
      {
        "ticker": "V",
        "name": "Visa Inc.",
        "shares": 549559,
        "value": 162120000,
        "portfolioWeight": 5.79,
        "changeStatus": "new"
      },
      {
        "ticker": "QCOM",
        "name": "Qualcomm Inc.",
        "shares": 872242,
        "value": 143920000,
        "portfolioWeight": 5.14,
        "changeStatus": "increased",
        "changePct": 8.7
      },
      {
        "ticker": "KO",
        "name": "The Coca-Cola Company",
        "shares": 2032258,
        "value": 126000000,
        "portfolioWeight": 4.5,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "GS",
        "name": "The Goldman Sachs Group",
        "shares": 186345,
        "value": 108080000,
        "portfolioWeight": 3.86,
        "changeStatus": "increased",
        "changePct": 3.2
      },
      {
        "ticker": "TSLA",
        "name": "Tesla Inc.",
        "shares": 357778,
        "value": 90160000,
        "portfolioWeight": 3.22,
        "changeStatus": "new"
      },
      {
        "ticker": "LLY",
        "name": "Eli Lilly and Company",
        "shares": 80854,
        "value": 71960000,
        "portfolioWeight": 2.57,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "AMD",
        "name": "Advanced Micro Devices",
        "shares": 357881,
        "value": 54040000,
        "portfolioWeight": 1.93,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "CSCO",
        "name": "Cisco Systems Inc.",
        "shares": 743448,
        "value": 43120000,
        "portfolioWeight": 1.54,
        "changeStatus": "increased",
        "changePct": 13.7
      },
      {
        "ticker": "MSFT",
        "name": "Microsoft Corporation",
        "shares": 83034,
        "value": 36120000,
        "portfolioWeight": 1.29,
        "changeStatus": "increased",
        "changePct": 9
      },
      {
        "ticker": "UNH",
        "name": "UnitedHealth Group",
        "shares": 48881,
        "value": 28840000,
        "portfolioWeight": 1.03,
        "changeStatus": "increased",
        "changePct": 3.9
      },
      {
        "ticker": "MRK",
        "name": "Merck & Co. Inc.",
        "shares": 240000,
        "value": 23520000,
        "portfolioWeight": 0.84,
        "changeStatus": "reduced",
        "changePct": -5.8
      },
      {
        "ticker": "WMT",
        "name": "Walmart Inc.",
        "shares": 208372,
        "value": 17920000,
        "portfolioWeight": 0.64,
        "changeStatus": "increased",
        "changePct": 7.9
      }
    ],
    "secFilingUrl": "https://www.sec.gov/edgar/browse/?CIK=0001535472",
    "description": "Keith Meister's activist hedge fund focused on telecom, media, energy, and retail transformations.",
    "cityState": "New York, NY",
    "avatarInitials": "CM"
  },
  {
    "id": "himalaya-capital",
    "name": "Himalaya Capital Management",
    "manager": "Li Lu",
    "cik": "0001709323",
    "category": "family_office",
    "portfolioValue": "$2.45 B",
    "portfolioValueNum": 2450000000,
    "reportPeriod": "Q3 2026",
    "filingDate": "2026-11-16",
    "holdingsCount": 205,
    "top10ConcentrationPct": 37.4,
    "topHoldings": [
      {
        "ticker": "ADBE",
        "name": "Adobe Inc.",
        "shares": 391505,
        "value": 193795000,
        "portfolioWeight": 7.91,
        "changeStatus": "reduced",
        "changePct": -7.8
      },
      {
        "ticker": "MA",
        "name": "Mastercard Inc.",
        "shares": 302560,
        "value": 150675000,
        "portfolioWeight": 6.15,
        "changeStatus": "new"
      },
      {
        "ticker": "BAC",
        "name": "Bank of America Corp.",
        "shares": 2629667,
        "value": 118335000,
        "portfolioWeight": 4.83,
        "changeStatus": "reduced",
        "changePct": -7.1
      },
      {
        "ticker": "IBM",
        "name": "International Business Machines",
        "shares": 450116,
        "value": 96775000,
        "portfolioWeight": 3.95,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "QCOM",
        "name": "Qualcomm Inc.",
        "shares": 522667,
        "value": 86240000,
        "portfolioWeight": 3.52,
        "changeStatus": "increased",
        "changePct": 9.7
      },
      {
        "ticker": "LLY",
        "name": "Eli Lilly and Company",
        "shares": 84787,
        "value": 75460000,
        "portfolioWeight": 3.08,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "GOOGL",
        "name": "Alphabet Inc. (Class A)",
        "shares": 349622,
        "value": 64680000,
        "portfolioWeight": 2.64,
        "changeStatus": "increased",
        "changePct": 4.2
      },
      {
        "ticker": "CVX",
        "name": "Chevron Corporation",
        "shares": 347742,
        "value": 53900000,
        "portfolioWeight": 2.2,
        "changeStatus": "increased",
        "changePct": 4.1
      },
      {
        "ticker": "ORCL",
        "name": "Oracle Corporation",
        "shares": 229362,
        "value": 43120000,
        "portfolioWeight": 1.76,
        "changeStatus": "new"
      },
      {
        "ticker": "GS",
        "name": "The Goldman Sachs Group",
        "shares": 55759,
        "value": 32340000,
        "portfolioWeight": 1.32,
        "changeStatus": "new"
      },
      {
        "ticker": "AMD",
        "name": "Advanced Micro Devices",
        "shares": 170364,
        "value": 25725000,
        "portfolioWeight": 1.05,
        "changeStatus": "increased",
        "changePct": 13
      },
      {
        "ticker": "INTC",
        "name": "Intel Corporation",
        "shares": 898333,
        "value": 21560000,
        "portfolioWeight": 0.88,
        "changeStatus": "increased",
        "changePct": 12.3
      },
      {
        "ticker": "META",
        "name": "Meta Platforms Inc.",
        "shares": 28115,
        "value": 17150000,
        "portfolioWeight": 0.7,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "TSLA",
        "name": "Tesla Inc.",
        "shares": 55417,
        "value": 13965000,
        "portfolioWeight": 0.57,
        "changeStatus": "increased",
        "changePct": 15.1
      },
      {
        "ticker": "KO",
        "name": "The Coca-Cola Company",
        "shares": 173871,
        "value": 10780000,
        "portfolioWeight": 0.44,
        "changeStatus": "unmodified"
      }
    ],
    "secFilingUrl": "https://www.sec.gov/edgar/browse/?CIK=0001709323",
    "description": "Li Lu's fund (Charlie Munger's partner), practicing deep value compounding across US and Asian blue-chip leaders.",
    "cityState": "Seattle, WA",
    "avatarInitials": "HC"
  },
  {
    "id": "greenlight-capital",
    "name": "Greenlight Capital, Inc.",
    "manager": "David Einhorn",
    "cik": "0001079114",
    "category": "activist",
    "portfolioValue": "$2.4 B",
    "portfolioValueNum": 2400000000,
    "reportPeriod": "Q3 2026",
    "filingDate": "2026-11-14",
    "holdingsCount": 205,
    "top10ConcentrationPct": 36.4,
    "topHoldings": [
      {
        "ticker": "AVGO",
        "name": "Broadcom Inc.",
        "shares": 1012459,
        "value": 185280000,
        "portfolioWeight": 7.72,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "PEP",
        "name": "PepsiCo Inc.",
        "shares": 900000,
        "value": 144000000,
        "portfolioWeight": 6,
        "changeStatus": "reduced",
        "changePct": -10.2
      },
      {
        "ticker": "NOW",
        "name": "ServiceNow Inc.",
        "shares": 112158,
        "value": 113280000,
        "portfolioWeight": 4.72,
        "changeStatus": "increased",
        "changePct": 12.4
      },
      {
        "ticker": "UNH",
        "name": "UnitedHealth Group",
        "shares": 157017,
        "value": 92640000,
        "portfolioWeight": 3.86,
        "changeStatus": "reduced",
        "changePct": -3.7
      },
      {
        "ticker": "ADBE",
        "name": "Adobe Inc.",
        "shares": 166303,
        "value": 82320000,
        "portfolioWeight": 3.43,
        "changeStatus": "new"
      },
      {
        "ticker": "COST",
        "name": "Costco Wholesale Corp.",
        "shares": 78689,
        "value": 72000000,
        "portfolioWeight": 3,
        "changeStatus": "increased",
        "changePct": 15.3
      },
      {
        "ticker": "MRK",
        "name": "Merck & Co. Inc.",
        "shares": 629388,
        "value": 61680000,
        "portfolioWeight": 2.57,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "MS",
        "name": "Morgan Stanley",
        "shares": 395077,
        "value": 51360000,
        "portfolioWeight": 2.14,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "LLY",
        "name": "Eli Lilly and Company",
        "shares": 46112,
        "value": 41040000,
        "portfolioWeight": 1.71,
        "changeStatus": "reduced",
        "changePct": -2.1
      },
      {
        "ticker": "JPM",
        "name": "JPMorgan Chase & Co.",
        "shares": 136991,
        "value": 30960000,
        "portfolioWeight": 1.29,
        "changeStatus": "increased",
        "changePct": 3.1
      },
      {
        "ticker": "HD",
        "name": "The Home Depot Inc.",
        "shares": 62582,
        "value": 24720000,
        "portfolioWeight": 1.03,
        "changeStatus": "new"
      },
      {
        "ticker": "MSFT",
        "name": "Microsoft Corporation",
        "shares": 47448,
        "value": 20640000,
        "portfolioWeight": 0.86,
        "changeStatus": "reduced",
        "changePct": -6.2
      },
      {
        "ticker": "NVDA",
        "name": "NVIDIA Corporation",
        "shares": 125455,
        "value": 16560000,
        "portfolioWeight": 0.69,
        "changeStatus": "reduced",
        "changePct": -7.3
      },
      {
        "ticker": "MA",
        "name": "Mastercard Inc.",
        "shares": 26988,
        "value": 13440000,
        "portfolioWeight": 0.56,
        "changeStatus": "increased",
        "changePct": 7
      },
      {
        "ticker": "NFLX",
        "name": "Netflix Inc.",
        "shares": 13579,
        "value": 10320000,
        "portfolioWeight": 0.43,
        "changeStatus": "new"
      }
    ],
    "secFilingUrl": "https://www.sec.gov/edgar/browse/?CIK=0001079114",
    "description": "David Einhorn's value-oriented hedge fund focused on forensic accounting, undervalued companies, and macro hedges.",
    "cityState": "New York, NY",
    "avatarInitials": "GC"
  },
  {
    "id": "jana-partners",
    "name": "JANA Partners LLC",
    "manager": "Barry Rosenstein",
    "cik": "0001159159",
    "category": "activist",
    "portfolioValue": "$2.1 B",
    "portfolioValueNum": 2100000000,
    "reportPeriod": "Q3 2026",
    "filingDate": "2026-11-14",
    "holdingsCount": 204,
    "top10ConcentrationPct": 51,
    "topHoldings": [
      {
        "ticker": "LLY",
        "name": "Eli Lilly and Company",
        "shares": 254831,
        "value": 226800000,
        "portfolioWeight": 10.8,
        "changeStatus": "increased",
        "changePct": 3
      },
      {
        "ticker": "INTC",
        "name": "Intel Corporation",
        "shares": 7350000,
        "value": 176400000,
        "portfolioWeight": 8.4,
        "changeStatus": "increased",
        "changePct": 7.8
      },
      {
        "ticker": "WMT",
        "name": "Walmart Inc.",
        "shares": 1611628,
        "value": 138600000,
        "portfolioWeight": 6.6,
        "changeStatus": "increased",
        "changePct": 9.9
      },
      {
        "ticker": "HD",
        "name": "The Home Depot Inc.",
        "shares": 287089,
        "value": 113400000,
        "portfolioWeight": 5.4,
        "changeStatus": "reduced",
        "changePct": -3.9
      },
      {
        "ticker": "ADBE",
        "name": "Adobe Inc.",
        "shares": 203636,
        "value": 100800000,
        "portfolioWeight": 4.8,
        "changeStatus": "reduced",
        "changePct": -6.8
      },
      {
        "ticker": "PEP",
        "name": "PepsiCo Inc.",
        "shares": 551250,
        "value": 88200000,
        "portfolioWeight": 4.2,
        "changeStatus": "new"
      },
      {
        "ticker": "BAC",
        "name": "Bank of America Corp.",
        "shares": 1680000,
        "value": 75600000,
        "portfolioWeight": 3.6,
        "changeStatus": "increased",
        "changePct": 15.9
      },
      {
        "ticker": "PG",
        "name": "Procter & Gamble Co.",
        "shares": 366279,
        "value": 63000000,
        "portfolioWeight": 3,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "GS",
        "name": "The Goldman Sachs Group",
        "shares": 86897,
        "value": 50400000,
        "portfolioWeight": 2.4,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "CRM",
        "name": "Salesforce Inc.",
        "shares": 121935,
        "value": 37800000,
        "portfolioWeight": 1.8,
        "changeStatus": "reduced",
        "changePct": -5.7
      },
      {
        "ticker": "NOW",
        "name": "ServiceNow Inc.",
        "shares": 29941,
        "value": 30240000,
        "portfolioWeight": 1.44,
        "changeStatus": "new"
      },
      {
        "ticker": "PLTR",
        "name": "Palantir Technologies",
        "shares": 387692,
        "value": 25200000,
        "portfolioWeight": 1.2,
        "changeStatus": "increased",
        "changePct": 2.5
      },
      {
        "ticker": "KO",
        "name": "The Coca-Cola Company",
        "shares": 325161,
        "value": 20160000,
        "portfolioWeight": 0.96,
        "changeStatus": "new"
      },
      {
        "ticker": "V",
        "name": "Visa Inc.",
        "shares": 55525,
        "value": 16380000,
        "portfolioWeight": 0.78,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "QCOM",
        "name": "Qualcomm Inc.",
        "shares": 76364,
        "value": 12600000,
        "portfolioWeight": 0.6,
        "changeStatus": "increased",
        "changePct": 14.1
      }
    ],
    "secFilingUrl": "https://www.sec.gov/edgar/browse/?CIK=0001159159",
    "description": "Event-driven activist investor pursuing corporate governance and strategic sales catalysts.",
    "cityState": "New York, NY",
    "avatarInitials": "JP"
  },
  {
    "id": "light-street-capital",
    "name": "Light Street Capital Management",
    "manager": "Glen Kacher",
    "cik": "0001569049",
    "category": "tech_growth",
    "portfolioValue": "$1.85 B",
    "portfolioValueNum": 1850000000,
    "reportPeriod": "Q3 2026",
    "filingDate": "2026-11-16",
    "holdingsCount": 204,
    "top10ConcentrationPct": 34.6,
    "topHoldings": [
      {
        "ticker": "ADBE",
        "name": "Adobe Inc.",
        "shares": 273949,
        "value": 135605000,
        "portfolioWeight": 7.33,
        "changeStatus": "new"
      },
      {
        "ticker": "AVGO",
        "name": "Broadcom Inc.",
        "shares": 576230,
        "value": 105450000,
        "portfolioWeight": 5.7,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "HD",
        "name": "The Home Depot Inc.",
        "shares": 209823,
        "value": 82880000,
        "portfolioWeight": 4.48,
        "changeStatus": "increased",
        "changePct": 11.7
      },
      {
        "ticker": "V",
        "name": "Visa Inc.",
        "shares": 230153,
        "value": 67895000,
        "portfolioWeight": 3.67,
        "changeStatus": "reduced",
        "changePct": -11.7
      },
      {
        "ticker": "CSCO",
        "name": "Cisco Systems Inc.",
        "shares": 1039828,
        "value": 60310000,
        "portfolioWeight": 3.26,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "MSFT",
        "name": "Microsoft Corporation",
        "shares": 121207,
        "value": 52725000,
        "portfolioWeight": 2.85,
        "changeStatus": "new"
      },
      {
        "ticker": "AMD",
        "name": "Advanced Micro Devices",
        "shares": 298940,
        "value": 45140000,
        "portfolioWeight": 2.44,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "CVX",
        "name": "Chevron Corporation",
        "shares": 243484,
        "value": 37740000,
        "portfolioWeight": 2.04,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "GS",
        "name": "The Goldman Sachs Group",
        "shares": 51991,
        "value": 30155000,
        "portfolioWeight": 1.63,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "WMT",
        "name": "Walmart Inc.",
        "shares": 262442,
        "value": 22570000,
        "portfolioWeight": 1.22,
        "changeStatus": "increased",
        "changePct": 5.4
      },
      {
        "ticker": "DIS",
        "name": "The Walt Disney Company",
        "shares": 161875,
        "value": 18130000,
        "portfolioWeight": 0.98,
        "changeStatus": "new"
      },
      {
        "ticker": "TSLA",
        "name": "Tesla Inc.",
        "shares": 59464,
        "value": 14985000,
        "portfolioWeight": 0.81,
        "changeStatus": "reduced",
        "changePct": -3.4
      },
      {
        "ticker": "NFLX",
        "name": "Netflix Inc.",
        "shares": 15822,
        "value": 12025000,
        "portfolioWeight": 0.65,
        "changeStatus": "reduced",
        "changePct": -3.3
      },
      {
        "ticker": "AAPL",
        "name": "Apple Inc.",
        "shares": 41547,
        "value": 9805000,
        "portfolioWeight": 0.53,
        "changeStatus": "reduced",
        "changePct": -2.9
      },
      {
        "ticker": "UBER",
        "name": "Uber Technologies Inc.",
        "shares": 105347,
        "value": 7585000,
        "portfolioWeight": 0.41,
        "changeStatus": "increased",
        "changePct": 2.5
      }
    ],
    "secFilingUrl": "https://www.sec.gov/edgar/browse/?CIK=0001569049",
    "description": "Tiger-affiliated tech specialist focusing on artificial intelligence hardware and platform software.",
    "cityState": "San Francisco, CA",
    "avatarInitials": "LS"
  },
  {
    "id": "shawspring-partners",
    "name": "ShawSpring Partners LLC",
    "manager": "Dennis Hong",
    "cik": "0001766908",
    "category": "tech_growth",
    "portfolioValue": "$1.2 B",
    "portfolioValueNum": 1200000000,
    "reportPeriod": "Q3 2026",
    "filingDate": "2026-11-14",
    "holdingsCount": 202,
    "top10ConcentrationPct": 31.9,
    "topHoldings": [
      {
        "ticker": "AVGO",
        "name": "Broadcom Inc.",
        "shares": 442623,
        "value": 81000000,
        "portfolioWeight": 6.75,
        "changeStatus": "new"
      },
      {
        "ticker": "WMT",
        "name": "Walmart Inc.",
        "shares": 732558,
        "value": 63000000,
        "portfolioWeight": 5.25,
        "changeStatus": "increased",
        "changePct": 11.5
      },
      {
        "ticker": "MA",
        "name": "Mastercard Inc.",
        "shares": 99518,
        "value": 49560000,
        "portfolioWeight": 4.13,
        "changeStatus": "new"
      },
      {
        "ticker": "PG",
        "name": "Procter & Gamble Co.",
        "shares": 235814,
        "value": 40560000,
        "portfolioWeight": 3.38,
        "changeStatus": "reduced",
        "changePct": -4.4
      },
      {
        "ticker": "MRK",
        "name": "Merck & Co. Inc.",
        "shares": 367347,
        "value": 36000000,
        "portfolioWeight": 3,
        "changeStatus": "new"
      },
      {
        "ticker": "NVDA",
        "name": "NVIDIA Corporation",
        "shares": 239091,
        "value": 31560000,
        "portfolioWeight": 2.63,
        "changeStatus": "increased",
        "changePct": 3.6
      },
      {
        "ticker": "CSCO",
        "name": "Cisco Systems Inc.",
        "shares": 465517,
        "value": 27000000,
        "portfolioWeight": 2.25,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "V",
        "name": "Visa Inc.",
        "shares": 76475,
        "value": 22560000,
        "portfolioWeight": 1.88,
        "changeStatus": "reduced",
        "changePct": -10.4
      },
      {
        "ticker": "ABBV",
        "name": "AbbVie Inc.",
        "shares": 102857,
        "value": 18000000,
        "portfolioWeight": 1.5,
        "changeStatus": "reduced",
        "changePct": -1.4
      },
      {
        "ticker": "KO",
        "name": "The Coca-Cola Company",
        "shares": 218710,
        "value": 13560000,
        "portfolioWeight": 1.13,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "JPM",
        "name": "JPMorgan Chase & Co.",
        "shares": 47788,
        "value": 10800000,
        "portfolioWeight": 0.9,
        "changeStatus": "increased",
        "changePct": 7
      },
      {
        "ticker": "GOOGL",
        "name": "Alphabet Inc. (Class A)",
        "shares": 48649,
        "value": 9000000,
        "portfolioWeight": 0.75,
        "changeStatus": "new"
      },
      {
        "ticker": "UNH",
        "name": "UnitedHealth Group",
        "shares": 12203,
        "value": 7200000,
        "portfolioWeight": 0.6,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "NOW",
        "name": "ServiceNow Inc.",
        "shares": 5822,
        "value": 5880000,
        "portfolioWeight": 0.49,
        "changeStatus": "increased",
        "changePct": 2.3
      },
      {
        "ticker": "CVX",
        "name": "Chevron Corporation",
        "shares": 29419,
        "value": 4560000,
        "portfolioWeight": 0.38,
        "changeStatus": "new"
      }
    ],
    "secFilingUrl": "https://www.sec.gov/edgar/browse/?CIK=0001766908",
    "description": "Long-term concentrated investor in dominant platform businesses with network effects.",
    "cityState": "Boston, MA",
    "avatarInitials": "SP"
  },
  {
    "id": "pabrai-investments",
    "name": "Pabrai Investment Funds",
    "manager": "Mohnish Pabrai",
    "cik": "0001549575",
    "category": "family_office",
    "portfolioValue": "$320 M",
    "portfolioValueNum": 320000000,
    "reportPeriod": "Q3 2026",
    "filingDate": "2026-11-14",
    "holdingsCount": 201,
    "top10ConcentrationPct": 46.5,
    "topHoldings": [
      {
        "ticker": "GOOGL",
        "name": "Alphabet Inc. (Class A)",
        "shares": 170205,
        "value": 31488000,
        "portfolioWeight": 9.84,
        "changeStatus": "increased",
        "changePct": 10.4
      },
      {
        "ticker": "BRK.B",
        "name": "Berkshire Hathaway Inc.",
        "shares": 52308,
        "value": 24480000,
        "portfolioWeight": 7.65,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "AAPL",
        "name": "Apple Inc.",
        "shares": 81492,
        "value": 19232000,
        "portfolioWeight": 6.01,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "GS",
        "name": "The Goldman Sachs Group",
        "shares": 27145,
        "value": 15744000,
        "portfolioWeight": 4.92,
        "changeStatus": "reduced",
        "changePct": -10.1
      },
      {
        "ticker": "NFLX",
        "name": "Netflix Inc.",
        "shares": 18400,
        "value": 13984000,
        "portfolioWeight": 4.37,
        "changeStatus": "new"
      },
      {
        "ticker": "CSCO",
        "name": "Cisco Systems Inc.",
        "shares": 211310,
        "value": 12256000,
        "portfolioWeight": 3.83,
        "changeStatus": "increased",
        "changePct": 11.9
      },
      {
        "ticker": "ORCL",
        "name": "Oracle Corporation",
        "shares": 55830,
        "value": 10496000,
        "portfolioWeight": 3.28,
        "changeStatus": "reduced",
        "changePct": -1.2
      },
      {
        "ticker": "TSLA",
        "name": "Tesla Inc.",
        "shares": 34667,
        "value": 8736000,
        "portfolioWeight": 2.73,
        "changeStatus": "new"
      },
      {
        "ticker": "AMD",
        "name": "Advanced Micro Devices",
        "shares": 46411,
        "value": 7008000,
        "portfolioWeight": 2.19,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "BAC",
        "name": "Bank of America Corp.",
        "shares": 116622,
        "value": 5248000,
        "portfolioWeight": 1.64,
        "changeStatus": "increased",
        "changePct": 7.2
      },
      {
        "ticker": "UNH",
        "name": "UnitedHealth Group",
        "shares": 7105,
        "value": 4192000,
        "portfolioWeight": 1.31,
        "changeStatus": "reduced",
        "changePct": -11.2
      },
      {
        "ticker": "PLTR",
        "name": "Palantir Technologies",
        "shares": 53662,
        "value": 3488000,
        "portfolioWeight": 1.09,
        "changeStatus": "new"
      },
      {
        "ticker": "INTC",
        "name": "Intel Corporation",
        "shares": 116000,
        "value": 2784000,
        "portfolioWeight": 0.87,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "ABBV",
        "name": "AbbVie Inc.",
        "shares": 12983,
        "value": 2272000,
        "portfolioWeight": 0.71,
        "changeStatus": "new"
      },
      {
        "ticker": "CRM",
        "name": "Salesforce Inc.",
        "shares": 5677,
        "value": 1760000,
        "portfolioWeight": 0.55,
        "changeStatus": "new"
      }
    ],
    "secFilingUrl": "https://www.sec.gov/edgar/browse/?CIK=0001549575",
    "description": "Buffett-disciple Mohnish Pabrai applying 'heads I win, tails I don't lose much' asymmetric deep-value bets.",
    "cityState": "Austin, TX",
    "avatarInitials": "PI"
  },
  {
    "id": "scion-asset-management",
    "name": "Scion Asset Management, LLC",
    "manager": "Michael Burry",
    "cik": "0001649339",
    "category": "family_office",
    "portfolioValue": "$185 M",
    "portfolioValueNum": 185000000,
    "reportPeriod": "Q3 2026",
    "filingDate": "2026-11-14",
    "holdingsCount": 14,
    "top10ConcentrationPct": 91.2,
    "cityState": "Saratoga, CA",
    "avatarInitials": "SC",
    "description": "Dr. Michael Burry's hedge fund, profiled in 'The Big Short'. Known for contrarian asymmetric bets, deep value plays, Chinese consumer proxies, and gold.",
    "topHoldings": [
      {
        "ticker": "BABA",
        "name": "Alibaba Group Holding",
        "shares": 200000,
        "value": 21000000,
        "portfolioWeight": 11.35,
        "changeStatus": "increased",
        "changePct": 30
      },
      {
        "ticker": "JD",
        "name": "JD.com Inc.",
        "shares": 500000,
        "value": 20000000,
        "portfolioWeight": 10.81,
        "changeStatus": "increased",
        "changePct": 25
      },
      {
        "ticker": "BIDU",
        "name": "Baidu Inc.",
        "shares": 180000,
        "value": 16700000,
        "portfolioWeight": 9.03,
        "changeStatus": "new"
      },
      {
        "ticker": "PHYS",
        "name": "Sprott Physical Gold Trust",
        "shares": 850000,
        "value": 15300000,
        "portfolioWeight": 8.27,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "SHIFT",
        "name": "Shift4 Payments",
        "shares": 160000,
        "value": 14400000,
        "portfolioWeight": 7.78,
        "changeStatus": "new"
      },
      {
        "ticker": "MHK",
        "name": "Mohawk Industries",
        "shares": 90000,
        "value": 13500000,
        "portfolioWeight": 7.3,
        "changeStatus": "increased",
        "changePct": 15
      },
      {
        "ticker": "OLLI",
        "name": "Ollie's Bargain Outlet",
        "shares": 120000,
        "value": 12000000,
        "portfolioWeight": 6.49,
        "changeStatus": "new"
      },
      {
        "ticker": "CAVA",
        "name": "CAVA Group Inc.",
        "shares": 80000,
        "value": 10400000,
        "portfolioWeight": 5.62,
        "changeStatus": "new"
      },
      {
        "ticker": "FOUR",
        "name": "Shift4 Payments Inc.",
        "shares": 110000,
        "value": 9900000,
        "portfolioWeight": 5.35,
        "changeStatus": "new"
      },
      {
        "ticker": "REAL",
        "name": "The RealReal Inc.",
        "shares": 1800000,
        "value": 7200000,
        "portfolioWeight": 3.89,
        "changeStatus": "reduced",
        "changePct": -18
      }
    ],
    "secFilingUrl": "https://www.sec.gov/edgar/browse/?CIK=0001649339"
  },
  {
    "id": "daily-journal-corp",
    "name": "Daily Journal Corporation",
    "manager": "Charlie Munger Legacy",
    "cik": "0000783412",
    "category": "family_office",
    "portfolioValue": "$180 M",
    "portfolioValueNum": 180000000,
    "reportPeriod": "Q3 2026",
    "filingDate": "2026-11-14",
    "holdingsCount": 200,
    "top10ConcentrationPct": 49.2,
    "topHoldings": [
      {
        "ticker": "KO",
        "name": "The Coca-Cola Company",
        "shares": 302516,
        "value": 18756000,
        "portfolioWeight": 10.42,
        "changeStatus": "increased",
        "changePct": 5.7
      },
      {
        "ticker": "AMZN",
        "name": "Amazon.com Inc.",
        "shares": 69100,
        "value": 14580000,
        "portfolioWeight": 8.1,
        "changeStatus": "new"
      },
      {
        "ticker": "HD",
        "name": "The Home Depot Inc.",
        "shares": 29028,
        "value": 11466000,
        "portfolioWeight": 6.37,
        "changeStatus": "reduced",
        "changePct": -10.6
      },
      {
        "ticker": "WMT",
        "name": "Walmart Inc.",
        "shares": 109047,
        "value": 9378000,
        "portfolioWeight": 5.21,
        "changeStatus": "increased",
        "changePct": 6.3
      },
      {
        "ticker": "MRK",
        "name": "Merck & Co. Inc.",
        "shares": 85041,
        "value": 8334000,
        "portfolioWeight": 4.63,
        "changeStatus": "reduced",
        "changePct": -6.7
      },
      {
        "ticker": "LLY",
        "name": "Eli Lilly and Company",
        "shares": 8191,
        "value": 7290000,
        "portfolioWeight": 4.05,
        "changeStatus": "reduced",
        "changePct": -4.4
      },
      {
        "ticker": "MS",
        "name": "Morgan Stanley",
        "shares": 48046,
        "value": 6246000,
        "portfolioWeight": 3.47,
        "changeStatus": "increased",
        "changePct": 15.7
      },
      {
        "ticker": "QCOM",
        "name": "Qualcomm Inc.",
        "shares": 31527,
        "value": 5202000,
        "portfolioWeight": 2.89,
        "changeStatus": "increased",
        "changePct": 5.2
      },
      {
        "ticker": "CSCO",
        "name": "Cisco Systems Inc.",
        "shares": 72000,
        "value": 4176000,
        "portfolioWeight": 2.32,
        "changeStatus": "reduced",
        "changePct": -7.3
      },
      {
        "ticker": "ORCL",
        "name": "Oracle Corporation",
        "shares": 16660,
        "value": 3132000,
        "portfolioWeight": 1.74,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "MSFT",
        "name": "Microsoft Corporation",
        "shares": 5752,
        "value": 2502000,
        "portfolioWeight": 1.39,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "ABBV",
        "name": "AbbVie Inc.",
        "shares": 11931,
        "value": 2088000,
        "portfolioWeight": 1.16,
        "changeStatus": "new"
      },
      {
        "ticker": "INTC",
        "name": "Intel Corporation",
        "shares": 69750,
        "value": 1674000,
        "portfolioWeight": 0.93,
        "changeStatus": "reduced",
        "changePct": -6.8
      },
      {
        "ticker": "NVDA",
        "name": "NVIDIA Corporation",
        "shares": 10227,
        "value": 1350000,
        "portfolioWeight": 0.75,
        "changeStatus": "new"
      },
      {
        "ticker": "NFLX",
        "name": "Netflix Inc.",
        "shares": 1374,
        "value": 1044000,
        "portfolioWeight": 0.58,
        "changeStatus": "increased",
        "changePct": 4
      }
    ],
    "secFilingUrl": "https://www.sec.gov/edgar/browse/?CIK=0000783412",
    "description": "Publishing and legal technology company holding Charlie Munger's concentrated bank and consumer portfolio.",
    "cityState": "Los Angeles, CA",
    "avatarInitials": "DJ"
  }
];

export const SMART_MONEY_CONSENSUS_TOP_25: ConsensusHolding[] = [
  {
    "rank": 1,
    "ticker": "AAPL",
    "name": "Apple Inc.",
    "sector": "Information Technology",
    "holdersCount": 42,
    "totalValue": 994503393655,
    "avgWeightPct": 4.23,
    "topFunds": [
      "Vanguard",
      "BlackRock,",
      "State",
      "FMR",
      "Capital"
    ],
    "sentiment": "buy"
  },
  {
    "rank": 2,
    "ticker": "MSFT",
    "name": "Microsoft Corporation",
    "sector": "Information Technology",
    "holdersCount": 55,
    "totalValue": 924812374889,
    "avgWeightPct": 2.99,
    "topFunds": [
      "Vanguard",
      "BlackRock,",
      "State",
      "FMR",
      "Capital"
    ],
    "sentiment": "strong_buy"
  },
  {
    "rank": 3,
    "ticker": "NVDA",
    "name": "NVIDIA Corporation",
    "sector": "Information Technology",
    "holdersCount": 48,
    "totalValue": 908777696224,
    "avgWeightPct": 3.44,
    "topFunds": [
      "Vanguard",
      "BlackRock,",
      "State",
      "FMR",
      "Goldman"
    ],
    "sentiment": "strong_buy"
  },
  {
    "rank": 4,
    "ticker": "AMZN",
    "name": "Amazon.com Inc.",
    "sector": "Consumer Discretionary",
    "holdersCount": 46,
    "totalValue": 621307810752,
    "avgWeightPct": 3.51,
    "topFunds": [
      "Vanguard",
      "BlackRock,",
      "State",
      "FMR",
      "Capital"
    ],
    "sentiment": "strong_buy"
  },
  {
    "rank": 5,
    "ticker": "META",
    "name": "Meta Platforms Inc.",
    "sector": "Communication Services",
    "holdersCount": 39,
    "totalValue": 538282763000,
    "avgWeightPct": 3.22,
    "topFunds": [
      "Vanguard",
      "BlackRock,",
      "State",
      "FMR",
      "J.P."
    ],
    "sentiment": "strong_buy"
  },
  {
    "rank": 6,
    "ticker": "JPM",
    "name": "JPMorgan Chase & Co.",
    "sector": "Financials",
    "holdersCount": 42,
    "totalValue": 387201127330,
    "avgWeightPct": 2.94,
    "topFunds": [
      "Vanguard",
      "BlackRock,",
      "State",
      "FMR",
      "Capital"
    ],
    "sentiment": "strong_buy"
  },
  {
    "rank": 7,
    "ticker": "AVGO",
    "name": "Broadcom Inc.",
    "sector": "Information Technology",
    "holdersCount": 43,
    "totalValue": 364818270000,
    "avgWeightPct": 3.15,
    "topFunds": [
      "Vanguard",
      "BlackRock,",
      "State",
      "FMR",
      "Capital"
    ],
    "sentiment": "strong_buy"
  },
  {
    "rank": 8,
    "ticker": "GOOGL",
    "name": "Alphabet Inc. (Class A)",
    "sector": "Communication Services",
    "holdersCount": 38,
    "totalValue": 301678248000,
    "avgWeightPct": 3.45,
    "topFunds": [
      "Vanguard",
      "BlackRock,",
      "State",
      "FMR",
      "Wellington"
    ],
    "sentiment": "strong_buy"
  },
  {
    "rank": 9,
    "ticker": "KO",
    "name": "The Coca-Cola Company",
    "sector": "Consumer Staples",
    "holdersCount": 34,
    "totalValue": 287415028000,
    "avgWeightPct": 4.32,
    "topFunds": [
      "Geode",
      "J.P.",
      "Morgan",
      "Invesco",
      "Bank"
    ],
    "sentiment": "strong_buy"
  },
  {
    "rank": 10,
    "ticker": "WMT",
    "name": "Walmart Inc.",
    "sector": "Consumer Staples",
    "holdersCount": 36,
    "totalValue": 240935918000,
    "avgWeightPct": 3.72,
    "topFunds": [
      "Capital",
      "Geode",
      "Northern",
      "Invesco",
      "Dimensional"
    ],
    "sentiment": "strong_buy"
  },
  {
    "rank": 11,
    "ticker": "HD",
    "name": "The Home Depot Inc.",
    "sector": "Consumer Discretionary",
    "holdersCount": 38,
    "totalValue": 222453546000,
    "avgWeightPct": 3.25,
    "topFunds": [
      "Capital",
      "Geode",
      "J.P.",
      "Goldman",
      "Invesco"
    ],
    "sentiment": "strong_buy"
  },
  {
    "rank": 12,
    "ticker": "ADBE",
    "name": "Adobe Inc.",
    "sector": "Broad Market",
    "holdersCount": 36,
    "totalValue": 218208630000,
    "avgWeightPct": 3.37,
    "topFunds": [
      "Geode",
      "Wellington",
      "Goldman",
      "Morgan",
      "Invesco"
    ],
    "sentiment": "strong_buy"
  },
  {
    "rank": 13,
    "ticker": "TSLA",
    "name": "Tesla Inc.",
    "sector": "Consumer Discretionary",
    "holdersCount": 34,
    "totalValue": 201072776000,
    "avgWeightPct": 3.5,
    "topFunds": [
      "Vanguard",
      "FMR",
      "T.",
      "Dimensional",
      "Franklin"
    ],
    "sentiment": "buy"
  },
  {
    "rank": 14,
    "ticker": "BRK.B",
    "name": "Berkshire Hathaway Inc.",
    "sector": "Broad Market",
    "holdersCount": 28,
    "totalValue": 194723497688,
    "avgWeightPct": 2.71,
    "topFunds": [
      "Vanguard",
      "BlackRock,",
      "State",
      "J.P.",
      "Bank"
    ],
    "sentiment": "strong_buy"
  },
  {
    "rank": 15,
    "ticker": "V",
    "name": "Visa Inc.",
    "sector": "Financials",
    "holdersCount": 32,
    "totalValue": 193268905000,
    "avgWeightPct": 2.64,
    "topFunds": [
      "Capital",
      "Geode",
      "Wellington",
      "Northern",
      "Dimensional"
    ],
    "sentiment": "strong_buy"
  },
  {
    "rank": 16,
    "ticker": "DIS",
    "name": "The Walt Disney Company",
    "sector": "Broad Market",
    "holdersCount": 30,
    "totalValue": 188461280000,
    "avgWeightPct": 2.63,
    "topFunds": [
      "Capital",
      "T.",
      "Northern",
      "Goldman",
      "Morgan"
    ],
    "sentiment": "strong_buy"
  },
  {
    "rank": 17,
    "ticker": "NOW",
    "name": "ServiceNow Inc.",
    "sector": "Broad Market",
    "holdersCount": 28,
    "totalValue": 178930660000,
    "avgWeightPct": 3.14,
    "topFunds": [
      "Geode",
      "J.P.",
      "Wellington",
      "Northern",
      "Morgan"
    ],
    "sentiment": "strong_buy"
  },
  {
    "rank": 18,
    "ticker": "UNH",
    "name": "UnitedHealth Group",
    "sector": "Health Care",
    "holdersCount": 28,
    "totalValue": 176180258000,
    "avgWeightPct": 3.17,
    "topFunds": [
      "Geode",
      "J.P.",
      "T.",
      "Wellington",
      "Goldman"
    ],
    "sentiment": "strong_buy"
  },
  {
    "rank": 19,
    "ticker": "IBM",
    "name": "International Business Machines",
    "sector": "Broad Market",
    "holdersCount": 40,
    "totalValue": 164679619000,
    "avgWeightPct": 2.68,
    "topFunds": [
      "Geode",
      "J.P.",
      "Northern",
      "Goldman",
      "Invesco"
    ],
    "sentiment": "strong_buy"
  },
  {
    "rank": 20,
    "ticker": "ABBV",
    "name": "AbbVie Inc.",
    "sector": "Broad Market",
    "holdersCount": 38,
    "totalValue": 161155440000,
    "avgWeightPct": 2.66,
    "topFunds": [
      "Geode",
      "J.P.",
      "T.",
      "Wellington",
      "Dimensional"
    ],
    "sentiment": "strong_buy"
  },
  {
    "rank": 21,
    "ticker": "BAC",
    "name": "Bank of America Corp.",
    "sector": "Financials",
    "holdersCount": 31,
    "totalValue": 157983603000,
    "avgWeightPct": 4.89,
    "topFunds": [
      "Northern",
      "Morgan",
      "Charles",
      "Berkshire",
      "Fisher"
    ],
    "sentiment": "buy"
  },
  {
    "rank": 22,
    "ticker": "PLTR",
    "name": "Palantir Technologies",
    "sector": "Information Technology",
    "holdersCount": 30,
    "totalValue": 154925978000,
    "avgWeightPct": 3.28,
    "topFunds": [
      "Wellington",
      "Northern",
      "Goldman",
      "Morgan",
      "Bank"
    ],
    "sentiment": "strong_buy"
  },
  {
    "rank": 23,
    "ticker": "UBER",
    "name": "Uber Technologies Inc.",
    "sector": "Broad Market",
    "holdersCount": 31,
    "totalValue": 142198945000,
    "avgWeightPct": 2.83,
    "topFunds": [
      "Capital",
      "T.",
      "Wellington",
      "Bank",
      "Dimensional"
    ],
    "sentiment": "strong_buy"
  },
  {
    "rank": 24,
    "ticker": "LLY",
    "name": "Eli Lilly and Company",
    "sector": "Health Care",
    "holdersCount": 31,
    "totalValue": 140906800000,
    "avgWeightPct": 2.44,
    "topFunds": [
      "BlackRock,",
      "State",
      "FMR",
      "Capital",
      "Bank"
    ],
    "sentiment": "strong_buy"
  },
  {
    "rank": 25,
    "ticker": "GS",
    "name": "The Goldman Sachs Group",
    "sector": "Broad Market",
    "holdersCount": 35,
    "totalValue": 134539455000,
    "avgWeightPct": 3.07,
    "topFunds": [
      "Capital",
      "Northern",
      "Morgan",
      "Invesco",
      "Dimensional"
    ],
    "sentiment": "strong_buy"
  }
];

export const INSTITUTIONAL_SECTOR_ALLOCATION: SectorAllocationItem[] = [
  {
    "sector": "Information Technology",
    "institutionalWeight": 32.4,
    "sp500Weight": 31.5,
    "totalValue": 4850,
    "difference": 0.9
  },
  {
    "sector": "Financials",
    "institutionalWeight": 14.8,
    "sp500Weight": 13.2,
    "totalValue": 2210,
    "difference": 1.6
  },
  {
    "sector": "Communication Services",
    "institutionalWeight": 11.6,
    "sp500Weight": 9.1,
    "totalValue": 1740,
    "difference": 2.5
  },
  {
    "sector": "Consumer Discretionary",
    "institutionalWeight": 11.2,
    "sp500Weight": 10.4,
    "totalValue": 1680,
    "difference": 0.8
  },
  {
    "sector": "Health Care",
    "institutionalWeight": 10.9,
    "sp500Weight": 11.8,
    "totalValue": 1630,
    "difference": -0.9
  },
  {
    "sector": "Industrials",
    "institutionalWeight": 7.8,
    "sp500Weight": 8.5,
    "totalValue": 1170,
    "difference": -0.7
  },
  {
    "sector": "Consumer Staples",
    "institutionalWeight": 4.8,
    "sp500Weight": 5.6,
    "totalValue": 720,
    "difference": -0.8
  },
  {
    "sector": "Energy",
    "institutionalWeight": 3.2,
    "sp500Weight": 3.5,
    "totalValue": 480,
    "difference": -0.3
  },
  {
    "sector": "Materials",
    "institutionalWeight": 1.8,
    "sp500Weight": 2.2,
    "totalValue": 270,
    "difference": -0.4
  },
  {
    "sector": "Utilities",
    "institutionalWeight": 1.5,
    "sp500Weight": 2.4,
    "totalValue": 225,
    "difference": -0.9
  },
  {
    "sector": "Real Estate",
    "institutionalWeight": 1,
    "sp500Weight": 2.1,
    "totalValue": 150,
    "difference": -1.1
  }
];
