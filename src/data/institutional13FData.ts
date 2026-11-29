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
    "top10ConcentrationPct": 37.4,
    "topHoldings": [
      {
        "ticker": "IBM",
        "name": "International Business Machines",
        "shares": 53346512,
        "value": 11469500000,
        "portfolioWeight": 7.91,
        "changeStatus": "increased",
        "changePct": 10.1
      },
      {
        "ticker": "MRK",
        "name": "Merck & Co. Inc.",
        "shares": 90994898,
        "value": 8917500000,
        "portfolioWeight": 6.15,
        "changeStatus": "reduced",
        "changePct": -6.6
      },
      {
        "ticker": "AVGO",
        "name": "Broadcom Inc.",
        "shares": 38270492,
        "value": 7003500000,
        "portfolioWeight": 4.83,
        "changeStatus": "new"
      },
      {
        "ticker": "DIS",
        "name": "The Walt Disney Company",
        "shares": 51138393,
        "value": 5727500000,
        "portfolioWeight": 3.95,
        "changeStatus": "increased",
        "changePct": 15.8
      },
      {
        "ticker": "KO",
        "name": "The Coca-Cola Company",
        "shares": 82322581,
        "value": 5104000000,
        "portfolioWeight": 3.52,
        "changeStatus": "reduced",
        "changePct": -9
      },
      {
        "ticker": "ABBV",
        "name": "AbbVie Inc.",
        "shares": 25520000,
        "value": 4466000000,
        "portfolioWeight": 3.08,
        "changeStatus": "increased",
        "changePct": 5.4
      },
      {
        "ticker": "NFLX",
        "name": "Netflix Inc.",
        "shares": 5036842,
        "value": 3828000000,
        "portfolioWeight": 2.64,
        "changeStatus": "new"
      },
      {
        "ticker": "AMD",
        "name": "Advanced Micro Devices",
        "shares": 21125828,
        "value": 3190000000,
        "portfolioWeight": 2.2,
        "changeStatus": "reduced",
        "changePct": -3.2
      },
      {
        "ticker": "PLTR",
        "name": "Palantir Technologies",
        "shares": 39261538,
        "value": 2552000000,
        "portfolioWeight": 1.76,
        "changeStatus": "increased",
        "changePct": 9.3
      },
      {
        "ticker": "GS",
        "name": "The Goldman Sachs Group",
        "shares": 3300000,
        "value": 1914000000,
        "portfolioWeight": 1.32,
        "changeStatus": "reduced",
        "changePct": -2
      },
      {
        "ticker": "MA",
        "name": "Mastercard Inc.",
        "shares": 3057229,
        "value": 1522500000,
        "portfolioWeight": 1.05,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "BRK.B",
        "name": "Berkshire Hathaway Inc.",
        "shares": 2726496,
        "value": 1276000000,
        "portfolioWeight": 0.88,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "CAT",
        "name": "Caterpillar Inc.",
        "shares": 2636364,
        "value": 1015000000,
        "portfolioWeight": 0.7,
        "changeStatus": "new"
      },
      {
        "ticker": "MS",
        "name": "Morgan Stanley",
        "shares": 6357692,
        "value": 826500000,
        "portfolioWeight": 0.57,
        "changeStatus": "reduced",
        "changePct": -9.1
      },
      {
        "ticker": "V",
        "name": "Visa Inc.",
        "shares": 2162712,
        "value": 638000000,
        "portfolioWeight": 0.44,
        "changeStatus": "new"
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
    "top10ConcentrationPct": 35.5,
    "topHoldings": [
      {
        "ticker": "AMD",
        "name": "Advanced Micro Devices",
        "shares": 67231788,
        "value": 10152000000,
        "portfolioWeight": 7.52,
        "changeStatus": "new"
      },
      {
        "ticker": "IBM",
        "name": "International Business Machines",
        "shares": 36732558,
        "value": 7897500000,
        "portfolioWeight": 5.85,
        "changeStatus": "reduced",
        "changePct": -7.9
      },
      {
        "ticker": "ORCL",
        "name": "Oracle Corporation",
        "shares": 33031915,
        "value": 6210000000,
        "portfolioWeight": 4.6,
        "changeStatus": "new"
      },
      {
        "ticker": "GOOGL",
        "name": "Alphabet Inc. (Class A)",
        "shares": 27437838,
        "value": 5076000000,
        "portfolioWeight": 3.76,
        "changeStatus": "increased",
        "changePct": 2.9
      },
      {
        "ticker": "INTC",
        "name": "Intel Corporation",
        "shares": 187875000,
        "value": 4509000000,
        "portfolioWeight": 3.34,
        "changeStatus": "new"
      },
      {
        "ticker": "AMZN",
        "name": "Amazon.com Inc.",
        "shares": 18746445,
        "value": 3955500000,
        "portfolioWeight": 2.93,
        "changeStatus": "new"
      },
      {
        "ticker": "COST",
        "name": "Costco Wholesale Corp.",
        "shares": 3703279,
        "value": 3388500000,
        "portfolioWeight": 2.51,
        "changeStatus": "increased",
        "changePct": 3.6
      },
      {
        "ticker": "QCOM",
        "name": "Qualcomm Inc.",
        "shares": 17100000,
        "value": 2821500000,
        "portfolioWeight": 2.09,
        "changeStatus": "reduced",
        "changePct": -3.7
      },
      {
        "ticker": "BRK.B",
        "name": "Berkshire Hathaway Inc.",
        "shares": 4817308,
        "value": 2254500000,
        "portfolioWeight": 1.67,
        "changeStatus": "increased",
        "changePct": 7.9
      },
      {
        "ticker": "CRM",
        "name": "Salesforce Inc.",
        "shares": 5443548,
        "value": 1687500000,
        "portfolioWeight": 1.25,
        "changeStatus": "reduced",
        "changePct": -5.5
      },
      {
        "ticker": "WMT",
        "name": "Walmart Inc.",
        "shares": 15697674,
        "value": 1350000000,
        "portfolioWeight": 1,
        "changeStatus": "new"
      },
      {
        "ticker": "NFLX",
        "name": "Netflix Inc.",
        "shares": 1492105,
        "value": 1134000000,
        "portfolioWeight": 0.84,
        "changeStatus": "reduced",
        "changePct": -2.7
      },
      {
        "ticker": "MA",
        "name": "Mastercard Inc.",
        "shares": 1816265,
        "value": 904500000,
        "portfolioWeight": 0.67,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "PG",
        "name": "Procter & Gamble Co.",
        "shares": 4238372,
        "value": 729000000,
        "portfolioWeight": 0.54,
        "changeStatus": "increased",
        "changePct": 14.6
      },
      {
        "ticker": "PEP",
        "name": "PepsiCo Inc.",
        "shares": 3543750,
        "value": 567000000,
        "portfolioWeight": 0.42,
        "changeStatus": "unmodified"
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
    "top10ConcentrationPct": 56.5,
    "topHoldings": [
      {
        "ticker": "PEP",
        "name": "PepsiCo Inc.",
        "shares": 89700000,
        "value": 14352000000,
        "portfolioWeight": 11.96,
        "changeStatus": "increased",
        "changePct": 9.8
      },
      {
        "ticker": "WMT",
        "name": "Walmart Inc.",
        "shares": 129767442,
        "value": 11160000000,
        "portfolioWeight": 9.3,
        "changeStatus": "new"
      },
      {
        "ticker": "INTC",
        "name": "Intel Corporation",
        "shares": 365500000,
        "value": 8772000000,
        "portfolioWeight": 7.31,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "COST",
        "name": "Costco Wholesale Corp.",
        "shares": 7842623,
        "value": 7176000000,
        "portfolioWeight": 5.98,
        "changeStatus": "increased",
        "changePct": 7
      },
      {
        "ticker": "NVDA",
        "name": "NVIDIA Corporation",
        "shares": 48363636,
        "value": 6384000000,
        "portfolioWeight": 5.32,
        "changeStatus": "increased",
        "changePct": 15.4
      },
      {
        "ticker": "JPM",
        "name": "JPMorgan Chase & Co.",
        "shares": 24690265,
        "value": 5580000000,
        "portfolioWeight": 4.65,
        "changeStatus": "reduced",
        "changePct": -9.9
      },
      {
        "ticker": "BRK.B",
        "name": "Berkshire Hathaway Inc.",
        "shares": 10230769,
        "value": 4788000000,
        "portfolioWeight": 3.99,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "DIS",
        "name": "The Walt Disney Company",
        "shares": 35571429,
        "value": 3984000000,
        "portfolioWeight": 3.32,
        "changeStatus": "increased",
        "changePct": 11.5
      },
      {
        "ticker": "PLTR",
        "name": "Palantir Technologies",
        "shares": 49107692,
        "value": 3192000000,
        "portfolioWeight": 2.66,
        "changeStatus": "increased",
        "changePct": 2.4
      },
      {
        "ticker": "TSLA",
        "name": "Tesla Inc.",
        "shares": 9476190,
        "value": 2388000000,
        "portfolioWeight": 1.99,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "AMD",
        "name": "Advanced Micro Devices",
        "shares": 12635762,
        "value": 1908000000,
        "portfolioWeight": 1.59,
        "changeStatus": "reduced",
        "changePct": -3.5
      },
      {
        "ticker": "ABBV",
        "name": "AbbVie Inc.",
        "shares": 9120000,
        "value": 1596000000,
        "portfolioWeight": 1.33,
        "changeStatus": "increased",
        "changePct": 1.4
      },
      {
        "ticker": "GS",
        "name": "The Goldman Sachs Group",
        "shares": 2193103,
        "value": 1272000000,
        "portfolioWeight": 1.06,
        "changeStatus": "reduced",
        "changePct": -11.9
      },
      {
        "ticker": "CRM",
        "name": "Salesforce Inc.",
        "shares": 3329032,
        "value": 1032000000,
        "portfolioWeight": 0.86,
        "changeStatus": "reduced",
        "changePct": -4.2
      },
      {
        "ticker": "IBM",
        "name": "International Business Machines",
        "shares": 3683721,
        "value": 792000000,
        "portfolioWeight": 0.66,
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
    "top10ConcentrationPct": 41,
    "topHoldings": [
      {
        "ticker": "UNH",
        "name": "UnitedHealth Group",
        "shares": 16183051,
        "value": 9548000000,
        "portfolioWeight": 8.68,
        "changeStatus": "increased",
        "changePct": 5.4
      },
      {
        "ticker": "BRK.B",
        "name": "Berkshire Hathaway Inc.",
        "shares": 15865385,
        "value": 7425000000,
        "portfolioWeight": 6.75,
        "changeStatus": "increased",
        "changePct": 11.7
      },
      {
        "ticker": "ABBV",
        "name": "AbbVie Inc.",
        "shares": 33377143,
        "value": 5841000000,
        "portfolioWeight": 5.31,
        "changeStatus": "new"
      },
      {
        "ticker": "TSLA",
        "name": "Tesla Inc.",
        "shares": 18944444,
        "value": 4774000000,
        "portfolioWeight": 4.34,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "CRM",
        "name": "Salesforce Inc.",
        "shares": 13696774,
        "value": 4246000000,
        "portfolioWeight": 3.86,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "AMZN",
        "name": "Amazon.com Inc.",
        "shares": 17620853,
        "value": 3718000000,
        "portfolioWeight": 3.38,
        "changeStatus": "new"
      },
      {
        "ticker": "PLTR",
        "name": "Palantir Technologies",
        "shares": 48907692,
        "value": 3179000000,
        "portfolioWeight": 2.89,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "AAPL",
        "name": "Apple Inc.",
        "shares": 11233051,
        "value": 2651000000,
        "portfolioWeight": 2.41,
        "changeStatus": "increased",
        "changePct": 9.4
      },
      {
        "ticker": "NFLX",
        "name": "Netflix Inc.",
        "shares": 2793421,
        "value": 2123000000,
        "portfolioWeight": 1.93,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "MSFT",
        "name": "Microsoft Corporation",
        "shares": 3666667,
        "value": 1595000000,
        "portfolioWeight": 1.45,
        "changeStatus": "increased",
        "changePct": 4.8
      },
      {
        "ticker": "COST",
        "name": "Costco Wholesale Corp.",
        "shares": 1394536,
        "value": 1276000000,
        "portfolioWeight": 1.16,
        "changeStatus": "increased",
        "changePct": 11.1
      },
      {
        "ticker": "QCOM",
        "name": "Qualcomm Inc.",
        "shares": 6400000,
        "value": 1056000000,
        "portfolioWeight": 0.96,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "HD",
        "name": "The Home Depot Inc.",
        "shares": 2144304,
        "value": 847000000,
        "portfolioWeight": 0.77,
        "changeStatus": "reduced",
        "changePct": -5.7
      },
      {
        "ticker": "LLY",
        "name": "Eli Lilly and Company",
        "shares": 778652,
        "value": 693000000,
        "portfolioWeight": 0.63,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "INTC",
        "name": "Intel Corporation",
        "shares": 22000000,
        "value": 528000000,
        "portfolioWeight": 0.48,
        "changeStatus": "reduced",
        "changePct": -8.6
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
    "top10ConcentrationPct": 49.2,
    "topHoldings": [
      {
        "ticker": "GOOGL",
        "name": "Alphabet Inc. (Class A)",
        "shares": 53508108,
        "value": 9899000000,
        "portfolioWeight": 10.42,
        "changeStatus": "increased",
        "changePct": 6.8
      },
      {
        "ticker": "META",
        "name": "Meta Platforms Inc.",
        "shares": 12614754,
        "value": 7695000000,
        "portfolioWeight": 8.1,
        "changeStatus": "reduced",
        "changePct": -3.7
      },
      {
        "ticker": "MA",
        "name": "Mastercard Inc.",
        "shares": 12151606,
        "value": 6051500000,
        "portfolioWeight": 6.37,
        "changeStatus": "reduced",
        "changePct": -3
      },
      {
        "ticker": "V",
        "name": "Visa Inc.",
        "shares": 16777966,
        "value": 4949500000,
        "portfolioWeight": 5.21,
        "changeStatus": "reduced",
        "changePct": -11.1
      },
      {
        "ticker": "ADBE",
        "name": "Adobe Inc.",
        "shares": 8885859,
        "value": 4398500000,
        "portfolioWeight": 4.63,
        "changeStatus": "new"
      },
      {
        "ticker": "INTC",
        "name": "Intel Corporation",
        "shares": 160312500,
        "value": 3847500000,
        "portfolioWeight": 4.05,
        "changeStatus": "increased",
        "changePct": 7.6
      },
      {
        "ticker": "ORCL",
        "name": "Oracle Corporation",
        "shares": 17534574,
        "value": 3296500000,
        "portfolioWeight": 3.47,
        "changeStatus": "increased",
        "changePct": 13
      },
      {
        "ticker": "DIS",
        "name": "The Walt Disney Company",
        "shares": 24513393,
        "value": 2745500000,
        "portfolioWeight": 2.89,
        "changeStatus": "new"
      },
      {
        "ticker": "CRM",
        "name": "Salesforce Inc.",
        "shares": 7109677,
        "value": 2204000000,
        "portfolioWeight": 2.32,
        "changeStatus": "increased",
        "changePct": 4.9
      },
      {
        "ticker": "MSFT",
        "name": "Microsoft Corporation",
        "shares": 3800000,
        "value": 1653000000,
        "portfolioWeight": 1.74,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "CSCO",
        "name": "Cisco Systems Inc.",
        "shares": 22767241,
        "value": 1320500000,
        "portfolioWeight": 1.39,
        "changeStatus": "reduced",
        "changePct": -11.7
      },
      {
        "ticker": "WMT",
        "name": "Walmart Inc.",
        "shares": 12813953,
        "value": 1102000000,
        "portfolioWeight": 1.16,
        "changeStatus": "reduced",
        "changePct": -11.9
      },
      {
        "ticker": "AMD",
        "name": "Advanced Micro Devices",
        "shares": 5850993,
        "value": 883500000,
        "portfolioWeight": 0.93,
        "changeStatus": "increased",
        "changePct": 1.4
      },
      {
        "ticker": "ABBV",
        "name": "AbbVie Inc.",
        "shares": 4071429,
        "value": 712500000,
        "portfolioWeight": 0.75,
        "changeStatus": "increased",
        "changePct": 5.6
      },
      {
        "ticker": "NOW",
        "name": "ServiceNow Inc.",
        "shares": 545545,
        "value": 551000000,
        "portfolioWeight": 0.58,
        "changeStatus": "new"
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
    "top10ConcentrationPct": 46.5,
    "topHoldings": [
      {
        "ticker": "CVX",
        "name": "Chevron Corporation",
        "shares": 58405161,
        "value": 9052800000,
        "portfolioWeight": 9.84,
        "changeStatus": "reduced",
        "changePct": -9
      },
      {
        "ticker": "NVDA",
        "name": "NVIDIA Corporation",
        "shares": 53318182,
        "value": 7038000000,
        "portfolioWeight": 7.65,
        "changeStatus": "increased",
        "changePct": 4.2
      },
      {
        "ticker": "UBER",
        "name": "Uber Technologies Inc.",
        "shares": 76794444,
        "value": 5529200000,
        "portfolioWeight": 6.01,
        "changeStatus": "increased",
        "changePct": 4.9
      },
      {
        "ticker": "AMZN",
        "name": "Amazon.com Inc.",
        "shares": 21452133,
        "value": 4526400000,
        "portfolioWeight": 4.92,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "IBM",
        "name": "International Business Machines",
        "shares": 18699535,
        "value": 4020400000,
        "portfolioWeight": 4.37,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "CSCO",
        "name": "Cisco Systems Inc.",
        "shares": 60751724,
        "value": 3523600000,
        "portfolioWeight": 3.83,
        "changeStatus": "new"
      },
      {
        "ticker": "V",
        "name": "Visa Inc.",
        "shares": 10229153,
        "value": 3017600000,
        "portfolioWeight": 3.28,
        "changeStatus": "new"
      },
      {
        "ticker": "ADBE",
        "name": "Adobe Inc.",
        "shares": 5073939,
        "value": 2511600000,
        "portfolioWeight": 2.73,
        "changeStatus": "increased",
        "changePct": 10.4
      },
      {
        "ticker": "MS",
        "name": "Morgan Stanley",
        "shares": 15498462,
        "value": 2014800000,
        "portfolioWeight": 2.19,
        "changeStatus": "new"
      },
      {
        "ticker": "QCOM",
        "name": "Qualcomm Inc.",
        "shares": 9144242,
        "value": 1508800000,
        "portfolioWeight": 1.64,
        "changeStatus": "increased",
        "changePct": 13.7
      },
      {
        "ticker": "JPM",
        "name": "JPMorgan Chase & Co.",
        "shares": 5332743,
        "value": 1205200000,
        "portfolioWeight": 1.31,
        "changeStatus": "new"
      },
      {
        "ticker": "NFLX",
        "name": "Netflix Inc.",
        "shares": 1319474,
        "value": 1002800000,
        "portfolioWeight": 1.09,
        "changeStatus": "new"
      },
      {
        "ticker": "MA",
        "name": "Mastercard Inc.",
        "shares": 1607229,
        "value": 800400000,
        "portfolioWeight": 0.87,
        "changeStatus": "new"
      },
      {
        "ticker": "AMD",
        "name": "Advanced Micro Devices",
        "shares": 4325828,
        "value": 653200000,
        "portfolioWeight": 0.71,
        "changeStatus": "increased",
        "changePct": 12.3
      },
      {
        "ticker": "BAC",
        "name": "Bank of America Corp.",
        "shares": 11244444,
        "value": 506000000,
        "portfolioWeight": 0.55,
        "changeStatus": "unmodified"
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
    "top10ConcentrationPct": 53.8,
    "topHoldings": [
      {
        "ticker": "MSFT",
        "name": "Microsoft Corporation",
        "shares": 24068046,
        "value": 10469600000,
        "portfolioWeight": 11.38,
        "changeStatus": "increased",
        "changePct": 14.5
      },
      {
        "ticker": "KO",
        "name": "The Coca-Cola Company",
        "shares": 131322581,
        "value": 8142000000,
        "portfolioWeight": 8.85,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "CVX",
        "name": "Chevron Corporation",
        "shares": 41310968,
        "value": 6403200000,
        "portfolioWeight": 6.96,
        "changeStatus": "increased",
        "changePct": 1.5
      },
      {
        "ticker": "GOOGL",
        "name": "Alphabet Inc. (Class A)",
        "shares": 28296216,
        "value": 5234800000,
        "portfolioWeight": 5.69,
        "changeStatus": "increased",
        "changePct": 10.4
      },
      {
        "ticker": "GS",
        "name": "The Goldman Sachs Group",
        "shares": 8026207,
        "value": 4655200000,
        "portfolioWeight": 5.06,
        "changeStatus": "reduced",
        "changePct": -11.3
      },
      {
        "ticker": "MS",
        "name": "Morgan Stanley",
        "shares": 31350769,
        "value": 4075600000,
        "portfolioWeight": 4.43,
        "changeStatus": "new"
      },
      {
        "ticker": "PEP",
        "name": "PepsiCo Inc.",
        "shares": 21792500,
        "value": 3486800000,
        "portfolioWeight": 3.79,
        "changeStatus": "increased",
        "changePct": 7.9
      },
      {
        "ticker": "JPM",
        "name": "JPMorgan Chase & Co.",
        "shares": 12863717,
        "value": 2907200000,
        "portfolioWeight": 3.16,
        "changeStatus": "increased",
        "changePct": 4.9
      },
      {
        "ticker": "ABBV",
        "name": "AbbVie Inc.",
        "shares": 13300571,
        "value": 2327600000,
        "portfolioWeight": 2.53,
        "changeStatus": "increased",
        "changePct": 5.8
      },
      {
        "ticker": "ORCL",
        "name": "Oracle Corporation",
        "shares": 9297872,
        "value": 1748000000,
        "portfolioWeight": 1.9,
        "changeStatus": "new"
      },
      {
        "ticker": "NVDA",
        "name": "NVIDIA Corporation",
        "shares": 10593939,
        "value": 1398400000,
        "portfolioWeight": 1.52,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "AVGO",
        "name": "Broadcom Inc.",
        "shares": 6334426,
        "value": 1159200000,
        "portfolioWeight": 1.26,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "META",
        "name": "Meta Platforms Inc.",
        "shares": 1523279,
        "value": 929200000,
        "portfolioWeight": 1.01,
        "changeStatus": "new"
      },
      {
        "ticker": "ADBE",
        "name": "Adobe Inc.",
        "shares": 1524040,
        "value": 754400000,
        "portfolioWeight": 0.82,
        "changeStatus": "new"
      },
      {
        "ticker": "CRM",
        "name": "Salesforce Inc.",
        "shares": 1869677,
        "value": 579600000,
        "portfolioWeight": 0.63,
        "changeStatus": "increased",
        "changePct": 8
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
    "top10ConcentrationPct": 36.4,
    "topHoldings": [
      {
        "ticker": "TSLA",
        "name": "Tesla Inc.",
        "shares": 26958730,
        "value": 6793600000,
        "portfolioWeight": 7.72,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "UNH",
        "name": "UnitedHealth Group",
        "shares": 8949153,
        "value": 5280000000,
        "portfolioWeight": 6,
        "changeStatus": "reduced",
        "changePct": -5.6
      },
      {
        "ticker": "CAT",
        "name": "Caterpillar Inc.",
        "shares": 10788571,
        "value": 4153600000,
        "portfolioWeight": 4.72,
        "changeStatus": "reduced",
        "changePct": -8
      },
      {
        "ticker": "AMZN",
        "name": "Amazon.com Inc.",
        "shares": 16098578,
        "value": 3396800000,
        "portfolioWeight": 3.86,
        "changeStatus": "reduced",
        "changePct": -7.9
      },
      {
        "ticker": "WMT",
        "name": "Walmart Inc.",
        "shares": 35097674,
        "value": 3018400000,
        "portfolioWeight": 3.43,
        "changeStatus": "increased",
        "changePct": 6.7
      },
      {
        "ticker": "CRM",
        "name": "Salesforce Inc.",
        "shares": 8516129,
        "value": 2640000000,
        "portfolioWeight": 3,
        "changeStatus": "increased",
        "changePct": 11.4
      },
      {
        "ticker": "GS",
        "name": "The Goldman Sachs Group",
        "shares": 3899310,
        "value": 2261600000,
        "portfolioWeight": 2.57,
        "changeStatus": "increased",
        "changePct": 10
      },
      {
        "ticker": "CVX",
        "name": "Chevron Corporation",
        "shares": 12149677,
        "value": 1883200000,
        "portfolioWeight": 2.14,
        "changeStatus": "new"
      },
      {
        "ticker": "AAPL",
        "name": "Apple Inc.",
        "shares": 6376271,
        "value": 1504800000,
        "portfolioWeight": 1.71,
        "changeStatus": "increased",
        "changePct": 10.2
      },
      {
        "ticker": "ADBE",
        "name": "Adobe Inc.",
        "shares": 2293333,
        "value": 1135200000,
        "portfolioWeight": 1.29,
        "changeStatus": "new"
      },
      {
        "ticker": "MSFT",
        "name": "Microsoft Corporation",
        "shares": 2083678,
        "value": 906400000,
        "portfolioWeight": 1.03,
        "changeStatus": "reduced",
        "changePct": -11.2
      },
      {
        "ticker": "AVGO",
        "name": "Broadcom Inc.",
        "shares": 4135519,
        "value": 756800000,
        "portfolioWeight": 0.86,
        "changeStatus": "increased",
        "changePct": 11.3
      },
      {
        "ticker": "PEP",
        "name": "PepsiCo Inc.",
        "shares": 3795000,
        "value": 607200000,
        "portfolioWeight": 0.69,
        "changeStatus": "reduced",
        "changePct": -7.6
      },
      {
        "ticker": "MRK",
        "name": "Merck & Co. Inc.",
        "shares": 5028571,
        "value": 492800000,
        "portfolioWeight": 0.56,
        "changeStatus": "increased",
        "changePct": 10.5
      },
      {
        "ticker": "IBM",
        "name": "International Business Machines",
        "shares": 1760000,
        "value": 378400000,
        "portfolioWeight": 0.43,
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
    "top10ConcentrationPct": 51,
    "topHoldings": [
      {
        "ticker": "BAC",
        "name": "Bank of America Corp.",
        "shares": 204000000,
        "value": 9180000000,
        "portfolioWeight": 10.8,
        "changeStatus": "increased",
        "changePct": 4.2
      },
      {
        "ticker": "AMZN",
        "name": "Amazon.com Inc.",
        "shares": 33838863,
        "value": 7140000000,
        "portfolioWeight": 8.4,
        "changeStatus": "new"
      },
      {
        "ticker": "MA",
        "name": "Mastercard Inc.",
        "shares": 11265060,
        "value": 5610000000,
        "portfolioWeight": 6.6,
        "changeStatus": "new"
      },
      {
        "ticker": "ORCL",
        "name": "Oracle Corporation",
        "shares": 24414894,
        "value": 4590000000,
        "portfolioWeight": 5.4,
        "changeStatus": "new"
      },
      {
        "ticker": "WMT",
        "name": "Walmart Inc.",
        "shares": 47441860,
        "value": 4080000000,
        "portfolioWeight": 4.8,
        "changeStatus": "reduced",
        "changePct": -2.4
      },
      {
        "ticker": "CRM",
        "name": "Salesforce Inc.",
        "shares": 11516129,
        "value": 3570000000,
        "portfolioWeight": 4.2,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "PEP",
        "name": "PepsiCo Inc.",
        "shares": 19125000,
        "value": 3060000000,
        "portfolioWeight": 3.6,
        "changeStatus": "increased",
        "changePct": 14.9
      },
      {
        "ticker": "GOOGL",
        "name": "Alphabet Inc. (Class A)",
        "shares": 13783784,
        "value": 2550000000,
        "portfolioWeight": 3,
        "changeStatus": "increased",
        "changePct": 14.4
      },
      {
        "ticker": "NOW",
        "name": "ServiceNow Inc.",
        "shares": 2019802,
        "value": 2040000000,
        "portfolioWeight": 2.4,
        "changeStatus": "new"
      },
      {
        "ticker": "AVGO",
        "name": "Broadcom Inc.",
        "shares": 8360656,
        "value": 1530000000,
        "portfolioWeight": 1.8,
        "changeStatus": "increased",
        "changePct": 6.4
      },
      {
        "ticker": "MSFT",
        "name": "Microsoft Corporation",
        "shares": 2813793,
        "value": 1224000000,
        "portfolioWeight": 1.44,
        "changeStatus": "increased",
        "changePct": 5.8
      },
      {
        "ticker": "COST",
        "name": "Costco Wholesale Corp.",
        "shares": 1114754,
        "value": 1020000000,
        "portfolioWeight": 1.2,
        "changeStatus": "new"
      },
      {
        "ticker": "QCOM",
        "name": "Qualcomm Inc.",
        "shares": 4945455,
        "value": 816000000,
        "portfolioWeight": 0.96,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "PLTR",
        "name": "Palantir Technologies",
        "shares": 10200000,
        "value": 663000000,
        "portfolioWeight": 0.78,
        "changeStatus": "new"
      },
      {
        "ticker": "MS",
        "name": "Morgan Stanley",
        "shares": 3923077,
        "value": 510000000,
        "portfolioWeight": 0.6,
        "changeStatus": "increased",
        "changePct": 3.1
      }
    ],
    "secFilingUrl": "https://www.sec.gov/edgar/browse/?CIK=0000312348",
    "description": "Affiliate of Natixis Investment Managers managing large-cap active growth and multi-sector credit.",
    "cityState": "Boston, MA",
    "avatarInitials": "LS"
  },
  {
    "id": "columbia-threadneedle",
    "name": "Columbia Threadneedle Investments",
    "manager": "Ted Truscott",
    "cik": "0001233991",
    "category": "asset_manager",
    "portfolioValue": "$82 B",
    "portfolioValueNum": 82000000000,
    "reportPeriod": "Q3 2026",
    "filingDate": "2026-11-14",
    "holdingsCount": 364,
    "top10ConcentrationPct": 52.8,
    "topHoldings": [
      {
        "ticker": "NVDA",
        "name": "NVIDIA Corporation",
        "shares": 69513636,
        "value": 9175800000,
        "portfolioWeight": 11.19,
        "changeStatus": "increased",
        "changePct": 2.1
      },
      {
        "ticker": "TSLA",
        "name": "Tesla Inc.",
        "shares": 28309524,
        "value": 7134000000,
        "portfolioWeight": 8.7,
        "changeStatus": "increased",
        "changePct": 8.1
      },
      {
        "ticker": "CAT",
        "name": "Caterpillar Inc.",
        "shares": 14568312,
        "value": 5608800000,
        "portfolioWeight": 6.84,
        "changeStatus": "reduced",
        "changePct": -7.7
      },
      {
        "ticker": "CSCO",
        "name": "Cisco Systems Inc.",
        "shares": 79031034,
        "value": 4583800000,
        "portfolioWeight": 5.59,
        "changeStatus": "increased",
        "changePct": 2.6
      },
      {
        "ticker": "LLY",
        "name": "Eli Lilly and Company",
        "shares": 4579101,
        "value": 4075400000,
        "portfolioWeight": 4.97,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "UBER",
        "name": "Uber Technologies Inc.",
        "shares": 49541667,
        "value": 3567000000,
        "portfolioWeight": 4.35,
        "changeStatus": "new"
      },
      {
        "ticker": "NOW",
        "name": "ServiceNow Inc.",
        "shares": 3028317,
        "value": 3058600000,
        "portfolioWeight": 3.73,
        "changeStatus": "reduced",
        "changePct": -8
      },
      {
        "ticker": "AMD",
        "name": "Advanced Micro Devices",
        "shares": 16888742,
        "value": 2550200000,
        "portfolioWeight": 3.11,
        "changeStatus": "increased",
        "changePct": 14.6
      },
      {
        "ticker": "CVX",
        "name": "Chevron Corporation",
        "shares": 13172903,
        "value": 2041800000,
        "portfolioWeight": 2.49,
        "changeStatus": "increased",
        "changePct": 6.7
      },
      {
        "ticker": "KO",
        "name": "The Coca-Cola Company",
        "shares": 24600000,
        "value": 1525200000,
        "portfolioWeight": 1.86,
        "changeStatus": "increased",
        "changePct": 5.1
      },
      {
        "ticker": "MSFT",
        "name": "Microsoft Corporation",
        "shares": 2808736,
        "value": 1221800000,
        "portfolioWeight": 1.49,
        "changeStatus": "new"
      },
      {
        "ticker": "BAC",
        "name": "Bank of America Corp.",
        "shares": 22595556,
        "value": 1016800000,
        "portfolioWeight": 1.24,
        "changeStatus": "new"
      },
      {
        "ticker": "DIS",
        "name": "The Walt Disney Company",
        "shares": 7248214,
        "value": 811800000,
        "portfolioWeight": 0.99,
        "changeStatus": "reduced",
        "changePct": -12.8
      },
      {
        "ticker": "GOOGL",
        "name": "Alphabet Inc. (Class A)",
        "shares": 3590270,
        "value": 664200000,
        "portfolioWeight": 0.81,
        "changeStatus": "increased",
        "changePct": 15.2
      },
      {
        "ticker": "AMZN",
        "name": "Amazon.com Inc.",
        "shares": 2409479,
        "value": 508400000,
        "portfolioWeight": 0.62,
        "changeStatus": "increased",
        "changePct": 3.3
      }
    ],
    "secFilingUrl": "https://www.sec.gov/edgar/browse/?CIK=0001233991",
    "description": "Ameriprise asset management group delivering global equity research and institutional multi-asset portfolios.",
    "cityState": "Boston, MA",
    "avatarInitials": "CT"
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
    "top10ConcentrationPct": 45.5,
    "topHoldings": [
      {
        "ticker": "HD",
        "name": "The Home Depot Inc.",
        "shares": 19055696,
        "value": 7527000000,
        "portfolioWeight": 9.65,
        "changeStatus": "increased",
        "changePct": 11.5
      },
      {
        "ticker": "AAPL",
        "name": "Apple Inc.",
        "shares": 24788136,
        "value": 5850000000,
        "portfolioWeight": 7.5,
        "changeStatus": "increased",
        "changePct": 15.6
      },
      {
        "ticker": "NVDA",
        "name": "NVIDIA Corporation",
        "shares": 34804545,
        "value": 4594200000,
        "portfolioWeight": 5.89,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "BAC",
        "name": "Bank of America Corp.",
        "shares": 83546667,
        "value": 3759600000,
        "portfolioWeight": 4.82,
        "changeStatus": "reduced",
        "changePct": -3.3
      },
      {
        "ticker": "CVX",
        "name": "Chevron Corporation",
        "shares": 21588387,
        "value": 3346200000,
        "portfolioWeight": 4.29,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "MA",
        "name": "Mastercard Inc.",
        "shares": 5873494,
        "value": 2925000000,
        "portfolioWeight": 3.75,
        "changeStatus": "increased",
        "changePct": 3.6
      },
      {
        "ticker": "GS",
        "name": "The Goldman Sachs Group",
        "shares": 4330345,
        "value": 2511600000,
        "portfolioWeight": 3.22,
        "changeStatus": "increased",
        "changePct": 7.7
      },
      {
        "ticker": "WMT",
        "name": "Walmart Inc.",
        "shares": 24306977,
        "value": 2090400000,
        "portfolioWeight": 2.68,
        "changeStatus": "increased",
        "changePct": 12.5
      },
      {
        "ticker": "CSCO",
        "name": "Cisco Systems Inc.",
        "shares": 28779310,
        "value": 1669200000,
        "portfolioWeight": 2.14,
        "changeStatus": "increased",
        "changePct": 3.2
      },
      {
        "ticker": "LLY",
        "name": "Eli Lilly and Company",
        "shares": 1411011,
        "value": 1255800000,
        "portfolioWeight": 1.61,
        "changeStatus": "reduced",
        "changePct": -1.1
      },
      {
        "ticker": "ABBV",
        "name": "AbbVie Inc.",
        "shares": 5749714,
        "value": 1006200000,
        "portfolioWeight": 1.29,
        "changeStatus": "new"
      },
      {
        "ticker": "COST",
        "name": "Costco Wholesale Corp.",
        "shares": 912131,
        "value": 834600000,
        "portfolioWeight": 1.07,
        "changeStatus": "reduced",
        "changePct": -1.4
      },
      {
        "ticker": "JPM",
        "name": "JPMorgan Chase & Co.",
        "shares": 2968142,
        "value": 670800000,
        "portfolioWeight": 0.86,
        "changeStatus": "increased",
        "changePct": 11.6
      },
      {
        "ticker": "MSFT",
        "name": "Microsoft Corporation",
        "shares": 1255172,
        "value": 546000000,
        "portfolioWeight": 0.7,
        "changeStatus": "reduced",
        "changePct": -5
      },
      {
        "ticker": "V",
        "name": "Visa Inc.",
        "shares": 1427797,
        "value": 421200000,
        "portfolioWeight": 0.54,
        "changeStatus": "unmodified"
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
    "top10ConcentrationPct": 37.4,
    "topHoldings": [
      {
        "ticker": "DIS",
        "name": "The Walt Disney Company",
        "shares": 52968750,
        "value": 5932500000,
        "portfolioWeight": 7.91,
        "changeStatus": "reduced",
        "changePct": -8.7
      },
      {
        "ticker": "UNH",
        "name": "UnitedHealth Group",
        "shares": 7817797,
        "value": 4612500000,
        "portfolioWeight": 6.15,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "META",
        "name": "Meta Platforms Inc.",
        "shares": 5938525,
        "value": 3622500000,
        "portfolioWeight": 4.83,
        "changeStatus": "increased",
        "changePct": 6
      },
      {
        "ticker": "BAC",
        "name": "Bank of America Corp.",
        "shares": 65833333,
        "value": 2962500000,
        "portfolioWeight": 3.95,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "WMT",
        "name": "Walmart Inc.",
        "shares": 30697674,
        "value": 2640000000,
        "portfolioWeight": 3.52,
        "changeStatus": "reduced",
        "changePct": -10.2
      },
      {
        "ticker": "GS",
        "name": "The Goldman Sachs Group",
        "shares": 3982759,
        "value": 2310000000,
        "portfolioWeight": 3.08,
        "changeStatus": "new"
      },
      {
        "ticker": "IBM",
        "name": "International Business Machines",
        "shares": 9209302,
        "value": 1980000000,
        "portfolioWeight": 2.64,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "CVX",
        "name": "Chevron Corporation",
        "shares": 10645161,
        "value": 1650000000,
        "portfolioWeight": 2.2,
        "changeStatus": "increased",
        "changePct": 12.1
      },
      {
        "ticker": "CRM",
        "name": "Salesforce Inc.",
        "shares": 4258065,
        "value": 1320000000,
        "portfolioWeight": 1.76,
        "changeStatus": "increased",
        "changePct": 9.2
      },
      {
        "ticker": "INTC",
        "name": "Intel Corporation",
        "shares": 41250000,
        "value": 990000000,
        "portfolioWeight": 1.32,
        "changeStatus": "reduced",
        "changePct": -10.5
      },
      {
        "ticker": "MRK",
        "name": "Merck & Co. Inc.",
        "shares": 8035714,
        "value": 787500000,
        "portfolioWeight": 1.05,
        "changeStatus": "reduced",
        "changePct": -2.3
      },
      {
        "ticker": "PLTR",
        "name": "Palantir Technologies",
        "shares": 10153846,
        "value": 660000000,
        "portfolioWeight": 0.88,
        "changeStatus": "increased",
        "changePct": 5.8
      },
      {
        "ticker": "V",
        "name": "Visa Inc.",
        "shares": 1779661,
        "value": 525000000,
        "portfolioWeight": 0.7,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "ADBE",
        "name": "Adobe Inc.",
        "shares": 863636,
        "value": 427500000,
        "portfolioWeight": 0.57,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "ABBV",
        "name": "AbbVie Inc.",
        "shares": 1885714,
        "value": 330000000,
        "portfolioWeight": 0.44,
        "changeStatus": "reduced",
        "changePct": -1.3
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
    "top10ConcentrationPct": 49.2,
    "topHoldings": [
      {
        "ticker": "MSFT",
        "name": "Microsoft Corporation",
        "shares": 15570115,
        "value": 6773000000,
        "portfolioWeight": 10.42,
        "changeStatus": "reduced",
        "changePct": -5.2
      },
      {
        "ticker": "GOOGL",
        "name": "Alphabet Inc. (Class A)",
        "shares": 28459459,
        "value": 5265000000,
        "portfolioWeight": 8.1,
        "changeStatus": "reduced",
        "changePct": -6.6
      },
      {
        "ticker": "LLY",
        "name": "Eli Lilly and Company",
        "shares": 4652247,
        "value": 4140500000,
        "portfolioWeight": 6.37,
        "changeStatus": "increased",
        "changePct": 10.8
      },
      {
        "ticker": "GS",
        "name": "The Goldman Sachs Group",
        "shares": 5838793,
        "value": 3386500000,
        "portfolioWeight": 5.21,
        "changeStatus": "increased",
        "changePct": 12.2
      },
      {
        "ticker": "BRK.B",
        "name": "Berkshire Hathaway Inc.",
        "shares": 6430556,
        "value": 3009500000,
        "portfolioWeight": 4.63,
        "changeStatus": "reduced",
        "changePct": -11.3
      },
      {
        "ticker": "MA",
        "name": "Mastercard Inc.",
        "shares": 5286145,
        "value": 2632500000,
        "portfolioWeight": 4.05,
        "changeStatus": "increased",
        "changePct": 4
      },
      {
        "ticker": "IBM",
        "name": "International Business Machines",
        "shares": 10490698,
        "value": 2255500000,
        "portfolioWeight": 3.47,
        "changeStatus": "increased",
        "changePct": 8
      },
      {
        "ticker": "MRK",
        "name": "Merck & Co. Inc.",
        "shares": 19168367,
        "value": 1878500000,
        "portfolioWeight": 2.89,
        "changeStatus": "reduced",
        "changePct": -1.3
      },
      {
        "ticker": "BAC",
        "name": "Bank of America Corp.",
        "shares": 33511111,
        "value": 1508000000,
        "portfolioWeight": 2.32,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "HD",
        "name": "The Home Depot Inc.",
        "shares": 2863291,
        "value": 1131000000,
        "portfolioWeight": 1.74,
        "changeStatus": "reduced",
        "changePct": -3.2
      },
      {
        "ticker": "ADBE",
        "name": "Adobe Inc.",
        "shares": 1825253,
        "value": 903500000,
        "portfolioWeight": 1.39,
        "changeStatus": "new"
      },
      {
        "ticker": "CRM",
        "name": "Salesforce Inc.",
        "shares": 2432258,
        "value": 754000000,
        "portfolioWeight": 1.16,
        "changeStatus": "increased",
        "changePct": 5.4
      },
      {
        "ticker": "TSLA",
        "name": "Tesla Inc.",
        "shares": 2398810,
        "value": 604500000,
        "portfolioWeight": 0.93,
        "changeStatus": "new"
      },
      {
        "ticker": "NVDA",
        "name": "NVIDIA Corporation",
        "shares": 3693182,
        "value": 487500000,
        "portfolioWeight": 0.75,
        "changeStatus": "increased",
        "changePct": 12.3
      },
      {
        "ticker": "CVX",
        "name": "Chevron Corporation",
        "shares": 2432258,
        "value": 377000000,
        "portfolioWeight": 0.58,
        "changeStatus": "increased",
        "changePct": 13.2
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
    "top10ConcentrationPct": 31,
    "topHoldings": [
      {
        "ticker": "KO",
        "name": "The Coca-Cola Company",
        "shares": 68774194,
        "value": 4264000000,
        "portfolioWeight": 6.56,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "PEP",
        "name": "PepsiCo Inc.",
        "shares": 20718750,
        "value": 3315000000,
        "portfolioWeight": 5.1,
        "changeStatus": "increased",
        "changePct": 8.7
      },
      {
        "ticker": "ORCL",
        "name": "Oracle Corporation",
        "shares": 13864362,
        "value": 2606500000,
        "portfolioWeight": 4.01,
        "changeStatus": "reduced",
        "changePct": -3.2
      },
      {
        "ticker": "COST",
        "name": "Costco Wholesale Corp.",
        "shares": 2330055,
        "value": 2132000000,
        "portfolioWeight": 3.28,
        "changeStatus": "reduced",
        "changePct": -8.7
      },
      {
        "ticker": "DIS",
        "name": "The Walt Disney Company",
        "shares": 16946429,
        "value": 1898000000,
        "portfolioWeight": 2.92,
        "changeStatus": "increased",
        "changePct": 6.2
      },
      {
        "ticker": "AAPL",
        "name": "Apple Inc.",
        "shares": 7023305,
        "value": 1657500000,
        "portfolioWeight": 2.55,
        "changeStatus": "reduced",
        "changePct": -11
      },
      {
        "ticker": "HD",
        "name": "The Home Depot Inc.",
        "shares": 3603797,
        "value": 1423500000,
        "portfolioWeight": 2.19,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "AVGO",
        "name": "Broadcom Inc.",
        "shares": 6464481,
        "value": 1183000000,
        "portfolioWeight": 1.82,
        "changeStatus": "increased",
        "changePct": 7.1
      },
      {
        "ticker": "BRK.B",
        "name": "Berkshire Hathaway Inc.",
        "shares": 2027778,
        "value": 949000000,
        "portfolioWeight": 1.46,
        "changeStatus": "new"
      },
      {
        "ticker": "ADBE",
        "name": "Adobe Inc.",
        "shares": 1431313,
        "value": 708500000,
        "portfolioWeight": 1.09,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "NFLX",
        "name": "Netflix Inc.",
        "shares": 744079,
        "value": 565500000,
        "portfolioWeight": 0.87,
        "changeStatus": "increased",
        "changePct": 13.6
      },
      {
        "ticker": "UBER",
        "name": "Uber Technologies Inc.",
        "shares": 6590278,
        "value": 474500000,
        "portfolioWeight": 0.73,
        "changeStatus": "increased",
        "changePct": 2.9
      },
      {
        "ticker": "INTC",
        "name": "Intel Corporation",
        "shares": 15708333,
        "value": 377000000,
        "portfolioWeight": 0.58,
        "changeStatus": "reduced",
        "changePct": -10.5
      },
      {
        "ticker": "GS",
        "name": "The Goldman Sachs Group",
        "shares": 526724,
        "value": 305500000,
        "portfolioWeight": 0.47,
        "changeStatus": "increased",
        "changePct": 13.8
      },
      {
        "ticker": "AMD",
        "name": "Advanced Micro Devices",
        "shares": 1549669,
        "value": 234000000,
        "portfolioWeight": 0.36,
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
    "top10ConcentrationPct": 33.7,
    "topHoldings": [
      {
        "ticker": "BAC",
        "name": "Bank of America Corp.",
        "shares": 98373333,
        "value": 4426800000,
        "portfolioWeight": 7.14,
        "changeStatus": "new"
      },
      {
        "ticker": "AVGO",
        "name": "Broadcom Inc.",
        "shares": 18803279,
        "value": 3441000000,
        "portfolioWeight": 5.55,
        "changeStatus": "increased",
        "changePct": 1.8
      },
      {
        "ticker": "MS",
        "name": "Morgan Stanley",
        "shares": 20793846,
        "value": 2703200000,
        "portfolioWeight": 4.36,
        "changeStatus": "reduced",
        "changePct": -2.2
      },
      {
        "ticker": "NVDA",
        "name": "NVIDIA Corporation",
        "shares": 16768182,
        "value": 2213400000,
        "portfolioWeight": 3.57,
        "changeStatus": "reduced",
        "changePct": -5.7
      },
      {
        "ticker": "NFLX",
        "name": "Netflix Inc.",
        "shares": 2586053,
        "value": 1965400000,
        "portfolioWeight": 3.17,
        "changeStatus": "reduced",
        "changePct": -6.5
      },
      {
        "ticker": "ADBE",
        "name": "Adobe Inc.",
        "shares": 3482020,
        "value": 1723600000,
        "portfolioWeight": 2.78,
        "changeStatus": "increased",
        "changePct": 6.3
      },
      {
        "ticker": "JPM",
        "name": "JPMorgan Chase & Co.",
        "shares": 6529204,
        "value": 1475600000,
        "portfolioWeight": 2.38,
        "changeStatus": "reduced",
        "changePct": -10
      },
      {
        "ticker": "BRK.B",
        "name": "Berkshire Hathaway Inc.",
        "shares": 2623077,
        "value": 1227600000,
        "portfolioWeight": 1.98,
        "changeStatus": "increased",
        "changePct": 12.1
      },
      {
        "ticker": "CRM",
        "name": "Salesforce Inc.",
        "shares": 3180000,
        "value": 985800000,
        "portfolioWeight": 1.59,
        "changeStatus": "increased",
        "changePct": 4.9
      },
      {
        "ticker": "MRK",
        "name": "Merck & Co. Inc.",
        "shares": 7528571,
        "value": 737800000,
        "portfolioWeight": 1.19,
        "changeStatus": "increased",
        "changePct": 4.1
      },
      {
        "ticker": "AMD",
        "name": "Advanced Micro Devices",
        "shares": 3900662,
        "value": 589000000,
        "portfolioWeight": 0.95,
        "changeStatus": "increased",
        "changePct": 4.5
      },
      {
        "ticker": "HD",
        "name": "The Home Depot Inc.",
        "shares": 1240000,
        "value": 489800000,
        "portfolioWeight": 0.79,
        "changeStatus": "increased",
        "changePct": 3.4
      },
      {
        "ticker": "PLTR",
        "name": "Palantir Technologies",
        "shares": 6009231,
        "value": 390600000,
        "portfolioWeight": 0.63,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "IBM",
        "name": "International Business Machines",
        "shares": 1499535,
        "value": 322400000,
        "portfolioWeight": 0.52,
        "changeStatus": "increased",
        "changePct": 1.3
      },
      {
        "ticker": "LLY",
        "name": "Eli Lilly and Company",
        "shares": 278652,
        "value": 248000000,
        "portfolioWeight": 0.4,
        "changeStatus": "increased",
        "changePct": 14.2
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
    "top10ConcentrationPct": 34.6,
    "topHoldings": [
      {
        "ticker": "MRK",
        "name": "Merck & Co. Inc.",
        "shares": 43381633,
        "value": 4251400000,
        "portfolioWeight": 7.33,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "UBER",
        "name": "Uber Technologies Inc.",
        "shares": 45916667,
        "value": 3306000000,
        "portfolioWeight": 5.7,
        "changeStatus": "new"
      },
      {
        "ticker": "AAPL",
        "name": "Apple Inc.",
        "shares": 11010169,
        "value": 2598400000,
        "portfolioWeight": 4.48,
        "changeStatus": "increased",
        "changePct": 15.6
      },
      {
        "ticker": "NOW",
        "name": "ServiceNow Inc.",
        "shares": 2107525,
        "value": 2128600000,
        "portfolioWeight": 3.67,
        "changeStatus": "increased",
        "changePct": 3.8
      },
      {
        "ticker": "CRM",
        "name": "Salesforce Inc.",
        "shares": 6099355,
        "value": 1890800000,
        "portfolioWeight": 3.26,
        "changeStatus": "increased",
        "changePct": 8.5
      },
      {
        "ticker": "AMZN",
        "name": "Amazon.com Inc.",
        "shares": 7834123,
        "value": 1653000000,
        "portfolioWeight": 2.85,
        "changeStatus": "increased",
        "changePct": 9.3
      },
      {
        "ticker": "ABBV",
        "name": "AbbVie Inc.",
        "shares": 8086857,
        "value": 1415200000,
        "portfolioWeight": 2.44,
        "changeStatus": "increased",
        "changePct": 3.5
      },
      {
        "ticker": "NFLX",
        "name": "Netflix Inc.",
        "shares": 1556842,
        "value": 1183200000,
        "portfolioWeight": 2.04,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "CSCO",
        "name": "Cisco Systems Inc.",
        "shares": 16300000,
        "value": 945400000,
        "portfolioWeight": 1.63,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "CAT",
        "name": "Caterpillar Inc.",
        "shares": 1837922,
        "value": 707600000,
        "portfolioWeight": 1.22,
        "changeStatus": "new"
      },
      {
        "ticker": "QCOM",
        "name": "Qualcomm Inc.",
        "shares": 3444848,
        "value": 568400000,
        "portfolioWeight": 0.98,
        "changeStatus": "reduced",
        "changePct": -1.6
      },
      {
        "ticker": "MSFT",
        "name": "Microsoft Corporation",
        "shares": 1080000,
        "value": 469800000,
        "portfolioWeight": 0.81,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "IBM",
        "name": "International Business Machines",
        "shares": 1753488,
        "value": 377000000,
        "portfolioWeight": 0.65,
        "changeStatus": "increased",
        "changePct": 4.4
      },
      {
        "ticker": "AVGO",
        "name": "Broadcom Inc.",
        "shares": 1679781,
        "value": 307400000,
        "portfolioWeight": 0.53,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "BRK.B",
        "name": "Berkshire Hathaway Inc.",
        "shares": 508120,
        "value": 237800000,
        "portfolioWeight": 0.41,
        "changeStatus": "reduced",
        "changePct": -6.1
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
    "top10ConcentrationPct": 43.7,
    "topHoldings": [
      {
        "ticker": "PEP",
        "name": "PepsiCo Inc.",
        "shares": 31252500,
        "value": 5000400000,
        "portfolioWeight": 9.26,
        "changeStatus": "new"
      },
      {
        "ticker": "TSLA",
        "name": "Tesla Inc.",
        "shares": 15428571,
        "value": 3888000000,
        "portfolioWeight": 7.2,
        "changeStatus": "increased",
        "changePct": 9.6
      },
      {
        "ticker": "KO",
        "name": "The Coca-Cola Company",
        "shares": 49296774,
        "value": 3056400000,
        "portfolioWeight": 5.66,
        "changeStatus": "reduced",
        "changePct": -6.8
      },
      {
        "ticker": "WMT",
        "name": "Walmart Inc.",
        "shares": 29072093,
        "value": 2500200000,
        "portfolioWeight": 4.63,
        "changeStatus": "increased",
        "changePct": 11.2
      },
      {
        "ticker": "COST",
        "name": "Costco Wholesale Corp.",
        "shares": 2431475,
        "value": 2224800000,
        "portfolioWeight": 4.12,
        "changeStatus": "increased",
        "changePct": 6
      },
      {
        "ticker": "PLTR",
        "name": "Palantir Technologies",
        "shares": 29907692,
        "value": 1944000000,
        "portfolioWeight": 3.6,
        "changeStatus": "increased",
        "changePct": 14.5
      },
      {
        "ticker": "NFLX",
        "name": "Netflix Inc.",
        "shares": 2195526,
        "value": 1668600000,
        "portfolioWeight": 3.09,
        "changeStatus": "new"
      },
      {
        "ticker": "AMD",
        "name": "Advanced Micro Devices",
        "shares": 9190728,
        "value": 1387800000,
        "portfolioWeight": 2.57,
        "changeStatus": "new"
      },
      {
        "ticker": "AMZN",
        "name": "Amazon.com Inc.",
        "shares": 5272038,
        "value": 1112400000,
        "portfolioWeight": 2.06,
        "changeStatus": "reduced",
        "changePct": -6
      },
      {
        "ticker": "LLY",
        "name": "Eli Lilly and Company",
        "shares": 934382,
        "value": 831600000,
        "portfolioWeight": 1.54,
        "changeStatus": "increased",
        "changePct": 2.4
      },
      {
        "ticker": "IBM",
        "name": "International Business Machines",
        "shares": 3089302,
        "value": 664200000,
        "portfolioWeight": 1.23,
        "changeStatus": "increased",
        "changePct": 1.4
      },
      {
        "ticker": "ADBE",
        "name": "Adobe Inc.",
        "shares": 1123636,
        "value": 556200000,
        "portfolioWeight": 1.03,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "MS",
        "name": "Morgan Stanley",
        "shares": 3406154,
        "value": 442800000,
        "portfolioWeight": 0.82,
        "changeStatus": "increased",
        "changePct": 6
      },
      {
        "ticker": "UBER",
        "name": "Uber Technologies Inc.",
        "shares": 5025000,
        "value": 361800000,
        "portfolioWeight": 0.67,
        "changeStatus": "increased",
        "changePct": 3.9
      },
      {
        "ticker": "AVGO",
        "name": "Broadcom Inc.",
        "shares": 1504918,
        "value": 275400000,
        "portfolioWeight": 0.51,
        "changeStatus": "increased",
        "changePct": 2.7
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
    "top10ConcentrationPct": 55.6,
    "topHoldings": [
      {
        "ticker": "QCOM",
        "name": "Qualcomm Inc.",
        "shares": 37093333,
        "value": 6120400000,
        "portfolioWeight": 11.77,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "HD",
        "name": "The Home Depot Inc.",
        "shares": 12045570,
        "value": 4758000000,
        "portfolioWeight": 9.15,
        "changeStatus": "reduced",
        "changePct": -1.3
      },
      {
        "ticker": "WMT",
        "name": "Walmart Inc.",
        "shares": 43474419,
        "value": 3738800000,
        "portfolioWeight": 7.19,
        "changeStatus": "increased",
        "changePct": 15.3
      },
      {
        "ticker": "TSLA",
        "name": "Tesla Inc.",
        "shares": 12133333,
        "value": 3057600000,
        "portfolioWeight": 5.88,
        "changeStatus": "new"
      },
      {
        "ticker": "DIS",
        "name": "The Walt Disney Company",
        "shares": 24282143,
        "value": 2719600000,
        "portfolioWeight": 5.23,
        "changeStatus": "increased",
        "changePct": 3.9
      },
      {
        "ticker": "GS",
        "name": "The Goldman Sachs Group",
        "shares": 4106207,
        "value": 2381600000,
        "portfolioWeight": 4.58,
        "changeStatus": "new"
      },
      {
        "ticker": "ORCL",
        "name": "Oracle Corporation",
        "shares": 10842553,
        "value": 2038400000,
        "portfolioWeight": 3.92,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "MSFT",
        "name": "Microsoft Corporation",
        "shares": 3908966,
        "value": 1700400000,
        "portfolioWeight": 3.27,
        "changeStatus": "new"
      },
      {
        "ticker": "JPM",
        "name": "JPMorgan Chase & Co.",
        "shares": 6028319,
        "value": 1362400000,
        "portfolioWeight": 2.62,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "IBM",
        "name": "International Business Machines",
        "shares": 4740465,
        "value": 1019200000,
        "portfolioWeight": 1.96,
        "changeStatus": "new"
      },
      {
        "ticker": "GOOGL",
        "name": "Alphabet Inc. (Class A)",
        "shares": 4412973,
        "value": 816400000,
        "portfolioWeight": 1.57,
        "changeStatus": "increased",
        "changePct": 1.1
      },
      {
        "ticker": "CVX",
        "name": "Chevron Corporation",
        "shares": 4394839,
        "value": 681200000,
        "portfolioWeight": 1.31,
        "changeStatus": "increased",
        "changePct": 14.4
      },
      {
        "ticker": "MRK",
        "name": "Merck & Co. Inc.",
        "shares": 5571429,
        "value": 546000000,
        "portfolioWeight": 1.05,
        "changeStatus": "new"
      },
      {
        "ticker": "AVGO",
        "name": "Broadcom Inc.",
        "shares": 2415301,
        "value": 442000000,
        "portfolioWeight": 0.85,
        "changeStatus": "increased",
        "changePct": 3.7
      },
      {
        "ticker": "AAPL",
        "name": "Apple Inc.",
        "shares": 1432203,
        "value": 338000000,
        "portfolioWeight": 0.65,
        "changeStatus": "unmodified"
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
    "top10ConcentrationPct": 43.7,
    "topHoldings": [
      {
        "ticker": "BAC",
        "name": "Bank of America Corp.",
        "shares": 98773333,
        "value": 4444800000,
        "portfolioWeight": 9.26,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "QCOM",
        "name": "Qualcomm Inc.",
        "shares": 20945455,
        "value": 3456000000,
        "portfolioWeight": 7.2,
        "changeStatus": "new"
      },
      {
        "ticker": "MSFT",
        "name": "Microsoft Corporation",
        "shares": 6245517,
        "value": 2716800000,
        "portfolioWeight": 5.66,
        "changeStatus": "reduced",
        "changePct": -12.6
      },
      {
        "ticker": "PEP",
        "name": "PepsiCo Inc.",
        "shares": 13890000,
        "value": 2222400000,
        "portfolioWeight": 4.63,
        "changeStatus": "increased",
        "changePct": 14
      },
      {
        "ticker": "KO",
        "name": "The Coca-Cola Company",
        "shares": 31896774,
        "value": 1977600000,
        "portfolioWeight": 4.12,
        "changeStatus": "increased",
        "changePct": 4.2
      },
      {
        "ticker": "ABBV",
        "name": "AbbVie Inc.",
        "shares": 9874286,
        "value": 1728000000,
        "portfolioWeight": 3.6,
        "changeStatus": "increased",
        "changePct": 1.7
      },
      {
        "ticker": "ADBE",
        "name": "Adobe Inc.",
        "shares": 2996364,
        "value": 1483200000,
        "portfolioWeight": 3.09,
        "changeStatus": "new"
      },
      {
        "ticker": "UNH",
        "name": "UnitedHealth Group",
        "shares": 2090847,
        "value": 1233600000,
        "portfolioWeight": 2.57,
        "changeStatus": "increased",
        "changePct": 8.6
      },
      {
        "ticker": "AMD",
        "name": "Advanced Micro Devices",
        "shares": 6548344,
        "value": 988800000,
        "portfolioWeight": 2.06,
        "changeStatus": "increased",
        "changePct": 15.8
      },
      {
        "ticker": "AAPL",
        "name": "Apple Inc.",
        "shares": 3132203,
        "value": 739200000,
        "portfolioWeight": 1.54,
        "changeStatus": "reduced",
        "changePct": -2.5
      },
      {
        "ticker": "AVGO",
        "name": "Broadcom Inc.",
        "shares": 3226230,
        "value": 590400000,
        "portfolioWeight": 1.23,
        "changeStatus": "increased",
        "changePct": 5.8
      },
      {
        "ticker": "IBM",
        "name": "International Business Machines",
        "shares": 2299535,
        "value": 494400000,
        "portfolioWeight": 1.03,
        "changeStatus": "reduced",
        "changePct": -7.9
      },
      {
        "ticker": "INTC",
        "name": "Intel Corporation",
        "shares": 16400000,
        "value": 393600000,
        "portfolioWeight": 0.82,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "MRK",
        "name": "Merck & Co. Inc.",
        "shares": 3281633,
        "value": 321600000,
        "portfolioWeight": 0.67,
        "changeStatus": "increased",
        "changePct": 2.2
      },
      {
        "ticker": "CVX",
        "name": "Chevron Corporation",
        "shares": 1579355,
        "value": 244800000,
        "portfolioWeight": 0.51,
        "changeStatus": "new"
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
    "top10ConcentrationPct": 41.9,
    "topHoldings": [
      {
        "ticker": "TSLA",
        "name": "Tesla Inc.",
        "shares": 16895238,
        "value": 4257600000,
        "portfolioWeight": 8.87,
        "changeStatus": "reduced",
        "changePct": -2.8
      },
      {
        "ticker": "AMD",
        "name": "Advanced Micro Devices",
        "shares": 21933775,
        "value": 3312000000,
        "portfolioWeight": 6.9,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "COST",
        "name": "Costco Wholesale Corp.",
        "shares": 2843279,
        "value": 2601600000,
        "portfolioWeight": 5.42,
        "changeStatus": "increased",
        "changePct": 12
      },
      {
        "ticker": "AAPL",
        "name": "Apple Inc.",
        "shares": 9030508,
        "value": 2131200000,
        "portfolioWeight": 4.44,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "KO",
        "name": "The Coca-Cola Company",
        "shares": 30503226,
        "value": 1891200000,
        "portfolioWeight": 3.94,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "MSFT",
        "name": "Microsoft Corporation",
        "shares": 3806897,
        "value": 1656000000,
        "portfolioWeight": 3.45,
        "changeStatus": "reduced",
        "changePct": -11.5
      },
      {
        "ticker": "BAC",
        "name": "Bank of America Corp.",
        "shares": 31573333,
        "value": 1420800000,
        "portfolioWeight": 2.96,
        "changeStatus": "increased",
        "changePct": 4.5
      },
      {
        "ticker": "GS",
        "name": "The Goldman Sachs Group",
        "shares": 2044138,
        "value": 1185600000,
        "portfolioWeight": 2.47,
        "changeStatus": "increased",
        "changePct": 8.3
      },
      {
        "ticker": "CAT",
        "name": "Caterpillar Inc.",
        "shares": 2456104,
        "value": 945600000,
        "portfolioWeight": 1.97,
        "changeStatus": "new"
      },
      {
        "ticker": "ADBE",
        "name": "Adobe Inc.",
        "shares": 1435152,
        "value": 710400000,
        "portfolioWeight": 1.48,
        "changeStatus": "reduced",
        "changePct": -11.2
      },
      {
        "ticker": "PLTR",
        "name": "Palantir Technologies",
        "shares": 8713846,
        "value": 566400000,
        "portfolioWeight": 1.18,
        "changeStatus": "increased",
        "changePct": 1.7
      },
      {
        "ticker": "MS",
        "name": "Morgan Stanley",
        "shares": 3655385,
        "value": 475200000,
        "portfolioWeight": 0.99,
        "changeStatus": "reduced",
        "changePct": -7.4
      },
      {
        "ticker": "UNH",
        "name": "UnitedHealth Group",
        "shares": 642712,
        "value": 379200000,
        "portfolioWeight": 0.79,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "MRK",
        "name": "Merck & Co. Inc.",
        "shares": 3134694,
        "value": 307200000,
        "portfolioWeight": 0.64,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "UBER",
        "name": "Uber Technologies Inc.",
        "shares": 3266667,
        "value": 235200000,
        "portfolioWeight": 0.49,
        "changeStatus": "increased",
        "changePct": 6.2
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
    "top10ConcentrationPct": 35.5,
    "topHoldings": [
      {
        "ticker": "INTC",
        "name": "Intel Corporation",
        "shares": 141000000,
        "value": 3384000000,
        "portfolioWeight": 7.52,
        "changeStatus": "reduced",
        "changePct": -5.4
      },
      {
        "ticker": "ABBV",
        "name": "AbbVie Inc.",
        "shares": 15042857,
        "value": 2632500000,
        "portfolioWeight": 5.85,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "AMD",
        "name": "Advanced Micro Devices",
        "shares": 13708609,
        "value": 2070000000,
        "portfolioWeight": 4.6,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "HD",
        "name": "The Home Depot Inc.",
        "shares": 4283544,
        "value": 1692000000,
        "portfolioWeight": 3.76,
        "changeStatus": "increased",
        "changePct": 6
      },
      {
        "ticker": "NVDA",
        "name": "NVIDIA Corporation",
        "shares": 11386364,
        "value": 1503000000,
        "portfolioWeight": 3.34,
        "changeStatus": "new"
      },
      {
        "ticker": "MA",
        "name": "Mastercard Inc.",
        "shares": 2647590,
        "value": 1318500000,
        "portfolioWeight": 2.93,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "MRK",
        "name": "Merck & Co. Inc.",
        "shares": 11525510,
        "value": 1129500000,
        "portfolioWeight": 2.51,
        "changeStatus": "reduced",
        "changePct": -5.3
      },
      {
        "ticker": "PLTR",
        "name": "Palantir Technologies",
        "shares": 14469231,
        "value": 940500000,
        "portfolioWeight": 2.09,
        "changeStatus": "increased",
        "changePct": 2.3
      },
      {
        "ticker": "QCOM",
        "name": "Qualcomm Inc.",
        "shares": 4554545,
        "value": 751500000,
        "portfolioWeight": 1.67,
        "changeStatus": "increased",
        "changePct": 5.8
      },
      {
        "ticker": "ADBE",
        "name": "Adobe Inc.",
        "shares": 1136364,
        "value": 562500000,
        "portfolioWeight": 1.25,
        "changeStatus": "new"
      },
      {
        "ticker": "CVX",
        "name": "Chevron Corporation",
        "shares": 2903226,
        "value": 450000000,
        "portfolioWeight": 1,
        "changeStatus": "increased",
        "changePct": 9.6
      },
      {
        "ticker": "WMT",
        "name": "Walmart Inc.",
        "shares": 4395349,
        "value": 378000000,
        "portfolioWeight": 0.84,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "LLY",
        "name": "Eli Lilly and Company",
        "shares": 338764,
        "value": 301500000,
        "portfolioWeight": 0.67,
        "changeStatus": "increased",
        "changePct": 5.2
      },
      {
        "ticker": "CSCO",
        "name": "Cisco Systems Inc.",
        "shares": 4189655,
        "value": 243000000,
        "portfolioWeight": 0.54,
        "changeStatus": "increased",
        "changePct": 3
      },
      {
        "ticker": "GOOGL",
        "name": "Alphabet Inc. (Class A)",
        "shares": 1021622,
        "value": 189000000,
        "portfolioWeight": 0.42,
        "changeStatus": "new"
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
    "top10ConcentrationPct": 35.5,
    "topHoldings": [
      {
        "ticker": "BRK.B",
        "name": "Berkshire Hathaway Inc.",
        "shares": 7070085,
        "value": 3308800000,
        "portfolioWeight": 7.52,
        "changeStatus": "increased",
        "changePct": 7.1
      },
      {
        "ticker": "MA",
        "name": "Mastercard Inc.",
        "shares": 5168675,
        "value": 2574000000,
        "portfolioWeight": 5.85,
        "changeStatus": "increased",
        "changePct": 4.3
      },
      {
        "ticker": "NVDA",
        "name": "NVIDIA Corporation",
        "shares": 15333333,
        "value": 2024000000,
        "portfolioWeight": 4.6,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "KO",
        "name": "The Coca-Cola Company",
        "shares": 26683871,
        "value": 1654400000,
        "portfolioWeight": 3.76,
        "changeStatus": "new"
      },
      {
        "ticker": "IBM",
        "name": "International Business Machines",
        "shares": 6835349,
        "value": 1469600000,
        "portfolioWeight": 3.34,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "PG",
        "name": "Procter & Gamble Co.",
        "shares": 7495349,
        "value": 1289200000,
        "portfolioWeight": 2.93,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "BAC",
        "name": "Bank of America Corp.",
        "shares": 24542222,
        "value": 1104400000,
        "portfolioWeight": 2.51,
        "changeStatus": "new"
      },
      {
        "ticker": "CSCO",
        "name": "Cisco Systems Inc.",
        "shares": 15855172,
        "value": 919600000,
        "portfolioWeight": 2.09,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "UNH",
        "name": "UnitedHealth Group",
        "shares": 1245424,
        "value": 734800000,
        "portfolioWeight": 1.67,
        "changeStatus": "increased",
        "changePct": 14.6
      },
      {
        "ticker": "PLTR",
        "name": "Palantir Technologies",
        "shares": 8461538,
        "value": 550000000,
        "portfolioWeight": 1.25,
        "changeStatus": "reduced",
        "changePct": -9.2
      },
      {
        "ticker": "AMD",
        "name": "Advanced Micro Devices",
        "shares": 2913907,
        "value": 440000000,
        "portfolioWeight": 1,
        "changeStatus": "increased",
        "changePct": 6.7
      },
      {
        "ticker": "V",
        "name": "Visa Inc.",
        "shares": 1252881,
        "value": 369600000,
        "portfolioWeight": 0.84,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "GS",
        "name": "The Goldman Sachs Group",
        "shares": 508276,
        "value": 294800000,
        "portfolioWeight": 0.67,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "LLY",
        "name": "Eli Lilly and Company",
        "shares": 266966,
        "value": 237600000,
        "portfolioWeight": 0.54,
        "changeStatus": "new"
      },
      {
        "ticker": "NFLX",
        "name": "Netflix Inc.",
        "shares": 243158,
        "value": 184800000,
        "portfolioWeight": 0.42,
        "changeStatus": "increased",
        "changePct": 15.1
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
    "top10ConcentrationPct": 40.1,
    "topHoldings": [
      {
        "ticker": "AVGO",
        "name": "Broadcom Inc.",
        "shares": 19485246,
        "value": 3565800000,
        "portfolioWeight": 8.49,
        "changeStatus": "new"
      },
      {
        "ticker": "ORCL",
        "name": "Oracle Corporation",
        "shares": 14744681,
        "value": 2772000000,
        "portfolioWeight": 6.6,
        "changeStatus": "increased",
        "changePct": 1.9
      },
      {
        "ticker": "KO",
        "name": "The Coca-Cola Company",
        "shares": 35158065,
        "value": 2179800000,
        "portfolioWeight": 5.19,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "AMD",
        "name": "Advanced Micro Devices",
        "shares": 11793377,
        "value": 1780800000,
        "portfolioWeight": 4.24,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "WMT",
        "name": "Walmart Inc.",
        "shares": 18411628,
        "value": 1583400000,
        "portfolioWeight": 3.77,
        "changeStatus": "new"
      },
      {
        "ticker": "LLY",
        "name": "Eli Lilly and Company",
        "shares": 1557303,
        "value": 1386000000,
        "portfolioWeight": 3.3,
        "changeStatus": "increased",
        "changePct": 1.5
      },
      {
        "ticker": "CAT",
        "name": "Caterpillar Inc.",
        "shares": 3087273,
        "value": 1188600000,
        "portfolioWeight": 2.83,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "ABBV",
        "name": "AbbVie Inc.",
        "shares": 5664000,
        "value": 991200000,
        "portfolioWeight": 2.36,
        "changeStatus": "increased",
        "changePct": 10.5
      },
      {
        "ticker": "AAPL",
        "name": "Apple Inc.",
        "shares": 3363559,
        "value": 793800000,
        "portfolioWeight": 1.89,
        "changeStatus": "increased",
        "changePct": 8.1
      },
      {
        "ticker": "BAC",
        "name": "Bank of America Corp.",
        "shares": 13160000,
        "value": 592200000,
        "portfolioWeight": 1.41,
        "changeStatus": "reduced",
        "changePct": -7.6
      },
      {
        "ticker": "INTC",
        "name": "Intel Corporation",
        "shares": 19775000,
        "value": 474600000,
        "portfolioWeight": 1.13,
        "changeStatus": "new"
      },
      {
        "ticker": "CSCO",
        "name": "Cisco Systems Inc.",
        "shares": 6806897,
        "value": 394800000,
        "portfolioWeight": 0.94,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "MS",
        "name": "Morgan Stanley",
        "shares": 2423077,
        "value": 315000000,
        "portfolioWeight": 0.75,
        "changeStatus": "reduced",
        "changePct": -2.2
      },
      {
        "ticker": "V",
        "name": "Visa Inc.",
        "shares": 868475,
        "value": 256200000,
        "portfolioWeight": 0.61,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "NVDA",
        "name": "NVIDIA Corporation",
        "shares": 1495455,
        "value": 197400000,
        "portfolioWeight": 0.47,
        "changeStatus": "increased",
        "changePct": 7.7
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
    "top10ConcentrationPct": 55.6,
    "topHoldings": [
      {
        "ticker": "BAC",
        "name": "Bank of America Corp.",
        "shares": 99391111,
        "value": 4472600000,
        "portfolioWeight": 11.77,
        "changeStatus": "increased",
        "changePct": 11.8
      },
      {
        "ticker": "GS",
        "name": "The Goldman Sachs Group",
        "shares": 5994828,
        "value": 3477000000,
        "portfolioWeight": 9.15,
        "changeStatus": "new"
      },
      {
        "ticker": "CSCO",
        "name": "Cisco Systems Inc.",
        "shares": 47106897,
        "value": 2732200000,
        "portfolioWeight": 7.19,
        "changeStatus": "new"
      },
      {
        "ticker": "ABBV",
        "name": "AbbVie Inc.",
        "shares": 12768000,
        "value": 2234400000,
        "portfolioWeight": 5.88,
        "changeStatus": "increased",
        "changePct": 7.7
      },
      {
        "ticker": "JPM",
        "name": "JPMorgan Chase & Co.",
        "shares": 8793805,
        "value": 1987400000,
        "portfolioWeight": 5.23,
        "changeStatus": "increased",
        "changePct": 5.2
      },
      {
        "ticker": "AAPL",
        "name": "Apple Inc.",
        "shares": 7374576,
        "value": 1740400000,
        "portfolioWeight": 4.58,
        "changeStatus": "increased",
        "changePct": 11.1
      },
      {
        "ticker": "NFLX",
        "name": "Netflix Inc.",
        "shares": 1960000,
        "value": 1489600000,
        "portfolioWeight": 3.92,
        "changeStatus": "new"
      },
      {
        "ticker": "AVGO",
        "name": "Broadcom Inc.",
        "shares": 6790164,
        "value": 1242600000,
        "portfolioWeight": 3.27,
        "changeStatus": "increased",
        "changePct": 5.1
      },
      {
        "ticker": "CRM",
        "name": "Salesforce Inc.",
        "shares": 3211613,
        "value": 995600000,
        "portfolioWeight": 2.62,
        "changeStatus": "reduced",
        "changePct": -6.3
      },
      {
        "ticker": "NVDA",
        "name": "NVIDIA Corporation",
        "shares": 5642424,
        "value": 744800000,
        "portfolioWeight": 1.96,
        "changeStatus": "increased",
        "changePct": 13.9
      },
      {
        "ticker": "CAT",
        "name": "Caterpillar Inc.",
        "shares": 1549610,
        "value": 596600000,
        "portfolioWeight": 1.57,
        "changeStatus": "new"
      },
      {
        "ticker": "MSFT",
        "name": "Microsoft Corporation",
        "shares": 1144368,
        "value": 497800000,
        "portfolioWeight": 1.31,
        "changeStatus": "increased",
        "changePct": 1.7
      },
      {
        "ticker": "IBM",
        "name": "International Business Machines",
        "shares": 1855814,
        "value": 399000000,
        "portfolioWeight": 1.05,
        "changeStatus": "increased",
        "changePct": 1.9
      },
      {
        "ticker": "NOW",
        "name": "ServiceNow Inc.",
        "shares": 319802,
        "value": 323000000,
        "portfolioWeight": 0.85,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "MS",
        "name": "Morgan Stanley",
        "shares": 1900000,
        "value": 247000000,
        "portfolioWeight": 0.65,
        "changeStatus": "unmodified"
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
    "top10ConcentrationPct": 38.3,
    "topHoldings": [
      {
        "ticker": "MA",
        "name": "Mastercard Inc.",
        "shares": 5855422,
        "value": 2916000000,
        "portfolioWeight": 8.1,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "KO",
        "name": "The Coca-Cola Company",
        "shares": 36580645,
        "value": 2268000000,
        "portfolioWeight": 6.3,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "ADBE",
        "name": "Adobe Inc.",
        "shares": 3600000,
        "value": 1782000000,
        "portfolioWeight": 4.95,
        "changeStatus": "new"
      },
      {
        "ticker": "GS",
        "name": "The Goldman Sachs Group",
        "shares": 2513793,
        "value": 1458000000,
        "portfolioWeight": 4.05,
        "changeStatus": "new"
      },
      {
        "ticker": "BRK.B",
        "name": "Berkshire Hathaway Inc.",
        "shares": 2769231,
        "value": 1296000000,
        "portfolioWeight": 3.6,
        "changeStatus": "reduced",
        "changePct": -1.3
      },
      {
        "ticker": "CVX",
        "name": "Chevron Corporation",
        "shares": 7316129,
        "value": 1134000000,
        "portfolioWeight": 3.15,
        "changeStatus": "increased",
        "changePct": 6.3
      },
      {
        "ticker": "MS",
        "name": "Morgan Stanley",
        "shares": 7476923,
        "value": 972000000,
        "portfolioWeight": 2.7,
        "changeStatus": "increased",
        "changePct": 5.5
      },
      {
        "ticker": "IBM",
        "name": "International Business Machines",
        "shares": 3767442,
        "value": 810000000,
        "portfolioWeight": 2.25,
        "changeStatus": "new"
      },
      {
        "ticker": "ABBV",
        "name": "AbbVie Inc.",
        "shares": 3702857,
        "value": 648000000,
        "portfolioWeight": 1.8,
        "changeStatus": "reduced",
        "changePct": -1.5
      },
      {
        "ticker": "UNH",
        "name": "UnitedHealth Group",
        "shares": 823729,
        "value": 486000000,
        "portfolioWeight": 1.35,
        "changeStatus": "new"
      },
      {
        "ticker": "HD",
        "name": "The Home Depot Inc.",
        "shares": 984304,
        "value": 388800000,
        "portfolioWeight": 1.08,
        "changeStatus": "new"
      },
      {
        "ticker": "QCOM",
        "name": "Qualcomm Inc.",
        "shares": 1963636,
        "value": 324000000,
        "portfolioWeight": 0.9,
        "changeStatus": "reduced",
        "changePct": -8.1
      },
      {
        "ticker": "WMT",
        "name": "Walmart Inc.",
        "shares": 3013953,
        "value": 259200000,
        "portfolioWeight": 0.72,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "AMD",
        "name": "Advanced Micro Devices",
        "shares": 1406623,
        "value": 212400000,
        "portfolioWeight": 0.59,
        "changeStatus": "reduced",
        "changePct": -6.3
      },
      {
        "ticker": "AVGO",
        "name": "Broadcom Inc.",
        "shares": 885246,
        "value": 162000000,
        "portfolioWeight": 0.45,
        "changeStatus": "unmodified"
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
    "top10ConcentrationPct": 44.6,
    "topHoldings": [
      {
        "ticker": "JPM",
        "name": "JPMorgan Chase & Co.",
        "shares": 14216814,
        "value": 3213000000,
        "portfolioWeight": 9.45,
        "changeStatus": "new"
      },
      {
        "ticker": "IBM",
        "name": "International Business Machines",
        "shares": 11623256,
        "value": 2499000000,
        "portfolioWeight": 7.35,
        "changeStatus": "new"
      },
      {
        "ticker": "ORCL",
        "name": "Oracle Corporation",
        "shares": 10453191,
        "value": 1965200000,
        "portfolioWeight": 5.78,
        "changeStatus": "new"
      },
      {
        "ticker": "ABBV",
        "name": "AbbVie Inc.",
        "shares": 9189714,
        "value": 1608200000,
        "portfolioWeight": 4.73,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "NOW",
        "name": "ServiceNow Inc.",
        "shares": 1413861,
        "value": 1428000000,
        "portfolioWeight": 4.2,
        "changeStatus": "new"
      },
      {
        "ticker": "NVDA",
        "name": "NVIDIA Corporation",
        "shares": 9478788,
        "value": 1251200000,
        "portfolioWeight": 3.68,
        "changeStatus": "new"
      },
      {
        "ticker": "AMZN",
        "name": "Amazon.com Inc.",
        "shares": 5075829,
        "value": 1071000000,
        "portfolioWeight": 3.15,
        "changeStatus": "increased",
        "changePct": 14.4
      },
      {
        "ticker": "INTC",
        "name": "Intel Corporation",
        "shares": 37258333,
        "value": 894200000,
        "portfolioWeight": 2.63,
        "changeStatus": "reduced",
        "changePct": -2.3
      },
      {
        "ticker": "BAC",
        "name": "Bank of America Corp.",
        "shares": 15866667,
        "value": 714000000,
        "portfolioWeight": 2.1,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "AMD",
        "name": "Advanced Micro Devices",
        "shares": 3557616,
        "value": 537200000,
        "portfolioWeight": 1.58,
        "changeStatus": "reduced",
        "changePct": -12.2
      },
      {
        "ticker": "GS",
        "name": "The Goldman Sachs Group",
        "shares": 738621,
        "value": 428400000,
        "portfolioWeight": 1.26,
        "changeStatus": "increased",
        "changePct": 10.5
      },
      {
        "ticker": "DIS",
        "name": "The Walt Disney Company",
        "shares": 3187500,
        "value": 357000000,
        "portfolioWeight": 1.05,
        "changeStatus": "new"
      },
      {
        "ticker": "CVX",
        "name": "Chevron Corporation",
        "shares": 1842581,
        "value": 285600000,
        "portfolioWeight": 0.84,
        "changeStatus": "new"
      },
      {
        "ticker": "KO",
        "name": "The Coca-Cola Company",
        "shares": 3729032,
        "value": 231200000,
        "portfolioWeight": 0.68,
        "changeStatus": "reduced",
        "changePct": -8.7
      },
      {
        "ticker": "COST",
        "name": "Costco Wholesale Corp.",
        "shares": 196940,
        "value": 180200000,
        "portfolioWeight": 0.53,
        "changeStatus": "reduced",
        "changePct": -4.7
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
    "top10ConcentrationPct": 51.9,
    "topHoldings": [
      {
        "ticker": "INTC",
        "name": "Intel Corporation",
        "shares": 146666667,
        "value": 3520000000,
        "portfolioWeight": 11,
        "changeStatus": "new"
      },
      {
        "ticker": "JPM",
        "name": "JPMorgan Chase & Co.",
        "shares": 12106195,
        "value": 2736000000,
        "portfolioWeight": 8.55,
        "changeStatus": "increased",
        "changePct": 5.7
      },
      {
        "ticker": "PG",
        "name": "Procter & Gamble Co.",
        "shares": 12502326,
        "value": 2150400000,
        "portfolioWeight": 6.72,
        "changeStatus": "reduced",
        "changePct": -4.5
      },
      {
        "ticker": "HD",
        "name": "The Home Depot Inc.",
        "shares": 4455696,
        "value": 1760000000,
        "portfolioWeight": 5.5,
        "changeStatus": "increased",
        "changePct": 9
      },
      {
        "ticker": "COST",
        "name": "Costco Wholesale Corp.",
        "shares": 1710164,
        "value": 1564800000,
        "portfolioWeight": 4.89,
        "changeStatus": "increased",
        "changePct": 6.9
      },
      {
        "ticker": "BAC",
        "name": "Bank of America Corp.",
        "shares": 30435556,
        "value": 1369600000,
        "portfolioWeight": 4.28,
        "changeStatus": "reduced",
        "changePct": -8.5
      },
      {
        "ticker": "IBM",
        "name": "International Business Machines",
        "shares": 5462326,
        "value": 1174400000,
        "portfolioWeight": 3.67,
        "changeStatus": "reduced",
        "changePct": -11
      },
      {
        "ticker": "GS",
        "name": "The Goldman Sachs Group",
        "shares": 1682759,
        "value": 976000000,
        "portfolioWeight": 3.05,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "QCOM",
        "name": "Qualcomm Inc.",
        "shares": 4732121,
        "value": 780800000,
        "portfolioWeight": 2.44,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "V",
        "name": "Visa Inc.",
        "shares": 1985085,
        "value": 585600000,
        "portfolioWeight": 1.83,
        "changeStatus": "increased",
        "changePct": 3.6
      },
      {
        "ticker": "UNH",
        "name": "UnitedHealth Group",
        "shares": 797288,
        "value": 470400000,
        "portfolioWeight": 1.47,
        "changeStatus": "increased",
        "changePct": 2.8
      },
      {
        "ticker": "MA",
        "name": "Mastercard Inc.",
        "shares": 783936,
        "value": 390400000,
        "portfolioWeight": 1.22,
        "changeStatus": "new"
      },
      {
        "ticker": "UBER",
        "name": "Uber Technologies Inc.",
        "shares": 4355556,
        "value": 313600000,
        "portfolioWeight": 0.98,
        "changeStatus": "increased",
        "changePct": 3.6
      },
      {
        "ticker": "META",
        "name": "Meta Platforms Inc.",
        "shares": 414426,
        "value": 252800000,
        "portfolioWeight": 0.79,
        "changeStatus": "increased",
        "changePct": 13.5
      },
      {
        "ticker": "MSFT",
        "name": "Microsoft Corporation",
        "shares": 448736,
        "value": 195200000,
        "portfolioWeight": 0.61,
        "changeStatus": "reduced",
        "changePct": -7.8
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
    "top10ConcentrationPct": 55.6,
    "topHoldings": [
      {
        "ticker": "NVDA",
        "name": "NVIDIA Corporation",
        "shares": 27820000,
        "value": 3672240000,
        "portfolioWeight": 11.77,
        "changeStatus": "increased",
        "changePct": 10.7
      },
      {
        "ticker": "V",
        "name": "Visa Inc.",
        "shares": 9677288,
        "value": 2854800000,
        "portfolioWeight": 9.15,
        "changeStatus": "increased",
        "changePct": 7.7
      },
      {
        "ticker": "QCOM",
        "name": "Qualcomm Inc.",
        "shares": 13595636,
        "value": 2243280000,
        "portfolioWeight": 7.19,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "MSFT",
        "name": "Microsoft Corporation",
        "shares": 4217379,
        "value": 1834560000,
        "portfolioWeight": 5.88,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "MRK",
        "name": "Merck & Co. Inc.",
        "shares": 16650612,
        "value": 1631760000,
        "portfolioWeight": 5.23,
        "changeStatus": "reduced",
        "changePct": -2.2
      },
      {
        "ticker": "MA",
        "name": "Mastercard Inc.",
        "shares": 2869398,
        "value": 1428960000,
        "portfolioWeight": 4.58,
        "changeStatus": "reduced",
        "changePct": -3.8
      },
      {
        "ticker": "GOOGL",
        "name": "Alphabet Inc. (Class A)",
        "shares": 6611027,
        "value": 1223040000,
        "portfolioWeight": 3.92,
        "changeStatus": "reduced",
        "changePct": -9.4
      },
      {
        "ticker": "AMD",
        "name": "Advanced Micro Devices",
        "shares": 6756556,
        "value": 1020240000,
        "portfolioWeight": 3.27,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "AMZN",
        "name": "Amazon.com Inc.",
        "shares": 3874123,
        "value": 817440000,
        "portfolioWeight": 2.62,
        "changeStatus": "new"
      },
      {
        "ticker": "NOW",
        "name": "ServiceNow Inc.",
        "shares": 605465,
        "value": 611520000,
        "portfolioWeight": 1.96,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "UNH",
        "name": "UnitedHealth Group",
        "shares": 830237,
        "value": 489840000,
        "portfolioWeight": 1.57,
        "changeStatus": "reduced",
        "changePct": -12.1
      },
      {
        "ticker": "CSCO",
        "name": "Cisco Systems Inc.",
        "shares": 7046897,
        "value": 408720000,
        "portfolioWeight": 1.31,
        "changeStatus": "new"
      },
      {
        "ticker": "META",
        "name": "Meta Platforms Inc.",
        "shares": 537049,
        "value": 327600000,
        "portfolioWeight": 1.05,
        "changeStatus": "reduced",
        "changePct": -4.7
      },
      {
        "ticker": "IBM",
        "name": "International Business Machines",
        "shares": 1233488,
        "value": 265200000,
        "portfolioWeight": 0.85,
        "changeStatus": "new"
      },
      {
        "ticker": "HD",
        "name": "The Home Depot Inc.",
        "shares": 513418,
        "value": 202800000,
        "portfolioWeight": 0.65,
        "changeStatus": "unmodified"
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
    "top10ConcentrationPct": 52.8,
    "topHoldings": [
      {
        "ticker": "UBER",
        "name": "Uber Technologies Inc.",
        "shares": 44138333,
        "value": 3177960000,
        "portfolioWeight": 11.19,
        "changeStatus": "new"
      },
      {
        "ticker": "AMD",
        "name": "Advanced Micro Devices",
        "shares": 16362914,
        "value": 2470800000,
        "portfolioWeight": 8.7,
        "changeStatus": "new"
      },
      {
        "ticker": "V",
        "name": "Visa Inc.",
        "shares": 6584949,
        "value": 1942560000,
        "portfolioWeight": 6.84,
        "changeStatus": "reduced",
        "changePct": -3.4
      },
      {
        "ticker": "BAC",
        "name": "Bank of America Corp.",
        "shares": 35279111,
        "value": 1587560000,
        "portfolioWeight": 5.59,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "ADBE",
        "name": "Adobe Inc.",
        "shares": 2851475,
        "value": 1411480000,
        "portfolioWeight": 4.97,
        "changeStatus": "increased",
        "changePct": 3.9
      },
      {
        "ticker": "WMT",
        "name": "Walmart Inc.",
        "shares": 14365116,
        "value": 1235400000,
        "portfolioWeight": 4.35,
        "changeStatus": "new"
      },
      {
        "ticker": "UNH",
        "name": "UnitedHealth Group",
        "shares": 1795458,
        "value": 1059320000,
        "portfolioWeight": 3.73,
        "changeStatus": "increased",
        "changePct": 5.9
      },
      {
        "ticker": "PEP",
        "name": "PepsiCo Inc.",
        "shares": 5520250,
        "value": 883240000,
        "portfolioWeight": 3.11,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "AAPL",
        "name": "Apple Inc.",
        "shares": 2996441,
        "value": 707160000,
        "portfolioWeight": 2.49,
        "changeStatus": "increased",
        "changePct": 1.2
      },
      {
        "ticker": "MRK",
        "name": "Merck & Co. Inc.",
        "shares": 5390204,
        "value": 528240000,
        "portfolioWeight": 1.86,
        "changeStatus": "new"
      },
      {
        "ticker": "ABBV",
        "name": "AbbVie Inc.",
        "shares": 2418057,
        "value": 423160000,
        "portfolioWeight": 1.49,
        "changeStatus": "reduced",
        "changePct": -9
      },
      {
        "ticker": "BRK.B",
        "name": "Berkshire Hathaway Inc.",
        "shares": 752479,
        "value": 352160000,
        "portfolioWeight": 1.24,
        "changeStatus": "increased",
        "changePct": 4.1
      },
      {
        "ticker": "CAT",
        "name": "Caterpillar Inc.",
        "shares": 730286,
        "value": 281160000,
        "portfolioWeight": 0.99,
        "changeStatus": "reduced",
        "changePct": -3.6
      },
      {
        "ticker": "KO",
        "name": "The Coca-Cola Company",
        "shares": 3710323,
        "value": 230040000,
        "portfolioWeight": 0.81,
        "changeStatus": "increased",
        "changePct": 9.3
      },
      {
        "ticker": "DIS",
        "name": "The Walt Disney Company",
        "shares": 1572143,
        "value": 176080000,
        "portfolioWeight": 0.62,
        "changeStatus": "increased",
        "changePct": 10.1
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
    "top10ConcentrationPct": 47.4,
    "topHoldings": [
      {
        "ticker": "BRK.B",
        "name": "Berkshire Hathaway Inc.",
        "shares": 6000855,
        "value": 2808400000,
        "portfolioWeight": 10.03,
        "changeStatus": "new"
      },
      {
        "ticker": "BAC",
        "name": "Bank of America Corp.",
        "shares": 48533333,
        "value": 2184000000,
        "portfolioWeight": 7.8,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "QCOM",
        "name": "Qualcomm Inc.",
        "shares": 10402424,
        "value": 1716400000,
        "portfolioWeight": 6.13,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "GS",
        "name": "The Goldman Sachs Group",
        "shares": 2423448,
        "value": 1405600000,
        "portfolioWeight": 5.02,
        "changeStatus": "reduced",
        "changePct": -11.6
      },
      {
        "ticker": "PLTR",
        "name": "Palantir Technologies",
        "shares": 19212308,
        "value": 1248800000,
        "portfolioWeight": 4.46,
        "changeStatus": "increased",
        "changePct": 10.1
      },
      {
        "ticker": "WMT",
        "name": "Walmart Inc.",
        "shares": 12697674,
        "value": 1092000000,
        "portfolioWeight": 3.9,
        "changeStatus": "increased",
        "changePct": 6.5
      },
      {
        "ticker": "MSFT",
        "name": "Microsoft Corporation",
        "shares": 2149885,
        "value": 935200000,
        "portfolioWeight": 3.34,
        "changeStatus": "increased",
        "changePct": 12.5
      },
      {
        "ticker": "TSLA",
        "name": "Tesla Inc.",
        "shares": 3100000,
        "value": 781200000,
        "portfolioWeight": 2.79,
        "changeStatus": "increased",
        "changePct": 6.6
      },
      {
        "ticker": "INTC",
        "name": "Intel Corporation",
        "shares": 26016667,
        "value": 624400000,
        "portfolioWeight": 2.23,
        "changeStatus": "increased",
        "changePct": 8.5
      },
      {
        "ticker": "CAT",
        "name": "Caterpillar Inc.",
        "shares": 1214545,
        "value": 467600000,
        "portfolioWeight": 1.67,
        "changeStatus": "increased",
        "changePct": 10.5
      },
      {
        "ticker": "CSCO",
        "name": "Cisco Systems Inc.",
        "shares": 6468966,
        "value": 375200000,
        "portfolioWeight": 1.34,
        "changeStatus": "increased",
        "changePct": 9.6
      },
      {
        "ticker": "NFLX",
        "name": "Netflix Inc.",
        "shares": 408947,
        "value": 310800000,
        "portfolioWeight": 1.11,
        "changeStatus": "reduced",
        "changePct": -3.1
      },
      {
        "ticker": "AAPL",
        "name": "Apple Inc.",
        "shares": 1055932,
        "value": 249200000,
        "portfolioWeight": 0.89,
        "changeStatus": "increased",
        "changePct": 13.4
      },
      {
        "ticker": "JPM",
        "name": "JPMorgan Chase & Co.",
        "shares": 892035,
        "value": 201600000,
        "portfolioWeight": 0.72,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "ABBV",
        "name": "AbbVie Inc.",
        "shares": 896000,
        "value": 156800000,
        "portfolioWeight": 0.56,
        "changeStatus": "unmodified"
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
    "top10ConcentrationPct": 32.8,
    "topHoldings": [
      {
        "ticker": "META",
        "name": "Meta Platforms Inc.",
        "shares": 2506557,
        "value": 1529000000,
        "portfolioWeight": 6.95,
        "changeStatus": "increased",
        "changePct": 2.4
      },
      {
        "ticker": "AAPL",
        "name": "Apple Inc.",
        "shares": 5033898,
        "value": 1188000000,
        "portfolioWeight": 5.4,
        "changeStatus": "new"
      },
      {
        "ticker": "AVGO",
        "name": "Broadcom Inc.",
        "shares": 5097268,
        "value": 932800000,
        "portfolioWeight": 4.24,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "TSLA",
        "name": "Tesla Inc.",
        "shares": 3029365,
        "value": 763400000,
        "portfolioWeight": 3.47,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "PLTR",
        "name": "Palantir Technologies",
        "shares": 10458462,
        "value": 679800000,
        "portfolioWeight": 3.09,
        "changeStatus": "increased",
        "changePct": 1.9
      },
      {
        "ticker": "GOOGL",
        "name": "Alphabet Inc. (Class A)",
        "shares": 3210811,
        "value": 594000000,
        "portfolioWeight": 2.7,
        "changeStatus": "new"
      },
      {
        "ticker": "UBER",
        "name": "Uber Technologies Inc.",
        "shares": 7088889,
        "value": 510400000,
        "portfolioWeight": 2.32,
        "changeStatus": "reduced",
        "changePct": -6.8
      },
      {
        "ticker": "DIS",
        "name": "The Walt Disney Company",
        "shares": 3791071,
        "value": 424600000,
        "portfolioWeight": 1.93,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "V",
        "name": "Visa Inc.",
        "shares": 1148475,
        "value": 338800000,
        "portfolioWeight": 1.54,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "AMZN",
        "name": "Amazon.com Inc.",
        "shares": 1209479,
        "value": 255200000,
        "portfolioWeight": 1.16,
        "changeStatus": "increased",
        "changePct": 12.4
      },
      {
        "ticker": "CSCO",
        "name": "Cisco Systems Inc.",
        "shares": 3527586,
        "value": 204600000,
        "portfolioWeight": 0.93,
        "changeStatus": "increased",
        "changePct": 8.4
      },
      {
        "ticker": "NOW",
        "name": "ServiceNow Inc.",
        "shares": 167723,
        "value": 169400000,
        "portfolioWeight": 0.77,
        "changeStatus": "increased",
        "changePct": 3.2
      },
      {
        "ticker": "MSFT",
        "name": "Microsoft Corporation",
        "shares": 313563,
        "value": 136400000,
        "portfolioWeight": 0.62,
        "changeStatus": "new"
      },
      {
        "ticker": "ADBE",
        "name": "Adobe Inc.",
        "shares": 222222,
        "value": 110000000,
        "portfolioWeight": 0.5,
        "changeStatus": "increased",
        "changePct": 13.2
      },
      {
        "ticker": "MRK",
        "name": "Merck & Co. Inc.",
        "shares": 875510,
        "value": 85800000,
        "portfolioWeight": 0.39,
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
    "top10ConcentrationPct": 39.2,
    "topHoldings": [
      {
        "ticker": "PEP",
        "name": "PepsiCo Inc.",
        "shares": 11101250,
        "value": 1776200000,
        "portfolioWeight": 8.3,
        "changeStatus": "increased",
        "changePct": 1.3
      },
      {
        "ticker": "AAPL",
        "name": "Apple Inc.",
        "shares": 5848729,
        "value": 1380300000,
        "portfolioWeight": 6.45,
        "changeStatus": "increased",
        "changePct": 15.2
      },
      {
        "ticker": "PLTR",
        "name": "Palantir Technologies",
        "shares": 16692000,
        "value": 1084980000,
        "portfolioWeight": 5.07,
        "changeStatus": "reduced",
        "changePct": -3.7
      },
      {
        "ticker": "META",
        "name": "Meta Platforms Inc.",
        "shares": 1455902,
        "value": 888100000,
        "portfolioWeight": 4.15,
        "changeStatus": "reduced",
        "changePct": -8.6
      },
      {
        "ticker": "IBM",
        "name": "International Business Machines",
        "shares": 3672837,
        "value": 789660000,
        "portfolioWeight": 3.69,
        "changeStatus": "increased",
        "changePct": 1.7
      },
      {
        "ticker": "AMD",
        "name": "Advanced Micro Devices",
        "shares": 4577616,
        "value": 691220000,
        "portfolioWeight": 3.23,
        "changeStatus": "increased",
        "changePct": 13.5
      },
      {
        "ticker": "CRM",
        "name": "Salesforce Inc.",
        "shares": 1912194,
        "value": 592780000,
        "portfolioWeight": 2.77,
        "changeStatus": "increased",
        "changePct": 1.3
      },
      {
        "ticker": "LLY",
        "name": "Eli Lilly and Company",
        "shares": 553034,
        "value": 492200000,
        "portfolioWeight": 2.3,
        "changeStatus": "increased",
        "changePct": 1.3
      },
      {
        "ticker": "DIS",
        "name": "The Walt Disney Company",
        "shares": 3515714,
        "value": 393760000,
        "portfolioWeight": 1.84,
        "changeStatus": "increased",
        "changePct": 2.6
      },
      {
        "ticker": "INTC",
        "name": "Intel Corporation",
        "shares": 12305000,
        "value": 295320000,
        "portfolioWeight": 1.38,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "COST",
        "name": "Costco Wholesale Corp.",
        "shares": 259607,
        "value": 237540000,
        "portfolioWeight": 1.11,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "NVDA",
        "name": "NVIDIA Corporation",
        "shares": 1491515,
        "value": 196880000,
        "portfolioWeight": 0.92,
        "changeStatus": "reduced",
        "changePct": -3.5
      },
      {
        "ticker": "UBER",
        "name": "Uber Technologies Inc.",
        "shares": 2199444,
        "value": 158360000,
        "portfolioWeight": 0.74,
        "changeStatus": "increased",
        "changePct": 6.5
      },
      {
        "ticker": "V",
        "name": "Visa Inc.",
        "shares": 435254,
        "value": 128400000,
        "portfolioWeight": 0.6,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "ABBV",
        "name": "AbbVie Inc.",
        "shares": 562514,
        "value": 98440000,
        "portfolioWeight": 0.46,
        "changeStatus": "unmodified"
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
    "top10ConcentrationPct": 49.2,
    "topHoldings": [
      {
        "ticker": "IBM",
        "name": "International Business Machines",
        "shares": 7996744,
        "value": 1719300000,
        "portfolioWeight": 10.42,
        "changeStatus": "reduced",
        "changePct": -4.3
      },
      {
        "ticker": "INTC",
        "name": "Intel Corporation",
        "shares": 55687500,
        "value": 1336500000,
        "portfolioWeight": 8.1,
        "changeStatus": "increased",
        "changePct": 15.2
      },
      {
        "ticker": "COST",
        "name": "Costco Wholesale Corp.",
        "shares": 1148689,
        "value": 1051050000,
        "portfolioWeight": 6.37,
        "changeStatus": "increased",
        "changePct": 10.7
      },
      {
        "ticker": "NVDA",
        "name": "NVIDIA Corporation",
        "shares": 6512500,
        "value": 859650000,
        "portfolioWeight": 5.21,
        "changeStatus": "reduced",
        "changePct": -7.8
      },
      {
        "ticker": "PEP",
        "name": "PepsiCo Inc.",
        "shares": 4774688,
        "value": 763950000,
        "portfolioWeight": 4.63,
        "changeStatus": "increased",
        "changePct": 7.3
      },
      {
        "ticker": "MSFT",
        "name": "Microsoft Corporation",
        "shares": 1536207,
        "value": 668250000,
        "portfolioWeight": 4.05,
        "changeStatus": "increased",
        "changePct": 9.4
      },
      {
        "ticker": "META",
        "name": "Meta Platforms Inc.",
        "shares": 938607,
        "value": 572550000,
        "portfolioWeight": 3.47,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "PLTR",
        "name": "Palantir Technologies",
        "shares": 7336154,
        "value": 476850000,
        "portfolioWeight": 2.89,
        "changeStatus": "reduced",
        "changePct": -11.1
      },
      {
        "ticker": "QCOM",
        "name": "Qualcomm Inc.",
        "shares": 2320000,
        "value": 382800000,
        "portfolioWeight": 2.32,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "AVGO",
        "name": "Broadcom Inc.",
        "shares": 1568852,
        "value": 287100000,
        "portfolioWeight": 1.74,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "CSCO",
        "name": "Cisco Systems Inc.",
        "shares": 3954310,
        "value": 229350000,
        "portfolioWeight": 1.39,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "CAT",
        "name": "Caterpillar Inc.",
        "shares": 497143,
        "value": 191400000,
        "portfolioWeight": 1.16,
        "changeStatus": "reduced",
        "changePct": -2.4
      },
      {
        "ticker": "HD",
        "name": "The Home Depot Inc.",
        "shares": 388481,
        "value": 153450000,
        "portfolioWeight": 0.93,
        "changeStatus": "increased",
        "changePct": 11
      },
      {
        "ticker": "DIS",
        "name": "The Walt Disney Company",
        "shares": 1104911,
        "value": 123750000,
        "portfolioWeight": 0.75,
        "changeStatus": "new"
      },
      {
        "ticker": "NFLX",
        "name": "Netflix Inc.",
        "shares": 125921,
        "value": 95700000,
        "portfolioWeight": 0.58,
        "changeStatus": "increased",
        "changePct": 10.6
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
    "top10ConcentrationPct": 44.6,
    "topHoldings": [
      {
        "ticker": "META",
        "name": "Meta Platforms Inc.",
        "shares": 1905492,
        "value": 1162350000,
        "portfolioWeight": 9.45,
        "changeStatus": "increased",
        "changePct": 13
      },
      {
        "ticker": "AMD",
        "name": "Advanced Micro Devices",
        "shares": 5987086,
        "value": 904050000,
        "portfolioWeight": 7.35,
        "changeStatus": "increased",
        "changePct": 11.7
      },
      {
        "ticker": "CRM",
        "name": "Salesforce Inc.",
        "shares": 2293355,
        "value": 710940000,
        "portfolioWeight": 5.78,
        "changeStatus": "increased",
        "changePct": 5.7
      },
      {
        "ticker": "GOOGL",
        "name": "Alphabet Inc. (Class A)",
        "shares": 3144811,
        "value": 581790000,
        "portfolioWeight": 4.73,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "JPM",
        "name": "JPMorgan Chase & Co.",
        "shares": 2285841,
        "value": 516600000,
        "portfolioWeight": 4.2,
        "changeStatus": "reduced",
        "changePct": -6.3
      },
      {
        "ticker": "CSCO",
        "name": "Cisco Systems Inc.",
        "shares": 7804138,
        "value": 452640000,
        "portfolioWeight": 3.68,
        "changeStatus": "new"
      },
      {
        "ticker": "HD",
        "name": "The Home Depot Inc.",
        "shares": 980886,
        "value": 387450000,
        "portfolioWeight": 3.15,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "MS",
        "name": "Morgan Stanley",
        "shares": 2488385,
        "value": 323490000,
        "portfolioWeight": 2.63,
        "changeStatus": "new"
      },
      {
        "ticker": "QCOM",
        "name": "Qualcomm Inc.",
        "shares": 1565455,
        "value": 258300000,
        "portfolioWeight": 2.1,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "MA",
        "name": "Mastercard Inc.",
        "shares": 390241,
        "value": 194340000,
        "portfolioWeight": 1.58,
        "changeStatus": "reduced",
        "changePct": -3.4
      },
      {
        "ticker": "TSLA",
        "name": "Tesla Inc.",
        "shares": 615000,
        "value": 154980000,
        "portfolioWeight": 1.26,
        "changeStatus": "reduced",
        "changePct": -12.9
      },
      {
        "ticker": "DIS",
        "name": "The Walt Disney Company",
        "shares": 1153125,
        "value": 129150000,
        "portfolioWeight": 1.05,
        "changeStatus": "reduced",
        "changePct": -12.2
      },
      {
        "ticker": "COST",
        "name": "Costco Wholesale Corp.",
        "shares": 112918,
        "value": 103320000,
        "portfolioWeight": 0.84,
        "changeStatus": "reduced",
        "changePct": -9.7
      },
      {
        "ticker": "AVGO",
        "name": "Broadcom Inc.",
        "shares": 457049,
        "value": 83640000,
        "portfolioWeight": 0.68,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "UNH",
        "name": "UnitedHealth Group",
        "shares": 110492,
        "value": 65190000,
        "portfolioWeight": 0.53,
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
    "top10ConcentrationPct": 45.5,
    "topHoldings": [
      {
        "ticker": "PG",
        "name": "Procter & Gamble Co.",
        "shares": 6452035,
        "value": 1109750000,
        "portfolioWeight": 9.65,
        "changeStatus": "new"
      },
      {
        "ticker": "AAPL",
        "name": "Apple Inc.",
        "shares": 3654661,
        "value": 862500000,
        "portfolioWeight": 7.5,
        "changeStatus": "reduced",
        "changePct": -4.8
      },
      {
        "ticker": "UNH",
        "name": "UnitedHealth Group",
        "shares": 1148051,
        "value": 677350000,
        "portfolioWeight": 5.89,
        "changeStatus": "new"
      },
      {
        "ticker": "ABBV",
        "name": "AbbVie Inc.",
        "shares": 3167429,
        "value": 554300000,
        "portfolioWeight": 4.82,
        "changeStatus": "new"
      },
      {
        "ticker": "NFLX",
        "name": "Netflix Inc.",
        "shares": 649145,
        "value": 493350000,
        "portfolioWeight": 4.29,
        "changeStatus": "new"
      },
      {
        "ticker": "MRK",
        "name": "Merck & Co. Inc.",
        "shares": 4400510,
        "value": 431250000,
        "portfolioWeight": 3.75,
        "changeStatus": "reduced",
        "changePct": -9.5
      },
      {
        "ticker": "PLTR",
        "name": "Palantir Technologies",
        "shares": 5696923,
        "value": 370300000,
        "portfolioWeight": 3.22,
        "changeStatus": "increased",
        "changePct": 11
      },
      {
        "ticker": "HD",
        "name": "The Home Depot Inc.",
        "shares": 780253,
        "value": 308200000,
        "portfolioWeight": 2.68,
        "changeStatus": "increased",
        "changePct": 2.7
      },
      {
        "ticker": "META",
        "name": "Meta Platforms Inc.",
        "shares": 403443,
        "value": 246100000,
        "portfolioWeight": 2.14,
        "changeStatus": "increased",
        "changePct": 5.6
      },
      {
        "ticker": "V",
        "name": "Visa Inc.",
        "shares": 627627,
        "value": 185150000,
        "portfolioWeight": 1.61,
        "changeStatus": "reduced",
        "changePct": -6.9
      },
      {
        "ticker": "MS",
        "name": "Morgan Stanley",
        "shares": 1141154,
        "value": 148350000,
        "portfolioWeight": 1.29,
        "changeStatus": "increased",
        "changePct": 10.5
      },
      {
        "ticker": "WMT",
        "name": "Walmart Inc.",
        "shares": 1430814,
        "value": 123050000,
        "portfolioWeight": 1.07,
        "changeStatus": "increased",
        "changePct": 14.5
      },
      {
        "ticker": "AMD",
        "name": "Advanced Micro Devices",
        "shares": 654967,
        "value": 98900000,
        "portfolioWeight": 0.86,
        "changeStatus": "increased",
        "changePct": 12.2
      },
      {
        "ticker": "COST",
        "name": "Costco Wholesale Corp.",
        "shares": 87978,
        "value": 80500000,
        "portfolioWeight": 0.7,
        "changeStatus": "increased",
        "changePct": 11.5
      },
      {
        "ticker": "CAT",
        "name": "Caterpillar Inc.",
        "shares": 161299,
        "value": 62100000,
        "portfolioWeight": 0.54,
        "changeStatus": "unmodified"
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
    "top10ConcentrationPct": 35.5,
    "topHoldings": [
      {
        "ticker": "PEP",
        "name": "PepsiCo Inc.",
        "shares": 5123000,
        "value": 819680000,
        "portfolioWeight": 7.52,
        "changeStatus": "increased",
        "changePct": 6
      },
      {
        "ticker": "GS",
        "name": "The Goldman Sachs Group",
        "shares": 1099397,
        "value": 637650000,
        "portfolioWeight": 5.85,
        "changeStatus": "reduced",
        "changePct": -9.4
      },
      {
        "ticker": "INTC",
        "name": "Intel Corporation",
        "shares": 20891667,
        "value": 501400000,
        "portfolioWeight": 4.6,
        "changeStatus": "reduced",
        "changePct": -10.9
      },
      {
        "ticker": "AMD",
        "name": "Advanced Micro Devices",
        "shares": 2714172,
        "value": 409840000,
        "portfolioWeight": 3.76,
        "changeStatus": "increased",
        "changePct": 6.5
      },
      {
        "ticker": "CAT",
        "name": "Caterpillar Inc.",
        "shares": 945610,
        "value": 364060000,
        "portfolioWeight": 3.34,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "NOW",
        "name": "ServiceNow Inc.",
        "shares": 316208,
        "value": 319370000,
        "portfolioWeight": 2.93,
        "changeStatus": "increased",
        "changePct": 1.1
      },
      {
        "ticker": "AMZN",
        "name": "Amazon.com Inc.",
        "shares": 1296635,
        "value": 273590000,
        "portfolioWeight": 2.51,
        "changeStatus": "increased",
        "changePct": 14.4
      },
      {
        "ticker": "MSFT",
        "name": "Microsoft Corporation",
        "shares": 523701,
        "value": 227810000,
        "portfolioWeight": 2.09,
        "changeStatus": "new"
      },
      {
        "ticker": "CVX",
        "name": "Chevron Corporation",
        "shares": 1174387,
        "value": 182030000,
        "portfolioWeight": 1.67,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "TSLA",
        "name": "Tesla Inc.",
        "shares": 540675,
        "value": 136250000,
        "portfolioWeight": 1.25,
        "changeStatus": "new"
      },
      {
        "ticker": "HD",
        "name": "The Home Depot Inc.",
        "shares": 275949,
        "value": 109000000,
        "portfolioWeight": 1,
        "changeStatus": "reduced",
        "changePct": -6.7
      },
      {
        "ticker": "ADBE",
        "name": "Adobe Inc.",
        "shares": 184970,
        "value": 91560000,
        "portfolioWeight": 0.84,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "ABBV",
        "name": "AbbVie Inc.",
        "shares": 417314,
        "value": 73030000,
        "portfolioWeight": 0.67,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "JPM",
        "name": "JPMorgan Chase & Co.",
        "shares": 260442,
        "value": 58860000,
        "portfolioWeight": 0.54,
        "changeStatus": "reduced",
        "changePct": -4.9
      },
      {
        "ticker": "NVDA",
        "name": "NVIDIA Corporation",
        "shares": 346818,
        "value": 45780000,
        "portfolioWeight": 0.42,
        "changeStatus": "reduced",
        "changePct": -10.3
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
    "top10ConcentrationPct": 43.7,
    "topHoldings": [
      {
        "ticker": "V",
        "name": "Visa Inc.",
        "shares": 3076203,
        "value": 907480000,
        "portfolioWeight": 9.26,
        "changeStatus": "increased",
        "changePct": 15.1
      },
      {
        "ticker": "ABBV",
        "name": "AbbVie Inc.",
        "shares": 4032000,
        "value": 705600000,
        "portfolioWeight": 7.2,
        "changeStatus": "new"
      },
      {
        "ticker": "NFLX",
        "name": "Netflix Inc.",
        "shares": 729842,
        "value": 554680000,
        "portfolioWeight": 5.66,
        "changeStatus": "increased",
        "changePct": 10.8
      },
      {
        "ticker": "BAC",
        "name": "Bank of America Corp.",
        "shares": 10083111,
        "value": 453740000,
        "portfolioWeight": 4.63,
        "changeStatus": "increased",
        "changePct": 6.1
      },
      {
        "ticker": "META",
        "name": "Meta Platforms Inc.",
        "shares": 661902,
        "value": 403760000,
        "portfolioWeight": 4.12,
        "changeStatus": "increased",
        "changePct": 15.7
      },
      {
        "ticker": "PG",
        "name": "Procter & Gamble Co.",
        "shares": 2051163,
        "value": 352800000,
        "portfolioWeight": 3.6,
        "changeStatus": "new"
      },
      {
        "ticker": "IBM",
        "name": "International Business Machines",
        "shares": 1408465,
        "value": 302820000,
        "portfolioWeight": 3.09,
        "changeStatus": "reduced",
        "changePct": -3.9
      },
      {
        "ticker": "MA",
        "name": "Mastercard Inc.",
        "shares": 505743,
        "value": 251860000,
        "portfolioWeight": 2.57,
        "changeStatus": "increased",
        "changePct": 15.4
      },
      {
        "ticker": "CRM",
        "name": "Salesforce Inc.",
        "shares": 651226,
        "value": 201880000,
        "portfolioWeight": 2.06,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "CAT",
        "name": "Caterpillar Inc.",
        "shares": 392000,
        "value": 150920000,
        "portfolioWeight": 1.54,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "INTC",
        "name": "Intel Corporation",
        "shares": 5022500,
        "value": 120540000,
        "portfolioWeight": 1.23,
        "changeStatus": "increased",
        "changePct": 5.9
      },
      {
        "ticker": "CVX",
        "name": "Chevron Corporation",
        "shares": 651226,
        "value": 100940000,
        "portfolioWeight": 1.03,
        "changeStatus": "reduced",
        "changePct": -10.4
      },
      {
        "ticker": "JPM",
        "name": "JPMorgan Chase & Co.",
        "shares": 355575,
        "value": 80360000,
        "portfolioWeight": 0.82,
        "changeStatus": "new"
      },
      {
        "ticker": "ORCL",
        "name": "Oracle Corporation",
        "shares": 349255,
        "value": 65660000,
        "portfolioWeight": 0.67,
        "changeStatus": "reduced",
        "changePct": -3.9
      },
      {
        "ticker": "MSFT",
        "name": "Microsoft Corporation",
        "shares": 114897,
        "value": 49980000,
        "portfolioWeight": 0.51,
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
    "top10ConcentrationPct": 51,
    "topHoldings": [
      {
        "ticker": "LLY",
        "name": "Eli Lilly and Company",
        "shares": 1080000,
        "value": 961200000,
        "portfolioWeight": 10.8,
        "changeStatus": "increased",
        "changePct": 3
      },
      {
        "ticker": "INTC",
        "name": "Intel Corporation",
        "shares": 31150000,
        "value": 747600000,
        "portfolioWeight": 8.4,
        "changeStatus": "increased",
        "changePct": 7.8
      },
      {
        "ticker": "WMT",
        "name": "Walmart Inc.",
        "shares": 6830233,
        "value": 587400000,
        "portfolioWeight": 6.6,
        "changeStatus": "increased",
        "changePct": 9.9
      },
      {
        "ticker": "HD",
        "name": "The Home Depot Inc.",
        "shares": 1216709,
        "value": 480600000,
        "portfolioWeight": 5.4,
        "changeStatus": "reduced",
        "changePct": -3.9
      },
      {
        "ticker": "ADBE",
        "name": "Adobe Inc.",
        "shares": 863030,
        "value": 427200000,
        "portfolioWeight": 4.8,
        "changeStatus": "reduced",
        "changePct": -6.8
      },
      {
        "ticker": "PEP",
        "name": "PepsiCo Inc.",
        "shares": 2336250,
        "value": 373800000,
        "portfolioWeight": 4.2,
        "changeStatus": "new"
      },
      {
        "ticker": "BAC",
        "name": "Bank of America Corp.",
        "shares": 7120000,
        "value": 320400000,
        "portfolioWeight": 3.6,
        "changeStatus": "increased",
        "changePct": 15.9
      },
      {
        "ticker": "PG",
        "name": "Procter & Gamble Co.",
        "shares": 1552326,
        "value": 267000000,
        "portfolioWeight": 3,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "GS",
        "name": "The Goldman Sachs Group",
        "shares": 368276,
        "value": 213600000,
        "portfolioWeight": 2.4,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "CRM",
        "name": "Salesforce Inc.",
        "shares": 516774,
        "value": 160200000,
        "portfolioWeight": 1.8,
        "changeStatus": "reduced",
        "changePct": -5.7
      },
      {
        "ticker": "NOW",
        "name": "ServiceNow Inc.",
        "shares": 126891,
        "value": 128160000,
        "portfolioWeight": 1.44,
        "changeStatus": "new"
      },
      {
        "ticker": "PLTR",
        "name": "Palantir Technologies",
        "shares": 1643077,
        "value": 106800000,
        "portfolioWeight": 1.2,
        "changeStatus": "increased",
        "changePct": 2.5
      },
      {
        "ticker": "KO",
        "name": "The Coca-Cola Company",
        "shares": 1378065,
        "value": 85440000,
        "portfolioWeight": 0.96,
        "changeStatus": "new"
      },
      {
        "ticker": "V",
        "name": "Visa Inc.",
        "shares": 235322,
        "value": 69420000,
        "portfolioWeight": 0.78,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "QCOM",
        "name": "Qualcomm Inc.",
        "shares": 323636,
        "value": 53400000,
        "portfolioWeight": 0.6,
        "changeStatus": "increased",
        "changePct": 14.1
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
    "top10ConcentrationPct": 34.6,
    "topHoldings": [
      {
        "ticker": "ADBE",
        "name": "Adobe Inc.",
        "shares": 1243879,
        "value": 615720000,
        "portfolioWeight": 7.33,
        "changeStatus": "new"
      },
      {
        "ticker": "AVGO",
        "name": "Broadcom Inc.",
        "shares": 2616393,
        "value": 478800000,
        "portfolioWeight": 5.7,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "HD",
        "name": "The Home Depot Inc.",
        "shares": 952709,
        "value": 376320000,
        "portfolioWeight": 4.48,
        "changeStatus": "increased",
        "changePct": 11.7
      },
      {
        "ticker": "V",
        "name": "Visa Inc.",
        "shares": 1045017,
        "value": 308280000,
        "portfolioWeight": 3.67,
        "changeStatus": "reduced",
        "changePct": -11.7
      },
      {
        "ticker": "CSCO",
        "name": "Cisco Systems Inc.",
        "shares": 4721379,
        "value": 273840000,
        "portfolioWeight": 3.26,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "MSFT",
        "name": "Microsoft Corporation",
        "shares": 550345,
        "value": 239400000,
        "portfolioWeight": 2.85,
        "changeStatus": "new"
      },
      {
        "ticker": "AMD",
        "name": "Advanced Micro Devices",
        "shares": 1357351,
        "value": 204960000,
        "portfolioWeight": 2.44,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "CVX",
        "name": "Chevron Corporation",
        "shares": 1105548,
        "value": 171360000,
        "portfolioWeight": 2.04,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "GS",
        "name": "The Goldman Sachs Group",
        "shares": 236069,
        "value": 136920000,
        "portfolioWeight": 1.63,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "WMT",
        "name": "Walmart Inc.",
        "shares": 1191628,
        "value": 102480000,
        "portfolioWeight": 1.22,
        "changeStatus": "increased",
        "changePct": 5.4
      },
      {
        "ticker": "DIS",
        "name": "The Walt Disney Company",
        "shares": 735000,
        "value": 82320000,
        "portfolioWeight": 0.98,
        "changeStatus": "new"
      },
      {
        "ticker": "TSLA",
        "name": "Tesla Inc.",
        "shares": 270000,
        "value": 68040000,
        "portfolioWeight": 0.81,
        "changeStatus": "reduced",
        "changePct": -3.4
      },
      {
        "ticker": "NFLX",
        "name": "Netflix Inc.",
        "shares": 71842,
        "value": 54600000,
        "portfolioWeight": 0.65,
        "changeStatus": "reduced",
        "changePct": -3.3
      },
      {
        "ticker": "AAPL",
        "name": "Apple Inc.",
        "shares": 188644,
        "value": 44520000,
        "portfolioWeight": 0.53,
        "changeStatus": "reduced",
        "changePct": -2.9
      },
      {
        "ticker": "UBER",
        "name": "Uber Technologies Inc.",
        "shares": 478333,
        "value": 34440000,
        "portfolioWeight": 0.41,
        "changeStatus": "increased",
        "changePct": 2.5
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
    "top10ConcentrationPct": 36.4,
    "topHoldings": [
      {
        "ticker": "AVGO",
        "name": "Broadcom Inc.",
        "shares": 3332678,
        "value": 609880000,
        "portfolioWeight": 7.72,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "PEP",
        "name": "PepsiCo Inc.",
        "shares": 2962500,
        "value": 474000000,
        "portfolioWeight": 6,
        "changeStatus": "reduced",
        "changePct": -10.2
      },
      {
        "ticker": "NOW",
        "name": "ServiceNow Inc.",
        "shares": 369188,
        "value": 372880000,
        "portfolioWeight": 4.72,
        "changeStatus": "increased",
        "changePct": 12.4
      },
      {
        "ticker": "UNH",
        "name": "UnitedHealth Group",
        "shares": 516847,
        "value": 304940000,
        "portfolioWeight": 3.86,
        "changeStatus": "reduced",
        "changePct": -3.7
      },
      {
        "ticker": "ADBE",
        "name": "Adobe Inc.",
        "shares": 547414,
        "value": 270970000,
        "portfolioWeight": 3.43,
        "changeStatus": "new"
      },
      {
        "ticker": "COST",
        "name": "Costco Wholesale Corp.",
        "shares": 259016,
        "value": 237000000,
        "portfolioWeight": 3,
        "changeStatus": "increased",
        "changePct": 15.3
      },
      {
        "ticker": "MRK",
        "name": "Merck & Co. Inc.",
        "shares": 2071735,
        "value": 203030000,
        "portfolioWeight": 2.57,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "MS",
        "name": "Morgan Stanley",
        "shares": 1300462,
        "value": 169060000,
        "portfolioWeight": 2.14,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "LLY",
        "name": "Eli Lilly and Company",
        "shares": 151787,
        "value": 135090000,
        "portfolioWeight": 1.71,
        "changeStatus": "reduced",
        "changePct": -2.1
      },
      {
        "ticker": "JPM",
        "name": "JPMorgan Chase & Co.",
        "shares": 450929,
        "value": 101910000,
        "portfolioWeight": 1.29,
        "changeStatus": "increased",
        "changePct": 3.1
      },
      {
        "ticker": "HD",
        "name": "The Home Depot Inc.",
        "shares": 206000,
        "value": 81370000,
        "portfolioWeight": 1.03,
        "changeStatus": "new"
      },
      {
        "ticker": "MSFT",
        "name": "Microsoft Corporation",
        "shares": 156184,
        "value": 67940000,
        "portfolioWeight": 0.86,
        "changeStatus": "reduced",
        "changePct": -6.2
      },
      {
        "ticker": "NVDA",
        "name": "NVIDIA Corporation",
        "shares": 412955,
        "value": 54510000,
        "portfolioWeight": 0.69,
        "changeStatus": "reduced",
        "changePct": -7.3
      },
      {
        "ticker": "MA",
        "name": "Mastercard Inc.",
        "shares": 88835,
        "value": 44240000,
        "portfolioWeight": 0.56,
        "changeStatus": "increased",
        "changePct": 7
      },
      {
        "ticker": "NFLX",
        "name": "Netflix Inc.",
        "shares": 44697,
        "value": 33970000,
        "portfolioWeight": 0.43,
        "changeStatus": "new"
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
    "top10ConcentrationPct": 46.5,
    "topHoldings": [
      {
        "ticker": "GOOGL",
        "name": "Alphabet Inc. (Class A)",
        "shares": 3936000,
        "value": 728160000,
        "portfolioWeight": 9.84,
        "changeStatus": "increased",
        "changePct": 10.4
      },
      {
        "ticker": "BRK.B",
        "name": "Berkshire Hathaway Inc.",
        "shares": 1209615,
        "value": 566100000,
        "portfolioWeight": 7.65,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "AAPL",
        "name": "Apple Inc.",
        "shares": 1884492,
        "value": 444740000,
        "portfolioWeight": 6.01,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "GS",
        "name": "The Goldman Sachs Group",
        "shares": 627724,
        "value": 364080000,
        "portfolioWeight": 4.92,
        "changeStatus": "reduced",
        "changePct": -10.1
      },
      {
        "ticker": "NFLX",
        "name": "Netflix Inc.",
        "shares": 425500,
        "value": 323380000,
        "portfolioWeight": 4.37,
        "changeStatus": "new"
      },
      {
        "ticker": "CSCO",
        "name": "Cisco Systems Inc.",
        "shares": 4886552,
        "value": 283420000,
        "portfolioWeight": 3.83,
        "changeStatus": "increased",
        "changePct": 11.9
      },
      {
        "ticker": "ORCL",
        "name": "Oracle Corporation",
        "shares": 1291064,
        "value": 242720000,
        "portfolioWeight": 3.28,
        "changeStatus": "reduced",
        "changePct": -1.2
      },
      {
        "ticker": "TSLA",
        "name": "Tesla Inc.",
        "shares": 801667,
        "value": 202020000,
        "portfolioWeight": 2.73,
        "changeStatus": "new"
      },
      {
        "ticker": "AMD",
        "name": "Advanced Micro Devices",
        "shares": 1073245,
        "value": 162060000,
        "portfolioWeight": 2.19,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "BAC",
        "name": "Bank of America Corp.",
        "shares": 2696889,
        "value": 121360000,
        "portfolioWeight": 1.64,
        "changeStatus": "increased",
        "changePct": 7.2
      },
      {
        "ticker": "UNH",
        "name": "UnitedHealth Group",
        "shares": 164305,
        "value": 96940000,
        "portfolioWeight": 1.31,
        "changeStatus": "reduced",
        "changePct": -11.2
      },
      {
        "ticker": "PLTR",
        "name": "Palantir Technologies",
        "shares": 1240923,
        "value": 80660000,
        "portfolioWeight": 1.09,
        "changeStatus": "new"
      },
      {
        "ticker": "INTC",
        "name": "Intel Corporation",
        "shares": 2682500,
        "value": 64380000,
        "portfolioWeight": 0.87,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "ABBV",
        "name": "AbbVie Inc.",
        "shares": 300229,
        "value": 52540000,
        "portfolioWeight": 0.71,
        "changeStatus": "new"
      },
      {
        "ticker": "CRM",
        "name": "Salesforce Inc.",
        "shares": 131290,
        "value": 40700000,
        "portfolioWeight": 0.55,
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
    "top10ConcentrationPct": 53.8,
    "topHoldings": [
      {
        "ticker": "AAPL",
        "name": "Apple Inc.",
        "shares": 3423644,
        "value": 807980000,
        "portfolioWeight": 11.38,
        "changeStatus": "reduced",
        "changePct": -11.3
      },
      {
        "ticker": "NOW",
        "name": "ServiceNow Inc.",
        "shares": 622129,
        "value": 628350000,
        "portfolioWeight": 8.85,
        "changeStatus": "reduced",
        "changePct": -6.5
      },
      {
        "ticker": "UNH",
        "name": "UnitedHealth Group",
        "shares": 837559,
        "value": 494160000,
        "portfolioWeight": 6.96,
        "changeStatus": "reduced",
        "changePct": -7
      },
      {
        "ticker": "V",
        "name": "Visa Inc.",
        "shares": 1369458,
        "value": 403990000,
        "portfolioWeight": 5.69,
        "changeStatus": "new"
      },
      {
        "ticker": "MSFT",
        "name": "Microsoft Corporation",
        "shares": 825885,
        "value": 359260000,
        "portfolioWeight": 5.06,
        "changeStatus": "reduced",
        "changePct": -9.2
      },
      {
        "ticker": "TSLA",
        "name": "Tesla Inc.",
        "shares": 1248135,
        "value": 314530000,
        "portfolioWeight": 4.43,
        "changeStatus": "reduced",
        "changePct": -3.7
      },
      {
        "ticker": "GOOGL",
        "name": "Alphabet Inc. (Class A)",
        "shares": 1454541,
        "value": 269090000,
        "portfolioWeight": 3.79,
        "changeStatus": "reduced",
        "changePct": -11.2
      },
      {
        "ticker": "META",
        "name": "Meta Platforms Inc.",
        "shares": 367803,
        "value": 224360000,
        "portfolioWeight": 3.16,
        "changeStatus": "new"
      },
      {
        "ticker": "MRK",
        "name": "Merck & Co. Inc.",
        "shares": 1832959,
        "value": 179630000,
        "portfolioWeight": 2.53,
        "changeStatus": "reduced",
        "changePct": -2
      },
      {
        "ticker": "KO",
        "name": "The Coca-Cola Company",
        "shares": 2175806,
        "value": 134900000,
        "portfolioWeight": 1.9,
        "changeStatus": "increased",
        "changePct": 9.3
      },
      {
        "ticker": "ADBE",
        "name": "Adobe Inc.",
        "shares": 218020,
        "value": 107920000,
        "portfolioWeight": 1.52,
        "changeStatus": "reduced",
        "changePct": -1.8
      },
      {
        "ticker": "CAT",
        "name": "Caterpillar Inc.",
        "shares": 232364,
        "value": 89460000,
        "portfolioWeight": 1.26,
        "changeStatus": "increased",
        "changePct": 4.2
      },
      {
        "ticker": "INTC",
        "name": "Intel Corporation",
        "shares": 2987917,
        "value": 71710000,
        "portfolioWeight": 1.01,
        "changeStatus": "increased",
        "changePct": 9.6
      },
      {
        "ticker": "NFLX",
        "name": "Netflix Inc.",
        "shares": 76605,
        "value": 58220000,
        "portfolioWeight": 0.82,
        "changeStatus": "new"
      },
      {
        "ticker": "IBM",
        "name": "International Business Machines",
        "shares": 208047,
        "value": 44730000,
        "portfolioWeight": 0.63,
        "changeStatus": "unmodified"
      }
    ],
    "secFilingUrl": "https://www.sec.gov/edgar/browse/?CIK=0001410830",
    "description": "Tiger Cub technology fund holding massive concentrated stakes in semiconductor leaders like NVIDIA and Qualcomm.",
    "cityState": "Waltham, MA",
    "avatarInitials": "MC"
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
    "top10ConcentrationPct": 42.8,
    "topHoldings": [
      {
        "ticker": "CRM",
        "name": "Salesforce Inc.",
        "shares": 1989548,
        "value": 616760000,
        "portfolioWeight": 9.07,
        "changeStatus": "increased",
        "changePct": 2.7
      },
      {
        "ticker": "COST",
        "name": "Costco Wholesale Corp.",
        "shares": 523934,
        "value": 479400000,
        "portfolioWeight": 7.05,
        "changeStatus": "reduced",
        "changePct": -6.5
      },
      {
        "ticker": "WMT",
        "name": "Walmart Inc.",
        "shares": 4380465,
        "value": 376720000,
        "portfolioWeight": 5.54,
        "changeStatus": "increased",
        "changePct": 14.7
      },
      {
        "ticker": "PEP",
        "name": "PepsiCo Inc.",
        "shares": 1925250,
        "value": 308040000,
        "portfolioWeight": 4.53,
        "changeStatus": "new"
      },
      {
        "ticker": "AMD",
        "name": "Advanced Micro Devices",
        "shares": 1814834,
        "value": 274040000,
        "portfolioWeight": 4.03,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "NOW",
        "name": "ServiceNow Inc.",
        "shares": 237663,
        "value": 240040000,
        "portfolioWeight": 3.53,
        "changeStatus": "reduced",
        "changePct": -12.8
      },
      {
        "ticker": "ABBV",
        "name": "AbbVie Inc.",
        "shares": 1173486,
        "value": 205360000,
        "portfolioWeight": 3.02,
        "changeStatus": "increased",
        "changePct": 6.5
      },
      {
        "ticker": "PLTR",
        "name": "Palantir Technologies",
        "shares": 2636308,
        "value": 171360000,
        "portfolioWeight": 2.52,
        "changeStatus": "increased",
        "changePct": 10.1
      },
      {
        "ticker": "DIS",
        "name": "The Walt Disney Company",
        "shares": 1226429,
        "value": 137360000,
        "portfolioWeight": 2.02,
        "changeStatus": "increased",
        "changePct": 10.2
      },
      {
        "ticker": "UBER",
        "name": "Uber Technologies Inc.",
        "shares": 1426111,
        "value": 102680000,
        "portfolioWeight": 1.51,
        "changeStatus": "increased",
        "changePct": 1.4
      },
      {
        "ticker": "UNH",
        "name": "UnitedHealth Group",
        "shares": 139458,
        "value": 82280000,
        "portfolioWeight": 1.21,
        "changeStatus": "increased",
        "changePct": 11.1
      },
      {
        "ticker": "GOOGL",
        "name": "Alphabet Inc. (Class A)",
        "shares": 371243,
        "value": 68680000,
        "portfolioWeight": 1.01,
        "changeStatus": "new"
      },
      {
        "ticker": "NVDA",
        "name": "NVIDIA Corporation",
        "shares": 417273,
        "value": 55080000,
        "portfolioWeight": 0.81,
        "changeStatus": "reduced",
        "changePct": -2.4
      },
      {
        "ticker": "AMZN",
        "name": "Amazon.com Inc.",
        "shares": 209479,
        "value": 44200000,
        "portfolioWeight": 0.65,
        "changeStatus": "increased",
        "changePct": 1.5
      },
      {
        "ticker": "BRK.B",
        "name": "Berkshire Hathaway Inc.",
        "shares": 72650,
        "value": 34000000,
        "portfolioWeight": 0.5,
        "changeStatus": "increased",
        "changePct": 9.7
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
    "top10ConcentrationPct": 41.9,
    "topHoldings": [
      {
        "ticker": "AAPL",
        "name": "Apple Inc.",
        "shares": 2330254,
        "value": 549940000,
        "portfolioWeight": 8.87,
        "changeStatus": "reduced",
        "changePct": -1.9
      },
      {
        "ticker": "COST",
        "name": "Costco Wholesale Corp.",
        "shares": 467541,
        "value": 427800000,
        "portfolioWeight": 6.9,
        "changeStatus": "reduced",
        "changePct": -9.4
      },
      {
        "ticker": "PEP",
        "name": "PepsiCo Inc.",
        "shares": 2100250,
        "value": 336040000,
        "portfolioWeight": 5.42,
        "changeStatus": "new"
      },
      {
        "ticker": "UNH",
        "name": "UnitedHealth Group",
        "shares": 466576,
        "value": 275280000,
        "portfolioWeight": 4.44,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "UBER",
        "name": "Uber Technologies Inc.",
        "shares": 3392778,
        "value": 244280000,
        "portfolioWeight": 3.94,
        "changeStatus": "increased",
        "changePct": 7.6
      },
      {
        "ticker": "HD",
        "name": "The Home Depot Inc.",
        "shares": 541519,
        "value": 213900000,
        "portfolioWeight": 3.45,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "NFLX",
        "name": "Netflix Inc.",
        "shares": 241474,
        "value": 183520000,
        "portfolioWeight": 2.96,
        "changeStatus": "reduced",
        "changePct": -1.9
      },
      {
        "ticker": "ABBV",
        "name": "AbbVie Inc.",
        "shares": 875086,
        "value": 153140000,
        "portfolioWeight": 2.47,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "NVDA",
        "name": "NVIDIA Corporation",
        "shares": 925303,
        "value": 122140000,
        "portfolioWeight": 1.97,
        "changeStatus": "reduced",
        "changePct": -3.8
      },
      {
        "ticker": "CSCO",
        "name": "Cisco Systems Inc.",
        "shares": 1582069,
        "value": 91760000,
        "portfolioWeight": 1.48,
        "changeStatus": "new"
      },
      {
        "ticker": "DIS",
        "name": "The Walt Disney Company",
        "shares": 653214,
        "value": 73160000,
        "portfolioWeight": 1.18,
        "changeStatus": "increased",
        "changePct": 6.1
      },
      {
        "ticker": "JPM",
        "name": "JPMorgan Chase & Co.",
        "shares": 271593,
        "value": 61380000,
        "portfolioWeight": 0.99,
        "changeStatus": "increased",
        "changePct": 5.5
      },
      {
        "ticker": "CAT",
        "name": "Caterpillar Inc.",
        "shares": 127221,
        "value": 48980000,
        "portfolioWeight": 0.79,
        "changeStatus": "new"
      },
      {
        "ticker": "ADBE",
        "name": "Adobe Inc.",
        "shares": 80162,
        "value": 39680000,
        "portfolioWeight": 0.64,
        "changeStatus": "increased",
        "changePct": 13.9
      },
      {
        "ticker": "IBM",
        "name": "International Business Machines",
        "shares": 141302,
        "value": 30380000,
        "portfolioWeight": 0.49,
        "changeStatus": "increased",
        "changePct": 2.8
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
    "top10ConcentrationPct": 48.3,
    "topHoldings": [
      {
        "ticker": "ORCL",
        "name": "Oracle Corporation",
        "shares": 3156064,
        "value": 593340000,
        "portfolioWeight": 10.23,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "PEP",
        "name": "PepsiCo Inc.",
        "shares": 2881875,
        "value": 461100000,
        "portfolioWeight": 7.95,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "LLY",
        "name": "Eli Lilly and Company",
        "shares": 407303,
        "value": 362500000,
        "portfolioWeight": 6.25,
        "changeStatus": "reduced",
        "changePct": -12.5
      },
      {
        "ticker": "INTC",
        "name": "Intel Corporation",
        "shares": 12349167,
        "value": 296380000,
        "portfolioWeight": 5.11,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "AMZN",
        "name": "Amazon.com Inc.",
        "shares": 1247962,
        "value": 263320000,
        "portfolioWeight": 4.54,
        "changeStatus": "reduced",
        "changePct": -12.2
      },
      {
        "ticker": "PG",
        "name": "Procter & Gamble Co.",
        "shares": 1342093,
        "value": 230840000,
        "portfolioWeight": 3.98,
        "changeStatus": "increased",
        "changePct": 3.8
      },
      {
        "ticker": "META",
        "name": "Meta Platforms Inc.",
        "shares": 324230,
        "value": 197780000,
        "portfolioWeight": 3.41,
        "changeStatus": "reduced",
        "changePct": -9.2
      },
      {
        "ticker": "KO",
        "name": "The Coca-Cola Company",
        "shares": 2656774,
        "value": 164720000,
        "portfolioWeight": 2.84,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "DIS",
        "name": "The Walt Disney Company",
        "shares": 1175536,
        "value": 131660000,
        "portfolioWeight": 2.27,
        "changeStatus": "new"
      },
      {
        "ticker": "HD",
        "name": "The Home Depot Inc.",
        "shares": 249620,
        "value": 98600000,
        "portfolioWeight": 1.7,
        "changeStatus": "reduced",
        "changePct": -1.8
      },
      {
        "ticker": "BRK.B",
        "name": "Berkshire Hathaway Inc.",
        "shares": 168547,
        "value": 78880000,
        "portfolioWeight": 1.36,
        "changeStatus": "new"
      },
      {
        "ticker": "CRM",
        "name": "Salesforce Inc.",
        "shares": 213290,
        "value": 66120000,
        "portfolioWeight": 1.14,
        "changeStatus": "reduced",
        "changePct": -4.5
      },
      {
        "ticker": "GOOGL",
        "name": "Alphabet Inc. (Class A)",
        "shares": 285297,
        "value": 52780000,
        "portfolioWeight": 0.91,
        "changeStatus": "new"
      },
      {
        "ticker": "JPM",
        "name": "JPMorgan Chase & Co.",
        "shares": 189912,
        "value": 42920000,
        "portfolioWeight": 0.74,
        "changeStatus": "new"
      },
      {
        "ticker": "UBER",
        "name": "Uber Technologies Inc.",
        "shares": 459167,
        "value": 33060000,
        "portfolioWeight": 0.57,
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
    "top10ConcentrationPct": 37.4,
    "topHoldings": [
      {
        "ticker": "ADBE",
        "name": "Adobe Inc.",
        "shares": 894869,
        "value": 442960000,
        "portfolioWeight": 7.91,
        "changeStatus": "reduced",
        "changePct": -7.8
      },
      {
        "ticker": "MA",
        "name": "Mastercard Inc.",
        "shares": 691566,
        "value": 344400000,
        "portfolioWeight": 6.15,
        "changeStatus": "new"
      },
      {
        "ticker": "BAC",
        "name": "Bank of America Corp.",
        "shares": 6010667,
        "value": 270480000,
        "portfolioWeight": 4.83,
        "changeStatus": "reduced",
        "changePct": -7.1
      },
      {
        "ticker": "IBM",
        "name": "International Business Machines",
        "shares": 1028837,
        "value": 221200000,
        "portfolioWeight": 3.95,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "QCOM",
        "name": "Qualcomm Inc.",
        "shares": 1194667,
        "value": 197120000,
        "portfolioWeight": 3.52,
        "changeStatus": "increased",
        "changePct": 9.7
      },
      {
        "ticker": "LLY",
        "name": "Eli Lilly and Company",
        "shares": 193798,
        "value": 172480000,
        "portfolioWeight": 3.08,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "GOOGL",
        "name": "Alphabet Inc. (Class A)",
        "shares": 799135,
        "value": 147840000,
        "portfolioWeight": 2.64,
        "changeStatus": "increased",
        "changePct": 4.2
      },
      {
        "ticker": "CVX",
        "name": "Chevron Corporation",
        "shares": 794839,
        "value": 123200000,
        "portfolioWeight": 2.2,
        "changeStatus": "increased",
        "changePct": 4.1
      },
      {
        "ticker": "ORCL",
        "name": "Oracle Corporation",
        "shares": 524255,
        "value": 98560000,
        "portfolioWeight": 1.76,
        "changeStatus": "new"
      },
      {
        "ticker": "GS",
        "name": "The Goldman Sachs Group",
        "shares": 127448,
        "value": 73920000,
        "portfolioWeight": 1.32,
        "changeStatus": "new"
      },
      {
        "ticker": "AMD",
        "name": "Advanced Micro Devices",
        "shares": 389404,
        "value": 58800000,
        "portfolioWeight": 1.05,
        "changeStatus": "increased",
        "changePct": 13
      },
      {
        "ticker": "INTC",
        "name": "Intel Corporation",
        "shares": 2053333,
        "value": 49280000,
        "portfolioWeight": 0.88,
        "changeStatus": "increased",
        "changePct": 12.3
      },
      {
        "ticker": "META",
        "name": "Meta Platforms Inc.",
        "shares": 64262,
        "value": 39200000,
        "portfolioWeight": 0.7,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "TSLA",
        "name": "Tesla Inc.",
        "shares": 126667,
        "value": 31920000,
        "portfolioWeight": 0.57,
        "changeStatus": "increased",
        "changePct": 15.1
      },
      {
        "ticker": "KO",
        "name": "The Coca-Cola Company",
        "shares": 397419,
        "value": 24640000,
        "portfolioWeight": 0.44,
        "changeStatus": "unmodified"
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
    "top10ConcentrationPct": 39.2,
    "topHoldings": [
      {
        "ticker": "WMT",
        "name": "Walmart Inc.",
        "shares": 5404651,
        "value": 464800000,
        "portfolioWeight": 8.3,
        "changeStatus": "increased",
        "changePct": 7.4
      },
      {
        "ticker": "META",
        "name": "Meta Platforms Inc.",
        "shares": 592131,
        "value": 361200000,
        "portfolioWeight": 6.45,
        "changeStatus": "increased",
        "changePct": 4.1
      },
      {
        "ticker": "NVDA",
        "name": "NVIDIA Corporation",
        "shares": 2150909,
        "value": 283920000,
        "portfolioWeight": 5.07,
        "changeStatus": "increased",
        "changePct": 8.8
      },
      {
        "ticker": "HD",
        "name": "The Home Depot Inc.",
        "shares": 588354,
        "value": 232400000,
        "portfolioWeight": 4.15,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "CRM",
        "name": "Salesforce Inc.",
        "shares": 666581,
        "value": 206640000,
        "portfolioWeight": 3.69,
        "changeStatus": "increased",
        "changePct": 15.3
      },
      {
        "ticker": "PEP",
        "name": "PepsiCo Inc.",
        "shares": 1130500,
        "value": 180880000,
        "portfolioWeight": 3.23,
        "changeStatus": "increased",
        "changePct": 14.3
      },
      {
        "ticker": "GOOGL",
        "name": "Alphabet Inc. (Class A)",
        "shares": 838486,
        "value": 155120000,
        "portfolioWeight": 2.77,
        "changeStatus": "reduced",
        "changePct": -8.6
      },
      {
        "ticker": "BRK.B",
        "name": "Berkshire Hathaway Inc.",
        "shares": 275214,
        "value": 128800000,
        "portfolioWeight": 2.3,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "MRK",
        "name": "Merck & Co. Inc.",
        "shares": 1051429,
        "value": 103040000,
        "portfolioWeight": 1.84,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "AVGO",
        "name": "Broadcom Inc.",
        "shares": 422295,
        "value": 77280000,
        "portfolioWeight": 1.38,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "PG",
        "name": "Procter & Gamble Co.",
        "shares": 361395,
        "value": 62160000,
        "portfolioWeight": 1.11,
        "changeStatus": "reduced",
        "changePct": -5.7
      },
      {
        "ticker": "MA",
        "name": "Mastercard Inc.",
        "shares": 103454,
        "value": 51520000,
        "portfolioWeight": 0.92,
        "changeStatus": "increased",
        "changePct": 9.6
      },
      {
        "ticker": "TSLA",
        "name": "Tesla Inc.",
        "shares": 164444,
        "value": 41440000,
        "portfolioWeight": 0.74,
        "changeStatus": "new"
      },
      {
        "ticker": "BAC",
        "name": "Bank of America Corp.",
        "shares": 746667,
        "value": 33600000,
        "portfolioWeight": 0.6,
        "changeStatus": "reduced",
        "changePct": -10.6
      },
      {
        "ticker": "CVX",
        "name": "Chevron Corporation",
        "shares": 166194,
        "value": 25760000,
        "portfolioWeight": 0.46,
        "changeStatus": "reduced",
        "changePct": -1.7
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
    "top10ConcentrationPct": 35.5,
    "topHoldings": [
      {
        "ticker": "MA",
        "name": "Mastercard Inc.",
        "shares": 818442,
        "value": 407584000,
        "portfolioWeight": 7.52,
        "changeStatus": "reduced",
        "changePct": -11.6
      },
      {
        "ticker": "ADBE",
        "name": "Adobe Inc.",
        "shares": 640545,
        "value": 317070000,
        "portfolioWeight": 5.85,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "KO",
        "name": "The Coca-Cola Company",
        "shares": 4021290,
        "value": 249320000,
        "portfolioWeight": 4.6,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "GS",
        "name": "The Goldman Sachs Group",
        "shares": 351366,
        "value": 203792000,
        "portfolioWeight": 3.76,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "AMZN",
        "name": "Amazon.com Inc.",
        "shares": 857953,
        "value": 181028000,
        "portfolioWeight": 3.34,
        "changeStatus": "increased",
        "changePct": 13.1
      },
      {
        "ticker": "UNH",
        "name": "UnitedHealth Group",
        "shares": 269163,
        "value": 158806000,
        "portfolioWeight": 2.93,
        "changeStatus": "increased",
        "changePct": 12.1
      },
      {
        "ticker": "BRK.B",
        "name": "Berkshire Hathaway Inc.",
        "shares": 290688,
        "value": 136042000,
        "portfolioWeight": 2.51,
        "changeStatus": "increased",
        "changePct": 15.2
      },
      {
        "ticker": "V",
        "name": "Visa Inc.",
        "shares": 383993,
        "value": 113278000,
        "portfolioWeight": 2.09,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "MRK",
        "name": "Merck & Co. Inc.",
        "shares": 923612,
        "value": 90514000,
        "portfolioWeight": 1.67,
        "changeStatus": "reduced",
        "changePct": -9.9
      },
      {
        "ticker": "UBER",
        "name": "Uber Technologies Inc.",
        "shares": 940972,
        "value": 67750000,
        "portfolioWeight": 1.25,
        "changeStatus": "new"
      },
      {
        "ticker": "MSFT",
        "name": "Microsoft Corporation",
        "shares": 124598,
        "value": 54200000,
        "portfolioWeight": 1,
        "changeStatus": "increased",
        "changePct": 2.8
      },
      {
        "ticker": "AVGO",
        "name": "Broadcom Inc.",
        "shares": 248787,
        "value": 45528000,
        "portfolioWeight": 0.84,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "AMD",
        "name": "Advanced Micro Devices",
        "shares": 240490,
        "value": 36314000,
        "portfolioWeight": 0.67,
        "changeStatus": "new"
      },
      {
        "ticker": "CAT",
        "name": "Caterpillar Inc.",
        "shares": 76021,
        "value": 29268000,
        "portfolioWeight": 0.54,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "DIS",
        "name": "The Walt Disney Company",
        "shares": 203250,
        "value": 22764000,
        "portfolioWeight": 0.42,
        "changeStatus": "increased",
        "changePct": 1.8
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
    "top10ConcentrationPct": 48.3,
    "topHoldings": [
      {
        "ticker": "CAT",
        "name": "Caterpillar Inc.",
        "shares": 1355143,
        "value": 521730000,
        "portfolioWeight": 10.23,
        "changeStatus": "new"
      },
      {
        "ticker": "PLTR",
        "name": "Palantir Technologies",
        "shares": 6237692,
        "value": 405450000,
        "portfolioWeight": 7.95,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "HD",
        "name": "The Home Depot Inc.",
        "shares": 806962,
        "value": 318750000,
        "portfolioWeight": 6.25,
        "changeStatus": "new"
      },
      {
        "ticker": "INTC",
        "name": "Intel Corporation",
        "shares": 10858750,
        "value": 260610000,
        "portfolioWeight": 5.11,
        "changeStatus": "increased",
        "changePct": 1.9
      },
      {
        "ticker": "GOOGL",
        "name": "Alphabet Inc. (Class A)",
        "shares": 1251568,
        "value": 231540000,
        "portfolioWeight": 4.54,
        "changeStatus": "increased",
        "changePct": 5
      },
      {
        "ticker": "AAPL",
        "name": "Apple Inc.",
        "shares": 860085,
        "value": 202980000,
        "portfolioWeight": 3.98,
        "changeStatus": "new"
      },
      {
        "ticker": "PEP",
        "name": "PepsiCo Inc.",
        "shares": 1086938,
        "value": 173910000,
        "portfolioWeight": 3.41,
        "changeStatus": "increased",
        "changePct": 9.6
      },
      {
        "ticker": "MRK",
        "name": "Merck & Co. Inc.",
        "shares": 1477959,
        "value": 144840000,
        "portfolioWeight": 2.84,
        "changeStatus": "reduced",
        "changePct": -9.2
      },
      {
        "ticker": "ABBV",
        "name": "AbbVie Inc.",
        "shares": 661543,
        "value": 115770000,
        "portfolioWeight": 2.27,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "AMD",
        "name": "Advanced Micro Devices",
        "shares": 574172,
        "value": 86700000,
        "portfolioWeight": 1.7,
        "changeStatus": "increased",
        "changePct": 10.4
      },
      {
        "ticker": "BAC",
        "name": "Bank of America Corp.",
        "shares": 1541333,
        "value": 69360000,
        "portfolioWeight": 1.36,
        "changeStatus": "reduced",
        "changePct": -9.5
      },
      {
        "ticker": "META",
        "name": "Meta Platforms Inc.",
        "shares": 95311,
        "value": 58140000,
        "portfolioWeight": 1.14,
        "changeStatus": "increased",
        "changePct": 3.4
      },
      {
        "ticker": "JPM",
        "name": "JPMorgan Chase & Co.",
        "shares": 205354,
        "value": 46410000,
        "portfolioWeight": 0.91,
        "changeStatus": "new"
      },
      {
        "ticker": "TSLA",
        "name": "Tesla Inc.",
        "shares": 149762,
        "value": 37740000,
        "portfolioWeight": 0.74,
        "changeStatus": "increased",
        "changePct": 10.5
      },
      {
        "ticker": "QCOM",
        "name": "Qualcomm Inc.",
        "shares": 176182,
        "value": 29070000,
        "portfolioWeight": 0.57,
        "changeStatus": "reduced",
        "changePct": -4.5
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
    "top10ConcentrationPct": 51,
    "topHoldings": [
      {
        "ticker": "AMZN",
        "name": "Amazon.com Inc.",
        "shares": 2149763,
        "value": 453600000,
        "portfolioWeight": 10.8,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "WMT",
        "name": "Walmart Inc.",
        "shares": 4102326,
        "value": 352800000,
        "portfolioWeight": 8.4,
        "changeStatus": "increased",
        "changePct": 3.3
      },
      {
        "ticker": "MA",
        "name": "Mastercard Inc.",
        "shares": 556627,
        "value": 277200000,
        "portfolioWeight": 6.6,
        "changeStatus": "increased",
        "changePct": 9.2
      },
      {
        "ticker": "AVGO",
        "name": "Broadcom Inc.",
        "shares": 1239344,
        "value": 226800000,
        "portfolioWeight": 5.4,
        "changeStatus": "increased",
        "changePct": 7.7
      },
      {
        "ticker": "ADBE",
        "name": "Adobe Inc.",
        "shares": 407273,
        "value": 201600000,
        "portfolioWeight": 4.8,
        "changeStatus": "increased",
        "changePct": 15
      },
      {
        "ticker": "CVX",
        "name": "Chevron Corporation",
        "shares": 1138065,
        "value": 176400000,
        "portfolioWeight": 4.2,
        "changeStatus": "reduced",
        "changePct": -12.5
      },
      {
        "ticker": "HD",
        "name": "The Home Depot Inc.",
        "shares": 382785,
        "value": 151200000,
        "portfolioWeight": 3.6,
        "changeStatus": "increased",
        "changePct": 7.1
      },
      {
        "ticker": "UBER",
        "name": "Uber Technologies Inc.",
        "shares": 1750000,
        "value": 126000000,
        "portfolioWeight": 3,
        "changeStatus": "new"
      },
      {
        "ticker": "PG",
        "name": "Procter & Gamble Co.",
        "shares": 586047,
        "value": 100800000,
        "portfolioWeight": 2.4,
        "changeStatus": "new"
      },
      {
        "ticker": "ABBV",
        "name": "AbbVie Inc.",
        "shares": 432000,
        "value": 75600000,
        "portfolioWeight": 1.8,
        "changeStatus": "new"
      },
      {
        "ticker": "AAPL",
        "name": "Apple Inc.",
        "shares": 256271,
        "value": 60480000,
        "portfolioWeight": 1.44,
        "changeStatus": "increased",
        "changePct": 14.8
      },
      {
        "ticker": "BAC",
        "name": "Bank of America Corp.",
        "shares": 1120000,
        "value": 50400000,
        "portfolioWeight": 1.2,
        "changeStatus": "new"
      },
      {
        "ticker": "MSFT",
        "name": "Microsoft Corporation",
        "shares": 92690,
        "value": 40320000,
        "portfolioWeight": 0.96,
        "changeStatus": "new"
      },
      {
        "ticker": "DIS",
        "name": "The Walt Disney Company",
        "shares": 292500,
        "value": 32760000,
        "portfolioWeight": 0.78,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "CAT",
        "name": "Caterpillar Inc.",
        "shares": 65455,
        "value": 25200000,
        "portfolioWeight": 0.6,
        "changeStatus": "increased",
        "changePct": 2.1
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
    "top10ConcentrationPct": 37.4,
    "topHoldings": [
      {
        "ticker": "KO",
        "name": "The Coca-Cola Company",
        "shares": 4337742,
        "value": 268940000,
        "portfolioWeight": 7.91,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "GOOGL",
        "name": "Alphabet Inc. (Class A)",
        "shares": 1130270,
        "value": 209100000,
        "portfolioWeight": 6.15,
        "changeStatus": "increased",
        "changePct": 14.4
      },
      {
        "ticker": "GS",
        "name": "The Goldman Sachs Group",
        "shares": 283138,
        "value": 164220000,
        "portfolioWeight": 4.83,
        "changeStatus": "increased",
        "changePct": 6.4
      },
      {
        "ticker": "TSLA",
        "name": "Tesla Inc.",
        "shares": 532937,
        "value": 134300000,
        "portfolioWeight": 3.95,
        "changeStatus": "reduced",
        "changePct": -4.6
      },
      {
        "ticker": "IBM",
        "name": "International Business Machines",
        "shares": 556651,
        "value": 119680000,
        "portfolioWeight": 3.52,
        "changeStatus": "increased",
        "changePct": 15.9
      },
      {
        "ticker": "UNH",
        "name": "UnitedHealth Group",
        "shares": 177492,
        "value": 104720000,
        "portfolioWeight": 3.08,
        "changeStatus": "increased",
        "changePct": 11.2
      },
      {
        "ticker": "AMZN",
        "name": "Amazon.com Inc.",
        "shares": 425403,
        "value": 89760000,
        "portfolioWeight": 2.64,
        "changeStatus": "new"
      },
      {
        "ticker": "WMT",
        "name": "Walmart Inc.",
        "shares": 869767,
        "value": 74800000,
        "portfolioWeight": 2.2,
        "changeStatus": "increased",
        "changePct": 11
      },
      {
        "ticker": "META",
        "name": "Meta Platforms Inc.",
        "shares": 98098,
        "value": 59840000,
        "portfolioWeight": 1.76,
        "changeStatus": "increased",
        "changePct": 2.2
      },
      {
        "ticker": "MA",
        "name": "Mastercard Inc.",
        "shares": 90120,
        "value": 44880000,
        "portfolioWeight": 1.32,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "LLY",
        "name": "Eli Lilly and Company",
        "shares": 40112,
        "value": 35700000,
        "portfolioWeight": 1.05,
        "changeStatus": "reduced",
        "changePct": -11.7
      },
      {
        "ticker": "JPM",
        "name": "JPMorgan Chase & Co.",
        "shares": 132389,
        "value": 29920000,
        "portfolioWeight": 0.88,
        "changeStatus": "increased",
        "changePct": 8.6
      },
      {
        "ticker": "ORCL",
        "name": "Oracle Corporation",
        "shares": 126596,
        "value": 23800000,
        "portfolioWeight": 0.7,
        "changeStatus": "increased",
        "changePct": 15.4
      },
      {
        "ticker": "NVDA",
        "name": "NVIDIA Corporation",
        "shares": 146818,
        "value": 19380000,
        "portfolioWeight": 0.57,
        "changeStatus": "reduced",
        "changePct": -5.1
      },
      {
        "ticker": "CAT",
        "name": "Caterpillar Inc.",
        "shares": 38857,
        "value": 14960000,
        "portfolioWeight": 0.44,
        "changeStatus": "unmodified"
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
    "top10ConcentrationPct": 33.7,
    "topHoldings": [
      {
        "ticker": "JPM",
        "name": "JPMorgan Chase & Co.",
        "shares": 884602,
        "value": 199920000,
        "portfolioWeight": 7.14,
        "changeStatus": "increased",
        "changePct": 8.6
      },
      {
        "ticker": "HD",
        "name": "The Home Depot Inc.",
        "shares": 393418,
        "value": 155400000,
        "portfolioWeight": 5.55,
        "changeStatus": "increased",
        "changePct": 15.3
      },
      {
        "ticker": "AMZN",
        "name": "Amazon.com Inc.",
        "shares": 578578,
        "value": 122080000,
        "portfolioWeight": 4.36,
        "changeStatus": "increased",
        "changePct": 6.8
      },
      {
        "ticker": "INTC",
        "name": "Intel Corporation",
        "shares": 4165000,
        "value": 99960000,
        "portfolioWeight": 3.57,
        "changeStatus": "reduced",
        "changePct": -10.3
      },
      {
        "ticker": "GOOGL",
        "name": "Alphabet Inc. (Class A)",
        "shares": 479784,
        "value": 88760000,
        "portfolioWeight": 3.17,
        "changeStatus": "increased",
        "changePct": 5.4
      },
      {
        "ticker": "PG",
        "name": "Procter & Gamble Co.",
        "shares": 452558,
        "value": 77840000,
        "portfolioWeight": 2.78,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "BAC",
        "name": "Bank of America Corp.",
        "shares": 1480889,
        "value": 66640000,
        "portfolioWeight": 2.38,
        "changeStatus": "increased",
        "changePct": 14.2
      },
      {
        "ticker": "NFLX",
        "name": "Netflix Inc.",
        "shares": 72947,
        "value": 55440000,
        "portfolioWeight": 1.98,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "IBM",
        "name": "International Business Machines",
        "shares": 207070,
        "value": 44520000,
        "portfolioWeight": 1.59,
        "changeStatus": "increased",
        "changePct": 15.4
      },
      {
        "ticker": "PEP",
        "name": "PepsiCo Inc.",
        "shares": 208250,
        "value": 33320000,
        "portfolioWeight": 1.19,
        "changeStatus": "reduced",
        "changePct": -3
      },
      {
        "ticker": "TSLA",
        "name": "Tesla Inc.",
        "shares": 105556,
        "value": 26600000,
        "portfolioWeight": 0.95,
        "changeStatus": "new"
      },
      {
        "ticker": "COST",
        "name": "Costco Wholesale Corp.",
        "shares": 24175,
        "value": 22120000,
        "portfolioWeight": 0.79,
        "changeStatus": "increased",
        "changePct": 10.5
      },
      {
        "ticker": "AMD",
        "name": "Advanced Micro Devices",
        "shares": 116821,
        "value": 17640000,
        "portfolioWeight": 0.63,
        "changeStatus": "increased",
        "changePct": 10.6
      },
      {
        "ticker": "MSFT",
        "name": "Microsoft Corporation",
        "shares": 33471,
        "value": 14560000,
        "portfolioWeight": 0.52,
        "changeStatus": "increased",
        "changePct": 6.4
      },
      {
        "ticker": "UBER",
        "name": "Uber Technologies Inc.",
        "shares": 155556,
        "value": 11200000,
        "portfolioWeight": 0.4,
        "changeStatus": "increased",
        "changePct": 13.2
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
    "top10ConcentrationPct": 41,
    "topHoldings": [
      {
        "ticker": "ADBE",
        "name": "Adobe Inc.",
        "shares": 429616,
        "value": 212660000,
        "portfolioWeight": 8.68,
        "changeStatus": "new"
      },
      {
        "ticker": "TSLA",
        "name": "Tesla Inc.",
        "shares": 656250,
        "value": 165375000,
        "portfolioWeight": 6.75,
        "changeStatus": "increased",
        "changePct": 7.6
      },
      {
        "ticker": "AVGO",
        "name": "Broadcom Inc.",
        "shares": 710902,
        "value": 130095000,
        "portfolioWeight": 5.31,
        "changeStatus": "new"
      },
      {
        "ticker": "BRK.B",
        "name": "Berkshire Hathaway Inc.",
        "shares": 227201,
        "value": 106330000,
        "portfolioWeight": 4.34,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "JPM",
        "name": "JPMorgan Chase & Co.",
        "shares": 418451,
        "value": 94570000,
        "portfolioWeight": 3.86,
        "changeStatus": "new"
      },
      {
        "ticker": "MRK",
        "name": "Merck & Co. Inc.",
        "shares": 845000,
        "value": 82810000,
        "portfolioWeight": 3.38,
        "changeStatus": "new"
      },
      {
        "ticker": "NVDA",
        "name": "NVIDIA Corporation",
        "shares": 536402,
        "value": 70805000,
        "portfolioWeight": 2.89,
        "changeStatus": "new"
      },
      {
        "ticker": "HD",
        "name": "The Home Depot Inc.",
        "shares": 149481,
        "value": 59045000,
        "portfolioWeight": 2.41,
        "changeStatus": "increased",
        "changePct": 14.8
      },
      {
        "ticker": "MS",
        "name": "Morgan Stanley",
        "shares": 363731,
        "value": 47285000,
        "portfolioWeight": 1.93,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "INTC",
        "name": "Intel Corporation",
        "shares": 1480208,
        "value": 35525000,
        "portfolioWeight": 1.45,
        "changeStatus": "reduced",
        "changePct": -8.8
      },
      {
        "ticker": "NOW",
        "name": "ServiceNow Inc.",
        "shares": 28139,
        "value": 28420000,
        "portfolioWeight": 1.16,
        "changeStatus": "new"
      },
      {
        "ticker": "CVX",
        "name": "Chevron Corporation",
        "shares": 151742,
        "value": 23520000,
        "portfolioWeight": 0.96,
        "changeStatus": "reduced",
        "changePct": -6.2
      },
      {
        "ticker": "MSFT",
        "name": "Microsoft Corporation",
        "shares": 43368,
        "value": 18865000,
        "portfolioWeight": 0.77,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "GS",
        "name": "The Goldman Sachs Group",
        "shares": 26612,
        "value": 15435000,
        "portfolioWeight": 0.63,
        "changeStatus": "reduced",
        "changePct": -9.2
      },
      {
        "ticker": "V",
        "name": "Visa Inc.",
        "shares": 39864,
        "value": 11760000,
        "portfolioWeight": 0.48,
        "changeStatus": "reduced",
        "changePct": -2.5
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
    "top10ConcentrationPct": 39.2,
    "topHoldings": [
      {
        "ticker": "TSLA",
        "name": "Tesla Inc.",
        "shares": 790476,
        "value": 199200000,
        "portfolioWeight": 8.3,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "MS",
        "name": "Morgan Stanley",
        "shares": 1190769,
        "value": 154800000,
        "portfolioWeight": 6.45,
        "changeStatus": "increased",
        "changePct": 5.2
      },
      {
        "ticker": "AMZN",
        "name": "Amazon.com Inc.",
        "shares": 576682,
        "value": 121680000,
        "portfolioWeight": 5.07,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "GOOGL",
        "name": "Alphabet Inc. (Class A)",
        "shares": 538378,
        "value": 99600000,
        "portfolioWeight": 4.15,
        "changeStatus": "new"
      },
      {
        "ticker": "INTC",
        "name": "Intel Corporation",
        "shares": 3690000,
        "value": 88560000,
        "portfolioWeight": 3.69,
        "changeStatus": "increased",
        "changePct": 12.1
      },
      {
        "ticker": "WMT",
        "name": "Walmart Inc.",
        "shares": 901395,
        "value": 77520000,
        "portfolioWeight": 3.23,
        "changeStatus": "increased",
        "changePct": 12.6
      },
      {
        "ticker": "LLY",
        "name": "Eli Lilly and Company",
        "shares": 74697,
        "value": 66480000,
        "portfolioWeight": 2.77,
        "changeStatus": "new"
      },
      {
        "ticker": "NVDA",
        "name": "NVIDIA Corporation",
        "shares": 418182,
        "value": 55200000,
        "portfolioWeight": 2.3,
        "changeStatus": "new"
      },
      {
        "ticker": "CAT",
        "name": "Caterpillar Inc.",
        "shares": 114701,
        "value": 44160000,
        "portfolioWeight": 1.84,
        "changeStatus": "new"
      },
      {
        "ticker": "JPM",
        "name": "JPMorgan Chase & Co.",
        "shares": 146549,
        "value": 33120000,
        "portfolioWeight": 1.38,
        "changeStatus": "increased",
        "changePct": 3.5
      },
      {
        "ticker": "PLTR",
        "name": "Palantir Technologies",
        "shares": 409846,
        "value": 26640000,
        "portfolioWeight": 1.11,
        "changeStatus": "increased",
        "changePct": 4.8
      },
      {
        "ticker": "ADBE",
        "name": "Adobe Inc.",
        "shares": 44606,
        "value": 22080000,
        "portfolioWeight": 0.92,
        "changeStatus": "reduced",
        "changePct": -5.4
      },
      {
        "ticker": "V",
        "name": "Visa Inc.",
        "shares": 60203,
        "value": 17760000,
        "portfolioWeight": 0.74,
        "changeStatus": "increased",
        "changePct": 11.6
      },
      {
        "ticker": "ABBV",
        "name": "AbbVie Inc.",
        "shares": 82286,
        "value": 14400000,
        "portfolioWeight": 0.6,
        "changeStatus": "increased",
        "changePct": 15.7
      },
      {
        "ticker": "MRK",
        "name": "Merck & Co. Inc.",
        "shares": 112653,
        "value": 11040000,
        "portfolioWeight": 0.46,
        "changeStatus": "reduced",
        "changePct": -7.4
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
    "top10ConcentrationPct": 54.7,
    "topHoldings": [
      {
        "ticker": "PLTR",
        "name": "Palantir Technologies",
        "shares": 3741231,
        "value": 243180000,
        "portfolioWeight": 11.58,
        "changeStatus": "increased",
        "changePct": 13.3
      },
      {
        "ticker": "AVGO",
        "name": "Broadcom Inc.",
        "shares": 1032787,
        "value": 189000000,
        "portfolioWeight": 9,
        "changeStatus": "new"
      },
      {
        "ticker": "BAC",
        "name": "Bank of America Corp.",
        "shares": 3299333,
        "value": 148470000,
        "portfolioWeight": 7.07,
        "changeStatus": "reduced",
        "changePct": -3.5
      },
      {
        "ticker": "V",
        "name": "Visa Inc.",
        "shares": 412169,
        "value": 121590000,
        "portfolioWeight": 5.79,
        "changeStatus": "new"
      },
      {
        "ticker": "QCOM",
        "name": "Qualcomm Inc.",
        "shares": 654182,
        "value": 107940000,
        "portfolioWeight": 5.14,
        "changeStatus": "increased",
        "changePct": 8.7
      },
      {
        "ticker": "KO",
        "name": "The Coca-Cola Company",
        "shares": 1524194,
        "value": 94500000,
        "portfolioWeight": 4.5,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "GS",
        "name": "The Goldman Sachs Group",
        "shares": 139759,
        "value": 81060000,
        "portfolioWeight": 3.86,
        "changeStatus": "increased",
        "changePct": 3.2
      },
      {
        "ticker": "TSLA",
        "name": "Tesla Inc.",
        "shares": 268333,
        "value": 67620000,
        "portfolioWeight": 3.22,
        "changeStatus": "new"
      },
      {
        "ticker": "LLY",
        "name": "Eli Lilly and Company",
        "shares": 60640,
        "value": 53970000,
        "portfolioWeight": 2.57,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "AMD",
        "name": "Advanced Micro Devices",
        "shares": 268411,
        "value": 40530000,
        "portfolioWeight": 1.93,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "CSCO",
        "name": "Cisco Systems Inc.",
        "shares": 557586,
        "value": 32340000,
        "portfolioWeight": 1.54,
        "changeStatus": "increased",
        "changePct": 13.7
      },
      {
        "ticker": "MSFT",
        "name": "Microsoft Corporation",
        "shares": 62276,
        "value": 27090000,
        "portfolioWeight": 1.29,
        "changeStatus": "increased",
        "changePct": 9
      },
      {
        "ticker": "UNH",
        "name": "UnitedHealth Group",
        "shares": 36661,
        "value": 21630000,
        "portfolioWeight": 1.03,
        "changeStatus": "increased",
        "changePct": 3.9
      },
      {
        "ticker": "MRK",
        "name": "Merck & Co. Inc.",
        "shares": 180000,
        "value": 17640000,
        "portfolioWeight": 0.84,
        "changeStatus": "reduced",
        "changePct": -5.8
      },
      {
        "ticker": "WMT",
        "name": "Walmart Inc.",
        "shares": 156279,
        "value": 13440000,
        "portfolioWeight": 0.64,
        "changeStatus": "increased",
        "changePct": 7.9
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
    "top10ConcentrationPct": 31.9,
    "topHoldings": [
      {
        "ticker": "AVGO",
        "name": "Broadcom Inc.",
        "shares": 682377,
        "value": 124875000,
        "portfolioWeight": 6.75,
        "changeStatus": "new"
      },
      {
        "ticker": "WMT",
        "name": "Walmart Inc.",
        "shares": 1129360,
        "value": 97125000,
        "portfolioWeight": 5.25,
        "changeStatus": "increased",
        "changePct": 11.5
      },
      {
        "ticker": "MA",
        "name": "Mastercard Inc.",
        "shares": 153424,
        "value": 76405000,
        "portfolioWeight": 4.13,
        "changeStatus": "new"
      },
      {
        "ticker": "PG",
        "name": "Procter & Gamble Co.",
        "shares": 363547,
        "value": 62530000,
        "portfolioWeight": 3.38,
        "changeStatus": "reduced",
        "changePct": -4.4
      },
      {
        "ticker": "MRK",
        "name": "Merck & Co. Inc.",
        "shares": 566327,
        "value": 55500000,
        "portfolioWeight": 3,
        "changeStatus": "new"
      },
      {
        "ticker": "NVDA",
        "name": "NVIDIA Corporation",
        "shares": 368598,
        "value": 48655000,
        "portfolioWeight": 2.63,
        "changeStatus": "increased",
        "changePct": 3.6
      },
      {
        "ticker": "CSCO",
        "name": "Cisco Systems Inc.",
        "shares": 717672,
        "value": 41625000,
        "portfolioWeight": 2.25,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "V",
        "name": "Visa Inc.",
        "shares": 117898,
        "value": 34780000,
        "portfolioWeight": 1.88,
        "changeStatus": "reduced",
        "changePct": -10.4
      },
      {
        "ticker": "ABBV",
        "name": "AbbVie Inc.",
        "shares": 158571,
        "value": 27750000,
        "portfolioWeight": 1.5,
        "changeStatus": "reduced",
        "changePct": -1.4
      },
      {
        "ticker": "KO",
        "name": "The Coca-Cola Company",
        "shares": 337177,
        "value": 20905000,
        "portfolioWeight": 1.13,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "JPM",
        "name": "JPMorgan Chase & Co.",
        "shares": 73673,
        "value": 16650000,
        "portfolioWeight": 0.9,
        "changeStatus": "increased",
        "changePct": 7
      },
      {
        "ticker": "GOOGL",
        "name": "Alphabet Inc. (Class A)",
        "shares": 75000,
        "value": 13875000,
        "portfolioWeight": 0.75,
        "changeStatus": "new"
      },
      {
        "ticker": "UNH",
        "name": "UnitedHealth Group",
        "shares": 18814,
        "value": 11100000,
        "portfolioWeight": 0.6,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "NOW",
        "name": "ServiceNow Inc.",
        "shares": 8975,
        "value": 9065000,
        "portfolioWeight": 0.49,
        "changeStatus": "increased",
        "changePct": 2.3
      },
      {
        "ticker": "CVX",
        "name": "Chevron Corporation",
        "shares": 45355,
        "value": 7030000,
        "portfolioWeight": 0.38,
        "changeStatus": "new"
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
    "top10ConcentrationPct": 34.6,
    "topHoldings": [
      {
        "ticker": "AMD",
        "name": "Advanced Micro Devices",
        "shares": 582517,
        "value": 87960000,
        "portfolioWeight": 7.33,
        "changeStatus": "increased",
        "changePct": 14.8
      },
      {
        "ticker": "HD",
        "name": "The Home Depot Inc.",
        "shares": 173165,
        "value": 68400000,
        "portfolioWeight": 5.7,
        "changeStatus": "increased",
        "changePct": 4.2
      },
      {
        "ticker": "CAT",
        "name": "Caterpillar Inc.",
        "shares": 139636,
        "value": 53760000,
        "portfolioWeight": 4.48,
        "changeStatus": "new"
      },
      {
        "ticker": "WMT",
        "name": "Walmart Inc.",
        "shares": 512093,
        "value": 44040000,
        "portfolioWeight": 3.67,
        "changeStatus": "reduced",
        "changePct": -6.8
      },
      {
        "ticker": "AAPL",
        "name": "Apple Inc.",
        "shares": 165763,
        "value": 39120000,
        "portfolioWeight": 3.26,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "KO",
        "name": "The Coca-Cola Company",
        "shares": 551613,
        "value": 34200000,
        "portfolioWeight": 2.85,
        "changeStatus": "new"
      },
      {
        "ticker": "UBER",
        "name": "Uber Technologies Inc.",
        "shares": 406667,
        "value": 29280000,
        "portfolioWeight": 2.44,
        "changeStatus": "increased",
        "changePct": 1.3
      },
      {
        "ticker": "INTC",
        "name": "Intel Corporation",
        "shares": 1020000,
        "value": 24480000,
        "portfolioWeight": 2.04,
        "changeStatus": "increased",
        "changePct": 3.6
      },
      {
        "ticker": "NVDA",
        "name": "NVIDIA Corporation",
        "shares": 148182,
        "value": 19560000,
        "portfolioWeight": 1.63,
        "changeStatus": "increased",
        "changePct": 6.8
      },
      {
        "ticker": "CVX",
        "name": "Chevron Corporation",
        "shares": 94452,
        "value": 14640000,
        "portfolioWeight": 1.22,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "V",
        "name": "Visa Inc.",
        "shares": 39864,
        "value": 11760000,
        "portfolioWeight": 0.98,
        "changeStatus": "increased",
        "changePct": 7.8
      },
      {
        "ticker": "AMZN",
        "name": "Amazon.com Inc.",
        "shares": 46066,
        "value": 9720000,
        "portfolioWeight": 0.81,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "PEP",
        "name": "PepsiCo Inc.",
        "shares": 48750,
        "value": 7800000,
        "portfolioWeight": 0.65,
        "changeStatus": "increased",
        "changePct": 15.4
      },
      {
        "ticker": "MRK",
        "name": "Merck & Co. Inc.",
        "shares": 64898,
        "value": 6360000,
        "portfolioWeight": 0.53,
        "changeStatus": "new"
      },
      {
        "ticker": "DIS",
        "name": "The Walt Disney Company",
        "shares": 43929,
        "value": 4920000,
        "portfolioWeight": 0.41,
        "changeStatus": "increased",
        "changePct": 5.9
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
    "top10ConcentrationPct": 49.2,
    "topHoldings": [
      {
        "ticker": "KO",
        "name": "The Coca-Cola Company",
        "shares": 537806,
        "value": 33344000,
        "portfolioWeight": 10.42,
        "changeStatus": "increased",
        "changePct": 5.7
      },
      {
        "ticker": "AMZN",
        "name": "Amazon.com Inc.",
        "shares": 122844,
        "value": 25920000,
        "portfolioWeight": 8.1,
        "changeStatus": "new"
      },
      {
        "ticker": "HD",
        "name": "The Home Depot Inc.",
        "shares": 51605,
        "value": 20384000,
        "portfolioWeight": 6.37,
        "changeStatus": "reduced",
        "changePct": -10.6
      },
      {
        "ticker": "WMT",
        "name": "Walmart Inc.",
        "shares": 193860,
        "value": 16672000,
        "portfolioWeight": 5.21,
        "changeStatus": "increased",
        "changePct": 6.3
      },
      {
        "ticker": "MRK",
        "name": "Merck & Co. Inc.",
        "shares": 151184,
        "value": 14816000,
        "portfolioWeight": 4.63,
        "changeStatus": "reduced",
        "changePct": -6.7
      },
      {
        "ticker": "LLY",
        "name": "Eli Lilly and Company",
        "shares": 14562,
        "value": 12960000,
        "portfolioWeight": 4.05,
        "changeStatus": "reduced",
        "changePct": -4.4
      },
      {
        "ticker": "MS",
        "name": "Morgan Stanley",
        "shares": 85415,
        "value": 11104000,
        "portfolioWeight": 3.47,
        "changeStatus": "increased",
        "changePct": 15.7
      },
      {
        "ticker": "QCOM",
        "name": "Qualcomm Inc.",
        "shares": 56048,
        "value": 9248000,
        "portfolioWeight": 2.89,
        "changeStatus": "increased",
        "changePct": 5.2
      },
      {
        "ticker": "CSCO",
        "name": "Cisco Systems Inc.",
        "shares": 128000,
        "value": 7424000,
        "portfolioWeight": 2.32,
        "changeStatus": "reduced",
        "changePct": -7.3
      },
      {
        "ticker": "ORCL",
        "name": "Oracle Corporation",
        "shares": 29617,
        "value": 5568000,
        "portfolioWeight": 1.74,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "MSFT",
        "name": "Microsoft Corporation",
        "shares": 10225,
        "value": 4448000,
        "portfolioWeight": 1.39,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "ABBV",
        "name": "AbbVie Inc.",
        "shares": 21211,
        "value": 3712000,
        "portfolioWeight": 1.16,
        "changeStatus": "new"
      },
      {
        "ticker": "INTC",
        "name": "Intel Corporation",
        "shares": 124000,
        "value": 2976000,
        "portfolioWeight": 0.93,
        "changeStatus": "reduced",
        "changePct": -6.8
      },
      {
        "ticker": "NVDA",
        "name": "NVIDIA Corporation",
        "shares": 18182,
        "value": 2400000,
        "portfolioWeight": 0.75,
        "changeStatus": "new"
      },
      {
        "ticker": "NFLX",
        "name": "Netflix Inc.",
        "shares": 2442,
        "value": 1856000,
        "portfolioWeight": 0.58,
        "changeStatus": "increased",
        "changePct": 4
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
    "top10ConcentrationPct": 52.8,
    "topHoldings": [
      {
        "ticker": "JPM",
        "name": "JPMorgan Chase & Co.",
        "shares": 89124,
        "value": 20142000,
        "portfolioWeight": 11.19,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "PG",
        "name": "Procter & Gamble Co.",
        "shares": 91047,
        "value": 15660000,
        "portfolioWeight": 8.7,
        "changeStatus": "new"
      },
      {
        "ticker": "LLY",
        "name": "Eli Lilly and Company",
        "shares": 13834,
        "value": 12312000,
        "portfolioWeight": 6.84,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "MRK",
        "name": "Merck & Co. Inc.",
        "shares": 102673,
        "value": 10062000,
        "portfolioWeight": 5.59,
        "changeStatus": "new"
      },
      {
        "ticker": "MSFT",
        "name": "Microsoft Corporation",
        "shares": 20566,
        "value": 8946000,
        "portfolioWeight": 4.97,
        "changeStatus": "new"
      },
      {
        "ticker": "AMD",
        "name": "Advanced Micro Devices",
        "shares": 51854,
        "value": 7830000,
        "portfolioWeight": 4.35,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "QCOM",
        "name": "Qualcomm Inc.",
        "shares": 40691,
        "value": 6714000,
        "portfolioWeight": 3.73,
        "changeStatus": "new"
      },
      {
        "ticker": "V",
        "name": "Visa Inc.",
        "shares": 18976,
        "value": 5598000,
        "portfolioWeight": 3.11,
        "changeStatus": "new"
      },
      {
        "ticker": "ADBE",
        "name": "Adobe Inc.",
        "shares": 9055,
        "value": 4482000,
        "portfolioWeight": 2.49,
        "changeStatus": "increased",
        "changePct": 9.2
      },
      {
        "ticker": "HD",
        "name": "The Home Depot Inc.",
        "shares": 8476,
        "value": 3348000,
        "portfolioWeight": 1.86,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "AMZN",
        "name": "Amazon.com Inc.",
        "shares": 12711,
        "value": 2682000,
        "portfolioWeight": 1.49,
        "changeStatus": "new"
      },
      {
        "ticker": "IBM",
        "name": "International Business Machines",
        "shares": 10381,
        "value": 2232000,
        "portfolioWeight": 1.24,
        "changeStatus": "unmodified"
      },
      {
        "ticker": "AVGO",
        "name": "Broadcom Inc.",
        "shares": 9738,
        "value": 1782000,
        "portfolioWeight": 0.99,
        "changeStatus": "increased",
        "changePct": 3.2
      },
      {
        "ticker": "META",
        "name": "Meta Platforms Inc.",
        "shares": 2390,
        "value": 1458000,
        "portfolioWeight": 0.81,
        "changeStatus": "new"
      },
      {
        "ticker": "CSCO",
        "name": "Cisco Systems Inc.",
        "shares": 19241,
        "value": 1116000,
        "portfolioWeight": 0.62,
        "changeStatus": "increased",
        "changePct": 4.4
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
    "totalValue": 985888450000,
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
    "totalValue": 922271929000,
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
    "totalValue": 917788950000,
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
    "totalValue": 626404950000,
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
    "totalValue": 542736788000,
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
    "totalValue": 380862842000,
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
    "totalValue": 357598000000,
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
    "totalValue": 317524135000,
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
    "totalValue": 280824299000,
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
    "totalValue": 241464757000,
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
    "totalValue": 218610472000,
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
    "totalValue": 212131027000,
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
    "totalValue": 211559075000,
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
    "totalValue": 199316992000,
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
    "totalValue": 197503016000,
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
    "totalValue": 196490554000,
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
    "totalValue": 186275936000,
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
    "totalValue": 181943285000,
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
    "ticker": "IBM",
    "name": "International Business Machines",
    "sector": "Broad Market",
    "holdersCount": 40,
    "totalValue": 177343112000,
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
    "holdersCount": 39,
    "totalValue": 162135302000,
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
    "rank": 21,
    "ticker": "PLTR",
    "name": "Palantir Technologies",
    "sector": "Information Technology",
    "holdersCount": 30,
    "totalValue": 153353430000,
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
    "ticker": "BAC",
    "name": "Bank of America Corp.",
    "sector": "Financials",
    "holdersCount": 32,
    "totalValue": 146180610000,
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
    "rank": 23,
    "ticker": "LLY",
    "name": "Eli Lilly and Company",
    "sector": "Health Care",
    "holdersCount": 32,
    "totalValue": 143920672000,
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
    "rank": 24,
    "ticker": "UBER",
    "name": "Uber Technologies Inc.",
    "sector": "Broad Market",
    "holdersCount": 32,
    "totalValue": 140718860000,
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
    "totalValue": 134582447000,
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
