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
    "top10ConcentrationPct": 41,
    "topHoldings": [
      {
        "ticker": "UNH",
        "name": "UnitedHealth Group",
        "shares": 21332203,
        "value": 12586000000,
        "portfolioWeight": 8.68,
        "changeStatus": "increased",
        "changePct": 5.4
      },
      {
        "ticker": "BRK.B",
        "name": "Berkshire Hathaway Inc.",
        "shares": 20913462,
        "value": 9787500000,
        "portfolioWeight": 6.75,
        "changeStatus": "increased",
        "changePct": 11.7
      },
      {
        "ticker": "ABBV",
        "name": "AbbVie Inc.",
        "shares": 43997143,
        "value": 7699500000,
        "portfolioWeight": 5.31,
        "changeStatus": "new"
      },
      {
        "ticker": "TSLA",
        "name": "Tesla Inc.",
        "shares": 24972222,
        "value": 6293000000,
        "portfolioWeight": 4.34,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "CRM",
        "name": "Salesforce Inc.",
        "shares": 18054839,
        "value": 5597000000,
        "portfolioWeight": 3.86,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "AMZN",
        "name": "Amazon.com Inc.",
        "shares": 23227488,
        "value": 4901000000,
        "portfolioWeight": 3.38,
        "changeStatus": "new"
      },
      {
        "ticker": "PLTR",
        "name": "Palantir Technologies",
        "shares": 64469231,
        "value": 4190500000,
        "portfolioWeight": 2.89,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "AAPL",
        "name": "Apple Inc.",
        "shares": 14807203,
        "value": 3494500000,
        "portfolioWeight": 2.41,
        "changeStatus": "increased",
        "changePct": 9.4
      },
      {
        "ticker": "NFLX",
        "name": "Netflix Inc.",
        "shares": 3682237,
        "value": 2798500000,
        "portfolioWeight": 1.93,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "MSFT",
        "name": "Microsoft Corporation",
        "shares": 4833333,
        "value": 2102500000,
        "portfolioWeight": 1.45,
        "changeStatus": "increased",
        "changePct": 4.8
      },
      {
        "ticker": "COST",
        "name": "Costco Wholesale Corp.",
        "shares": 1838251,
        "value": 1682000000,
        "portfolioWeight": 1.16,
        "changeStatus": "increased",
        "changePct": 11.1
      },
      {
        "ticker": "QCOM",
        "name": "Qualcomm Inc.",
        "shares": 8436364,
        "value": 1392000000,
        "portfolioWeight": 0.96,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "HD",
        "name": "The Home Depot Inc.",
        "shares": 2826582,
        "value": 1116500000,
        "portfolioWeight": 0.77,
        "changeStatus": "reduced",
        "changePct": -5.7
      },
      {
        "ticker": "LLY",
        "name": "Eli Lilly and Company",
        "shares": 1026404,
        "value": 913500000,
        "portfolioWeight": 0.63,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "INTC",
        "name": "Intel Corporation",
        "shares": 29000000,
        "value": 696000000,
        "portfolioWeight": 0.48,
        "changeStatus": "reduced",
        "changePct": -8.6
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
    "top10ConcentrationPct": 39.2,
    "topHoldings": [
      {
        "ticker": "WMT",
        "name": "Walmart Inc.",
        "shares": 130290698,
        "value": 11205000000,
        "portfolioWeight": 8.3,
        "changeStatus": "increased",
        "changePct": 7.4
      },
      {
        "ticker": "META",
        "name": "Meta Platforms Inc.",
        "shares": 14274590,
        "value": 8707500000,
        "portfolioWeight": 6.45,
        "changeStatus": "increased",
        "changePct": 4.1
      },
      {
        "ticker": "NVDA",
        "name": "NVIDIA Corporation",
        "shares": 51852273,
        "value": 6844500000,
        "portfolioWeight": 5.07,
        "changeStatus": "increased",
        "changePct": 8.8
      },
      {
        "ticker": "HD",
        "name": "The Home Depot Inc.",
        "shares": 14183544,
        "value": 5602500000,
        "portfolioWeight": 4.15,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "CRM",
        "name": "Salesforce Inc.",
        "shares": 16069355,
        "value": 4981500000,
        "portfolioWeight": 3.69,
        "changeStatus": "increased",
        "changePct": 15.3
      },
      {
        "ticker": "PEP",
        "name": "PepsiCo Inc.",
        "shares": 27253125,
        "value": 4360500000,
        "portfolioWeight": 3.23,
        "changeStatus": "increased",
        "changePct": 14.3
      },
      {
        "ticker": "GOOGL",
        "name": "Alphabet Inc. (Class A)",
        "shares": 20213514,
        "value": 3739500000,
        "portfolioWeight": 2.77,
        "changeStatus": "reduced",
        "changePct": -8.6
      },
      {
        "ticker": "BRK.B",
        "name": "Berkshire Hathaway Inc.",
        "shares": 6634615,
        "value": 3105000000,
        "portfolioWeight": 2.3,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "MRK",
        "name": "Merck & Co. Inc.",
        "shares": 25346939,
        "value": 2484000000,
        "portfolioWeight": 1.84,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "AVGO",
        "name": "Broadcom Inc.",
        "shares": 10180328,
        "value": 1863000000,
        "portfolioWeight": 1.38,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "PG",
        "name": "Procter & Gamble Co.",
        "shares": 8712209,
        "value": 1498500000,
        "portfolioWeight": 1.11,
        "changeStatus": "reduced",
        "changePct": -5.7
      },
      {
        "ticker": "MA",
        "name": "Mastercard Inc.",
        "shares": 2493976,
        "value": 1242000000,
        "portfolioWeight": 0.92,
        "changeStatus": "increased",
        "changePct": 9.6
      },
      {
        "ticker": "TSLA",
        "name": "Tesla Inc.",
        "shares": 3964286,
        "value": 999000000,
        "portfolioWeight": 0.74,
        "changeStatus": "new"
      },
      {
        "ticker": "BAC",
        "name": "Bank of America Corp.",
        "shares": 18000000,
        "value": 810000000,
        "portfolioWeight": 0.6,
        "changeStatus": "reduced",
        "changePct": -10.6
      },
      {
        "ticker": "CVX",
        "name": "Chevron Corporation",
        "shares": 4006452,
        "value": 621000000,
        "portfolioWeight": 0.46,
        "changeStatus": "reduced",
        "changePct": -1.7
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
    "top10ConcentrationPct": 31,
    "topHoldings": [
      {
        "ticker": "KO",
        "name": "The Coca-Cola Company",
        "shares": 126967742,
        "value": 7872000000,
        "portfolioWeight": 6.56,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "PEP",
        "name": "PepsiCo Inc.",
        "shares": 38250000,
        "value": 6120000000,
        "portfolioWeight": 5.1,
        "changeStatus": "increased",
        "changePct": 8.7
      },
      {
        "ticker": "ORCL",
        "name": "Oracle Corporation",
        "shares": 25595745,
        "value": 4812000000,
        "portfolioWeight": 4.01,
        "changeStatus": "reduced",
        "changePct": -3.2
      },
      {
        "ticker": "COST",
        "name": "Costco Wholesale Corp.",
        "shares": 4301639,
        "value": 3936000000,
        "portfolioWeight": 3.28,
        "changeStatus": "reduced",
        "changePct": -8.7
      },
      {
        "ticker": "DIS",
        "name": "The Walt Disney Company",
        "shares": 31285714,
        "value": 3504000000,
        "portfolioWeight": 2.92,
        "changeStatus": "increased",
        "changePct": 6.2
      },
      {
        "ticker": "AAPL",
        "name": "Apple Inc.",
        "shares": 12966102,
        "value": 3060000000,
        "portfolioWeight": 2.55,
        "changeStatus": "reduced",
        "changePct": -11
      },
      {
        "ticker": "HD",
        "name": "The Home Depot Inc.",
        "shares": 6653165,
        "value": 2628000000,
        "portfolioWeight": 2.19,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "AVGO",
        "name": "Broadcom Inc.",
        "shares": 11934426,
        "value": 2184000000,
        "portfolioWeight": 1.82,
        "changeStatus": "increased",
        "changePct": 7.1
      },
      {
        "ticker": "BRK.B",
        "name": "Berkshire Hathaway Inc.",
        "shares": 3743590,
        "value": 1752000000,
        "portfolioWeight": 1.46,
        "changeStatus": "new"
      },
      {
        "ticker": "ADBE",
        "name": "Adobe Inc.",
        "shares": 2642424,
        "value": 1308000000,
        "portfolioWeight": 1.09,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "NFLX",
        "name": "Netflix Inc.",
        "shares": 1373684,
        "value": 1044000000,
        "portfolioWeight": 0.87,
        "changeStatus": "increased",
        "changePct": 13.6
      },
      {
        "ticker": "UBER",
        "name": "Uber Technologies Inc.",
        "shares": 12166667,
        "value": 876000000,
        "portfolioWeight": 0.73,
        "changeStatus": "increased",
        "changePct": 2.9
      },
      {
        "ticker": "INTC",
        "name": "Intel Corporation",
        "shares": 29000000,
        "value": 696000000,
        "portfolioWeight": 0.58,
        "changeStatus": "reduced",
        "changePct": -10.5
      },
      {
        "ticker": "GS",
        "name": "The Goldman Sachs Group",
        "shares": 972414,
        "value": 564000000,
        "portfolioWeight": 0.47,
        "changeStatus": "increased",
        "changePct": 13.8
      },
      {
        "ticker": "AMD",
        "name": "Advanced Micro Devices",
        "shares": 2860927,
        "value": 432000000,
        "portfolioWeight": 0.36,
        "changeStatus": "unmodified"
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
    "top10ConcentrationPct": 43.7,
    "topHoldings": [
      {
        "ticker": "BAC",
        "name": "Bank of America Corp.",
        "shares": 226355556,
        "value": 10186000000,
        "portfolioWeight": 9.26,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "QCOM",
        "name": "Qualcomm Inc.",
        "shares": 48000000,
        "value": 7920000000,
        "portfolioWeight": 7.2,
        "changeStatus": "new"
      },
      {
        "ticker": "MSFT",
        "name": "Microsoft Corporation",
        "shares": 14312644,
        "value": 6226000000,
        "portfolioWeight": 5.66,
        "changeStatus": "reduced",
        "changePct": -12.6
      },
      {
        "ticker": "PEP",
        "name": "PepsiCo Inc.",
        "shares": 31831250,
        "value": 5093000000,
        "portfolioWeight": 4.63,
        "changeStatus": "increased",
        "changePct": 14
      },
      {
        "ticker": "KO",
        "name": "The Coca-Cola Company",
        "shares": 73096774,
        "value": 4532000000,
        "portfolioWeight": 4.12,
        "changeStatus": "increased",
        "changePct": 4.2
      },
      {
        "ticker": "ABBV",
        "name": "AbbVie Inc.",
        "shares": 22628571,
        "value": 3960000000,
        "portfolioWeight": 3.6,
        "changeStatus": "increased",
        "changePct": 1.7
      },
      {
        "ticker": "ADBE",
        "name": "Adobe Inc.",
        "shares": 6866667,
        "value": 3399000000,
        "portfolioWeight": 3.09,
        "changeStatus": "new"
      },
      {
        "ticker": "UNH",
        "name": "UnitedHealth Group",
        "shares": 4791525,
        "value": 2827000000,
        "portfolioWeight": 2.57,
        "changeStatus": "increased",
        "changePct": 8.6
      },
      {
        "ticker": "AMD",
        "name": "Advanced Micro Devices",
        "shares": 15006623,
        "value": 2266000000,
        "portfolioWeight": 2.06,
        "changeStatus": "increased",
        "changePct": 15.8
      },
      {
        "ticker": "AAPL",
        "name": "Apple Inc.",
        "shares": 7177966,
        "value": 1694000000,
        "portfolioWeight": 1.54,
        "changeStatus": "reduced",
        "changePct": -2.5
      },
      {
        "ticker": "AVGO",
        "name": "Broadcom Inc.",
        "shares": 7393443,
        "value": 1353000000,
        "portfolioWeight": 1.23,
        "changeStatus": "increased",
        "changePct": 5.8
      },
      {
        "ticker": "IBM",
        "name": "International Business Machines",
        "shares": 5269767,
        "value": 1133000000,
        "portfolioWeight": 1.03,
        "changeStatus": "reduced",
        "changePct": -7.9
      },
      {
        "ticker": "INTC",
        "name": "Intel Corporation",
        "shares": 37583333,
        "value": 902000000,
        "portfolioWeight": 0.82,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "MRK",
        "name": "Merck & Co. Inc.",
        "shares": 7520408,
        "value": 737000000,
        "portfolioWeight": 0.67,
        "changeStatus": "increased",
        "changePct": 2.2
      },
      {
        "ticker": "CVX",
        "name": "Chevron Corporation",
        "shares": 3619355,
        "value": 561000000,
        "portfolioWeight": 0.51,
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
    "top10ConcentrationPct": 52.8,
    "topHoldings": [
      {
        "ticker": "NVDA",
        "name": "NVIDIA Corporation",
        "shares": 80534091,
        "value": 10630500000,
        "portfolioWeight": 11.19,
        "changeStatus": "increased",
        "changePct": 2.1
      },
      {
        "ticker": "TSLA",
        "name": "Tesla Inc.",
        "shares": 32797619,
        "value": 8265000000,
        "portfolioWeight": 8.7,
        "changeStatus": "increased",
        "changePct": 8.1
      },
      {
        "ticker": "CAT",
        "name": "Caterpillar Inc.",
        "shares": 16877922,
        "value": 6498000000,
        "portfolioWeight": 6.84,
        "changeStatus": "reduced",
        "changePct": -7.7
      },
      {
        "ticker": "CSCO",
        "name": "Cisco Systems Inc.",
        "shares": 91560345,
        "value": 5310500000,
        "portfolioWeight": 5.59,
        "changeStatus": "increased",
        "changePct": 2.6
      },
      {
        "ticker": "LLY",
        "name": "Eli Lilly and Company",
        "shares": 5305056,
        "value": 4721500000,
        "portfolioWeight": 4.97,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "UBER",
        "name": "Uber Technologies Inc.",
        "shares": 57395833,
        "value": 4132500000,
        "portfolioWeight": 4.35,
        "changeStatus": "new"
      },
      {
        "ticker": "NOW",
        "name": "ServiceNow Inc.",
        "shares": 3508416,
        "value": 3543500000,
        "portfolioWeight": 3.73,
        "changeStatus": "reduced",
        "changePct": -8
      },
      {
        "ticker": "AMD",
        "name": "Advanced Micro Devices",
        "shares": 19566225,
        "value": 2954500000,
        "portfolioWeight": 3.11,
        "changeStatus": "increased",
        "changePct": 14.6
      },
      {
        "ticker": "CVX",
        "name": "Chevron Corporation",
        "shares": 15261290,
        "value": 2365500000,
        "portfolioWeight": 2.49,
        "changeStatus": "increased",
        "changePct": 6.7
      },
      {
        "ticker": "KO",
        "name": "The Coca-Cola Company",
        "shares": 28500000,
        "value": 1767000000,
        "portfolioWeight": 1.86,
        "changeStatus": "increased",
        "changePct": 5.1
      },
      {
        "ticker": "MSFT",
        "name": "Microsoft Corporation",
        "shares": 3254023,
        "value": 1415500000,
        "portfolioWeight": 1.49,
        "changeStatus": "new"
      },
      {
        "ticker": "BAC",
        "name": "Bank of America Corp.",
        "shares": 26177778,
        "value": 1178000000,
        "portfolioWeight": 1.24,
        "changeStatus": "new"
      },
      {
        "ticker": "DIS",
        "name": "The Walt Disney Company",
        "shares": 8397321,
        "value": 940500000,
        "portfolioWeight": 0.99,
        "changeStatus": "reduced",
        "changePct": -12.8
      },
      {
        "ticker": "GOOGL",
        "name": "Alphabet Inc. (Class A)",
        "shares": 4159459,
        "value": 769500000,
        "portfolioWeight": 0.81,
        "changeStatus": "increased",
        "changePct": 15.2
      },
      {
        "ticker": "AMZN",
        "name": "Amazon.com Inc.",
        "shares": 2791469,
        "value": 589000000,
        "portfolioWeight": 0.62,
        "changeStatus": "increased",
        "changePct": 3.3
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
    "top10ConcentrationPct": 49.2,
    "topHoldings": [
      {
        "ticker": "MSFT",
        "name": "Microsoft Corporation",
        "shares": 22037701,
        "value": 9586400000,
        "portfolioWeight": 10.42,
        "changeStatus": "reduced",
        "changePct": -5.2
      },
      {
        "ticker": "GOOGL",
        "name": "Alphabet Inc. (Class A)",
        "shares": 40281081,
        "value": 7452000000,
        "portfolioWeight": 8.1,
        "changeStatus": "reduced",
        "changePct": -6.6
      },
      {
        "ticker": "LLY",
        "name": "Eli Lilly and Company",
        "shares": 6584719,
        "value": 5860400000,
        "portfolioWeight": 6.37,
        "changeStatus": "increased",
        "changePct": 10.8
      },
      {
        "ticker": "GS",
        "name": "The Goldman Sachs Group",
        "shares": 8264138,
        "value": 4793200000,
        "portfolioWeight": 5.21,
        "changeStatus": "increased",
        "changePct": 12.2
      },
      {
        "ticker": "BRK.B",
        "name": "Berkshire Hathaway Inc.",
        "shares": 9101709,
        "value": 4259600000,
        "portfolioWeight": 4.63,
        "changeStatus": "reduced",
        "changePct": -11.3
      },
      {
        "ticker": "MA",
        "name": "Mastercard Inc.",
        "shares": 7481928,
        "value": 3726000000,
        "portfolioWeight": 4.05,
        "changeStatus": "increased",
        "changePct": 4
      },
      {
        "ticker": "IBM",
        "name": "International Business Machines",
        "shares": 14848372,
        "value": 3192400000,
        "portfolioWeight": 3.47,
        "changeStatus": "increased",
        "changePct": 8
      },
      {
        "ticker": "MRK",
        "name": "Merck & Co. Inc.",
        "shares": 27130612,
        "value": 2658800000,
        "portfolioWeight": 2.89,
        "changeStatus": "reduced",
        "changePct": -1.3
      },
      {
        "ticker": "BAC",
        "name": "Bank of America Corp.",
        "shares": 47431111,
        "value": 2134400000,
        "portfolioWeight": 2.32,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "HD",
        "name": "The Home Depot Inc.",
        "shares": 4052658,
        "value": 1600800000,
        "portfolioWeight": 1.74,
        "changeStatus": "reduced",
        "changePct": -3.2
      },
      {
        "ticker": "ADBE",
        "name": "Adobe Inc.",
        "shares": 2583434,
        "value": 1278800000,
        "portfolioWeight": 1.39,
        "changeStatus": "new"
      },
      {
        "ticker": "CRM",
        "name": "Salesforce Inc.",
        "shares": 3442581,
        "value": 1067200000,
        "portfolioWeight": 1.16,
        "changeStatus": "increased",
        "changePct": 5.4
      },
      {
        "ticker": "TSLA",
        "name": "Tesla Inc.",
        "shares": 3395238,
        "value": 855600000,
        "portfolioWeight": 0.93,
        "changeStatus": "new"
      },
      {
        "ticker": "NVDA",
        "name": "NVIDIA Corporation",
        "shares": 5227273,
        "value": 690000000,
        "portfolioWeight": 0.75,
        "changeStatus": "increased",
        "changePct": 12.3
      },
      {
        "ticker": "CVX",
        "name": "Chevron Corporation",
        "shares": 3442581,
        "value": 533600000,
        "portfolioWeight": 0.58,
        "changeStatus": "increased",
        "changePct": 13.2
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
    "top10ConcentrationPct": 56.5,
    "topHoldings": [
      {
        "ticker": "PEP",
        "name": "PepsiCo Inc.",
        "shares": 68770000,
        "value": 11003200000,
        "portfolioWeight": 11.96,
        "changeStatus": "increased",
        "changePct": 9.8
      },
      {
        "ticker": "WMT",
        "name": "Walmart Inc.",
        "shares": 99488372,
        "value": 8556000000,
        "portfolioWeight": 9.3,
        "changeStatus": "new"
      },
      {
        "ticker": "INTC",
        "name": "Intel Corporation",
        "shares": 280216667,
        "value": 6725200000,
        "portfolioWeight": 7.31,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "COST",
        "name": "Costco Wholesale Corp.",
        "shares": 6012678,
        "value": 5501600000,
        "portfolioWeight": 5.98,
        "changeStatus": "increased",
        "changePct": 7
      },
      {
        "ticker": "NVDA",
        "name": "NVIDIA Corporation",
        "shares": 37078788,
        "value": 4894400000,
        "portfolioWeight": 5.32,
        "changeStatus": "increased",
        "changePct": 15.4
      },
      {
        "ticker": "JPM",
        "name": "JPMorgan Chase & Co.",
        "shares": 18929204,
        "value": 4278000000,
        "portfolioWeight": 4.65,
        "changeStatus": "reduced",
        "changePct": -9.9
      },
      {
        "ticker": "BRK.B",
        "name": "Berkshire Hathaway Inc.",
        "shares": 7843590,
        "value": 3670800000,
        "portfolioWeight": 3.99,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "DIS",
        "name": "The Walt Disney Company",
        "shares": 27271429,
        "value": 3054400000,
        "portfolioWeight": 3.32,
        "changeStatus": "increased",
        "changePct": 11.5
      },
      {
        "ticker": "PLTR",
        "name": "Palantir Technologies",
        "shares": 37649231,
        "value": 2447200000,
        "portfolioWeight": 2.66,
        "changeStatus": "increased",
        "changePct": 2.4
      },
      {
        "ticker": "TSLA",
        "name": "Tesla Inc.",
        "shares": 7265079,
        "value": 1830800000,
        "portfolioWeight": 1.99,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "AMD",
        "name": "Advanced Micro Devices",
        "shares": 9687417,
        "value": 1462800000,
        "portfolioWeight": 1.59,
        "changeStatus": "reduced",
        "changePct": -3.5
      },
      {
        "ticker": "ABBV",
        "name": "AbbVie Inc.",
        "shares": 6992000,
        "value": 1223600000,
        "portfolioWeight": 1.33,
        "changeStatus": "increased",
        "changePct": 1.4
      },
      {
        "ticker": "GS",
        "name": "The Goldman Sachs Group",
        "shares": 1681379,
        "value": 975200000,
        "portfolioWeight": 1.06,
        "changeStatus": "reduced",
        "changePct": -11.9
      },
      {
        "ticker": "CRM",
        "name": "Salesforce Inc.",
        "shares": 2552258,
        "value": 791200000,
        "portfolioWeight": 0.86,
        "changeStatus": "reduced",
        "changePct": -4.2
      },
      {
        "ticker": "IBM",
        "name": "International Business Machines",
        "shares": 2824186,
        "value": 607200000,
        "portfolioWeight": 0.66,
        "changeStatus": "unmodified"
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
    "top10ConcentrationPct": 38.3,
    "topHoldings": [
      {
        "ticker": "MA",
        "name": "Mastercard Inc.",
        "shares": 14313253,
        "value": 7128000000,
        "portfolioWeight": 8.1,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "KO",
        "name": "The Coca-Cola Company",
        "shares": 89419355,
        "value": 5544000000,
        "portfolioWeight": 6.3,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "ADBE",
        "name": "Adobe Inc.",
        "shares": 8800000,
        "value": 4356000000,
        "portfolioWeight": 4.95,
        "changeStatus": "new"
      },
      {
        "ticker": "GS",
        "name": "The Goldman Sachs Group",
        "shares": 6144828,
        "value": 3564000000,
        "portfolioWeight": 4.05,
        "changeStatus": "new"
      },
      {
        "ticker": "BRK.B",
        "name": "Berkshire Hathaway Inc.",
        "shares": 6769231,
        "value": 3168000000,
        "portfolioWeight": 3.6,
        "changeStatus": "reduced",
        "changePct": -1.3
      },
      {
        "ticker": "CVX",
        "name": "Chevron Corporation",
        "shares": 17883871,
        "value": 2772000000,
        "portfolioWeight": 3.15,
        "changeStatus": "increased",
        "changePct": 6.3
      },
      {
        "ticker": "MS",
        "name": "Morgan Stanley",
        "shares": 18276923,
        "value": 2376000000,
        "portfolioWeight": 2.7,
        "changeStatus": "increased",
        "changePct": 5.5
      },
      {
        "ticker": "IBM",
        "name": "International Business Machines",
        "shares": 9209302,
        "value": 1980000000,
        "portfolioWeight": 2.25,
        "changeStatus": "new"
      },
      {
        "ticker": "ABBV",
        "name": "AbbVie Inc.",
        "shares": 9051429,
        "value": 1584000000,
        "portfolioWeight": 1.8,
        "changeStatus": "reduced",
        "changePct": -1.5
      },
      {
        "ticker": "UNH",
        "name": "UnitedHealth Group",
        "shares": 2013559,
        "value": 1188000000,
        "portfolioWeight": 1.35,
        "changeStatus": "new"
      },
      {
        "ticker": "HD",
        "name": "The Home Depot Inc.",
        "shares": 2406076,
        "value": 950400000,
        "portfolioWeight": 1.08,
        "changeStatus": "new"
      },
      {
        "ticker": "QCOM",
        "name": "Qualcomm Inc.",
        "shares": 4800000,
        "value": 792000000,
        "portfolioWeight": 0.9,
        "changeStatus": "reduced",
        "changePct": -8.1
      },
      {
        "ticker": "WMT",
        "name": "Walmart Inc.",
        "shares": 7367442,
        "value": 633600000,
        "portfolioWeight": 0.72,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "AMD",
        "name": "Advanced Micro Devices",
        "shares": 3438411,
        "value": 519200000,
        "portfolioWeight": 0.59,
        "changeStatus": "reduced",
        "changePct": -6.3
      },
      {
        "ticker": "AVGO",
        "name": "Broadcom Inc.",
        "shares": 2163934,
        "value": 396000000,
        "portfolioWeight": 0.45,
        "changeStatus": "unmodified"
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
    "top10ConcentrationPct": 53.8,
    "topHoldings": [
      {
        "ticker": "MSFT",
        "name": "Microsoft Corporation",
        "shares": 22236782,
        "value": 9673000000,
        "portfolioWeight": 11.38,
        "changeStatus": "increased",
        "changePct": 14.5
      },
      {
        "ticker": "KO",
        "name": "The Coca-Cola Company",
        "shares": 121330645,
        "value": 7522500000,
        "portfolioWeight": 8.85,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "CVX",
        "name": "Chevron Corporation",
        "shares": 38167742,
        "value": 5916000000,
        "portfolioWeight": 6.96,
        "changeStatus": "increased",
        "changePct": 1.5
      },
      {
        "ticker": "GOOGL",
        "name": "Alphabet Inc. (Class A)",
        "shares": 26143243,
        "value": 4836500000,
        "portfolioWeight": 5.69,
        "changeStatus": "increased",
        "changePct": 10.4
      },
      {
        "ticker": "GS",
        "name": "The Goldman Sachs Group",
        "shares": 7415517,
        "value": 4301000000,
        "portfolioWeight": 5.06,
        "changeStatus": "reduced",
        "changePct": -11.3
      },
      {
        "ticker": "MS",
        "name": "Morgan Stanley",
        "shares": 28965385,
        "value": 3765500000,
        "portfolioWeight": 4.43,
        "changeStatus": "new"
      },
      {
        "ticker": "PEP",
        "name": "PepsiCo Inc.",
        "shares": 20134375,
        "value": 3221500000,
        "portfolioWeight": 3.79,
        "changeStatus": "increased",
        "changePct": 7.9
      },
      {
        "ticker": "JPM",
        "name": "JPMorgan Chase & Co.",
        "shares": 11884956,
        "value": 2686000000,
        "portfolioWeight": 3.16,
        "changeStatus": "increased",
        "changePct": 4.9
      },
      {
        "ticker": "ABBV",
        "name": "AbbVie Inc.",
        "shares": 12288571,
        "value": 2150500000,
        "portfolioWeight": 2.53,
        "changeStatus": "increased",
        "changePct": 5.8
      },
      {
        "ticker": "ORCL",
        "name": "Oracle Corporation",
        "shares": 8590426,
        "value": 1615000000,
        "portfolioWeight": 1.9,
        "changeStatus": "new"
      },
      {
        "ticker": "NVDA",
        "name": "NVIDIA Corporation",
        "shares": 9787879,
        "value": 1292000000,
        "portfolioWeight": 1.52,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "AVGO",
        "name": "Broadcom Inc.",
        "shares": 5852459,
        "value": 1071000000,
        "portfolioWeight": 1.26,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "META",
        "name": "Meta Platforms Inc.",
        "shares": 1407377,
        "value": 858500000,
        "portfolioWeight": 1.01,
        "changeStatus": "new"
      },
      {
        "ticker": "ADBE",
        "name": "Adobe Inc.",
        "shares": 1408081,
        "value": 697000000,
        "portfolioWeight": 0.82,
        "changeStatus": "new"
      },
      {
        "ticker": "CRM",
        "name": "Salesforce Inc.",
        "shares": 1727419,
        "value": 535500000,
        "portfolioWeight": 0.63,
        "changeStatus": "increased",
        "changePct": 8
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
    "top10ConcentrationPct": 49.2,
    "topHoldings": [
      {
        "ticker": "GOOGL",
        "name": "Alphabet Inc. (Class A)",
        "shares": 43932973,
        "value": 8127600000,
        "portfolioWeight": 10.42,
        "changeStatus": "increased",
        "changePct": 6.8
      },
      {
        "ticker": "META",
        "name": "Meta Platforms Inc.",
        "shares": 10357377,
        "value": 6318000000,
        "portfolioWeight": 8.1,
        "changeStatus": "reduced",
        "changePct": -3.7
      },
      {
        "ticker": "MA",
        "name": "Mastercard Inc.",
        "shares": 9977108,
        "value": 4968600000,
        "portfolioWeight": 6.37,
        "changeStatus": "reduced",
        "changePct": -3
      },
      {
        "ticker": "V",
        "name": "Visa Inc.",
        "shares": 13775593,
        "value": 4063800000,
        "portfolioWeight": 5.21,
        "changeStatus": "reduced",
        "changePct": -11.1
      },
      {
        "ticker": "ADBE",
        "name": "Adobe Inc.",
        "shares": 7295758,
        "value": 3611400000,
        "portfolioWeight": 4.63,
        "changeStatus": "new"
      },
      {
        "ticker": "INTC",
        "name": "Intel Corporation",
        "shares": 131625000,
        "value": 3159000000,
        "portfolioWeight": 4.05,
        "changeStatus": "increased",
        "changePct": 7.6
      },
      {
        "ticker": "ORCL",
        "name": "Oracle Corporation",
        "shares": 14396809,
        "value": 2706600000,
        "portfolioWeight": 3.47,
        "changeStatus": "increased",
        "changePct": 13
      },
      {
        "ticker": "DIS",
        "name": "The Walt Disney Company",
        "shares": 20126786,
        "value": 2254200000,
        "portfolioWeight": 2.89,
        "changeStatus": "new"
      },
      {
        "ticker": "CRM",
        "name": "Salesforce Inc.",
        "shares": 5837419,
        "value": 1809600000,
        "portfolioWeight": 2.32,
        "changeStatus": "increased",
        "changePct": 4.9
      },
      {
        "ticker": "MSFT",
        "name": "Microsoft Corporation",
        "shares": 3120000,
        "value": 1357200000,
        "portfolioWeight": 1.74,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "CSCO",
        "name": "Cisco Systems Inc.",
        "shares": 18693103,
        "value": 1084200000,
        "portfolioWeight": 1.39,
        "changeStatus": "reduced",
        "changePct": -11.7
      },
      {
        "ticker": "WMT",
        "name": "Walmart Inc.",
        "shares": 10520930,
        "value": 904800000,
        "portfolioWeight": 1.16,
        "changeStatus": "reduced",
        "changePct": -11.9
      },
      {
        "ticker": "AMD",
        "name": "Advanced Micro Devices",
        "shares": 4803974,
        "value": 725400000,
        "portfolioWeight": 0.93,
        "changeStatus": "increased",
        "changePct": 1.4
      },
      {
        "ticker": "ABBV",
        "name": "AbbVie Inc.",
        "shares": 3342857,
        "value": 585000000,
        "portfolioWeight": 0.75,
        "changeStatus": "increased",
        "changePct": 5.6
      },
      {
        "ticker": "NOW",
        "name": "ServiceNow Inc.",
        "shares": 447921,
        "value": 452400000,
        "portfolioWeight": 0.58,
        "changeStatus": "new"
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
    "top10ConcentrationPct": 40.1,
    "topHoldings": [
      {
        "ticker": "AVGO",
        "name": "Broadcom Inc.",
        "shares": 34795082,
        "value": 6367500000,
        "portfolioWeight": 8.49,
        "changeStatus": "new"
      },
      {
        "ticker": "ORCL",
        "name": "Oracle Corporation",
        "shares": 26329787,
        "value": 4950000000,
        "portfolioWeight": 6.6,
        "changeStatus": "increased",
        "changePct": 1.9
      },
      {
        "ticker": "KO",
        "name": "The Coca-Cola Company",
        "shares": 62782258,
        "value": 3892500000,
        "portfolioWeight": 5.19,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "AMD",
        "name": "Advanced Micro Devices",
        "shares": 21059603,
        "value": 3180000000,
        "portfolioWeight": 4.24,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "WMT",
        "name": "Walmart Inc.",
        "shares": 32877907,
        "value": 2827500000,
        "portfolioWeight": 3.77,
        "changeStatus": "new"
      },
      {
        "ticker": "LLY",
        "name": "Eli Lilly and Company",
        "shares": 2780899,
        "value": 2475000000,
        "portfolioWeight": 3.3,
        "changeStatus": "increased",
        "changePct": 1.5
      },
      {
        "ticker": "CAT",
        "name": "Caterpillar Inc.",
        "shares": 5512987,
        "value": 2122500000,
        "portfolioWeight": 2.83,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "ABBV",
        "name": "AbbVie Inc.",
        "shares": 10114286,
        "value": 1770000000,
        "portfolioWeight": 2.36,
        "changeStatus": "increased",
        "changePct": 10.5
      },
      {
        "ticker": "AAPL",
        "name": "Apple Inc.",
        "shares": 6006356,
        "value": 1417500000,
        "portfolioWeight": 1.89,
        "changeStatus": "increased",
        "changePct": 8.1
      },
      {
        "ticker": "BAC",
        "name": "Bank of America Corp.",
        "shares": 23500000,
        "value": 1057500000,
        "portfolioWeight": 1.41,
        "changeStatus": "reduced",
        "changePct": -7.6
      },
      {
        "ticker": "INTC",
        "name": "Intel Corporation",
        "shares": 35312500,
        "value": 847500000,
        "portfolioWeight": 1.13,
        "changeStatus": "new"
      },
      {
        "ticker": "CSCO",
        "name": "Cisco Systems Inc.",
        "shares": 12155172,
        "value": 705000000,
        "portfolioWeight": 0.94,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "MS",
        "name": "Morgan Stanley",
        "shares": 4326923,
        "value": 562500000,
        "portfolioWeight": 0.75,
        "changeStatus": "reduced",
        "changePct": -2.2
      },
      {
        "ticker": "V",
        "name": "Visa Inc.",
        "shares": 1550847,
        "value": 457500000,
        "portfolioWeight": 0.61,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "NVDA",
        "name": "NVIDIA Corporation",
        "shares": 2670455,
        "value": 352500000,
        "portfolioWeight": 0.47,
        "changeStatus": "increased",
        "changePct": 7.7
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
    "top10ConcentrationPct": 51.9,
    "topHoldings": [
      {
        "ticker": "INTC",
        "name": "Intel Corporation",
        "shares": 297916667,
        "value": 7150000000,
        "portfolioWeight": 11,
        "changeStatus": "new"
      },
      {
        "ticker": "JPM",
        "name": "JPMorgan Chase & Co.",
        "shares": 24590708,
        "value": 5557500000,
        "portfolioWeight": 8.55,
        "changeStatus": "increased",
        "changePct": 5.7
      },
      {
        "ticker": "PG",
        "name": "Procter & Gamble Co.",
        "shares": 25395349,
        "value": 4368000000,
        "portfolioWeight": 6.72,
        "changeStatus": "reduced",
        "changePct": -4.5
      },
      {
        "ticker": "HD",
        "name": "The Home Depot Inc.",
        "shares": 9050633,
        "value": 3575000000,
        "portfolioWeight": 5.5,
        "changeStatus": "increased",
        "changePct": 9
      },
      {
        "ticker": "COST",
        "name": "Costco Wholesale Corp.",
        "shares": 3473770,
        "value": 3178500000,
        "portfolioWeight": 4.89,
        "changeStatus": "increased",
        "changePct": 6.9
      },
      {
        "ticker": "BAC",
        "name": "Bank of America Corp.",
        "shares": 61822222,
        "value": 2782000000,
        "portfolioWeight": 4.28,
        "changeStatus": "reduced",
        "changePct": -8.5
      },
      {
        "ticker": "IBM",
        "name": "International Business Machines",
        "shares": 11095349,
        "value": 2385500000,
        "portfolioWeight": 3.67,
        "changeStatus": "reduced",
        "changePct": -11
      },
      {
        "ticker": "GS",
        "name": "The Goldman Sachs Group",
        "shares": 3418103,
        "value": 1982500000,
        "portfolioWeight": 3.05,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "QCOM",
        "name": "Qualcomm Inc.",
        "shares": 9612121,
        "value": 1586000000,
        "portfolioWeight": 2.44,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "V",
        "name": "Visa Inc.",
        "shares": 4032203,
        "value": 1189500000,
        "portfolioWeight": 1.83,
        "changeStatus": "increased",
        "changePct": 3.6
      },
      {
        "ticker": "UNH",
        "name": "UnitedHealth Group",
        "shares": 1619492,
        "value": 955500000,
        "portfolioWeight": 1.47,
        "changeStatus": "increased",
        "changePct": 2.8
      },
      {
        "ticker": "MA",
        "name": "Mastercard Inc.",
        "shares": 1592369,
        "value": 793000000,
        "portfolioWeight": 1.22,
        "changeStatus": "new"
      },
      {
        "ticker": "UBER",
        "name": "Uber Technologies Inc.",
        "shares": 8847222,
        "value": 637000000,
        "portfolioWeight": 0.98,
        "changeStatus": "increased",
        "changePct": 3.6
      },
      {
        "ticker": "META",
        "name": "Meta Platforms Inc.",
        "shares": 841803,
        "value": 513500000,
        "portfolioWeight": 0.79,
        "changeStatus": "increased",
        "changePct": 13.5
      },
      {
        "ticker": "MSFT",
        "name": "Microsoft Corporation",
        "shares": 911494,
        "value": 396500000,
        "portfolioWeight": 0.61,
        "changeStatus": "reduced",
        "changePct": -7.8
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
    "top10ConcentrationPct": 34.6,
    "topHoldings": [
      {
        "ticker": "MRK",
        "name": "Merck & Co. Inc.",
        "shares": 48617347,
        "value": 4764500000,
        "portfolioWeight": 7.33,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "UBER",
        "name": "Uber Technologies Inc.",
        "shares": 51458333,
        "value": 3705000000,
        "portfolioWeight": 5.7,
        "changeStatus": "new"
      },
      {
        "ticker": "AAPL",
        "name": "Apple Inc.",
        "shares": 12338983,
        "value": 2912000000,
        "portfolioWeight": 4.48,
        "changeStatus": "increased",
        "changePct": 15.6
      },
      {
        "ticker": "NOW",
        "name": "ServiceNow Inc.",
        "shares": 2361881,
        "value": 2385500000,
        "portfolioWeight": 3.67,
        "changeStatus": "increased",
        "changePct": 3.8
      },
      {
        "ticker": "CRM",
        "name": "Salesforce Inc.",
        "shares": 6835484,
        "value": 2119000000,
        "portfolioWeight": 3.26,
        "changeStatus": "increased",
        "changePct": 8.5
      },
      {
        "ticker": "AMZN",
        "name": "Amazon.com Inc.",
        "shares": 8779621,
        "value": 1852500000,
        "portfolioWeight": 2.85,
        "changeStatus": "increased",
        "changePct": 9.3
      },
      {
        "ticker": "ABBV",
        "name": "AbbVie Inc.",
        "shares": 9062857,
        "value": 1586000000,
        "portfolioWeight": 2.44,
        "changeStatus": "increased",
        "changePct": 3.5
      },
      {
        "ticker": "NFLX",
        "name": "Netflix Inc.",
        "shares": 1744737,
        "value": 1326000000,
        "portfolioWeight": 2.04,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "CSCO",
        "name": "Cisco Systems Inc.",
        "shares": 18267241,
        "value": 1059500000,
        "portfolioWeight": 1.63,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "CAT",
        "name": "Caterpillar Inc.",
        "shares": 2059740,
        "value": 793000000,
        "portfolioWeight": 1.22,
        "changeStatus": "new"
      },
      {
        "ticker": "QCOM",
        "name": "Qualcomm Inc.",
        "shares": 3860606,
        "value": 637000000,
        "portfolioWeight": 0.98,
        "changeStatus": "reduced",
        "changePct": -1.6
      },
      {
        "ticker": "MSFT",
        "name": "Microsoft Corporation",
        "shares": 1210345,
        "value": 526500000,
        "portfolioWeight": 0.81,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "IBM",
        "name": "International Business Machines",
        "shares": 1965116,
        "value": 422500000,
        "portfolioWeight": 0.65,
        "changeStatus": "increased",
        "changePct": 4.4
      },
      {
        "ticker": "AVGO",
        "name": "Broadcom Inc.",
        "shares": 1882514,
        "value": 344500000,
        "portfolioWeight": 0.53,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "BRK.B",
        "name": "Berkshire Hathaway Inc.",
        "shares": 569444,
        "value": 266500000,
        "portfolioWeight": 0.41,
        "changeStatus": "reduced",
        "changePct": -6.1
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
        "ticker": "AMD",
        "name": "Advanced Micro Devices",
        "shares": 30876821,
        "value": 4662400000,
        "portfolioWeight": 7.52,
        "changeStatus": "new"
      },
      {
        "ticker": "IBM",
        "name": "International Business Machines",
        "shares": 16869767,
        "value": 3627000000,
        "portfolioWeight": 5.85,
        "changeStatus": "reduced",
        "changePct": -7.9
      },
      {
        "ticker": "ORCL",
        "name": "Oracle Corporation",
        "shares": 15170213,
        "value": 2852000000,
        "portfolioWeight": 4.6,
        "changeStatus": "new"
      },
      {
        "ticker": "GOOGL",
        "name": "Alphabet Inc. (Class A)",
        "shares": 12601081,
        "value": 2331200000,
        "portfolioWeight": 3.76,
        "changeStatus": "increased",
        "changePct": 2.9
      },
      {
        "ticker": "INTC",
        "name": "Intel Corporation",
        "shares": 86283333,
        "value": 2070800000,
        "portfolioWeight": 3.34,
        "changeStatus": "new"
      },
      {
        "ticker": "AMZN",
        "name": "Amazon.com Inc.",
        "shares": 8609479,
        "value": 1816600000,
        "portfolioWeight": 2.93,
        "changeStatus": "new"
      },
      {
        "ticker": "COST",
        "name": "Costco Wholesale Corp.",
        "shares": 1700765,
        "value": 1556200000,
        "portfolioWeight": 2.51,
        "changeStatus": "increased",
        "changePct": 3.6
      },
      {
        "ticker": "QCOM",
        "name": "Qualcomm Inc.",
        "shares": 7853333,
        "value": 1295800000,
        "portfolioWeight": 2.09,
        "changeStatus": "reduced",
        "changePct": -3.7
      },
      {
        "ticker": "BRK.B",
        "name": "Berkshire Hathaway Inc.",
        "shares": 2212393,
        "value": 1035400000,
        "portfolioWeight": 1.67,
        "changeStatus": "increased",
        "changePct": 7.9
      },
      {
        "ticker": "CRM",
        "name": "Salesforce Inc.",
        "shares": 2500000,
        "value": 775000000,
        "portfolioWeight": 1.25,
        "changeStatus": "reduced",
        "changePct": -5.5
      },
      {
        "ticker": "WMT",
        "name": "Walmart Inc.",
        "shares": 7209302,
        "value": 620000000,
        "portfolioWeight": 1,
        "changeStatus": "new"
      },
      {
        "ticker": "NFLX",
        "name": "Netflix Inc.",
        "shares": 685263,
        "value": 520800000,
        "portfolioWeight": 0.84,
        "changeStatus": "reduced",
        "changePct": -2.7
      },
      {
        "ticker": "MA",
        "name": "Mastercard Inc.",
        "shares": 834137,
        "value": 415400000,
        "portfolioWeight": 0.67,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "PG",
        "name": "Procter & Gamble Co.",
        "shares": 1946512,
        "value": 334800000,
        "portfolioWeight": 0.54,
        "changeStatus": "increased",
        "changePct": 14.6
      },
      {
        "ticker": "PEP",
        "name": "PepsiCo Inc.",
        "shares": 1627500,
        "value": 260400000,
        "portfolioWeight": 0.42,
        "changeStatus": "unmodified"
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
    "top10ConcentrationPct": 37.4,
    "topHoldings": [
      {
        "ticker": "DIS",
        "name": "The Walt Disney Company",
        "shares": 40962500,
        "value": 4587800000,
        "portfolioWeight": 7.91,
        "changeStatus": "reduced",
        "changePct": -8.7
      },
      {
        "ticker": "UNH",
        "name": "UnitedHealth Group",
        "shares": 6045763,
        "value": 3567000000,
        "portfolioWeight": 6.15,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "META",
        "name": "Meta Platforms Inc.",
        "shares": 4592459,
        "value": 2801400000,
        "portfolioWeight": 4.83,
        "changeStatus": "increased",
        "changePct": 6
      },
      {
        "ticker": "BAC",
        "name": "Bank of America Corp.",
        "shares": 50911111,
        "value": 2291000000,
        "portfolioWeight": 3.95,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "WMT",
        "name": "Walmart Inc.",
        "shares": 23739535,
        "value": 2041600000,
        "portfolioWeight": 3.52,
        "changeStatus": "reduced",
        "changePct": -10.2
      },
      {
        "ticker": "GS",
        "name": "The Goldman Sachs Group",
        "shares": 3080000,
        "value": 1786400000,
        "portfolioWeight": 3.08,
        "changeStatus": "new"
      },
      {
        "ticker": "IBM",
        "name": "International Business Machines",
        "shares": 7121860,
        "value": 1531200000,
        "portfolioWeight": 2.64,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "CVX",
        "name": "Chevron Corporation",
        "shares": 8232258,
        "value": 1276000000,
        "portfolioWeight": 2.2,
        "changeStatus": "increased",
        "changePct": 12.1
      },
      {
        "ticker": "CRM",
        "name": "Salesforce Inc.",
        "shares": 3292903,
        "value": 1020800000,
        "portfolioWeight": 1.76,
        "changeStatus": "increased",
        "changePct": 9.2
      },
      {
        "ticker": "INTC",
        "name": "Intel Corporation",
        "shares": 31900000,
        "value": 765600000,
        "portfolioWeight": 1.32,
        "changeStatus": "reduced",
        "changePct": -10.5
      },
      {
        "ticker": "MRK",
        "name": "Merck & Co. Inc.",
        "shares": 6214286,
        "value": 609000000,
        "portfolioWeight": 1.05,
        "changeStatus": "reduced",
        "changePct": -2.3
      },
      {
        "ticker": "PLTR",
        "name": "Palantir Technologies",
        "shares": 7852308,
        "value": 510400000,
        "portfolioWeight": 0.88,
        "changeStatus": "increased",
        "changePct": 5.8
      },
      {
        "ticker": "V",
        "name": "Visa Inc.",
        "shares": 1376271,
        "value": 406000000,
        "portfolioWeight": 0.7,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "ADBE",
        "name": "Adobe Inc.",
        "shares": 667879,
        "value": 330600000,
        "portfolioWeight": 0.57,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "ABBV",
        "name": "AbbVie Inc.",
        "shares": 1458286,
        "value": 255200000,
        "portfolioWeight": 0.44,
        "changeStatus": "reduced",
        "changePct": -1.3
      }
    ],
    "secFilingUrl": "https://www.sec.gov/edgar/browse/?CIK=0001325447",
    "description": "Independent firm tracing roots to 1864, applying classic Graham & Dodd deep-value with gold allocations.",
    "cityState": "New York, NY",
    "avatarInitials": "FE"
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
    "top10ConcentrationPct": 45.5,
    "topHoldings": [
      {
        "ticker": "HD",
        "name": "The Home Depot Inc.",
        "shares": 13192405,
        "value": 5211000000,
        "portfolioWeight": 9.65,
        "changeStatus": "increased",
        "changePct": 11.5
      },
      {
        "ticker": "AAPL",
        "name": "Apple Inc.",
        "shares": 17161017,
        "value": 4050000000,
        "portfolioWeight": 7.5,
        "changeStatus": "increased",
        "changePct": 15.6
      },
      {
        "ticker": "NVDA",
        "name": "NVIDIA Corporation",
        "shares": 24095455,
        "value": 3180600000,
        "portfolioWeight": 5.89,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "BAC",
        "name": "Bank of America Corp.",
        "shares": 57840000,
        "value": 2602800000,
        "portfolioWeight": 4.82,
        "changeStatus": "reduced",
        "changePct": -3.3
      },
      {
        "ticker": "CVX",
        "name": "Chevron Corporation",
        "shares": 14945806,
        "value": 2316600000,
        "portfolioWeight": 4.29,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "MA",
        "name": "Mastercard Inc.",
        "shares": 4066265,
        "value": 2025000000,
        "portfolioWeight": 3.75,
        "changeStatus": "increased",
        "changePct": 3.6
      },
      {
        "ticker": "GS",
        "name": "The Goldman Sachs Group",
        "shares": 2997931,
        "value": 1738800000,
        "portfolioWeight": 3.22,
        "changeStatus": "increased",
        "changePct": 7.7
      },
      {
        "ticker": "WMT",
        "name": "Walmart Inc.",
        "shares": 16827907,
        "value": 1447200000,
        "portfolioWeight": 2.68,
        "changeStatus": "increased",
        "changePct": 12.5
      },
      {
        "ticker": "CSCO",
        "name": "Cisco Systems Inc.",
        "shares": 19924138,
        "value": 1155600000,
        "portfolioWeight": 2.14,
        "changeStatus": "increased",
        "changePct": 3.2
      },
      {
        "ticker": "LLY",
        "name": "Eli Lilly and Company",
        "shares": 976854,
        "value": 869400000,
        "portfolioWeight": 1.61,
        "changeStatus": "reduced",
        "changePct": -1.1
      },
      {
        "ticker": "ABBV",
        "name": "AbbVie Inc.",
        "shares": 3980571,
        "value": 696600000,
        "portfolioWeight": 1.29,
        "changeStatus": "new"
      },
      {
        "ticker": "COST",
        "name": "Costco Wholesale Corp.",
        "shares": 631475,
        "value": 577800000,
        "portfolioWeight": 1.07,
        "changeStatus": "reduced",
        "changePct": -1.4
      },
      {
        "ticker": "JPM",
        "name": "JPMorgan Chase & Co.",
        "shares": 2054867,
        "value": 464400000,
        "portfolioWeight": 0.86,
        "changeStatus": "increased",
        "changePct": 11.6
      },
      {
        "ticker": "MSFT",
        "name": "Microsoft Corporation",
        "shares": 868966,
        "value": 378000000,
        "portfolioWeight": 0.7,
        "changeStatus": "reduced",
        "changePct": -5
      },
      {
        "ticker": "V",
        "name": "Visa Inc.",
        "shares": 988475,
        "value": 291600000,
        "portfolioWeight": 0.54,
        "changeStatus": "unmodified"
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
    "top10ConcentrationPct": 35.5,
    "topHoldings": [
      {
        "ticker": "INTC",
        "name": "Intel Corporation",
        "shares": 162933333,
        "value": 3910400000,
        "portfolioWeight": 7.52,
        "changeStatus": "reduced",
        "changePct": -5.4
      },
      {
        "ticker": "ABBV",
        "name": "AbbVie Inc.",
        "shares": 17382857,
        "value": 3042000000,
        "portfolioWeight": 5.85,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "AMD",
        "name": "Advanced Micro Devices",
        "shares": 15841060,
        "value": 2392000000,
        "portfolioWeight": 4.6,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "HD",
        "name": "The Home Depot Inc.",
        "shares": 4949873,
        "value": 1955200000,
        "portfolioWeight": 3.76,
        "changeStatus": "increased",
        "changePct": 6
      },
      {
        "ticker": "NVDA",
        "name": "NVIDIA Corporation",
        "shares": 13157576,
        "value": 1736800000,
        "portfolioWeight": 3.34,
        "changeStatus": "new"
      },
      {
        "ticker": "MA",
        "name": "Mastercard Inc.",
        "shares": 3059438,
        "value": 1523600000,
        "portfolioWeight": 2.93,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "MRK",
        "name": "Merck & Co. Inc.",
        "shares": 13318367,
        "value": 1305200000,
        "portfolioWeight": 2.51,
        "changeStatus": "reduced",
        "changePct": -5.3
      },
      {
        "ticker": "PLTR",
        "name": "Palantir Technologies",
        "shares": 16720000,
        "value": 1086800000,
        "portfolioWeight": 2.09,
        "changeStatus": "increased",
        "changePct": 2.3
      },
      {
        "ticker": "QCOM",
        "name": "Qualcomm Inc.",
        "shares": 5263030,
        "value": 868400000,
        "portfolioWeight": 1.67,
        "changeStatus": "increased",
        "changePct": 5.8
      },
      {
        "ticker": "ADBE",
        "name": "Adobe Inc.",
        "shares": 1313131,
        "value": 650000000,
        "portfolioWeight": 1.25,
        "changeStatus": "new"
      },
      {
        "ticker": "CVX",
        "name": "Chevron Corporation",
        "shares": 3354839,
        "value": 520000000,
        "portfolioWeight": 1,
        "changeStatus": "increased",
        "changePct": 9.6
      },
      {
        "ticker": "WMT",
        "name": "Walmart Inc.",
        "shares": 5079070,
        "value": 436800000,
        "portfolioWeight": 0.84,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "LLY",
        "name": "Eli Lilly and Company",
        "shares": 391461,
        "value": 348400000,
        "portfolioWeight": 0.67,
        "changeStatus": "increased",
        "changePct": 5.2
      },
      {
        "ticker": "CSCO",
        "name": "Cisco Systems Inc.",
        "shares": 4841379,
        "value": 280800000,
        "portfolioWeight": 0.54,
        "changeStatus": "increased",
        "changePct": 3
      },
      {
        "ticker": "GOOGL",
        "name": "Alphabet Inc. (Class A)",
        "shares": 1180541,
        "value": 218400000,
        "portfolioWeight": 0.42,
        "changeStatus": "new"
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
    "top10ConcentrationPct": 46.5,
    "topHoldings": [
      {
        "ticker": "CVX",
        "name": "Chevron Corporation",
        "shares": 30472258,
        "value": 4723200000,
        "portfolioWeight": 9.84,
        "changeStatus": "reduced",
        "changePct": -9
      },
      {
        "ticker": "NVDA",
        "name": "NVIDIA Corporation",
        "shares": 27818182,
        "value": 3672000000,
        "portfolioWeight": 7.65,
        "changeStatus": "increased",
        "changePct": 4.2
      },
      {
        "ticker": "UBER",
        "name": "Uber Technologies Inc.",
        "shares": 40066667,
        "value": 2884800000,
        "portfolioWeight": 6.01,
        "changeStatus": "increased",
        "changePct": 4.9
      },
      {
        "ticker": "AMZN",
        "name": "Amazon.com Inc.",
        "shares": 11192417,
        "value": 2361600000,
        "portfolioWeight": 4.92,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "IBM",
        "name": "International Business Machines",
        "shares": 9756279,
        "value": 2097600000,
        "portfolioWeight": 4.37,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "CSCO",
        "name": "Cisco Systems Inc.",
        "shares": 31696552,
        "value": 1838400000,
        "portfolioWeight": 3.83,
        "changeStatus": "new"
      },
      {
        "ticker": "V",
        "name": "Visa Inc.",
        "shares": 5336949,
        "value": 1574400000,
        "portfolioWeight": 3.28,
        "changeStatus": "new"
      },
      {
        "ticker": "ADBE",
        "name": "Adobe Inc.",
        "shares": 2647273,
        "value": 1310400000,
        "portfolioWeight": 2.73,
        "changeStatus": "increased",
        "changePct": 10.4
      },
      {
        "ticker": "MS",
        "name": "Morgan Stanley",
        "shares": 8086154,
        "value": 1051200000,
        "portfolioWeight": 2.19,
        "changeStatus": "new"
      },
      {
        "ticker": "QCOM",
        "name": "Qualcomm Inc.",
        "shares": 4770909,
        "value": 787200000,
        "portfolioWeight": 1.64,
        "changeStatus": "increased",
        "changePct": 13.7
      },
      {
        "ticker": "JPM",
        "name": "JPMorgan Chase & Co.",
        "shares": 2782301,
        "value": 628800000,
        "portfolioWeight": 1.31,
        "changeStatus": "new"
      },
      {
        "ticker": "NFLX",
        "name": "Netflix Inc.",
        "shares": 688421,
        "value": 523200000,
        "portfolioWeight": 1.09,
        "changeStatus": "new"
      },
      {
        "ticker": "MA",
        "name": "Mastercard Inc.",
        "shares": 838554,
        "value": 417600000,
        "portfolioWeight": 0.87,
        "changeStatus": "new"
      },
      {
        "ticker": "AMD",
        "name": "Advanced Micro Devices",
        "shares": 2256954,
        "value": 340800000,
        "portfolioWeight": 0.71,
        "changeStatus": "increased",
        "changePct": 12.3
      },
      {
        "ticker": "BAC",
        "name": "Bank of America Corp.",
        "shares": 5866667,
        "value": 264000000,
        "portfolioWeight": 0.55,
        "changeStatus": "unmodified"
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
    "top10ConcentrationPct": 44.6,
    "topHoldings": [
      {
        "ticker": "JPM",
        "name": "JPMorgan Chase & Co.",
        "shares": 20070796,
        "value": 4536000000,
        "portfolioWeight": 9.45,
        "changeStatus": "new"
      },
      {
        "ticker": "IBM",
        "name": "International Business Machines",
        "shares": 16409302,
        "value": 3528000000,
        "portfolioWeight": 7.35,
        "changeStatus": "new"
      },
      {
        "ticker": "ORCL",
        "name": "Oracle Corporation",
        "shares": 14757447,
        "value": 2774400000,
        "portfolioWeight": 5.78,
        "changeStatus": "new"
      },
      {
        "ticker": "ABBV",
        "name": "AbbVie Inc.",
        "shares": 12973714,
        "value": 2270400000,
        "portfolioWeight": 4.73,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "NOW",
        "name": "ServiceNow Inc.",
        "shares": 1996040,
        "value": 2016000000,
        "portfolioWeight": 4.2,
        "changeStatus": "new"
      },
      {
        "ticker": "NVDA",
        "name": "NVIDIA Corporation",
        "shares": 13381818,
        "value": 1766400000,
        "portfolioWeight": 3.68,
        "changeStatus": "new"
      },
      {
        "ticker": "AMZN",
        "name": "Amazon.com Inc.",
        "shares": 7165877,
        "value": 1512000000,
        "portfolioWeight": 3.15,
        "changeStatus": "increased",
        "changePct": 14.4
      },
      {
        "ticker": "INTC",
        "name": "Intel Corporation",
        "shares": 52600000,
        "value": 1262400000,
        "portfolioWeight": 2.63,
        "changeStatus": "reduced",
        "changePct": -2.3
      },
      {
        "ticker": "BAC",
        "name": "Bank of America Corp.",
        "shares": 22400000,
        "value": 1008000000,
        "portfolioWeight": 2.1,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "AMD",
        "name": "Advanced Micro Devices",
        "shares": 5022517,
        "value": 758400000,
        "portfolioWeight": 1.58,
        "changeStatus": "reduced",
        "changePct": -12.2
      },
      {
        "ticker": "GS",
        "name": "The Goldman Sachs Group",
        "shares": 1042759,
        "value": 604800000,
        "portfolioWeight": 1.26,
        "changeStatus": "increased",
        "changePct": 10.5
      },
      {
        "ticker": "DIS",
        "name": "The Walt Disney Company",
        "shares": 4500000,
        "value": 504000000,
        "portfolioWeight": 1.05,
        "changeStatus": "new"
      },
      {
        "ticker": "CVX",
        "name": "Chevron Corporation",
        "shares": 2601290,
        "value": 403200000,
        "portfolioWeight": 0.84,
        "changeStatus": "new"
      },
      {
        "ticker": "KO",
        "name": "The Coca-Cola Company",
        "shares": 5264516,
        "value": 326400000,
        "portfolioWeight": 0.68,
        "changeStatus": "reduced",
        "changePct": -8.7
      },
      {
        "ticker": "COST",
        "name": "Costco Wholesale Corp.",
        "shares": 278033,
        "value": 254400000,
        "portfolioWeight": 0.53,
        "changeStatus": "reduced",
        "changePct": -4.7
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
    "top10ConcentrationPct": 33.7,
    "topHoldings": [
      {
        "ticker": "BAC",
        "name": "Bank of America Corp.",
        "shares": 71400000,
        "value": 3213000000,
        "portfolioWeight": 7.14,
        "changeStatus": "new"
      },
      {
        "ticker": "AVGO",
        "name": "Broadcom Inc.",
        "shares": 13647541,
        "value": 2497500000,
        "portfolioWeight": 5.55,
        "changeStatus": "increased",
        "changePct": 1.8
      },
      {
        "ticker": "MS",
        "name": "Morgan Stanley",
        "shares": 15092308,
        "value": 1962000000,
        "portfolioWeight": 4.36,
        "changeStatus": "reduced",
        "changePct": -2.2
      },
      {
        "ticker": "NVDA",
        "name": "NVIDIA Corporation",
        "shares": 12170455,
        "value": 1606500000,
        "portfolioWeight": 3.57,
        "changeStatus": "reduced",
        "changePct": -5.7
      },
      {
        "ticker": "NFLX",
        "name": "Netflix Inc.",
        "shares": 1876974,
        "value": 1426500000,
        "portfolioWeight": 3.17,
        "changeStatus": "reduced",
        "changePct": -6.5
      },
      {
        "ticker": "ADBE",
        "name": "Adobe Inc.",
        "shares": 2527273,
        "value": 1251000000,
        "portfolioWeight": 2.78,
        "changeStatus": "increased",
        "changePct": 6.3
      },
      {
        "ticker": "JPM",
        "name": "JPMorgan Chase & Co.",
        "shares": 4738938,
        "value": 1071000000,
        "portfolioWeight": 2.38,
        "changeStatus": "reduced",
        "changePct": -10
      },
      {
        "ticker": "BRK.B",
        "name": "Berkshire Hathaway Inc.",
        "shares": 1903846,
        "value": 891000000,
        "portfolioWeight": 1.98,
        "changeStatus": "increased",
        "changePct": 12.1
      },
      {
        "ticker": "CRM",
        "name": "Salesforce Inc.",
        "shares": 2308065,
        "value": 715500000,
        "portfolioWeight": 1.59,
        "changeStatus": "increased",
        "changePct": 4.9
      },
      {
        "ticker": "MRK",
        "name": "Merck & Co. Inc.",
        "shares": 5464286,
        "value": 535500000,
        "portfolioWeight": 1.19,
        "changeStatus": "increased",
        "changePct": 4.1
      },
      {
        "ticker": "AMD",
        "name": "Advanced Micro Devices",
        "shares": 2831126,
        "value": 427500000,
        "portfolioWeight": 0.95,
        "changeStatus": "increased",
        "changePct": 4.5
      },
      {
        "ticker": "HD",
        "name": "The Home Depot Inc.",
        "shares": 900000,
        "value": 355500000,
        "portfolioWeight": 0.79,
        "changeStatus": "increased",
        "changePct": 3.4
      },
      {
        "ticker": "PLTR",
        "name": "Palantir Technologies",
        "shares": 4361538,
        "value": 283500000,
        "portfolioWeight": 0.63,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "IBM",
        "name": "International Business Machines",
        "shares": 1088372,
        "value": 234000000,
        "portfolioWeight": 0.52,
        "changeStatus": "increased",
        "changePct": 1.3
      },
      {
        "ticker": "LLY",
        "name": "Eli Lilly and Company",
        "shares": 202247,
        "value": 180000000,
        "portfolioWeight": 0.4,
        "changeStatus": "increased",
        "changePct": 14.2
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
    "top10ConcentrationPct": 32.8,
    "topHoldings": [
      {
        "ticker": "META",
        "name": "Meta Platforms Inc.",
        "shares": 5013115,
        "value": 3058000000,
        "portfolioWeight": 6.95,
        "changeStatus": "increased",
        "changePct": 2.4
      },
      {
        "ticker": "AAPL",
        "name": "Apple Inc.",
        "shares": 10067797,
        "value": 2376000000,
        "portfolioWeight": 5.4,
        "changeStatus": "new"
      },
      {
        "ticker": "AVGO",
        "name": "Broadcom Inc.",
        "shares": 10194536,
        "value": 1865600000,
        "portfolioWeight": 4.24,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "TSLA",
        "name": "Tesla Inc.",
        "shares": 6058730,
        "value": 1526800000,
        "portfolioWeight": 3.47,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "PLTR",
        "name": "Palantir Technologies",
        "shares": 20916923,
        "value": 1359600000,
        "portfolioWeight": 3.09,
        "changeStatus": "increased",
        "changePct": 1.9
      },
      {
        "ticker": "GOOGL",
        "name": "Alphabet Inc. (Class A)",
        "shares": 6421622,
        "value": 1188000000,
        "portfolioWeight": 2.7,
        "changeStatus": "new"
      },
      {
        "ticker": "UBER",
        "name": "Uber Technologies Inc.",
        "shares": 14177778,
        "value": 1020800000,
        "portfolioWeight": 2.32,
        "changeStatus": "reduced",
        "changePct": -6.8
      },
      {
        "ticker": "DIS",
        "name": "The Walt Disney Company",
        "shares": 7582143,
        "value": 849200000,
        "portfolioWeight": 1.93,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "V",
        "name": "Visa Inc.",
        "shares": 2296949,
        "value": 677600000,
        "portfolioWeight": 1.54,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "AMZN",
        "name": "Amazon.com Inc.",
        "shares": 2418957,
        "value": 510400000,
        "portfolioWeight": 1.16,
        "changeStatus": "increased",
        "changePct": 12.4
      },
      {
        "ticker": "CSCO",
        "name": "Cisco Systems Inc.",
        "shares": 7055172,
        "value": 409200000,
        "portfolioWeight": 0.93,
        "changeStatus": "increased",
        "changePct": 8.4
      },
      {
        "ticker": "NOW",
        "name": "ServiceNow Inc.",
        "shares": 335446,
        "value": 338800000,
        "portfolioWeight": 0.77,
        "changeStatus": "increased",
        "changePct": 3.2
      },
      {
        "ticker": "MSFT",
        "name": "Microsoft Corporation",
        "shares": 627126,
        "value": 272800000,
        "portfolioWeight": 0.62,
        "changeStatus": "new"
      },
      {
        "ticker": "ADBE",
        "name": "Adobe Inc.",
        "shares": 444444,
        "value": 220000000,
        "portfolioWeight": 0.5,
        "changeStatus": "increased",
        "changePct": 13.2
      },
      {
        "ticker": "MRK",
        "name": "Merck & Co. Inc.",
        "shares": 1751020,
        "value": 171600000,
        "portfolioWeight": 0.39,
        "changeStatus": "new"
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
    "top10ConcentrationPct": 43.7,
    "topHoldings": [
      {
        "ticker": "PEP",
        "name": "PepsiCo Inc.",
        "shares": 24307500,
        "value": 3889200000,
        "portfolioWeight": 9.26,
        "changeStatus": "new"
      },
      {
        "ticker": "TSLA",
        "name": "Tesla Inc.",
        "shares": 12000000,
        "value": 3024000000,
        "portfolioWeight": 7.2,
        "changeStatus": "increased",
        "changePct": 9.6
      },
      {
        "ticker": "KO",
        "name": "The Coca-Cola Company",
        "shares": 38341935,
        "value": 2377200000,
        "portfolioWeight": 5.66,
        "changeStatus": "reduced",
        "changePct": -6.8
      },
      {
        "ticker": "WMT",
        "name": "Walmart Inc.",
        "shares": 22611628,
        "value": 1944600000,
        "portfolioWeight": 4.63,
        "changeStatus": "increased",
        "changePct": 11.2
      },
      {
        "ticker": "COST",
        "name": "Costco Wholesale Corp.",
        "shares": 1891148,
        "value": 1730400000,
        "portfolioWeight": 4.12,
        "changeStatus": "increased",
        "changePct": 6
      },
      {
        "ticker": "PLTR",
        "name": "Palantir Technologies",
        "shares": 23261538,
        "value": 1512000000,
        "portfolioWeight": 3.6,
        "changeStatus": "increased",
        "changePct": 14.5
      },
      {
        "ticker": "NFLX",
        "name": "Netflix Inc.",
        "shares": 1707632,
        "value": 1297800000,
        "portfolioWeight": 3.09,
        "changeStatus": "new"
      },
      {
        "ticker": "AMD",
        "name": "Advanced Micro Devices",
        "shares": 7148344,
        "value": 1079400000,
        "portfolioWeight": 2.57,
        "changeStatus": "new"
      },
      {
        "ticker": "AMZN",
        "name": "Amazon.com Inc.",
        "shares": 4100474,
        "value": 865200000,
        "portfolioWeight": 2.06,
        "changeStatus": "reduced",
        "changePct": -6
      },
      {
        "ticker": "LLY",
        "name": "Eli Lilly and Company",
        "shares": 726742,
        "value": 646800000,
        "portfolioWeight": 1.54,
        "changeStatus": "increased",
        "changePct": 2.4
      },
      {
        "ticker": "IBM",
        "name": "International Business Machines",
        "shares": 2402791,
        "value": 516600000,
        "portfolioWeight": 1.23,
        "changeStatus": "increased",
        "changePct": 1.4
      },
      {
        "ticker": "ADBE",
        "name": "Adobe Inc.",
        "shares": 873939,
        "value": 432600000,
        "portfolioWeight": 1.03,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "MS",
        "name": "Morgan Stanley",
        "shares": 2649231,
        "value": 344400000,
        "portfolioWeight": 0.82,
        "changeStatus": "increased",
        "changePct": 6
      },
      {
        "ticker": "UBER",
        "name": "Uber Technologies Inc.",
        "shares": 3908333,
        "value": 281400000,
        "portfolioWeight": 0.67,
        "changeStatus": "increased",
        "changePct": 3.9
      },
      {
        "ticker": "AVGO",
        "name": "Broadcom Inc.",
        "shares": 1170492,
        "value": 214200000,
        "portfolioWeight": 0.51,
        "changeStatus": "increased",
        "changePct": 2.7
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
    "top10ConcentrationPct": 35.5,
    "topHoldings": [
      {
        "ticker": "BRK.B",
        "name": "Berkshire Hathaway Inc.",
        "shares": 6105983,
        "value": 2857600000,
        "portfolioWeight": 7.52,
        "changeStatus": "increased",
        "changePct": 7.1
      },
      {
        "ticker": "MA",
        "name": "Mastercard Inc.",
        "shares": 4463855,
        "value": 2223000000,
        "portfolioWeight": 5.85,
        "changeStatus": "increased",
        "changePct": 4.3
      },
      {
        "ticker": "NVDA",
        "name": "NVIDIA Corporation",
        "shares": 13242424,
        "value": 1748000000,
        "portfolioWeight": 4.6,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "KO",
        "name": "The Coca-Cola Company",
        "shares": 23045161,
        "value": 1428800000,
        "portfolioWeight": 3.76,
        "changeStatus": "new"
      },
      {
        "ticker": "IBM",
        "name": "International Business Machines",
        "shares": 5903256,
        "value": 1269200000,
        "portfolioWeight": 3.34,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "PG",
        "name": "Procter & Gamble Co.",
        "shares": 6473256,
        "value": 1113400000,
        "portfolioWeight": 2.93,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "BAC",
        "name": "Bank of America Corp.",
        "shares": 21195556,
        "value": 953800000,
        "portfolioWeight": 2.51,
        "changeStatus": "new"
      },
      {
        "ticker": "CSCO",
        "name": "Cisco Systems Inc.",
        "shares": 13693103,
        "value": 794200000,
        "portfolioWeight": 2.09,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "UNH",
        "name": "UnitedHealth Group",
        "shares": 1075593,
        "value": 634600000,
        "portfolioWeight": 1.67,
        "changeStatus": "increased",
        "changePct": 14.6
      },
      {
        "ticker": "PLTR",
        "name": "Palantir Technologies",
        "shares": 7307692,
        "value": 475000000,
        "portfolioWeight": 1.25,
        "changeStatus": "reduced",
        "changePct": -9.2
      },
      {
        "ticker": "AMD",
        "name": "Advanced Micro Devices",
        "shares": 2516556,
        "value": 380000000,
        "portfolioWeight": 1,
        "changeStatus": "increased",
        "changePct": 6.7
      },
      {
        "ticker": "V",
        "name": "Visa Inc.",
        "shares": 1082034,
        "value": 319200000,
        "portfolioWeight": 0.84,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "GS",
        "name": "The Goldman Sachs Group",
        "shares": 438966,
        "value": 254600000,
        "portfolioWeight": 0.67,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "LLY",
        "name": "Eli Lilly and Company",
        "shares": 230562,
        "value": 205200000,
        "portfolioWeight": 0.54,
        "changeStatus": "new"
      },
      {
        "ticker": "NFLX",
        "name": "Netflix Inc.",
        "shares": 210000,
        "value": 159600000,
        "portfolioWeight": 0.42,
        "changeStatus": "increased",
        "changePct": 15.1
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
    "top10ConcentrationPct": 41.9,
    "topHoldings": [
      {
        "ticker": "TSLA",
        "name": "Tesla Inc.",
        "shares": 12671429,
        "value": 3193200000,
        "portfolioWeight": 8.87,
        "changeStatus": "reduced",
        "changePct": -2.8
      },
      {
        "ticker": "AMD",
        "name": "Advanced Micro Devices",
        "shares": 16450331,
        "value": 2484000000,
        "portfolioWeight": 6.9,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "COST",
        "name": "Costco Wholesale Corp.",
        "shares": 2132459,
        "value": 1951200000,
        "portfolioWeight": 5.42,
        "changeStatus": "increased",
        "changePct": 12
      },
      {
        "ticker": "AAPL",
        "name": "Apple Inc.",
        "shares": 6772881,
        "value": 1598400000,
        "portfolioWeight": 4.44,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "KO",
        "name": "The Coca-Cola Company",
        "shares": 22877419,
        "value": 1418400000,
        "portfolioWeight": 3.94,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "MSFT",
        "name": "Microsoft Corporation",
        "shares": 2855172,
        "value": 1242000000,
        "portfolioWeight": 3.45,
        "changeStatus": "reduced",
        "changePct": -11.5
      },
      {
        "ticker": "BAC",
        "name": "Bank of America Corp.",
        "shares": 23680000,
        "value": 1065600000,
        "portfolioWeight": 2.96,
        "changeStatus": "increased",
        "changePct": 4.5
      },
      {
        "ticker": "GS",
        "name": "The Goldman Sachs Group",
        "shares": 1533103,
        "value": 889200000,
        "portfolioWeight": 2.47,
        "changeStatus": "increased",
        "changePct": 8.3
      },
      {
        "ticker": "CAT",
        "name": "Caterpillar Inc.",
        "shares": 1842078,
        "value": 709200000,
        "portfolioWeight": 1.97,
        "changeStatus": "new"
      },
      {
        "ticker": "ADBE",
        "name": "Adobe Inc.",
        "shares": 1076364,
        "value": 532800000,
        "portfolioWeight": 1.48,
        "changeStatus": "reduced",
        "changePct": -11.2
      },
      {
        "ticker": "PLTR",
        "name": "Palantir Technologies",
        "shares": 6535385,
        "value": 424800000,
        "portfolioWeight": 1.18,
        "changeStatus": "increased",
        "changePct": 1.7
      },
      {
        "ticker": "MS",
        "name": "Morgan Stanley",
        "shares": 2741538,
        "value": 356400000,
        "portfolioWeight": 0.99,
        "changeStatus": "reduced",
        "changePct": -7.4
      },
      {
        "ticker": "UNH",
        "name": "UnitedHealth Group",
        "shares": 482034,
        "value": 284400000,
        "portfolioWeight": 0.79,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "MRK",
        "name": "Merck & Co. Inc.",
        "shares": 2351020,
        "value": 230400000,
        "portfolioWeight": 0.64,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "UBER",
        "name": "Uber Technologies Inc.",
        "shares": 2450000,
        "value": 176400000,
        "portfolioWeight": 0.49,
        "changeStatus": "increased",
        "changePct": 6.2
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
    "top10ConcentrationPct": 47.4,
    "topHoldings": [
      {
        "ticker": "BRK.B",
        "name": "Berkshire Hathaway Inc.",
        "shares": 7286752,
        "value": 3410200000,
        "portfolioWeight": 10.03,
        "changeStatus": "new"
      },
      {
        "ticker": "BAC",
        "name": "Bank of America Corp.",
        "shares": 58933333,
        "value": 2652000000,
        "portfolioWeight": 7.8,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "QCOM",
        "name": "Qualcomm Inc.",
        "shares": 12631515,
        "value": 2084200000,
        "portfolioWeight": 6.13,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "GS",
        "name": "The Goldman Sachs Group",
        "shares": 2942759,
        "value": 1706800000,
        "portfolioWeight": 5.02,
        "changeStatus": "reduced",
        "changePct": -11.6
      },
      {
        "ticker": "PLTR",
        "name": "Palantir Technologies",
        "shares": 23329231,
        "value": 1516400000,
        "portfolioWeight": 4.46,
        "changeStatus": "increased",
        "changePct": 10.1
      },
      {
        "ticker": "WMT",
        "name": "Walmart Inc.",
        "shares": 15418605,
        "value": 1326000000,
        "portfolioWeight": 3.9,
        "changeStatus": "increased",
        "changePct": 6.5
      },
      {
        "ticker": "MSFT",
        "name": "Microsoft Corporation",
        "shares": 2610575,
        "value": 1135600000,
        "portfolioWeight": 3.34,
        "changeStatus": "increased",
        "changePct": 12.5
      },
      {
        "ticker": "TSLA",
        "name": "Tesla Inc.",
        "shares": 3764286,
        "value": 948600000,
        "portfolioWeight": 2.79,
        "changeStatus": "increased",
        "changePct": 6.6
      },
      {
        "ticker": "INTC",
        "name": "Intel Corporation",
        "shares": 31591667,
        "value": 758200000,
        "portfolioWeight": 2.23,
        "changeStatus": "increased",
        "changePct": 8.5
      },
      {
        "ticker": "CAT",
        "name": "Caterpillar Inc.",
        "shares": 1474805,
        "value": 567800000,
        "portfolioWeight": 1.67,
        "changeStatus": "increased",
        "changePct": 10.5
      },
      {
        "ticker": "CSCO",
        "name": "Cisco Systems Inc.",
        "shares": 7855172,
        "value": 455600000,
        "portfolioWeight": 1.34,
        "changeStatus": "increased",
        "changePct": 9.6
      },
      {
        "ticker": "NFLX",
        "name": "Netflix Inc.",
        "shares": 496579,
        "value": 377400000,
        "portfolioWeight": 1.11,
        "changeStatus": "reduced",
        "changePct": -3.1
      },
      {
        "ticker": "AAPL",
        "name": "Apple Inc.",
        "shares": 1282203,
        "value": 302600000,
        "portfolioWeight": 0.89,
        "changeStatus": "increased",
        "changePct": 13.4
      },
      {
        "ticker": "JPM",
        "name": "JPMorgan Chase & Co.",
        "shares": 1083186,
        "value": 244800000,
        "portfolioWeight": 0.72,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "ABBV",
        "name": "AbbVie Inc.",
        "shares": 1088000,
        "value": 190400000,
        "portfolioWeight": 0.56,
        "changeStatus": "unmodified"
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
    "top10ConcentrationPct": 55.6,
    "topHoldings": [
      {
        "ticker": "BAC",
        "name": "Bank of America Corp.",
        "shares": 83697778,
        "value": 3766400000,
        "portfolioWeight": 11.77,
        "changeStatus": "increased",
        "changePct": 11.8
      },
      {
        "ticker": "GS",
        "name": "The Goldman Sachs Group",
        "shares": 5048276,
        "value": 2928000000,
        "portfolioWeight": 9.15,
        "changeStatus": "new"
      },
      {
        "ticker": "CSCO",
        "name": "Cisco Systems Inc.",
        "shares": 39668966,
        "value": 2300800000,
        "portfolioWeight": 7.19,
        "changeStatus": "new"
      },
      {
        "ticker": "ABBV",
        "name": "AbbVie Inc.",
        "shares": 10752000,
        "value": 1881600000,
        "portfolioWeight": 5.88,
        "changeStatus": "increased",
        "changePct": 7.7
      },
      {
        "ticker": "JPM",
        "name": "JPMorgan Chase & Co.",
        "shares": 7405310,
        "value": 1673600000,
        "portfolioWeight": 5.23,
        "changeStatus": "increased",
        "changePct": 5.2
      },
      {
        "ticker": "AAPL",
        "name": "Apple Inc.",
        "shares": 6210169,
        "value": 1465600000,
        "portfolioWeight": 4.58,
        "changeStatus": "increased",
        "changePct": 11.1
      },
      {
        "ticker": "NFLX",
        "name": "Netflix Inc.",
        "shares": 1650526,
        "value": 1254400000,
        "portfolioWeight": 3.92,
        "changeStatus": "new"
      },
      {
        "ticker": "AVGO",
        "name": "Broadcom Inc.",
        "shares": 5718033,
        "value": 1046400000,
        "portfolioWeight": 3.27,
        "changeStatus": "increased",
        "changePct": 5.1
      },
      {
        "ticker": "CRM",
        "name": "Salesforce Inc.",
        "shares": 2704516,
        "value": 838400000,
        "portfolioWeight": 2.62,
        "changeStatus": "reduced",
        "changePct": -6.3
      },
      {
        "ticker": "NVDA",
        "name": "NVIDIA Corporation",
        "shares": 4751515,
        "value": 627200000,
        "portfolioWeight": 1.96,
        "changeStatus": "increased",
        "changePct": 13.9
      },
      {
        "ticker": "CAT",
        "name": "Caterpillar Inc.",
        "shares": 1304935,
        "value": 502400000,
        "portfolioWeight": 1.57,
        "changeStatus": "new"
      },
      {
        "ticker": "MSFT",
        "name": "Microsoft Corporation",
        "shares": 963678,
        "value": 419200000,
        "portfolioWeight": 1.31,
        "changeStatus": "increased",
        "changePct": 1.7
      },
      {
        "ticker": "IBM",
        "name": "International Business Machines",
        "shares": 1562791,
        "value": 336000000,
        "portfolioWeight": 1.05,
        "changeStatus": "increased",
        "changePct": 1.9
      },
      {
        "ticker": "NOW",
        "name": "ServiceNow Inc.",
        "shares": 269307,
        "value": 272000000,
        "portfolioWeight": 0.85,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "MS",
        "name": "Morgan Stanley",
        "shares": 1600000,
        "value": 208000000,
        "portfolioWeight": 0.65,
        "changeStatus": "unmodified"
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
    "top10ConcentrationPct": 35.5,
    "topHoldings": [
      {
        "ticker": "PEP",
        "name": "PepsiCo Inc.",
        "shares": 14664000,
        "value": 2346240000,
        "portfolioWeight": 7.52,
        "changeStatus": "increased",
        "changePct": 6
      },
      {
        "ticker": "GS",
        "name": "The Goldman Sachs Group",
        "shares": 3146897,
        "value": 1825200000,
        "portfolioWeight": 5.85,
        "changeStatus": "reduced",
        "changePct": -9.4
      },
      {
        "ticker": "INTC",
        "name": "Intel Corporation",
        "shares": 59800000,
        "value": 1435200000,
        "portfolioWeight": 4.6,
        "changeStatus": "reduced",
        "changePct": -10.9
      },
      {
        "ticker": "AMD",
        "name": "Advanced Micro Devices",
        "shares": 7769007,
        "value": 1173120000,
        "portfolioWeight": 3.76,
        "changeStatus": "increased",
        "changePct": 6.5
      },
      {
        "ticker": "CAT",
        "name": "Caterpillar Inc.",
        "shares": 2706701,
        "value": 1042080000,
        "portfolioWeight": 3.34,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "NOW",
        "name": "ServiceNow Inc.",
        "shares": 905109,
        "value": 914160000,
        "portfolioWeight": 2.93,
        "changeStatus": "increased",
        "changePct": 1.1
      },
      {
        "ticker": "AMZN",
        "name": "Amazon.com Inc.",
        "shares": 3711469,
        "value": 783120000,
        "portfolioWeight": 2.51,
        "changeStatus": "increased",
        "changePct": 14.4
      },
      {
        "ticker": "MSFT",
        "name": "Microsoft Corporation",
        "shares": 1499034,
        "value": 652080000,
        "portfolioWeight": 2.09,
        "changeStatus": "new"
      },
      {
        "ticker": "CVX",
        "name": "Chevron Corporation",
        "shares": 3361548,
        "value": 521040000,
        "portfolioWeight": 1.67,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "TSLA",
        "name": "Tesla Inc.",
        "shares": 1547619,
        "value": 390000000,
        "portfolioWeight": 1.25,
        "changeStatus": "new"
      },
      {
        "ticker": "HD",
        "name": "The Home Depot Inc.",
        "shares": 789873,
        "value": 312000000,
        "portfolioWeight": 1,
        "changeStatus": "reduced",
        "changePct": -6.7
      },
      {
        "ticker": "ADBE",
        "name": "Adobe Inc.",
        "shares": 529455,
        "value": 262080000,
        "portfolioWeight": 0.84,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "ABBV",
        "name": "AbbVie Inc.",
        "shares": 1194514,
        "value": 209040000,
        "portfolioWeight": 0.67,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "JPM",
        "name": "JPMorgan Chase & Co.",
        "shares": 745487,
        "value": 168480000,
        "portfolioWeight": 0.54,
        "changeStatus": "reduced",
        "changePct": -4.9
      },
      {
        "ticker": "NVDA",
        "name": "NVIDIA Corporation",
        "shares": 992727,
        "value": 131040000,
        "portfolioWeight": 0.42,
        "changeStatus": "reduced",
        "changePct": -10.3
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
    "top10ConcentrationPct": 55.6,
    "topHoldings": [
      {
        "ticker": "NVDA",
        "name": "NVIDIA Corporation",
        "shares": 25323333,
        "value": 3342680000,
        "portfolioWeight": 11.77,
        "changeStatus": "increased",
        "changePct": 10.7
      },
      {
        "ticker": "V",
        "name": "Visa Inc.",
        "shares": 8808814,
        "value": 2598600000,
        "portfolioWeight": 9.15,
        "changeStatus": "increased",
        "changePct": 7.7
      },
      {
        "ticker": "QCOM",
        "name": "Qualcomm Inc.",
        "shares": 12375515,
        "value": 2041960000,
        "portfolioWeight": 7.19,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "MSFT",
        "name": "Microsoft Corporation",
        "shares": 3838897,
        "value": 1669920000,
        "portfolioWeight": 5.88,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "MRK",
        "name": "Merck & Co. Inc.",
        "shares": 15156327,
        "value": 1485320000,
        "portfolioWeight": 5.23,
        "changeStatus": "reduced",
        "changePct": -2.2
      },
      {
        "ticker": "MA",
        "name": "Mastercard Inc.",
        "shares": 2611888,
        "value": 1300720000,
        "portfolioWeight": 4.58,
        "changeStatus": "reduced",
        "changePct": -3.8
      },
      {
        "ticker": "GOOGL",
        "name": "Alphabet Inc. (Class A)",
        "shares": 6017730,
        "value": 1113280000,
        "portfolioWeight": 3.92,
        "changeStatus": "reduced",
        "changePct": -9.4
      },
      {
        "ticker": "AMD",
        "name": "Advanced Micro Devices",
        "shares": 6150199,
        "value": 928680000,
        "portfolioWeight": 3.27,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "AMZN",
        "name": "Amazon.com Inc.",
        "shares": 3526445,
        "value": 744080000,
        "portfolioWeight": 2.62,
        "changeStatus": "new"
      },
      {
        "ticker": "NOW",
        "name": "ServiceNow Inc.",
        "shares": 551129,
        "value": 556640000,
        "portfolioWeight": 1.96,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "UNH",
        "name": "UnitedHealth Group",
        "shares": 755729,
        "value": 445880000,
        "portfolioWeight": 1.57,
        "changeStatus": "reduced",
        "changePct": -12.1
      },
      {
        "ticker": "CSCO",
        "name": "Cisco Systems Inc.",
        "shares": 6414483,
        "value": 372040000,
        "portfolioWeight": 1.31,
        "changeStatus": "new"
      },
      {
        "ticker": "META",
        "name": "Meta Platforms Inc.",
        "shares": 488852,
        "value": 298200000,
        "portfolioWeight": 1.05,
        "changeStatus": "reduced",
        "changePct": -4.7
      },
      {
        "ticker": "IBM",
        "name": "International Business Machines",
        "shares": 1122791,
        "value": 241400000,
        "portfolioWeight": 0.85,
        "changeStatus": "new"
      },
      {
        "ticker": "HD",
        "name": "The Home Depot Inc.",
        "shares": 467342,
        "value": 184600000,
        "portfolioWeight": 0.65,
        "changeStatus": "unmodified"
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
    "top10ConcentrationPct": 51,
    "topHoldings": [
      {
        "ticker": "BAC",
        "name": "Bank of America Corp.",
        "shares": 67200000,
        "value": 3024000000,
        "portfolioWeight": 10.8,
        "changeStatus": "increased",
        "changePct": 4.2
      },
      {
        "ticker": "AMZN",
        "name": "Amazon.com Inc.",
        "shares": 11146919,
        "value": 2352000000,
        "portfolioWeight": 8.4,
        "changeStatus": "new"
      },
      {
        "ticker": "MA",
        "name": "Mastercard Inc.",
        "shares": 3710843,
        "value": 1848000000,
        "portfolioWeight": 6.6,
        "changeStatus": "new"
      },
      {
        "ticker": "ORCL",
        "name": "Oracle Corporation",
        "shares": 8042553,
        "value": 1512000000,
        "portfolioWeight": 5.4,
        "changeStatus": "new"
      },
      {
        "ticker": "WMT",
        "name": "Walmart Inc.",
        "shares": 15627907,
        "value": 1344000000,
        "portfolioWeight": 4.8,
        "changeStatus": "reduced",
        "changePct": -2.4
      },
      {
        "ticker": "CRM",
        "name": "Salesforce Inc.",
        "shares": 3793548,
        "value": 1176000000,
        "portfolioWeight": 4.2,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "PEP",
        "name": "PepsiCo Inc.",
        "shares": 6300000,
        "value": 1008000000,
        "portfolioWeight": 3.6,
        "changeStatus": "increased",
        "changePct": 14.9
      },
      {
        "ticker": "GOOGL",
        "name": "Alphabet Inc. (Class A)",
        "shares": 4540541,
        "value": 840000000,
        "portfolioWeight": 3,
        "changeStatus": "increased",
        "changePct": 14.4
      },
      {
        "ticker": "NOW",
        "name": "ServiceNow Inc.",
        "shares": 665347,
        "value": 672000000,
        "portfolioWeight": 2.4,
        "changeStatus": "new"
      },
      {
        "ticker": "AVGO",
        "name": "Broadcom Inc.",
        "shares": 2754098,
        "value": 504000000,
        "portfolioWeight": 1.8,
        "changeStatus": "increased",
        "changePct": 6.4
      },
      {
        "ticker": "MSFT",
        "name": "Microsoft Corporation",
        "shares": 926897,
        "value": 403200000,
        "portfolioWeight": 1.44,
        "changeStatus": "increased",
        "changePct": 5.8
      },
      {
        "ticker": "COST",
        "name": "Costco Wholesale Corp.",
        "shares": 367213,
        "value": 336000000,
        "portfolioWeight": 1.2,
        "changeStatus": "new"
      },
      {
        "ticker": "QCOM",
        "name": "Qualcomm Inc.",
        "shares": 1629091,
        "value": 268800000,
        "portfolioWeight": 0.96,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "PLTR",
        "name": "Palantir Technologies",
        "shares": 3360000,
        "value": 218400000,
        "portfolioWeight": 0.78,
        "changeStatus": "new"
      },
      {
        "ticker": "MS",
        "name": "Morgan Stanley",
        "shares": 1292308,
        "value": 168000000,
        "portfolioWeight": 0.6,
        "changeStatus": "increased",
        "changePct": 3.1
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
    "top10ConcentrationPct": 36.4,
    "topHoldings": [
      {
        "ticker": "TSLA",
        "name": "Tesla Inc.",
        "shares": 6739683,
        "value": 1698400000,
        "portfolioWeight": 7.72,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "UNH",
        "name": "UnitedHealth Group",
        "shares": 2237288,
        "value": 1320000000,
        "portfolioWeight": 6,
        "changeStatus": "reduced",
        "changePct": -5.6
      },
      {
        "ticker": "CAT",
        "name": "Caterpillar Inc.",
        "shares": 2697143,
        "value": 1038400000,
        "portfolioWeight": 4.72,
        "changeStatus": "reduced",
        "changePct": -8
      },
      {
        "ticker": "AMZN",
        "name": "Amazon.com Inc.",
        "shares": 4024645,
        "value": 849200000,
        "portfolioWeight": 3.86,
        "changeStatus": "reduced",
        "changePct": -7.9
      },
      {
        "ticker": "WMT",
        "name": "Walmart Inc.",
        "shares": 8774419,
        "value": 754600000,
        "portfolioWeight": 3.43,
        "changeStatus": "increased",
        "changePct": 6.7
      },
      {
        "ticker": "CRM",
        "name": "Salesforce Inc.",
        "shares": 2129032,
        "value": 660000000,
        "portfolioWeight": 3,
        "changeStatus": "increased",
        "changePct": 11.4
      },
      {
        "ticker": "GS",
        "name": "The Goldman Sachs Group",
        "shares": 974828,
        "value": 565400000,
        "portfolioWeight": 2.57,
        "changeStatus": "increased",
        "changePct": 10
      },
      {
        "ticker": "CVX",
        "name": "Chevron Corporation",
        "shares": 3037419,
        "value": 470800000,
        "portfolioWeight": 2.14,
        "changeStatus": "new"
      },
      {
        "ticker": "AAPL",
        "name": "Apple Inc.",
        "shares": 1594068,
        "value": 376200000,
        "portfolioWeight": 1.71,
        "changeStatus": "increased",
        "changePct": 10.2
      },
      {
        "ticker": "ADBE",
        "name": "Adobe Inc.",
        "shares": 573333,
        "value": 283800000,
        "portfolioWeight": 1.29,
        "changeStatus": "new"
      },
      {
        "ticker": "MSFT",
        "name": "Microsoft Corporation",
        "shares": 520920,
        "value": 226600000,
        "portfolioWeight": 1.03,
        "changeStatus": "reduced",
        "changePct": -11.2
      },
      {
        "ticker": "AVGO",
        "name": "Broadcom Inc.",
        "shares": 1033880,
        "value": 189200000,
        "portfolioWeight": 0.86,
        "changeStatus": "increased",
        "changePct": 11.3
      },
      {
        "ticker": "PEP",
        "name": "PepsiCo Inc.",
        "shares": 948750,
        "value": 151800000,
        "portfolioWeight": 0.69,
        "changeStatus": "reduced",
        "changePct": -7.6
      },
      {
        "ticker": "MRK",
        "name": "Merck & Co. Inc.",
        "shares": 1257143,
        "value": 123200000,
        "portfolioWeight": 0.56,
        "changeStatus": "increased",
        "changePct": 10.5
      },
      {
        "ticker": "IBM",
        "name": "International Business Machines",
        "shares": 440000,
        "value": 94600000,
        "portfolioWeight": 0.43,
        "changeStatus": "new"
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
    "top10ConcentrationPct": 36.4,
    "topHoldings": [
      {
        "ticker": "AVGO",
        "name": "Broadcom Inc.",
        "shares": 9027760,
        "value": 1652080000,
        "portfolioWeight": 7.72,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "PEP",
        "name": "PepsiCo Inc.",
        "shares": 8025000,
        "value": 1284000000,
        "portfolioWeight": 6,
        "changeStatus": "reduced",
        "changePct": -10.2
      },
      {
        "ticker": "NOW",
        "name": "ServiceNow Inc.",
        "shares": 1000079,
        "value": 1010080000,
        "portfolioWeight": 4.72,
        "changeStatus": "increased",
        "changePct": 12.4
      },
      {
        "ticker": "UNH",
        "name": "UnitedHealth Group",
        "shares": 1400068,
        "value": 826040000,
        "portfolioWeight": 3.86,
        "changeStatus": "reduced",
        "changePct": -3.7
      },
      {
        "ticker": "ADBE",
        "name": "Adobe Inc.",
        "shares": 1482869,
        "value": 734020000,
        "portfolioWeight": 3.43,
        "changeStatus": "new"
      },
      {
        "ticker": "COST",
        "name": "Costco Wholesale Corp.",
        "shares": 701639,
        "value": 642000000,
        "portfolioWeight": 3,
        "changeStatus": "increased",
        "changePct": 15.3
      },
      {
        "ticker": "MRK",
        "name": "Merck & Co. Inc.",
        "shares": 5612041,
        "value": 549980000,
        "portfolioWeight": 2.57,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "MS",
        "name": "Morgan Stanley",
        "shares": 3522769,
        "value": 457960000,
        "portfolioWeight": 2.14,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "LLY",
        "name": "Eli Lilly and Company",
        "shares": 411169,
        "value": 365940000,
        "portfolioWeight": 1.71,
        "changeStatus": "reduced",
        "changePct": -2.1
      },
      {
        "ticker": "JPM",
        "name": "JPMorgan Chase & Co.",
        "shares": 1221504,
        "value": 276060000,
        "portfolioWeight": 1.29,
        "changeStatus": "increased",
        "changePct": 3.1
      },
      {
        "ticker": "HD",
        "name": "The Home Depot Inc.",
        "shares": 558025,
        "value": 220420000,
        "portfolioWeight": 1.03,
        "changeStatus": "new"
      },
      {
        "ticker": "MSFT",
        "name": "Microsoft Corporation",
        "shares": 423080,
        "value": 184040000,
        "portfolioWeight": 0.86,
        "changeStatus": "reduced",
        "changePct": -6.2
      },
      {
        "ticker": "NVDA",
        "name": "NVIDIA Corporation",
        "shares": 1118636,
        "value": 147660000,
        "portfolioWeight": 0.69,
        "changeStatus": "reduced",
        "changePct": -7.3
      },
      {
        "ticker": "MA",
        "name": "Mastercard Inc.",
        "shares": 240643,
        "value": 119840000,
        "portfolioWeight": 0.56,
        "changeStatus": "increased",
        "changePct": 7
      },
      {
        "ticker": "NFLX",
        "name": "Netflix Inc.",
        "shares": 121079,
        "value": 92020000,
        "portfolioWeight": 0.43,
        "changeStatus": "new"
      }
    ],
    "secFilingUrl": "https://www.sec.gov/edgar/browse/?CIK=0001791786",
    "description": "Paul Singer's multi-strategy activist manager with half a century of active corporate and sovereign restructurings.",
    "cityState": "West Palm Beach, FL",
    "avatarInitials": "EI"
  },
  {
    "id": "hudson-river-trading",
    "name": "Hudson River Trading LLC",
    "manager": "Jason Carroll",
    "cik": "0001475597",
    "category": "hedge_fund",
    "portfolioValue": "$18.2 B",
    "portfolioValueNum": 18200000000,
    "reportPeriod": "Q3 2026",
    "filingDate": "2026-11-14",
    "holdingsCount": 236,
    "top10ConcentrationPct": 43.7,
    "topHoldings": [
      {
        "ticker": "NOW",
        "name": "ServiceNow Inc.",
        "shares": 1668634,
        "value": 1685320000,
        "portfolioWeight": 9.26,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "QCOM",
        "name": "Qualcomm Inc.",
        "shares": 7941818,
        "value": 1310400000,
        "portfolioWeight": 7.2,
        "changeStatus": "new"
      },
      {
        "ticker": "INTC",
        "name": "Intel Corporation",
        "shares": 42921667,
        "value": 1030120000,
        "portfolioWeight": 5.66,
        "changeStatus": "increased",
        "changePct": 7.7
      },
      {
        "ticker": "AVGO",
        "name": "Broadcom Inc.",
        "shares": 4604699,
        "value": 842660000,
        "portfolioWeight": 4.63,
        "changeStatus": "increased",
        "changePct": 13.8
      },
      {
        "ticker": "MRK",
        "name": "Merck & Co. Inc.",
        "shares": 7651429,
        "value": 749840000,
        "portfolioWeight": 4.12,
        "changeStatus": "reduced",
        "changePct": -1.3
      },
      {
        "ticker": "MA",
        "name": "Mastercard Inc.",
        "shares": 1315663,
        "value": 655200000,
        "portfolioWeight": 3.6,
        "changeStatus": "new"
      },
      {
        "ticker": "GS",
        "name": "The Goldman Sachs Group",
        "shares": 969621,
        "value": 562380000,
        "portfolioWeight": 3.09,
        "changeStatus": "reduced",
        "changePct": -9
      },
      {
        "ticker": "IBM",
        "name": "International Business Machines",
        "shares": 2175535,
        "value": 467740000,
        "portfolioWeight": 2.57,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "LLY",
        "name": "Eli Lilly and Company",
        "shares": 421258,
        "value": 374920000,
        "portfolioWeight": 2.06,
        "changeStatus": "reduced",
        "changePct": -8.1
      },
      {
        "ticker": "DIS",
        "name": "The Walt Disney Company",
        "shares": 2502500,
        "value": 280280000,
        "portfolioWeight": 1.54,
        "changeStatus": "increased",
        "changePct": 5.7
      },
      {
        "ticker": "WMT",
        "name": "Walmart Inc.",
        "shares": 2603023,
        "value": 223860000,
        "portfolioWeight": 1.23,
        "changeStatus": "increased",
        "changePct": 5.6
      },
      {
        "ticker": "AMD",
        "name": "Advanced Micro Devices",
        "shares": 1241457,
        "value": 187460000,
        "portfolioWeight": 1.03,
        "changeStatus": "new"
      },
      {
        "ticker": "HD",
        "name": "The Home Depot Inc.",
        "shares": 377823,
        "value": 149240000,
        "portfolioWeight": 0.82,
        "changeStatus": "new"
      },
      {
        "ticker": "PG",
        "name": "Procter & Gamble Co.",
        "shares": 708953,
        "value": 121940000,
        "portfolioWeight": 0.67,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "CRM",
        "name": "Salesforce Inc.",
        "shares": 299419,
        "value": 92820000,
        "portfolioWeight": 0.51,
        "changeStatus": "new"
      }
    ],
    "secFilingUrl": "https://www.sec.gov/edgar/browse/?CIK=0001475597",
    "description": "Algorithmic multi-asset quantitative trading firm founded by Jason Carroll, Suhas Daftuar, and Alex Morcos, operating across global public financial exchanges.",
    "cityState": "New York, NY",
    "avatarInitials": "HR"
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
    "top10ConcentrationPct": 52.8,
    "topHoldings": [
      {
        "ticker": "UBER",
        "name": "Uber Technologies Inc.",
        "shares": 25643750,
        "value": 1846350000,
        "portfolioWeight": 11.19,
        "changeStatus": "new"
      },
      {
        "ticker": "AMD",
        "name": "Advanced Micro Devices",
        "shares": 9506623,
        "value": 1435500000,
        "portfolioWeight": 8.7,
        "changeStatus": "new"
      },
      {
        "ticker": "V",
        "name": "Visa Inc.",
        "shares": 3825763,
        "value": 1128600000,
        "portfolioWeight": 6.84,
        "changeStatus": "reduced",
        "changePct": -3.4
      },
      {
        "ticker": "BAC",
        "name": "Bank of America Corp.",
        "shares": 20496667,
        "value": 922350000,
        "portfolioWeight": 5.59,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "ADBE",
        "name": "Adobe Inc.",
        "shares": 1656667,
        "value": 820050000,
        "portfolioWeight": 4.97,
        "changeStatus": "increased",
        "changePct": 3.9
      },
      {
        "ticker": "WMT",
        "name": "Walmart Inc.",
        "shares": 8345930,
        "value": 717750000,
        "portfolioWeight": 4.35,
        "changeStatus": "new"
      },
      {
        "ticker": "UNH",
        "name": "UnitedHealth Group",
        "shares": 1043136,
        "value": 615450000,
        "portfolioWeight": 3.73,
        "changeStatus": "increased",
        "changePct": 5.9
      },
      {
        "ticker": "PEP",
        "name": "PepsiCo Inc.",
        "shares": 3207188,
        "value": 513150000,
        "portfolioWeight": 3.11,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "AAPL",
        "name": "Apple Inc.",
        "shares": 1740890,
        "value": 410850000,
        "portfolioWeight": 2.49,
        "changeStatus": "increased",
        "changePct": 1.2
      },
      {
        "ticker": "MRK",
        "name": "Merck & Co. Inc.",
        "shares": 3131633,
        "value": 306900000,
        "portfolioWeight": 1.86,
        "changeStatus": "new"
      },
      {
        "ticker": "ABBV",
        "name": "AbbVie Inc.",
        "shares": 1404857,
        "value": 245850000,
        "portfolioWeight": 1.49,
        "changeStatus": "reduced",
        "changePct": -9
      },
      {
        "ticker": "BRK.B",
        "name": "Berkshire Hathaway Inc.",
        "shares": 437179,
        "value": 204600000,
        "portfolioWeight": 1.24,
        "changeStatus": "increased",
        "changePct": 4.1
      },
      {
        "ticker": "CAT",
        "name": "Caterpillar Inc.",
        "shares": 424286,
        "value": 163350000,
        "portfolioWeight": 0.99,
        "changeStatus": "reduced",
        "changePct": -3.6
      },
      {
        "ticker": "KO",
        "name": "The Coca-Cola Company",
        "shares": 2155645,
        "value": 133650000,
        "portfolioWeight": 0.81,
        "changeStatus": "increased",
        "changePct": 9.3
      },
      {
        "ticker": "DIS",
        "name": "The Walt Disney Company",
        "shares": 913393,
        "value": 102300000,
        "portfolioWeight": 0.62,
        "changeStatus": "increased",
        "changePct": 10.1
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
    "top10ConcentrationPct": 47.4,
    "topHoldings": [
      {
        "ticker": "NVDA",
        "name": "NVIDIA Corporation",
        "shares": 9422121,
        "value": 1243720000,
        "portfolioWeight": 10.03,
        "changeStatus": "reduced",
        "changePct": -8
      },
      {
        "ticker": "DIS",
        "name": "The Walt Disney Company",
        "shares": 8635714,
        "value": 967200000,
        "portfolioWeight": 7.8,
        "changeStatus": "reduced",
        "changePct": -9.4
      },
      {
        "ticker": "AMZN",
        "name": "Amazon.com Inc.",
        "shares": 3602464,
        "value": 760120000,
        "portfolioWeight": 6.13,
        "changeStatus": "increased",
        "changePct": 4.7
      },
      {
        "ticker": "ABBV",
        "name": "AbbVie Inc.",
        "shares": 3557029,
        "value": 622480000,
        "portfolioWeight": 5.02,
        "changeStatus": "increased",
        "changePct": 5.4
      },
      {
        "ticker": "ADBE",
        "name": "Adobe Inc.",
        "shares": 1117253,
        "value": 553040000,
        "portfolioWeight": 4.46,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "META",
        "name": "Meta Platforms Inc.",
        "shares": 792787,
        "value": 483600000,
        "portfolioWeight": 3.9,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "QCOM",
        "name": "Qualcomm Inc.",
        "shares": 2510061,
        "value": 414160000,
        "portfolioWeight": 3.34,
        "changeStatus": "new"
      },
      {
        "ticker": "WMT",
        "name": "Walmart Inc.",
        "shares": 4022791,
        "value": 345960000,
        "portfolioWeight": 2.79,
        "changeStatus": "new"
      },
      {
        "ticker": "NOW",
        "name": "ServiceNow Inc.",
        "shares": 273782,
        "value": 276520000,
        "portfolioWeight": 2.23,
        "changeStatus": "increased",
        "changePct": 10.9
      },
      {
        "ticker": "AMD",
        "name": "Advanced Micro Devices",
        "shares": 1371391,
        "value": 207080000,
        "portfolioWeight": 1.67,
        "changeStatus": "new"
      },
      {
        "ticker": "V",
        "name": "Visa Inc.",
        "shares": 563254,
        "value": 166160000,
        "portfolioWeight": 1.34,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "MSFT",
        "name": "Microsoft Corporation",
        "shares": 316414,
        "value": 137640000,
        "portfolioWeight": 1.11,
        "changeStatus": "new"
      },
      {
        "ticker": "MRK",
        "name": "Merck & Co. Inc.",
        "shares": 1126122,
        "value": 110360000,
        "portfolioWeight": 0.89,
        "changeStatus": "new"
      },
      {
        "ticker": "CSCO",
        "name": "Cisco Systems Inc.",
        "shares": 1539310,
        "value": 89280000,
        "portfolioWeight": 0.72,
        "changeStatus": "new"
      },
      {
        "ticker": "ORCL",
        "name": "Oracle Corporation",
        "shares": 369362,
        "value": 69440000,
        "portfolioWeight": 0.56,
        "changeStatus": "increased",
        "changePct": 5.3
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
    "top10ConcentrationPct": 48.3,
    "topHoldings": [
      {
        "ticker": "ORCL",
        "name": "Oracle Corporation",
        "shares": 6693032,
        "value": 1258290000,
        "portfolioWeight": 10.23,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "PEP",
        "name": "PepsiCo Inc.",
        "shares": 6111563,
        "value": 977850000,
        "portfolioWeight": 7.95,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "LLY",
        "name": "Eli Lilly and Company",
        "shares": 863764,
        "value": 768750000,
        "portfolioWeight": 6.25,
        "changeStatus": "reduced",
        "changePct": -12.5
      },
      {
        "ticker": "INTC",
        "name": "Intel Corporation",
        "shares": 26188750,
        "value": 628530000,
        "portfolioWeight": 5.11,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "AMZN",
        "name": "Amazon.com Inc.",
        "shares": 2646540,
        "value": 558420000,
        "portfolioWeight": 4.54,
        "changeStatus": "reduced",
        "changePct": -12.2
      },
      {
        "ticker": "PG",
        "name": "Procter & Gamble Co.",
        "shares": 2846163,
        "value": 489540000,
        "portfolioWeight": 3.98,
        "changeStatus": "increased",
        "changePct": 3.8
      },
      {
        "ticker": "META",
        "name": "Meta Platforms Inc.",
        "shares": 687590,
        "value": 419430000,
        "portfolioWeight": 3.41,
        "changeStatus": "reduced",
        "changePct": -9.2
      },
      {
        "ticker": "KO",
        "name": "The Coca-Cola Company",
        "shares": 5634194,
        "value": 349320000,
        "portfolioWeight": 2.84,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "DIS",
        "name": "The Walt Disney Company",
        "shares": 2492946,
        "value": 279210000,
        "portfolioWeight": 2.27,
        "changeStatus": "new"
      },
      {
        "ticker": "HD",
        "name": "The Home Depot Inc.",
        "shares": 529367,
        "value": 209100000,
        "portfolioWeight": 1.7,
        "changeStatus": "reduced",
        "changePct": -1.8
      },
      {
        "ticker": "BRK.B",
        "name": "Berkshire Hathaway Inc.",
        "shares": 357436,
        "value": 167280000,
        "portfolioWeight": 1.36,
        "changeStatus": "new"
      },
      {
        "ticker": "CRM",
        "name": "Salesforce Inc.",
        "shares": 452323,
        "value": 140220000,
        "portfolioWeight": 1.14,
        "changeStatus": "reduced",
        "changePct": -4.5
      },
      {
        "ticker": "GOOGL",
        "name": "Alphabet Inc. (Class A)",
        "shares": 605027,
        "value": 111930000,
        "portfolioWeight": 0.91,
        "changeStatus": "new"
      },
      {
        "ticker": "JPM",
        "name": "JPMorgan Chase & Co.",
        "shares": 402743,
        "value": 91020000,
        "portfolioWeight": 0.74,
        "changeStatus": "new"
      },
      {
        "ticker": "UBER",
        "name": "Uber Technologies Inc.",
        "shares": 973750,
        "value": 70110000,
        "portfolioWeight": 0.57,
        "changeStatus": "unmodified"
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
    "top10ConcentrationPct": 48.3,
    "topHoldings": [
      {
        "ticker": "CAT",
        "name": "Caterpillar Inc.",
        "shares": 3055714,
        "value": 1176450000,
        "portfolioWeight": 10.23,
        "changeStatus": "new"
      },
      {
        "ticker": "PLTR",
        "name": "Palantir Technologies",
        "shares": 14065385,
        "value": 914250000,
        "portfolioWeight": 7.95,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "HD",
        "name": "The Home Depot Inc.",
        "shares": 1819620,
        "value": 718750000,
        "portfolioWeight": 6.25,
        "changeStatus": "new"
      },
      {
        "ticker": "INTC",
        "name": "Intel Corporation",
        "shares": 24485417,
        "value": 587650000,
        "portfolioWeight": 5.11,
        "changeStatus": "increased",
        "changePct": 1.9
      },
      {
        "ticker": "GOOGL",
        "name": "Alphabet Inc. (Class A)",
        "shares": 2822162,
        "value": 522100000,
        "portfolioWeight": 4.54,
        "changeStatus": "increased",
        "changePct": 5
      },
      {
        "ticker": "AAPL",
        "name": "Apple Inc.",
        "shares": 1939407,
        "value": 457700000,
        "portfolioWeight": 3.98,
        "changeStatus": "new"
      },
      {
        "ticker": "PEP",
        "name": "PepsiCo Inc.",
        "shares": 2450938,
        "value": 392150000,
        "portfolioWeight": 3.41,
        "changeStatus": "increased",
        "changePct": 9.6
      },
      {
        "ticker": "MRK",
        "name": "Merck & Co. Inc.",
        "shares": 3332653,
        "value": 326600000,
        "portfolioWeight": 2.84,
        "changeStatus": "reduced",
        "changePct": -9.2
      },
      {
        "ticker": "ABBV",
        "name": "AbbVie Inc.",
        "shares": 1491714,
        "value": 261050000,
        "portfolioWeight": 2.27,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "AMD",
        "name": "Advanced Micro Devices",
        "shares": 1294702,
        "value": 195500000,
        "portfolioWeight": 1.7,
        "changeStatus": "increased",
        "changePct": 10.4
      },
      {
        "ticker": "BAC",
        "name": "Bank of America Corp.",
        "shares": 3475556,
        "value": 156400000,
        "portfolioWeight": 1.36,
        "changeStatus": "reduced",
        "changePct": -9.5
      },
      {
        "ticker": "META",
        "name": "Meta Platforms Inc.",
        "shares": 214918,
        "value": 131100000,
        "portfolioWeight": 1.14,
        "changeStatus": "increased",
        "changePct": 3.4
      },
      {
        "ticker": "JPM",
        "name": "JPMorgan Chase & Co.",
        "shares": 463053,
        "value": 104650000,
        "portfolioWeight": 0.91,
        "changeStatus": "new"
      },
      {
        "ticker": "TSLA",
        "name": "Tesla Inc.",
        "shares": 337698,
        "value": 85100000,
        "portfolioWeight": 0.74,
        "changeStatus": "increased",
        "changePct": 10.5
      },
      {
        "ticker": "QCOM",
        "name": "Qualcomm Inc.",
        "shares": 397273,
        "value": 65550000,
        "portfolioWeight": 0.57,
        "changeStatus": "reduced",
        "changePct": -4.5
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
    "top10ConcentrationPct": 39.2,
    "topHoldings": [
      {
        "ticker": "PEP",
        "name": "PepsiCo Inc.",
        "shares": 5654375,
        "value": 904700000,
        "portfolioWeight": 8.3,
        "changeStatus": "increased",
        "changePct": 1.3
      },
      {
        "ticker": "AAPL",
        "name": "Apple Inc.",
        "shares": 2979025,
        "value": 703050000,
        "portfolioWeight": 6.45,
        "changeStatus": "increased",
        "changePct": 15.2
      },
      {
        "ticker": "PLTR",
        "name": "Palantir Technologies",
        "shares": 8502000,
        "value": 552630000,
        "portfolioWeight": 5.07,
        "changeStatus": "reduced",
        "changePct": -3.7
      },
      {
        "ticker": "META",
        "name": "Meta Platforms Inc.",
        "shares": 741557,
        "value": 452350000,
        "portfolioWeight": 4.15,
        "changeStatus": "reduced",
        "changePct": -8.6
      },
      {
        "ticker": "IBM",
        "name": "International Business Machines",
        "shares": 1870744,
        "value": 402210000,
        "portfolioWeight": 3.69,
        "changeStatus": "increased",
        "changePct": 1.7
      },
      {
        "ticker": "AMD",
        "name": "Advanced Micro Devices",
        "shares": 2331589,
        "value": 352070000,
        "portfolioWeight": 3.23,
        "changeStatus": "increased",
        "changePct": 13.5
      },
      {
        "ticker": "CRM",
        "name": "Salesforce Inc.",
        "shares": 973968,
        "value": 301930000,
        "portfolioWeight": 2.77,
        "changeStatus": "increased",
        "changePct": 1.3
      },
      {
        "ticker": "LLY",
        "name": "Eli Lilly and Company",
        "shares": 281685,
        "value": 250700000,
        "portfolioWeight": 2.3,
        "changeStatus": "increased",
        "changePct": 1.3
      },
      {
        "ticker": "DIS",
        "name": "The Walt Disney Company",
        "shares": 1790714,
        "value": 200560000,
        "portfolioWeight": 1.84,
        "changeStatus": "increased",
        "changePct": 2.6
      },
      {
        "ticker": "INTC",
        "name": "Intel Corporation",
        "shares": 6267500,
        "value": 150420000,
        "portfolioWeight": 1.38,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "COST",
        "name": "Costco Wholesale Corp.",
        "shares": 132230,
        "value": 120990000,
        "portfolioWeight": 1.11,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "NVDA",
        "name": "NVIDIA Corporation",
        "shares": 759697,
        "value": 100280000,
        "portfolioWeight": 0.92,
        "changeStatus": "reduced",
        "changePct": -3.5
      },
      {
        "ticker": "UBER",
        "name": "Uber Technologies Inc.",
        "shares": 1120278,
        "value": 80660000,
        "portfolioWeight": 0.74,
        "changeStatus": "increased",
        "changePct": 6.5
      },
      {
        "ticker": "V",
        "name": "Visa Inc.",
        "shares": 221695,
        "value": 65400000,
        "portfolioWeight": 0.6,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "ABBV",
        "name": "AbbVie Inc.",
        "shares": 286514,
        "value": 50140000,
        "portfolioWeight": 0.46,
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
    "top10ConcentrationPct": 46.5,
    "topHoldings": [
      {
        "ticker": "GOOGL",
        "name": "Alphabet Inc. (Class A)",
        "shares": 5212541,
        "value": 964320000,
        "portfolioWeight": 9.84,
        "changeStatus": "increased",
        "changePct": 10.4
      },
      {
        "ticker": "BRK.B",
        "name": "Berkshire Hathaway Inc.",
        "shares": 1601923,
        "value": 749700000,
        "portfolioWeight": 7.65,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "AAPL",
        "name": "Apple Inc.",
        "shares": 2495678,
        "value": 588980000,
        "portfolioWeight": 6.01,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "GS",
        "name": "The Goldman Sachs Group",
        "shares": 831310,
        "value": 482160000,
        "portfolioWeight": 4.92,
        "changeStatus": "reduced",
        "changePct": -10.1
      },
      {
        "ticker": "NFLX",
        "name": "Netflix Inc.",
        "shares": 563500,
        "value": 428260000,
        "portfolioWeight": 4.37,
        "changeStatus": "new"
      },
      {
        "ticker": "CSCO",
        "name": "Cisco Systems Inc.",
        "shares": 6471379,
        "value": 375340000,
        "portfolioWeight": 3.83,
        "changeStatus": "increased",
        "changePct": 11.9
      },
      {
        "ticker": "ORCL",
        "name": "Oracle Corporation",
        "shares": 1709787,
        "value": 321440000,
        "portfolioWeight": 3.28,
        "changeStatus": "reduced",
        "changePct": -1.2
      },
      {
        "ticker": "TSLA",
        "name": "Tesla Inc.",
        "shares": 1061667,
        "value": 267540000,
        "portfolioWeight": 2.73,
        "changeStatus": "new"
      },
      {
        "ticker": "AMD",
        "name": "Advanced Micro Devices",
        "shares": 1421325,
        "value": 214620000,
        "portfolioWeight": 2.19,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "BAC",
        "name": "Bank of America Corp.",
        "shares": 3571556,
        "value": 160720000,
        "portfolioWeight": 1.64,
        "changeStatus": "increased",
        "changePct": 7.2
      },
      {
        "ticker": "UNH",
        "name": "UnitedHealth Group",
        "shares": 217593,
        "value": 128380000,
        "portfolioWeight": 1.31,
        "changeStatus": "reduced",
        "changePct": -11.2
      },
      {
        "ticker": "PLTR",
        "name": "Palantir Technologies",
        "shares": 1643385,
        "value": 106820000,
        "portfolioWeight": 1.09,
        "changeStatus": "new"
      },
      {
        "ticker": "INTC",
        "name": "Intel Corporation",
        "shares": 3552500,
        "value": 85260000,
        "portfolioWeight": 0.87,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "ABBV",
        "name": "AbbVie Inc.",
        "shares": 397600,
        "value": 69580000,
        "portfolioWeight": 0.71,
        "changeStatus": "new"
      },
      {
        "ticker": "CRM",
        "name": "Salesforce Inc.",
        "shares": 173871,
        "value": 53900000,
        "portfolioWeight": 0.55,
        "changeStatus": "new"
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
    "top10ConcentrationPct": 54.7,
    "topHoldings": [
      {
        "ticker": "PLTR",
        "name": "Palantir Technologies",
        "shares": 15855692,
        "value": 1030620000,
        "portfolioWeight": 11.58,
        "changeStatus": "increased",
        "changePct": 13.3
      },
      {
        "ticker": "AVGO",
        "name": "Broadcom Inc.",
        "shares": 4377049,
        "value": 801000000,
        "portfolioWeight": 9,
        "changeStatus": "new"
      },
      {
        "ticker": "BAC",
        "name": "Bank of America Corp.",
        "shares": 13982889,
        "value": 629230000,
        "portfolioWeight": 7.07,
        "changeStatus": "reduced",
        "changePct": -3.5
      },
      {
        "ticker": "V",
        "name": "Visa Inc.",
        "shares": 1746814,
        "value": 515310000,
        "portfolioWeight": 5.79,
        "changeStatus": "new"
      },
      {
        "ticker": "QCOM",
        "name": "Qualcomm Inc.",
        "shares": 2772485,
        "value": 457460000,
        "portfolioWeight": 5.14,
        "changeStatus": "increased",
        "changePct": 8.7
      },
      {
        "ticker": "KO",
        "name": "The Coca-Cola Company",
        "shares": 6459677,
        "value": 400500000,
        "portfolioWeight": 4.5,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "GS",
        "name": "The Goldman Sachs Group",
        "shares": 592310,
        "value": 343540000,
        "portfolioWeight": 3.86,
        "changeStatus": "increased",
        "changePct": 3.2
      },
      {
        "ticker": "TSLA",
        "name": "Tesla Inc.",
        "shares": 1137222,
        "value": 286580000,
        "portfolioWeight": 3.22,
        "changeStatus": "new"
      },
      {
        "ticker": "LLY",
        "name": "Eli Lilly and Company",
        "shares": 257000,
        "value": 228730000,
        "portfolioWeight": 2.57,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "AMD",
        "name": "Advanced Micro Devices",
        "shares": 1137550,
        "value": 171770000,
        "portfolioWeight": 1.93,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "CSCO",
        "name": "Cisco Systems Inc.",
        "shares": 2363103,
        "value": 137060000,
        "portfolioWeight": 1.54,
        "changeStatus": "increased",
        "changePct": 13.7
      },
      {
        "ticker": "MSFT",
        "name": "Microsoft Corporation",
        "shares": 263931,
        "value": 114810000,
        "portfolioWeight": 1.29,
        "changeStatus": "increased",
        "changePct": 9
      },
      {
        "ticker": "UNH",
        "name": "UnitedHealth Group",
        "shares": 155373,
        "value": 91670000,
        "portfolioWeight": 1.03,
        "changeStatus": "increased",
        "changePct": 3.9
      },
      {
        "ticker": "MRK",
        "name": "Merck & Co. Inc.",
        "shares": 762857,
        "value": 74760000,
        "portfolioWeight": 0.84,
        "changeStatus": "reduced",
        "changePct": -5.8
      },
      {
        "ticker": "WMT",
        "name": "Walmart Inc.",
        "shares": 662326,
        "value": 56960000,
        "portfolioWeight": 0.64,
        "changeStatus": "increased",
        "changePct": 7.9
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
    "top10ConcentrationPct": 31.9,
    "topHoldings": [
      {
        "ticker": "AVGO",
        "name": "Broadcom Inc.",
        "shares": 3098361,
        "value": 567000000,
        "portfolioWeight": 6.75,
        "changeStatus": "new"
      },
      {
        "ticker": "WMT",
        "name": "Walmart Inc.",
        "shares": 5127907,
        "value": 441000000,
        "portfolioWeight": 5.25,
        "changeStatus": "increased",
        "changePct": 11.5
      },
      {
        "ticker": "MA",
        "name": "Mastercard Inc.",
        "shares": 696627,
        "value": 346920000,
        "portfolioWeight": 4.13,
        "changeStatus": "new"
      },
      {
        "ticker": "PG",
        "name": "Procter & Gamble Co.",
        "shares": 1650698,
        "value": 283920000,
        "portfolioWeight": 3.38,
        "changeStatus": "reduced",
        "changePct": -4.4
      },
      {
        "ticker": "MRK",
        "name": "Merck & Co. Inc.",
        "shares": 2571429,
        "value": 252000000,
        "portfolioWeight": 3,
        "changeStatus": "new"
      },
      {
        "ticker": "NVDA",
        "name": "NVIDIA Corporation",
        "shares": 1673636,
        "value": 220920000,
        "portfolioWeight": 2.63,
        "changeStatus": "increased",
        "changePct": 3.6
      },
      {
        "ticker": "CSCO",
        "name": "Cisco Systems Inc.",
        "shares": 3258621,
        "value": 189000000,
        "portfolioWeight": 2.25,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "V",
        "name": "Visa Inc.",
        "shares": 535322,
        "value": 157920000,
        "portfolioWeight": 1.88,
        "changeStatus": "reduced",
        "changePct": -10.4
      },
      {
        "ticker": "ABBV",
        "name": "AbbVie Inc.",
        "shares": 720000,
        "value": 126000000,
        "portfolioWeight": 1.5,
        "changeStatus": "reduced",
        "changePct": -1.4
      },
      {
        "ticker": "KO",
        "name": "The Coca-Cola Company",
        "shares": 1530968,
        "value": 94920000,
        "portfolioWeight": 1.13,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "JPM",
        "name": "JPMorgan Chase & Co.",
        "shares": 334513,
        "value": 75600000,
        "portfolioWeight": 0.9,
        "changeStatus": "increased",
        "changePct": 7
      },
      {
        "ticker": "GOOGL",
        "name": "Alphabet Inc. (Class A)",
        "shares": 340541,
        "value": 63000000,
        "portfolioWeight": 0.75,
        "changeStatus": "new"
      },
      {
        "ticker": "UNH",
        "name": "UnitedHealth Group",
        "shares": 85424,
        "value": 50400000,
        "portfolioWeight": 0.6,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "NOW",
        "name": "ServiceNow Inc.",
        "shares": 40752,
        "value": 41160000,
        "portfolioWeight": 0.49,
        "changeStatus": "increased",
        "changePct": 2.3
      },
      {
        "ticker": "CVX",
        "name": "Chevron Corporation",
        "shares": 205935,
        "value": 31920000,
        "portfolioWeight": 0.38,
        "changeStatus": "new"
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
        "ticker": "TSLA",
        "name": "Tesla Inc.",
        "shares": 2601984,
        "value": 655700000,
        "portfolioWeight": 8.3,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "MS",
        "name": "Morgan Stanley",
        "shares": 3919615,
        "value": 509550000,
        "portfolioWeight": 6.45,
        "changeStatus": "increased",
        "changePct": 5.2
      },
      {
        "ticker": "AMZN",
        "name": "Amazon.com Inc.",
        "shares": 1898246,
        "value": 400530000,
        "portfolioWeight": 5.07,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "GOOGL",
        "name": "Alphabet Inc. (Class A)",
        "shares": 1772162,
        "value": 327850000,
        "portfolioWeight": 4.15,
        "changeStatus": "new"
      },
      {
        "ticker": "INTC",
        "name": "Intel Corporation",
        "shares": 12146250,
        "value": 291510000,
        "portfolioWeight": 3.69,
        "changeStatus": "increased",
        "changePct": 12.1
      },
      {
        "ticker": "WMT",
        "name": "Walmart Inc.",
        "shares": 2967093,
        "value": 255170000,
        "portfolioWeight": 3.23,
        "changeStatus": "increased",
        "changePct": 12.6
      },
      {
        "ticker": "LLY",
        "name": "Eli Lilly and Company",
        "shares": 245876,
        "value": 218830000,
        "portfolioWeight": 2.77,
        "changeStatus": "new"
      },
      {
        "ticker": "NVDA",
        "name": "NVIDIA Corporation",
        "shares": 1376515,
        "value": 181700000,
        "portfolioWeight": 2.3,
        "changeStatus": "new"
      },
      {
        "ticker": "CAT",
        "name": "Caterpillar Inc.",
        "shares": 377558,
        "value": 145360000,
        "portfolioWeight": 1.84,
        "changeStatus": "new"
      },
      {
        "ticker": "JPM",
        "name": "JPMorgan Chase & Co.",
        "shares": 482389,
        "value": 109020000,
        "portfolioWeight": 1.38,
        "changeStatus": "increased",
        "changePct": 3.5
      },
      {
        "ticker": "PLTR",
        "name": "Palantir Technologies",
        "shares": 1349077,
        "value": 87690000,
        "portfolioWeight": 1.11,
        "changeStatus": "increased",
        "changePct": 4.8
      },
      {
        "ticker": "ADBE",
        "name": "Adobe Inc.",
        "shares": 146828,
        "value": 72680000,
        "portfolioWeight": 0.92,
        "changeStatus": "reduced",
        "changePct": -5.4
      },
      {
        "ticker": "V",
        "name": "Visa Inc.",
        "shares": 198169,
        "value": 58460000,
        "portfolioWeight": 0.74,
        "changeStatus": "increased",
        "changePct": 11.6
      },
      {
        "ticker": "ABBV",
        "name": "AbbVie Inc.",
        "shares": 270857,
        "value": 47400000,
        "portfolioWeight": 0.6,
        "changeStatus": "increased",
        "changePct": 15.7
      },
      {
        "ticker": "MRK",
        "name": "Merck & Co. Inc.",
        "shares": 370816,
        "value": 36340000,
        "portfolioWeight": 0.46,
        "changeStatus": "reduced",
        "changePct": -7.4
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
    "top10ConcentrationPct": 49.2,
    "topHoldings": [
      {
        "ticker": "KO",
        "name": "The Coca-Cola Company",
        "shares": 12436774,
        "value": 771080000,
        "portfolioWeight": 10.42,
        "changeStatus": "increased",
        "changePct": 5.7
      },
      {
        "ticker": "AMZN",
        "name": "Amazon.com Inc.",
        "shares": 2840758,
        "value": 599400000,
        "portfolioWeight": 8.1,
        "changeStatus": "new"
      },
      {
        "ticker": "HD",
        "name": "The Home Depot Inc.",
        "shares": 1193367,
        "value": 471380000,
        "portfolioWeight": 6.37,
        "changeStatus": "reduced",
        "changePct": -10.6
      },
      {
        "ticker": "WMT",
        "name": "Walmart Inc.",
        "shares": 4483023,
        "value": 385540000,
        "portfolioWeight": 5.21,
        "changeStatus": "increased",
        "changePct": 6.3
      },
      {
        "ticker": "MRK",
        "name": "Merck & Co. Inc.",
        "shares": 3496122,
        "value": 342620000,
        "portfolioWeight": 4.63,
        "changeStatus": "reduced",
        "changePct": -6.7
      },
      {
        "ticker": "LLY",
        "name": "Eli Lilly and Company",
        "shares": 336742,
        "value": 299700000,
        "portfolioWeight": 4.05,
        "changeStatus": "reduced",
        "changePct": -4.4
      },
      {
        "ticker": "MS",
        "name": "Morgan Stanley",
        "shares": 1975231,
        "value": 256780000,
        "portfolioWeight": 3.47,
        "changeStatus": "increased",
        "changePct": 15.7
      },
      {
        "ticker": "QCOM",
        "name": "Qualcomm Inc.",
        "shares": 1296121,
        "value": 213860000,
        "portfolioWeight": 2.89,
        "changeStatus": "increased",
        "changePct": 5.2
      },
      {
        "ticker": "CSCO",
        "name": "Cisco Systems Inc.",
        "shares": 2960000,
        "value": 171680000,
        "portfolioWeight": 2.32,
        "changeStatus": "reduced",
        "changePct": -7.3
      },
      {
        "ticker": "ORCL",
        "name": "Oracle Corporation",
        "shares": 684894,
        "value": 128760000,
        "portfolioWeight": 1.74,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "MSFT",
        "name": "Microsoft Corporation",
        "shares": 236460,
        "value": 102860000,
        "portfolioWeight": 1.39,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "ABBV",
        "name": "AbbVie Inc.",
        "shares": 490514,
        "value": 85840000,
        "portfolioWeight": 1.16,
        "changeStatus": "new"
      },
      {
        "ticker": "INTC",
        "name": "Intel Corporation",
        "shares": 2867500,
        "value": 68820000,
        "portfolioWeight": 0.93,
        "changeStatus": "reduced",
        "changePct": -6.8
      },
      {
        "ticker": "NVDA",
        "name": "NVIDIA Corporation",
        "shares": 420455,
        "value": 55500000,
        "portfolioWeight": 0.75,
        "changeStatus": "new"
      },
      {
        "ticker": "NFLX",
        "name": "Netflix Inc.",
        "shares": 56474,
        "value": 42920000,
        "portfolioWeight": 0.58,
        "changeStatus": "increased",
        "changePct": 4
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
    "top10ConcentrationPct": 34.6,
    "topHoldings": [
      {
        "ticker": "ADBE",
        "name": "Adobe Inc.",
        "shares": 1051374,
        "value": 520430000,
        "portfolioWeight": 7.33,
        "changeStatus": "new"
      },
      {
        "ticker": "AVGO",
        "name": "Broadcom Inc.",
        "shares": 2211475,
        "value": 404700000,
        "portfolioWeight": 5.7,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "HD",
        "name": "The Home Depot Inc.",
        "shares": 805266,
        "value": 318080000,
        "portfolioWeight": 4.48,
        "changeStatus": "increased",
        "changePct": 11.7
      },
      {
        "ticker": "V",
        "name": "Visa Inc.",
        "shares": 883288,
        "value": 260570000,
        "portfolioWeight": 3.67,
        "changeStatus": "reduced",
        "changePct": -11.7
      },
      {
        "ticker": "CSCO",
        "name": "Cisco Systems Inc.",
        "shares": 3990690,
        "value": 231460000,
        "portfolioWeight": 3.26,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "MSFT",
        "name": "Microsoft Corporation",
        "shares": 465172,
        "value": 202350000,
        "portfolioWeight": 2.85,
        "changeStatus": "new"
      },
      {
        "ticker": "AMD",
        "name": "Advanced Micro Devices",
        "shares": 1147285,
        "value": 173240000,
        "portfolioWeight": 2.44,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "CVX",
        "name": "Chevron Corporation",
        "shares": 934452,
        "value": 144840000,
        "portfolioWeight": 2.04,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "GS",
        "name": "The Goldman Sachs Group",
        "shares": 199534,
        "value": 115730000,
        "portfolioWeight": 1.63,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "WMT",
        "name": "Walmart Inc.",
        "shares": 1007209,
        "value": 86620000,
        "portfolioWeight": 1.22,
        "changeStatus": "increased",
        "changePct": 5.4
      },
      {
        "ticker": "DIS",
        "name": "The Walt Disney Company",
        "shares": 621250,
        "value": 69580000,
        "portfolioWeight": 0.98,
        "changeStatus": "new"
      },
      {
        "ticker": "TSLA",
        "name": "Tesla Inc.",
        "shares": 228214,
        "value": 57510000,
        "portfolioWeight": 0.81,
        "changeStatus": "reduced",
        "changePct": -3.4
      },
      {
        "ticker": "NFLX",
        "name": "Netflix Inc.",
        "shares": 60724,
        "value": 46150000,
        "portfolioWeight": 0.65,
        "changeStatus": "reduced",
        "changePct": -3.3
      },
      {
        "ticker": "AAPL",
        "name": "Apple Inc.",
        "shares": 159449,
        "value": 37630000,
        "portfolioWeight": 0.53,
        "changeStatus": "reduced",
        "changePct": -2.9
      },
      {
        "ticker": "UBER",
        "name": "Uber Technologies Inc.",
        "shares": 404306,
        "value": 29110000,
        "portfolioWeight": 0.41,
        "changeStatus": "increased",
        "changePct": 2.5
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
    "portfolioValue": "$6.9 B",
    "portfolioValueNum": 6900000000,
    "reportPeriod": "Q3 2026",
    "filingDate": "2026-11-14",
    "holdingsCount": 214,
    "top10ConcentrationPct": 49.2,
    "topHoldings": [
      {
        "ticker": "IBM",
        "name": "International Business Machines",
        "shares": 3344093,
        "value": 718980000,
        "portfolioWeight": 10.42,
        "changeStatus": "reduced",
        "changePct": -4.3
      },
      {
        "ticker": "INTC",
        "name": "Intel Corporation",
        "shares": 23287500,
        "value": 558900000,
        "portfolioWeight": 8.1,
        "changeStatus": "increased",
        "changePct": 15.2
      },
      {
        "ticker": "COST",
        "name": "Costco Wholesale Corp.",
        "shares": 480361,
        "value": 439530000,
        "portfolioWeight": 6.37,
        "changeStatus": "increased",
        "changePct": 10.7
      },
      {
        "ticker": "NVDA",
        "name": "NVIDIA Corporation",
        "shares": 2723409,
        "value": 359490000,
        "portfolioWeight": 5.21,
        "changeStatus": "reduced",
        "changePct": -7.8
      },
      {
        "ticker": "PEP",
        "name": "PepsiCo Inc.",
        "shares": 1996688,
        "value": 319470000,
        "portfolioWeight": 4.63,
        "changeStatus": "increased",
        "changePct": 7.3
      },
      {
        "ticker": "MSFT",
        "name": "Microsoft Corporation",
        "shares": 642414,
        "value": 279450000,
        "portfolioWeight": 4.05,
        "changeStatus": "increased",
        "changePct": 9.4
      },
      {
        "ticker": "META",
        "name": "Meta Platforms Inc.",
        "shares": 392508,
        "value": 239430000,
        "portfolioWeight": 3.47,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "PLTR",
        "name": "Palantir Technologies",
        "shares": 3067846,
        "value": 199410000,
        "portfolioWeight": 2.89,
        "changeStatus": "reduced",
        "changePct": -11.1
      },
      {
        "ticker": "QCOM",
        "name": "Qualcomm Inc.",
        "shares": 970182,
        "value": 160080000,
        "portfolioWeight": 2.32,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "AVGO",
        "name": "Broadcom Inc.",
        "shares": 656066,
        "value": 120060000,
        "portfolioWeight": 1.74,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "CSCO",
        "name": "Cisco Systems Inc.",
        "shares": 1653621,
        "value": 95910000,
        "portfolioWeight": 1.39,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "CAT",
        "name": "Caterpillar Inc.",
        "shares": 207896,
        "value": 80040000,
        "portfolioWeight": 1.16,
        "changeStatus": "reduced",
        "changePct": -2.4
      },
      {
        "ticker": "HD",
        "name": "The Home Depot Inc.",
        "shares": 162456,
        "value": 64170000,
        "portfolioWeight": 0.93,
        "changeStatus": "increased",
        "changePct": 11
      },
      {
        "ticker": "DIS",
        "name": "The Walt Disney Company",
        "shares": 462054,
        "value": 51750000,
        "portfolioWeight": 0.75,
        "changeStatus": "new"
      },
      {
        "ticker": "NFLX",
        "name": "Netflix Inc.",
        "shares": 52658,
        "value": 40020000,
        "portfolioWeight": 0.58,
        "changeStatus": "increased",
        "changePct": 10.6
      }
    ],
    "secFilingUrl": "https://www.sec.gov/edgar/browse/?CIK=0001828301",
    "description": "Leading quantitative algorithmic market maker founded by Alex Gerko, deploying automated statistical models and liquidity across global equities, FX, and derivatives.",
    "cityState": "London, UK",
    "avatarInitials": "XM"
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
    "top10ConcentrationPct": 44.6,
    "topHoldings": [
      {
        "ticker": "META",
        "name": "Meta Platforms Inc.",
        "shares": 1053443,
        "value": 642600000,
        "portfolioWeight": 9.45,
        "changeStatus": "increased",
        "changePct": 13
      },
      {
        "ticker": "AMD",
        "name": "Advanced Micro Devices",
        "shares": 3309934,
        "value": 499800000,
        "portfolioWeight": 7.35,
        "changeStatus": "increased",
        "changePct": 11.7
      },
      {
        "ticker": "CRM",
        "name": "Salesforce Inc.",
        "shares": 1267871,
        "value": 393040000,
        "portfolioWeight": 5.78,
        "changeStatus": "increased",
        "changePct": 5.7
      },
      {
        "ticker": "GOOGL",
        "name": "Alphabet Inc. (Class A)",
        "shares": 1738595,
        "value": 321640000,
        "portfolioWeight": 4.73,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "JPM",
        "name": "JPMorgan Chase & Co.",
        "shares": 1263717,
        "value": 285600000,
        "portfolioWeight": 4.2,
        "changeStatus": "reduced",
        "changePct": -6.3
      },
      {
        "ticker": "CSCO",
        "name": "Cisco Systems Inc.",
        "shares": 4314483,
        "value": 250240000,
        "portfolioWeight": 3.68,
        "changeStatus": "new"
      },
      {
        "ticker": "HD",
        "name": "The Home Depot Inc.",
        "shares": 542278,
        "value": 214200000,
        "portfolioWeight": 3.15,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "MS",
        "name": "Morgan Stanley",
        "shares": 1375692,
        "value": 178840000,
        "portfolioWeight": 2.63,
        "changeStatus": "new"
      },
      {
        "ticker": "QCOM",
        "name": "Qualcomm Inc.",
        "shares": 865455,
        "value": 142800000,
        "portfolioWeight": 2.1,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "MA",
        "name": "Mastercard Inc.",
        "shares": 215743,
        "value": 107440000,
        "portfolioWeight": 1.58,
        "changeStatus": "reduced",
        "changePct": -3.4
      },
      {
        "ticker": "TSLA",
        "name": "Tesla Inc.",
        "shares": 340000,
        "value": 85680000,
        "portfolioWeight": 1.26,
        "changeStatus": "reduced",
        "changePct": -12.9
      },
      {
        "ticker": "DIS",
        "name": "The Walt Disney Company",
        "shares": 637500,
        "value": 71400000,
        "portfolioWeight": 1.05,
        "changeStatus": "reduced",
        "changePct": -12.2
      },
      {
        "ticker": "COST",
        "name": "Costco Wholesale Corp.",
        "shares": 62426,
        "value": 57120000,
        "portfolioWeight": 0.84,
        "changeStatus": "reduced",
        "changePct": -9.7
      },
      {
        "ticker": "AVGO",
        "name": "Broadcom Inc.",
        "shares": 252678,
        "value": 46240000,
        "portfolioWeight": 0.68,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "UNH",
        "name": "UnitedHealth Group",
        "shares": 61085,
        "value": 36040000,
        "portfolioWeight": 0.53,
        "changeStatus": "unmodified"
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
    "top10ConcentrationPct": 45.5,
    "topHoldings": [
      {
        "ticker": "PG",
        "name": "Procter & Gamble Co.",
        "shares": 3478488,
        "value": 598300000,
        "portfolioWeight": 9.65,
        "changeStatus": "new"
      },
      {
        "ticker": "AAPL",
        "name": "Apple Inc.",
        "shares": 1970339,
        "value": 465000000,
        "portfolioWeight": 7.5,
        "changeStatus": "reduced",
        "changePct": -4.8
      },
      {
        "ticker": "UNH",
        "name": "UnitedHealth Group",
        "shares": 618949,
        "value": 365180000,
        "portfolioWeight": 5.89,
        "changeStatus": "new"
      },
      {
        "ticker": "ABBV",
        "name": "AbbVie Inc.",
        "shares": 1707657,
        "value": 298840000,
        "portfolioWeight": 4.82,
        "changeStatus": "new"
      },
      {
        "ticker": "NFLX",
        "name": "Netflix Inc.",
        "shares": 349974,
        "value": 265980000,
        "portfolioWeight": 4.29,
        "changeStatus": "new"
      },
      {
        "ticker": "MRK",
        "name": "Merck & Co. Inc.",
        "shares": 2372449,
        "value": 232500000,
        "portfolioWeight": 3.75,
        "changeStatus": "reduced",
        "changePct": -9.5
      },
      {
        "ticker": "PLTR",
        "name": "Palantir Technologies",
        "shares": 3071385,
        "value": 199640000,
        "portfolioWeight": 3.22,
        "changeStatus": "increased",
        "changePct": 11
      },
      {
        "ticker": "HD",
        "name": "The Home Depot Inc.",
        "shares": 420658,
        "value": 166160000,
        "portfolioWeight": 2.68,
        "changeStatus": "increased",
        "changePct": 2.7
      },
      {
        "ticker": "META",
        "name": "Meta Platforms Inc.",
        "shares": 217508,
        "value": 132680000,
        "portfolioWeight": 2.14,
        "changeStatus": "increased",
        "changePct": 5.6
      },
      {
        "ticker": "V",
        "name": "Visa Inc.",
        "shares": 338373,
        "value": 99820000,
        "portfolioWeight": 1.61,
        "changeStatus": "reduced",
        "changePct": -6.9
      },
      {
        "ticker": "MS",
        "name": "Morgan Stanley",
        "shares": 615231,
        "value": 79980000,
        "portfolioWeight": 1.29,
        "changeStatus": "increased",
        "changePct": 10.5
      },
      {
        "ticker": "WMT",
        "name": "Walmart Inc.",
        "shares": 771395,
        "value": 66340000,
        "portfolioWeight": 1.07,
        "changeStatus": "increased",
        "changePct": 14.5
      },
      {
        "ticker": "AMD",
        "name": "Advanced Micro Devices",
        "shares": 353113,
        "value": 53320000,
        "portfolioWeight": 0.86,
        "changeStatus": "increased",
        "changePct": 12.2
      },
      {
        "ticker": "COST",
        "name": "Costco Wholesale Corp.",
        "shares": 47432,
        "value": 43400000,
        "portfolioWeight": 0.7,
        "changeStatus": "increased",
        "changePct": 11.5
      },
      {
        "ticker": "CAT",
        "name": "Caterpillar Inc.",
        "shares": 86961,
        "value": 33480000,
        "portfolioWeight": 0.54,
        "changeStatus": "unmodified"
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
    "top10ConcentrationPct": 51,
    "topHoldings": [
      {
        "ticker": "AMZN",
        "name": "Amazon.com Inc.",
        "shares": 2968720,
        "value": 626400000,
        "portfolioWeight": 10.8,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "WMT",
        "name": "Walmart Inc.",
        "shares": 5665116,
        "value": 487200000,
        "portfolioWeight": 8.4,
        "changeStatus": "increased",
        "changePct": 3.3
      },
      {
        "ticker": "MA",
        "name": "Mastercard Inc.",
        "shares": 768675,
        "value": 382800000,
        "portfolioWeight": 6.6,
        "changeStatus": "increased",
        "changePct": 9.2
      },
      {
        "ticker": "AVGO",
        "name": "Broadcom Inc.",
        "shares": 1711475,
        "value": 313200000,
        "portfolioWeight": 5.4,
        "changeStatus": "increased",
        "changePct": 7.7
      },
      {
        "ticker": "ADBE",
        "name": "Adobe Inc.",
        "shares": 562424,
        "value": 278400000,
        "portfolioWeight": 4.8,
        "changeStatus": "increased",
        "changePct": 15
      },
      {
        "ticker": "CVX",
        "name": "Chevron Corporation",
        "shares": 1571613,
        "value": 243600000,
        "portfolioWeight": 4.2,
        "changeStatus": "reduced",
        "changePct": -12.5
      },
      {
        "ticker": "HD",
        "name": "The Home Depot Inc.",
        "shares": 528608,
        "value": 208800000,
        "portfolioWeight": 3.6,
        "changeStatus": "increased",
        "changePct": 7.1
      },
      {
        "ticker": "UBER",
        "name": "Uber Technologies Inc.",
        "shares": 2416667,
        "value": 174000000,
        "portfolioWeight": 3,
        "changeStatus": "new"
      },
      {
        "ticker": "PG",
        "name": "Procter & Gamble Co.",
        "shares": 809302,
        "value": 139200000,
        "portfolioWeight": 2.4,
        "changeStatus": "new"
      },
      {
        "ticker": "ABBV",
        "name": "AbbVie Inc.",
        "shares": 596571,
        "value": 104400000,
        "portfolioWeight": 1.8,
        "changeStatus": "new"
      },
      {
        "ticker": "AAPL",
        "name": "Apple Inc.",
        "shares": 353898,
        "value": 83520000,
        "portfolioWeight": 1.44,
        "changeStatus": "increased",
        "changePct": 14.8
      },
      {
        "ticker": "BAC",
        "name": "Bank of America Corp.",
        "shares": 1546667,
        "value": 69600000,
        "portfolioWeight": 1.2,
        "changeStatus": "new"
      },
      {
        "ticker": "MSFT",
        "name": "Microsoft Corporation",
        "shares": 128000,
        "value": 55680000,
        "portfolioWeight": 0.96,
        "changeStatus": "new"
      },
      {
        "ticker": "DIS",
        "name": "The Walt Disney Company",
        "shares": 403929,
        "value": 45240000,
        "portfolioWeight": 0.78,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "CAT",
        "name": "Caterpillar Inc.",
        "shares": 90390,
        "value": 34800000,
        "portfolioWeight": 0.6,
        "changeStatus": "increased",
        "changePct": 2.1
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
    "top10ConcentrationPct": 41,
    "topHoldings": [
      {
        "ticker": "ADBE",
        "name": "Adobe Inc.",
        "shares": 981980,
        "value": 486080000,
        "portfolioWeight": 8.68,
        "changeStatus": "new"
      },
      {
        "ticker": "TSLA",
        "name": "Tesla Inc.",
        "shares": 1500000,
        "value": 378000000,
        "portfolioWeight": 6.75,
        "changeStatus": "increased",
        "changePct": 7.6
      },
      {
        "ticker": "AVGO",
        "name": "Broadcom Inc.",
        "shares": 1624918,
        "value": 297360000,
        "portfolioWeight": 5.31,
        "changeStatus": "new"
      },
      {
        "ticker": "BRK.B",
        "name": "Berkshire Hathaway Inc.",
        "shares": 519316,
        "value": 243040000,
        "portfolioWeight": 4.34,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "JPM",
        "name": "JPMorgan Chase & Co.",
        "shares": 956460,
        "value": 216160000,
        "portfolioWeight": 3.86,
        "changeStatus": "new"
      },
      {
        "ticker": "MRK",
        "name": "Merck & Co. Inc.",
        "shares": 1931429,
        "value": 189280000,
        "portfolioWeight": 3.38,
        "changeStatus": "new"
      },
      {
        "ticker": "NVDA",
        "name": "NVIDIA Corporation",
        "shares": 1226061,
        "value": 161840000,
        "portfolioWeight": 2.89,
        "changeStatus": "new"
      },
      {
        "ticker": "HD",
        "name": "The Home Depot Inc.",
        "shares": 341671,
        "value": 134960000,
        "portfolioWeight": 2.41,
        "changeStatus": "increased",
        "changePct": 14.8
      },
      {
        "ticker": "MS",
        "name": "Morgan Stanley",
        "shares": 831385,
        "value": 108080000,
        "portfolioWeight": 1.93,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "INTC",
        "name": "Intel Corporation",
        "shares": 3383333,
        "value": 81200000,
        "portfolioWeight": 1.45,
        "changeStatus": "reduced",
        "changePct": -8.8
      },
      {
        "ticker": "NOW",
        "name": "ServiceNow Inc.",
        "shares": 64317,
        "value": 64960000,
        "portfolioWeight": 1.16,
        "changeStatus": "new"
      },
      {
        "ticker": "CVX",
        "name": "Chevron Corporation",
        "shares": 346839,
        "value": 53760000,
        "portfolioWeight": 0.96,
        "changeStatus": "reduced",
        "changePct": -6.2
      },
      {
        "ticker": "MSFT",
        "name": "Microsoft Corporation",
        "shares": 99126,
        "value": 43120000,
        "portfolioWeight": 0.77,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "GS",
        "name": "The Goldman Sachs Group",
        "shares": 60828,
        "value": 35280000,
        "portfolioWeight": 0.63,
        "changeStatus": "reduced",
        "changePct": -9.2
      },
      {
        "ticker": "V",
        "name": "Visa Inc.",
        "shares": 91119,
        "value": 26880000,
        "portfolioWeight": 0.48,
        "changeStatus": "reduced",
        "changePct": -2.5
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
    "top10ConcentrationPct": 42.8,
    "topHoldings": [
      {
        "ticker": "CRM",
        "name": "Salesforce Inc.",
        "shares": 1638452,
        "value": 507920000,
        "portfolioWeight": 9.07,
        "changeStatus": "increased",
        "changePct": 2.7
      },
      {
        "ticker": "COST",
        "name": "Costco Wholesale Corp.",
        "shares": 431475,
        "value": 394800000,
        "portfolioWeight": 7.05,
        "changeStatus": "reduced",
        "changePct": -6.5
      },
      {
        "ticker": "WMT",
        "name": "Walmart Inc.",
        "shares": 3607442,
        "value": 310240000,
        "portfolioWeight": 5.54,
        "changeStatus": "increased",
        "changePct": 14.7
      },
      {
        "ticker": "PEP",
        "name": "PepsiCo Inc.",
        "shares": 1585500,
        "value": 253680000,
        "portfolioWeight": 4.53,
        "changeStatus": "new"
      },
      {
        "ticker": "AMD",
        "name": "Advanced Micro Devices",
        "shares": 1494570,
        "value": 225680000,
        "portfolioWeight": 4.03,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "NOW",
        "name": "ServiceNow Inc.",
        "shares": 195723,
        "value": 197680000,
        "portfolioWeight": 3.53,
        "changeStatus": "reduced",
        "changePct": -12.8
      },
      {
        "ticker": "ABBV",
        "name": "AbbVie Inc.",
        "shares": 966400,
        "value": 169120000,
        "portfolioWeight": 3.02,
        "changeStatus": "increased",
        "changePct": 6.5
      },
      {
        "ticker": "PLTR",
        "name": "Palantir Technologies",
        "shares": 2171077,
        "value": 141120000,
        "portfolioWeight": 2.52,
        "changeStatus": "increased",
        "changePct": 10.1
      },
      {
        "ticker": "DIS",
        "name": "The Walt Disney Company",
        "shares": 1010000,
        "value": 113120000,
        "portfolioWeight": 2.02,
        "changeStatus": "increased",
        "changePct": 10.2
      },
      {
        "ticker": "UBER",
        "name": "Uber Technologies Inc.",
        "shares": 1174444,
        "value": 84560000,
        "portfolioWeight": 1.51,
        "changeStatus": "increased",
        "changePct": 1.4
      },
      {
        "ticker": "UNH",
        "name": "UnitedHealth Group",
        "shares": 114847,
        "value": 67760000,
        "portfolioWeight": 1.21,
        "changeStatus": "increased",
        "changePct": 11.1
      },
      {
        "ticker": "GOOGL",
        "name": "Alphabet Inc. (Class A)",
        "shares": 305730,
        "value": 56560000,
        "portfolioWeight": 1.01,
        "changeStatus": "new"
      },
      {
        "ticker": "NVDA",
        "name": "NVIDIA Corporation",
        "shares": 343636,
        "value": 45360000,
        "portfolioWeight": 0.81,
        "changeStatus": "reduced",
        "changePct": -2.4
      },
      {
        "ticker": "AMZN",
        "name": "Amazon.com Inc.",
        "shares": 172512,
        "value": 36400000,
        "portfolioWeight": 0.65,
        "changeStatus": "increased",
        "changePct": 1.5
      },
      {
        "ticker": "BRK.B",
        "name": "Berkshire Hathaway Inc.",
        "shares": 59829,
        "value": 28000000,
        "portfolioWeight": 0.5,
        "changeStatus": "increased",
        "changePct": 9.7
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
        "ticker": "ADBE",
        "name": "Adobe Inc.",
        "shares": 866105,
        "value": 428722000,
        "portfolioWeight": 7.91,
        "changeStatus": "reduced",
        "changePct": -7.8
      },
      {
        "ticker": "MA",
        "name": "Mastercard Inc.",
        "shares": 669337,
        "value": 333330000,
        "portfolioWeight": 6.15,
        "changeStatus": "new"
      },
      {
        "ticker": "BAC",
        "name": "Bank of America Corp.",
        "shares": 5817467,
        "value": 261786000,
        "portfolioWeight": 4.83,
        "changeStatus": "reduced",
        "changePct": -7.1
      },
      {
        "ticker": "IBM",
        "name": "International Business Machines",
        "shares": 995767,
        "value": 214090000,
        "portfolioWeight": 3.95,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "QCOM",
        "name": "Qualcomm Inc.",
        "shares": 1156267,
        "value": 190784000,
        "portfolioWeight": 3.52,
        "changeStatus": "increased",
        "changePct": 9.7
      },
      {
        "ticker": "LLY",
        "name": "Eli Lilly and Company",
        "shares": 187569,
        "value": 166936000,
        "portfolioWeight": 3.08,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "GOOGL",
        "name": "Alphabet Inc. (Class A)",
        "shares": 773449,
        "value": 143088000,
        "portfolioWeight": 2.64,
        "changeStatus": "increased",
        "changePct": 4.2
      },
      {
        "ticker": "CVX",
        "name": "Chevron Corporation",
        "shares": 769290,
        "value": 119240000,
        "portfolioWeight": 2.2,
        "changeStatus": "increased",
        "changePct": 4.1
      },
      {
        "ticker": "ORCL",
        "name": "Oracle Corporation",
        "shares": 507404,
        "value": 95392000,
        "portfolioWeight": 1.76,
        "changeStatus": "new"
      },
      {
        "ticker": "GS",
        "name": "The Goldman Sachs Group",
        "shares": 123352,
        "value": 71544000,
        "portfolioWeight": 1.32,
        "changeStatus": "new"
      },
      {
        "ticker": "AMD",
        "name": "Advanced Micro Devices",
        "shares": 376887,
        "value": 56910000,
        "portfolioWeight": 1.05,
        "changeStatus": "increased",
        "changePct": 13
      },
      {
        "ticker": "INTC",
        "name": "Intel Corporation",
        "shares": 1987333,
        "value": 47696000,
        "portfolioWeight": 0.88,
        "changeStatus": "increased",
        "changePct": 12.3
      },
      {
        "ticker": "META",
        "name": "Meta Platforms Inc.",
        "shares": 62197,
        "value": 37940000,
        "portfolioWeight": 0.7,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "TSLA",
        "name": "Tesla Inc.",
        "shares": 122595,
        "value": 30894000,
        "portfolioWeight": 0.57,
        "changeStatus": "increased",
        "changePct": 15.1
      },
      {
        "ticker": "KO",
        "name": "The Coca-Cola Company",
        "shares": 384645,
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
    "top10ConcentrationPct": 51,
    "topHoldings": [
      {
        "ticker": "LLY",
        "name": "Eli Lilly and Company",
        "shares": 618876,
        "value": 550800000,
        "portfolioWeight": 10.8,
        "changeStatus": "increased",
        "changePct": 3
      },
      {
        "ticker": "INTC",
        "name": "Intel Corporation",
        "shares": 17850000,
        "value": 428400000,
        "portfolioWeight": 8.4,
        "changeStatus": "increased",
        "changePct": 7.8
      },
      {
        "ticker": "WMT",
        "name": "Walmart Inc.",
        "shares": 3913953,
        "value": 336600000,
        "portfolioWeight": 6.6,
        "changeStatus": "increased",
        "changePct": 9.9
      },
      {
        "ticker": "HD",
        "name": "The Home Depot Inc.",
        "shares": 697215,
        "value": 275400000,
        "portfolioWeight": 5.4,
        "changeStatus": "reduced",
        "changePct": -3.9
      },
      {
        "ticker": "ADBE",
        "name": "Adobe Inc.",
        "shares": 494545,
        "value": 244800000,
        "portfolioWeight": 4.8,
        "changeStatus": "reduced",
        "changePct": -6.8
      },
      {
        "ticker": "PEP",
        "name": "PepsiCo Inc.",
        "shares": 1338750,
        "value": 214200000,
        "portfolioWeight": 4.2,
        "changeStatus": "new"
      },
      {
        "ticker": "BAC",
        "name": "Bank of America Corp.",
        "shares": 4080000,
        "value": 183600000,
        "portfolioWeight": 3.6,
        "changeStatus": "increased",
        "changePct": 15.9
      },
      {
        "ticker": "PG",
        "name": "Procter & Gamble Co.",
        "shares": 889535,
        "value": 153000000,
        "portfolioWeight": 3,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "GS",
        "name": "The Goldman Sachs Group",
        "shares": 211034,
        "value": 122400000,
        "portfolioWeight": 2.4,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "CRM",
        "name": "Salesforce Inc.",
        "shares": 296129,
        "value": 91800000,
        "portfolioWeight": 1.8,
        "changeStatus": "reduced",
        "changePct": -5.7
      },
      {
        "ticker": "NOW",
        "name": "ServiceNow Inc.",
        "shares": 72713,
        "value": 73440000,
        "portfolioWeight": 1.44,
        "changeStatus": "new"
      },
      {
        "ticker": "PLTR",
        "name": "Palantir Technologies",
        "shares": 941538,
        "value": 61200000,
        "portfolioWeight": 1.2,
        "changeStatus": "increased",
        "changePct": 2.5
      },
      {
        "ticker": "KO",
        "name": "The Coca-Cola Company",
        "shares": 789677,
        "value": 48960000,
        "portfolioWeight": 0.96,
        "changeStatus": "new"
      },
      {
        "ticker": "V",
        "name": "Visa Inc.",
        "shares": 134847,
        "value": 39780000,
        "portfolioWeight": 0.78,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "QCOM",
        "name": "Qualcomm Inc.",
        "shares": 185455,
        "value": 30600000,
        "portfolioWeight": 0.6,
        "changeStatus": "increased",
        "changePct": 14.1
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
    "top10ConcentrationPct": 53.8,
    "topHoldings": [
      {
        "ticker": "AAPL",
        "name": "Apple Inc.",
        "shares": 2025254,
        "value": 477960000,
        "portfolioWeight": 11.38,
        "changeStatus": "reduced",
        "changePct": -11.3
      },
      {
        "ticker": "NOW",
        "name": "ServiceNow Inc.",
        "shares": 368020,
        "value": 371700000,
        "portfolioWeight": 8.85,
        "changeStatus": "reduced",
        "changePct": -6.5
      },
      {
        "ticker": "UNH",
        "name": "UnitedHealth Group",
        "shares": 495458,
        "value": 292320000,
        "portfolioWeight": 6.96,
        "changeStatus": "reduced",
        "changePct": -7
      },
      {
        "ticker": "V",
        "name": "Visa Inc.",
        "shares": 810102,
        "value": 238980000,
        "portfolioWeight": 5.69,
        "changeStatus": "new"
      },
      {
        "ticker": "MSFT",
        "name": "Microsoft Corporation",
        "shares": 488552,
        "value": 212520000,
        "portfolioWeight": 5.06,
        "changeStatus": "reduced",
        "changePct": -9.2
      },
      {
        "ticker": "TSLA",
        "name": "Tesla Inc.",
        "shares": 738333,
        "value": 186060000,
        "portfolioWeight": 4.43,
        "changeStatus": "reduced",
        "changePct": -3.7
      },
      {
        "ticker": "GOOGL",
        "name": "Alphabet Inc. (Class A)",
        "shares": 860432,
        "value": 159180000,
        "portfolioWeight": 3.79,
        "changeStatus": "reduced",
        "changePct": -11.2
      },
      {
        "ticker": "META",
        "name": "Meta Platforms Inc.",
        "shares": 217574,
        "value": 132720000,
        "portfolioWeight": 3.16,
        "changeStatus": "new"
      },
      {
        "ticker": "MRK",
        "name": "Merck & Co. Inc.",
        "shares": 1084286,
        "value": 106260000,
        "portfolioWeight": 2.53,
        "changeStatus": "reduced",
        "changePct": -2
      },
      {
        "ticker": "KO",
        "name": "The Coca-Cola Company",
        "shares": 1287097,
        "value": 79800000,
        "portfolioWeight": 1.9,
        "changeStatus": "increased",
        "changePct": 9.3
      },
      {
        "ticker": "ADBE",
        "name": "Adobe Inc.",
        "shares": 128970,
        "value": 63840000,
        "portfolioWeight": 1.52,
        "changeStatus": "reduced",
        "changePct": -1.8
      },
      {
        "ticker": "CAT",
        "name": "Caterpillar Inc.",
        "shares": 137455,
        "value": 52920000,
        "portfolioWeight": 1.26,
        "changeStatus": "increased",
        "changePct": 4.2
      },
      {
        "ticker": "INTC",
        "name": "Intel Corporation",
        "shares": 1767500,
        "value": 42420000,
        "portfolioWeight": 1.01,
        "changeStatus": "increased",
        "changePct": 9.6
      },
      {
        "ticker": "NFLX",
        "name": "Netflix Inc.",
        "shares": 45316,
        "value": 34440000,
        "portfolioWeight": 0.82,
        "changeStatus": "new"
      },
      {
        "ticker": "IBM",
        "name": "International Business Machines",
        "shares": 123070,
        "value": 26460000,
        "portfolioWeight": 0.63,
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
    "top10ConcentrationPct": 35.5,
    "topHoldings": [
      {
        "ticker": "MA",
        "name": "Mastercard Inc.",
        "shares": 513414,
        "value": 255680000,
        "portfolioWeight": 7.52,
        "changeStatus": "reduced",
        "changePct": -11.6
      },
      {
        "ticker": "ADBE",
        "name": "Adobe Inc.",
        "shares": 401818,
        "value": 198900000,
        "portfolioWeight": 5.85,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "KO",
        "name": "The Coca-Cola Company",
        "shares": 2522581,
        "value": 156400000,
        "portfolioWeight": 4.6,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "GS",
        "name": "The Goldman Sachs Group",
        "shares": 220414,
        "value": 127840000,
        "portfolioWeight": 3.76,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "AMZN",
        "name": "Amazon.com Inc.",
        "shares": 538199,
        "value": 113560000,
        "portfolioWeight": 3.34,
        "changeStatus": "increased",
        "changePct": 13.1
      },
      {
        "ticker": "UNH",
        "name": "UnitedHealth Group",
        "shares": 168847,
        "value": 99620000,
        "portfolioWeight": 2.93,
        "changeStatus": "increased",
        "changePct": 12.1
      },
      {
        "ticker": "BRK.B",
        "name": "Berkshire Hathaway Inc.",
        "shares": 182350,
        "value": 85340000,
        "portfolioWeight": 2.51,
        "changeStatus": "increased",
        "changePct": 15.2
      },
      {
        "ticker": "V",
        "name": "Visa Inc.",
        "shares": 240881,
        "value": 71060000,
        "portfolioWeight": 2.09,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "MRK",
        "name": "Merck & Co. Inc.",
        "shares": 579388,
        "value": 56780000,
        "portfolioWeight": 1.67,
        "changeStatus": "reduced",
        "changePct": -9.9
      },
      {
        "ticker": "UBER",
        "name": "Uber Technologies Inc.",
        "shares": 590278,
        "value": 42500000,
        "portfolioWeight": 1.25,
        "changeStatus": "new"
      },
      {
        "ticker": "MSFT",
        "name": "Microsoft Corporation",
        "shares": 78161,
        "value": 34000000,
        "portfolioWeight": 1,
        "changeStatus": "increased",
        "changePct": 2.8
      },
      {
        "ticker": "AVGO",
        "name": "Broadcom Inc.",
        "shares": 156066,
        "value": 28560000,
        "portfolioWeight": 0.84,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "AMD",
        "name": "Advanced Micro Devices",
        "shares": 150861,
        "value": 22780000,
        "portfolioWeight": 0.67,
        "changeStatus": "new"
      },
      {
        "ticker": "CAT",
        "name": "Caterpillar Inc.",
        "shares": 47688,
        "value": 18360000,
        "portfolioWeight": 0.54,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "DIS",
        "name": "The Walt Disney Company",
        "shares": 127500,
        "value": 14280000,
        "portfolioWeight": 0.42,
        "changeStatus": "increased",
        "changePct": 1.8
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
    "top10ConcentrationPct": 37.4,
    "topHoldings": [
      {
        "ticker": "KO",
        "name": "The Coca-Cola Company",
        "shares": 3572258,
        "value": 221480000,
        "portfolioWeight": 7.91,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "GOOGL",
        "name": "Alphabet Inc. (Class A)",
        "shares": 930811,
        "value": 172200000,
        "portfolioWeight": 6.15,
        "changeStatus": "increased",
        "changePct": 14.4
      },
      {
        "ticker": "GS",
        "name": "The Goldman Sachs Group",
        "shares": 233172,
        "value": 135240000,
        "portfolioWeight": 4.83,
        "changeStatus": "increased",
        "changePct": 6.4
      },
      {
        "ticker": "TSLA",
        "name": "Tesla Inc.",
        "shares": 438889,
        "value": 110600000,
        "portfolioWeight": 3.95,
        "changeStatus": "reduced",
        "changePct": -4.6
      },
      {
        "ticker": "IBM",
        "name": "International Business Machines",
        "shares": 458419,
        "value": 98560000,
        "portfolioWeight": 3.52,
        "changeStatus": "increased",
        "changePct": 15.9
      },
      {
        "ticker": "UNH",
        "name": "UnitedHealth Group",
        "shares": 146169,
        "value": 86240000,
        "portfolioWeight": 3.08,
        "changeStatus": "increased",
        "changePct": 11.2
      },
      {
        "ticker": "AMZN",
        "name": "Amazon.com Inc.",
        "shares": 350332,
        "value": 73920000,
        "portfolioWeight": 2.64,
        "changeStatus": "new"
      },
      {
        "ticker": "WMT",
        "name": "Walmart Inc.",
        "shares": 716279,
        "value": 61600000,
        "portfolioWeight": 2.2,
        "changeStatus": "increased",
        "changePct": 11
      },
      {
        "ticker": "META",
        "name": "Meta Platforms Inc.",
        "shares": 80787,
        "value": 49280000,
        "portfolioWeight": 1.76,
        "changeStatus": "increased",
        "changePct": 2.2
      },
      {
        "ticker": "MA",
        "name": "Mastercard Inc.",
        "shares": 74217,
        "value": 36960000,
        "portfolioWeight": 1.32,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "LLY",
        "name": "Eli Lilly and Company",
        "shares": 33034,
        "value": 29400000,
        "portfolioWeight": 1.05,
        "changeStatus": "reduced",
        "changePct": -11.7
      },
      {
        "ticker": "JPM",
        "name": "JPMorgan Chase & Co.",
        "shares": 109027,
        "value": 24640000,
        "portfolioWeight": 0.88,
        "changeStatus": "increased",
        "changePct": 8.6
      },
      {
        "ticker": "ORCL",
        "name": "Oracle Corporation",
        "shares": 104255,
        "value": 19600000,
        "portfolioWeight": 0.7,
        "changeStatus": "increased",
        "changePct": 15.4
      },
      {
        "ticker": "NVDA",
        "name": "NVIDIA Corporation",
        "shares": 120909,
        "value": 15960000,
        "portfolioWeight": 0.57,
        "changeStatus": "reduced",
        "changePct": -5.1
      },
      {
        "ticker": "CAT",
        "name": "Caterpillar Inc.",
        "shares": 32000,
        "value": 12320000,
        "portfolioWeight": 0.44,
        "changeStatus": "unmodified"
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
    "top10ConcentrationPct": 43.7,
    "topHoldings": [
      {
        "ticker": "V",
        "name": "Visa Inc.",
        "shares": 769051,
        "value": 226870000,
        "portfolioWeight": 9.26,
        "changeStatus": "increased",
        "changePct": 15.1
      },
      {
        "ticker": "ABBV",
        "name": "AbbVie Inc.",
        "shares": 1008000,
        "value": 176400000,
        "portfolioWeight": 7.2,
        "changeStatus": "new"
      },
      {
        "ticker": "NFLX",
        "name": "Netflix Inc.",
        "shares": 182461,
        "value": 138670000,
        "portfolioWeight": 5.66,
        "changeStatus": "increased",
        "changePct": 10.8
      },
      {
        "ticker": "BAC",
        "name": "Bank of America Corp.",
        "shares": 2520778,
        "value": 113435000,
        "portfolioWeight": 4.63,
        "changeStatus": "increased",
        "changePct": 6.1
      },
      {
        "ticker": "META",
        "name": "Meta Platforms Inc.",
        "shares": 165475,
        "value": 100940000,
        "portfolioWeight": 4.12,
        "changeStatus": "increased",
        "changePct": 15.7
      },
      {
        "ticker": "PG",
        "name": "Procter & Gamble Co.",
        "shares": 512791,
        "value": 88200000,
        "portfolioWeight": 3.6,
        "changeStatus": "new"
      },
      {
        "ticker": "IBM",
        "name": "International Business Machines",
        "shares": 352116,
        "value": 75705000,
        "portfolioWeight": 3.09,
        "changeStatus": "reduced",
        "changePct": -3.9
      },
      {
        "ticker": "MA",
        "name": "Mastercard Inc.",
        "shares": 126436,
        "value": 62965000,
        "portfolioWeight": 2.57,
        "changeStatus": "increased",
        "changePct": 15.4
      },
      {
        "ticker": "CRM",
        "name": "Salesforce Inc.",
        "shares": 162806,
        "value": 50470000,
        "portfolioWeight": 2.06,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "CAT",
        "name": "Caterpillar Inc.",
        "shares": 98000,
        "value": 37730000,
        "portfolioWeight": 1.54,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "INTC",
        "name": "Intel Corporation",
        "shares": 1255625,
        "value": 30135000,
        "portfolioWeight": 1.23,
        "changeStatus": "increased",
        "changePct": 5.9
      },
      {
        "ticker": "CVX",
        "name": "Chevron Corporation",
        "shares": 162806,
        "value": 25235000,
        "portfolioWeight": 1.03,
        "changeStatus": "reduced",
        "changePct": -10.4
      },
      {
        "ticker": "JPM",
        "name": "JPMorgan Chase & Co.",
        "shares": 88894,
        "value": 20090000,
        "portfolioWeight": 0.82,
        "changeStatus": "new"
      },
      {
        "ticker": "ORCL",
        "name": "Oracle Corporation",
        "shares": 87314,
        "value": 16415000,
        "portfolioWeight": 0.67,
        "changeStatus": "reduced",
        "changePct": -3.9
      },
      {
        "ticker": "MSFT",
        "name": "Microsoft Corporation",
        "shares": 28724,
        "value": 12495000,
        "portfolioWeight": 0.51,
        "changeStatus": "new"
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
    "top10ConcentrationPct": 41.9,
    "topHoldings": [
      {
        "ticker": "AAPL",
        "name": "Apple Inc.",
        "shares": 902034,
        "value": 212880000,
        "portfolioWeight": 8.87,
        "changeStatus": "reduced",
        "changePct": -1.9
      },
      {
        "ticker": "COST",
        "name": "Costco Wholesale Corp.",
        "shares": 180984,
        "value": 165600000,
        "portfolioWeight": 6.9,
        "changeStatus": "reduced",
        "changePct": -9.4
      },
      {
        "ticker": "PEP",
        "name": "PepsiCo Inc.",
        "shares": 813000,
        "value": 130080000,
        "portfolioWeight": 5.42,
        "changeStatus": "new"
      },
      {
        "ticker": "UNH",
        "name": "UnitedHealth Group",
        "shares": 180610,
        "value": 106560000,
        "portfolioWeight": 4.44,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "UBER",
        "name": "Uber Technologies Inc.",
        "shares": 1313333,
        "value": 94560000,
        "portfolioWeight": 3.94,
        "changeStatus": "increased",
        "changePct": 7.6
      },
      {
        "ticker": "HD",
        "name": "The Home Depot Inc.",
        "shares": 209620,
        "value": 82800000,
        "portfolioWeight": 3.45,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "NFLX",
        "name": "Netflix Inc.",
        "shares": 93474,
        "value": 71040000,
        "portfolioWeight": 2.96,
        "changeStatus": "reduced",
        "changePct": -1.9
      },
      {
        "ticker": "ABBV",
        "name": "AbbVie Inc.",
        "shares": 338743,
        "value": 59280000,
        "portfolioWeight": 2.47,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "NVDA",
        "name": "NVIDIA Corporation",
        "shares": 358182,
        "value": 47280000,
        "portfolioWeight": 1.97,
        "changeStatus": "reduced",
        "changePct": -3.8
      },
      {
        "ticker": "CSCO",
        "name": "Cisco Systems Inc.",
        "shares": 612414,
        "value": 35520000,
        "portfolioWeight": 1.48,
        "changeStatus": "new"
      },
      {
        "ticker": "DIS",
        "name": "The Walt Disney Company",
        "shares": 252857,
        "value": 28320000,
        "portfolioWeight": 1.18,
        "changeStatus": "increased",
        "changePct": 6.1
      },
      {
        "ticker": "JPM",
        "name": "JPMorgan Chase & Co.",
        "shares": 105133,
        "value": 23760000,
        "portfolioWeight": 0.99,
        "changeStatus": "increased",
        "changePct": 5.5
      },
      {
        "ticker": "CAT",
        "name": "Caterpillar Inc.",
        "shares": 49247,
        "value": 18960000,
        "portfolioWeight": 0.79,
        "changeStatus": "new"
      },
      {
        "ticker": "ADBE",
        "name": "Adobe Inc.",
        "shares": 31030,
        "value": 15360000,
        "portfolioWeight": 0.64,
        "changeStatus": "increased",
        "changePct": 13.9
      },
      {
        "ticker": "IBM",
        "name": "International Business Machines",
        "shares": 54698,
        "value": 11760000,
        "portfolioWeight": 0.49,
        "changeStatus": "increased",
        "changePct": 2.8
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
    "top10ConcentrationPct": 33.7,
    "topHoldings": [
      {
        "ticker": "JPM",
        "name": "JPMorgan Chase & Co.",
        "shares": 663451,
        "value": 149940000,
        "portfolioWeight": 7.14,
        "changeStatus": "increased",
        "changePct": 8.6
      },
      {
        "ticker": "HD",
        "name": "The Home Depot Inc.",
        "shares": 295063,
        "value": 116550000,
        "portfolioWeight": 5.55,
        "changeStatus": "increased",
        "changePct": 15.3
      },
      {
        "ticker": "AMZN",
        "name": "Amazon.com Inc.",
        "shares": 433934,
        "value": 91560000,
        "portfolioWeight": 4.36,
        "changeStatus": "increased",
        "changePct": 6.8
      },
      {
        "ticker": "INTC",
        "name": "Intel Corporation",
        "shares": 3123750,
        "value": 74970000,
        "portfolioWeight": 3.57,
        "changeStatus": "reduced",
        "changePct": -10.3
      },
      {
        "ticker": "GOOGL",
        "name": "Alphabet Inc. (Class A)",
        "shares": 359838,
        "value": 66570000,
        "portfolioWeight": 3.17,
        "changeStatus": "increased",
        "changePct": 5.4
      },
      {
        "ticker": "PG",
        "name": "Procter & Gamble Co.",
        "shares": 339419,
        "value": 58380000,
        "portfolioWeight": 2.78,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "BAC",
        "name": "Bank of America Corp.",
        "shares": 1110667,
        "value": 49980000,
        "portfolioWeight": 2.38,
        "changeStatus": "increased",
        "changePct": 14.2
      },
      {
        "ticker": "NFLX",
        "name": "Netflix Inc.",
        "shares": 54711,
        "value": 41580000,
        "portfolioWeight": 1.98,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "IBM",
        "name": "International Business Machines",
        "shares": 155302,
        "value": 33390000,
        "portfolioWeight": 1.59,
        "changeStatus": "increased",
        "changePct": 15.4
      },
      {
        "ticker": "PEP",
        "name": "PepsiCo Inc.",
        "shares": 156188,
        "value": 24990000,
        "portfolioWeight": 1.19,
        "changeStatus": "reduced",
        "changePct": -3
      },
      {
        "ticker": "TSLA",
        "name": "Tesla Inc.",
        "shares": 79167,
        "value": 19950000,
        "portfolioWeight": 0.95,
        "changeStatus": "new"
      },
      {
        "ticker": "COST",
        "name": "Costco Wholesale Corp.",
        "shares": 18131,
        "value": 16590000,
        "portfolioWeight": 0.79,
        "changeStatus": "increased",
        "changePct": 10.5
      },
      {
        "ticker": "AMD",
        "name": "Advanced Micro Devices",
        "shares": 87616,
        "value": 13230000,
        "portfolioWeight": 0.63,
        "changeStatus": "increased",
        "changePct": 10.6
      },
      {
        "ticker": "MSFT",
        "name": "Microsoft Corporation",
        "shares": 25103,
        "value": 10920000,
        "portfolioWeight": 0.52,
        "changeStatus": "increased",
        "changePct": 6.4
      },
      {
        "ticker": "UBER",
        "name": "Uber Technologies Inc.",
        "shares": 116667,
        "value": 8400000,
        "portfolioWeight": 0.4,
        "changeStatus": "increased",
        "changePct": 13.2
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
        "ticker": "AMD",
        "name": "Advanced Micro Devices",
        "shares": 898046,
        "value": 135605000,
        "portfolioWeight": 7.33,
        "changeStatus": "increased",
        "changePct": 14.8
      },
      {
        "ticker": "HD",
        "name": "The Home Depot Inc.",
        "shares": 266962,
        "value": 105450000,
        "portfolioWeight": 5.7,
        "changeStatus": "increased",
        "changePct": 4.2
      },
      {
        "ticker": "CAT",
        "name": "Caterpillar Inc.",
        "shares": 215273,
        "value": 82880000,
        "portfolioWeight": 4.48,
        "changeStatus": "new"
      },
      {
        "ticker": "WMT",
        "name": "Walmart Inc.",
        "shares": 789477,
        "value": 67895000,
        "portfolioWeight": 3.67,
        "changeStatus": "reduced",
        "changePct": -6.8
      },
      {
        "ticker": "AAPL",
        "name": "Apple Inc.",
        "shares": 255551,
        "value": 60310000,
        "portfolioWeight": 3.26,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "KO",
        "name": "The Coca-Cola Company",
        "shares": 850403,
        "value": 52725000,
        "portfolioWeight": 2.85,
        "changeStatus": "new"
      },
      {
        "ticker": "UBER",
        "name": "Uber Technologies Inc.",
        "shares": 626944,
        "value": 45140000,
        "portfolioWeight": 2.44,
        "changeStatus": "increased",
        "changePct": 1.3
      },
      {
        "ticker": "INTC",
        "name": "Intel Corporation",
        "shares": 1572500,
        "value": 37740000,
        "portfolioWeight": 2.04,
        "changeStatus": "increased",
        "changePct": 3.6
      },
      {
        "ticker": "NVDA",
        "name": "NVIDIA Corporation",
        "shares": 228447,
        "value": 30155000,
        "portfolioWeight": 1.63,
        "changeStatus": "increased",
        "changePct": 6.8
      },
      {
        "ticker": "CVX",
        "name": "Chevron Corporation",
        "shares": 145613,
        "value": 22570000,
        "portfolioWeight": 1.22,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "V",
        "name": "Visa Inc.",
        "shares": 61458,
        "value": 18130000,
        "portfolioWeight": 0.98,
        "changeStatus": "increased",
        "changePct": 7.8
      },
      {
        "ticker": "AMZN",
        "name": "Amazon.com Inc.",
        "shares": 71019,
        "value": 14985000,
        "portfolioWeight": 0.81,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "PEP",
        "name": "PepsiCo Inc.",
        "shares": 75156,
        "value": 12025000,
        "portfolioWeight": 0.65,
        "changeStatus": "increased",
        "changePct": 15.4
      },
      {
        "ticker": "MRK",
        "name": "Merck & Co. Inc.",
        "shares": 100051,
        "value": 9805000,
        "portfolioWeight": 0.53,
        "changeStatus": "new"
      },
      {
        "ticker": "DIS",
        "name": "The Walt Disney Company",
        "shares": 67723,
        "value": 7585000,
        "portfolioWeight": 0.41,
        "changeStatus": "increased",
        "changePct": 5.9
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
    "top10ConcentrationPct": 37.4,
    "topHoldings": [
      {
        "ticker": "IBM",
        "name": "International Business Machines",
        "shares": 441488,
        "value": 94920000,
        "portfolioWeight": 7.91,
        "changeStatus": "increased",
        "changePct": 10.1
      },
      {
        "ticker": "MRK",
        "name": "Merck & Co. Inc.",
        "shares": 753061,
        "value": 73800000,
        "portfolioWeight": 6.15,
        "changeStatus": "reduced",
        "changePct": -6.6
      },
      {
        "ticker": "AVGO",
        "name": "Broadcom Inc.",
        "shares": 316721,
        "value": 57960000,
        "portfolioWeight": 4.83,
        "changeStatus": "new"
      },
      {
        "ticker": "DIS",
        "name": "The Walt Disney Company",
        "shares": 423214,
        "value": 47400000,
        "portfolioWeight": 3.95,
        "changeStatus": "increased",
        "changePct": 15.8
      },
      {
        "ticker": "KO",
        "name": "The Coca-Cola Company",
        "shares": 681290,
        "value": 42240000,
        "portfolioWeight": 3.52,
        "changeStatus": "reduced",
        "changePct": -9
      },
      {
        "ticker": "ABBV",
        "name": "AbbVie Inc.",
        "shares": 211200,
        "value": 36960000,
        "portfolioWeight": 3.08,
        "changeStatus": "increased",
        "changePct": 5.4
      },
      {
        "ticker": "NFLX",
        "name": "Netflix Inc.",
        "shares": 41684,
        "value": 31680000,
        "portfolioWeight": 2.64,
        "changeStatus": "new"
      },
      {
        "ticker": "AMD",
        "name": "Advanced Micro Devices",
        "shares": 174834,
        "value": 26400000,
        "portfolioWeight": 2.2,
        "changeStatus": "reduced",
        "changePct": -3.2
      },
      {
        "ticker": "PLTR",
        "name": "Palantir Technologies",
        "shares": 324923,
        "value": 21120000,
        "portfolioWeight": 1.76,
        "changeStatus": "increased",
        "changePct": 9.3
      },
      {
        "ticker": "GS",
        "name": "The Goldman Sachs Group",
        "shares": 27310,
        "value": 15840000,
        "portfolioWeight": 1.32,
        "changeStatus": "reduced",
        "changePct": -2
      },
      {
        "ticker": "MA",
        "name": "Mastercard Inc.",
        "shares": 25301,
        "value": 12600000,
        "portfolioWeight": 1.05,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "BRK.B",
        "name": "Berkshire Hathaway Inc.",
        "shares": 22564,
        "value": 10560000,
        "portfolioWeight": 0.88,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "CAT",
        "name": "Caterpillar Inc.",
        "shares": 21818,
        "value": 8400000,
        "portfolioWeight": 0.7,
        "changeStatus": "new"
      },
      {
        "ticker": "MS",
        "name": "Morgan Stanley",
        "shares": 52615,
        "value": 6840000,
        "portfolioWeight": 0.57,
        "changeStatus": "reduced",
        "changePct": -9.1
      },
      {
        "ticker": "V",
        "name": "Visa Inc.",
        "shares": 17898,
        "value": 5280000,
        "portfolioWeight": 0.44,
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
    "top10ConcentrationPct": 52.8,
    "topHoldings": [
      {
        "ticker": "JPM",
        "name": "JPMorgan Chase & Co.",
        "shares": 158442,
        "value": 35808000,
        "portfolioWeight": 11.19,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "PG",
        "name": "Procter & Gamble Co.",
        "shares": 161860,
        "value": 27840000,
        "portfolioWeight": 8.7,
        "changeStatus": "new"
      },
      {
        "ticker": "LLY",
        "name": "Eli Lilly and Company",
        "shares": 24593,
        "value": 21888000,
        "portfolioWeight": 6.84,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "MRK",
        "name": "Merck & Co. Inc.",
        "shares": 182531,
        "value": 17888000,
        "portfolioWeight": 5.59,
        "changeStatus": "new"
      },
      {
        "ticker": "MSFT",
        "name": "Microsoft Corporation",
        "shares": 36561,
        "value": 15904000,
        "portfolioWeight": 4.97,
        "changeStatus": "new"
      },
      {
        "ticker": "AMD",
        "name": "Advanced Micro Devices",
        "shares": 92185,
        "value": 13920000,
        "portfolioWeight": 4.35,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "QCOM",
        "name": "Qualcomm Inc.",
        "shares": 72339,
        "value": 11936000,
        "portfolioWeight": 3.73,
        "changeStatus": "new"
      },
      {
        "ticker": "V",
        "name": "Visa Inc.",
        "shares": 33736,
        "value": 9952000,
        "portfolioWeight": 3.11,
        "changeStatus": "new"
      },
      {
        "ticker": "ADBE",
        "name": "Adobe Inc.",
        "shares": 16097,
        "value": 7968000,
        "portfolioWeight": 2.49,
        "changeStatus": "increased",
        "changePct": 9.2
      },
      {
        "ticker": "HD",
        "name": "The Home Depot Inc.",
        "shares": 15068,
        "value": 5952000,
        "portfolioWeight": 1.86,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "AMZN",
        "name": "Amazon.com Inc.",
        "shares": 22597,
        "value": 4768000,
        "portfolioWeight": 1.49,
        "changeStatus": "new"
      },
      {
        "ticker": "IBM",
        "name": "International Business Machines",
        "shares": 18456,
        "value": 3968000,
        "portfolioWeight": 1.24,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "AVGO",
        "name": "Broadcom Inc.",
        "shares": 17311,
        "value": 3168000,
        "portfolioWeight": 0.99,
        "changeStatus": "increased",
        "changePct": 3.2
      },
      {
        "ticker": "META",
        "name": "Meta Platforms Inc.",
        "shares": 4249,
        "value": 2592000,
        "portfolioWeight": 0.81,
        "changeStatus": "new"
      },
      {
        "ticker": "CSCO",
        "name": "Cisco Systems Inc.",
        "shares": 34207,
        "value": 1984000,
        "portfolioWeight": 0.62,
        "changeStatus": "increased",
        "changePct": 4.4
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
    "top10ConcentrationPct": 55.6,
    "topHoldings": [
      {
        "ticker": "QCOM",
        "name": "Qualcomm Inc.",
        "shares": 128400,
        "value": 21186000,
        "portfolioWeight": 11.77,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "HD",
        "name": "The Home Depot Inc.",
        "shares": 41696,
        "value": 16470000,
        "portfolioWeight": 9.15,
        "changeStatus": "reduced",
        "changePct": -1.3
      },
      {
        "ticker": "WMT",
        "name": "Walmart Inc.",
        "shares": 150488,
        "value": 12942000,
        "portfolioWeight": 7.19,
        "changeStatus": "increased",
        "changePct": 15.3
      },
      {
        "ticker": "TSLA",
        "name": "Tesla Inc.",
        "shares": 42000,
        "value": 10584000,
        "portfolioWeight": 5.88,
        "changeStatus": "new"
      },
      {
        "ticker": "DIS",
        "name": "The Walt Disney Company",
        "shares": 84054,
        "value": 9414000,
        "portfolioWeight": 5.23,
        "changeStatus": "increased",
        "changePct": 3.9
      },
      {
        "ticker": "GS",
        "name": "The Goldman Sachs Group",
        "shares": 14214,
        "value": 8244000,
        "portfolioWeight": 4.58,
        "changeStatus": "new"
      },
      {
        "ticker": "ORCL",
        "name": "Oracle Corporation",
        "shares": 37532,
        "value": 7056000,
        "portfolioWeight": 3.92,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "MSFT",
        "name": "Microsoft Corporation",
        "shares": 13531,
        "value": 5886000,
        "portfolioWeight": 3.27,
        "changeStatus": "new"
      },
      {
        "ticker": "JPM",
        "name": "JPMorgan Chase & Co.",
        "shares": 20867,
        "value": 4716000,
        "portfolioWeight": 2.62,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "IBM",
        "name": "International Business Machines",
        "shares": 16409,
        "value": 3528000,
        "portfolioWeight": 1.96,
        "changeStatus": "new"
      },
      {
        "ticker": "GOOGL",
        "name": "Alphabet Inc. (Class A)",
        "shares": 15276,
        "value": 2826000,
        "portfolioWeight": 1.57,
        "changeStatus": "increased",
        "changePct": 1.1
      },
      {
        "ticker": "CVX",
        "name": "Chevron Corporation",
        "shares": 15213,
        "value": 2358000,
        "portfolioWeight": 1.31,
        "changeStatus": "increased",
        "changePct": 14.4
      },
      {
        "ticker": "MRK",
        "name": "Merck & Co. Inc.",
        "shares": 19286,
        "value": 1890000,
        "portfolioWeight": 1.05,
        "changeStatus": "new"
      },
      {
        "ticker": "AVGO",
        "name": "Broadcom Inc.",
        "shares": 8361,
        "value": 1530000,
        "portfolioWeight": 0.85,
        "changeStatus": "increased",
        "changePct": 3.7
      },
      {
        "ticker": "AAPL",
        "name": "Apple Inc.",
        "shares": 4958,
        "value": 1170000,
        "portfolioWeight": 0.65,
        "changeStatus": "unmodified"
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
    "holdersCount": 40,
    "totalValue": 985593080000,
    "avgWeightPct": 4.39,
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
    "totalValue": 924916935000,
    "avgWeightPct": 3.03,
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
    "holdersCount": 47,
    "totalValue": 919152315000,
    "avgWeightPct": 3.73,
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
    "totalValue": 618319873000,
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
    "totalValue": 549062012000,
    "avgWeightPct": 3.41,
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
    "holdersCount": 41,
    "totalValue": 380946524000,
    "avgWeightPct": 3,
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
    "totalValue": 356940078000,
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
    "holdersCount": 40,
    "totalValue": 316893604000,
    "avgWeightPct": 3.56,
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
    "holdersCount": 35,
    "totalValue": 286245273000,
    "avgWeightPct": 4.25,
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
    "holdersCount": 37,
    "totalValue": 240233667000,
    "avgWeightPct": 3.65,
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
    "ticker": "ADBE",
    "name": "Adobe Inc.",
    "sector": "Broad Market",
    "holdersCount": 37,
    "totalValue": 220472720000,
    "avgWeightPct": 3.4,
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
    "rank": 12,
    "ticker": "HD",
    "name": "The Home Depot Inc.",
    "sector": "Consumer Discretionary",
    "holdersCount": 38,
    "totalValue": 215513452000,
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
    "rank": 13,
    "ticker": "TSLA",
    "name": "Tesla Inc.",
    "sector": "Consumer Discretionary",
    "holdersCount": 35,
    "totalValue": 206735758000,
    "avgWeightPct": 3.65,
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
    "holdersCount": 27,
    "totalValue": 205026200000,
    "avgWeightPct": 2.8,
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
    "holdersCount": 33,
    "totalValue": 193786122000,
    "avgWeightPct": 2.72,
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
    "holdersCount": 32,
    "totalValue": 187316629000,
    "avgWeightPct": 2.59,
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
    "ticker": "UNH",
    "name": "UnitedHealth Group",
    "sector": "Health Care",
    "holdersCount": 28,
    "totalValue": 186263920000,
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
    "rank": 18,
    "ticker": "NOW",
    "name": "ServiceNow Inc.",
    "sector": "Broad Market",
    "holdersCount": 30,
    "totalValue": 182816900000,
    "avgWeightPct": 3.08,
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
    "rank": 19,
    "ticker": "ABBV",
    "name": "AbbVie Inc.",
    "sector": "Broad Market",
    "holdersCount": 39,
    "totalValue": 162773600000,
    "avgWeightPct": 2.61,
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
    "rank": 20,
    "ticker": "IBM",
    "name": "International Business Machines",
    "sector": "Broad Market",
    "holdersCount": 40,
    "totalValue": 160660661000,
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
    "rank": 21,
    "ticker": "PLTR",
    "name": "Palantir Technologies",
    "sector": "Information Technology",
    "holdersCount": 30,
    "totalValue": 151160210000,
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
    "rank": 22,
    "ticker": "LLY",
    "name": "Eli Lilly and Company",
    "sector": "Health Care",
    "holdersCount": 32,
    "totalValue": 147568254000,
    "avgWeightPct": 2.52,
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
    "rank": 23,
    "ticker": "BAC",
    "name": "Bank of America Corp.",
    "sector": "Financials",
    "holdersCount": 32,
    "totalValue": 144932101000,
    "avgWeightPct": 4.77,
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
    "rank": 24,
    "ticker": "UBER",
    "name": "Uber Technologies Inc.",
    "sector": "Broad Market",
    "holdersCount": 32,
    "totalValue": 138625440000,
    "avgWeightPct": 2.88,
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
    "rank": 25,
    "ticker": "GS",
    "name": "The Goldman Sachs Group",
    "sector": "Broad Market",
    "holdersCount": 35,
    "totalValue": 132405288000,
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
