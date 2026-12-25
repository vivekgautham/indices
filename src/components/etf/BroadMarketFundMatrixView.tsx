import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";
import PublicIcon from "@mui/icons-material/Public";
import TableChartOutlinedIcon from "@mui/icons-material/TableChartOutlined";
import {
  Box,
  Chip,
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Tooltip,
  Typography,
} from "@mui/material";
import React from "react";
import { Link as RouterLink } from "react-router-dom";
import { getStockAnalysisEtfUrl } from "../../utils/stockAnalysis";

type MatrixProviderId =
  | "blackrock"
  | "schwab"
  | "vanguard"
  | "statestreet"
  | "invesco";

interface MatrixProvider {
  id: MatrixProviderId;
  name: string;
  brandSubtitle: string;
  accentColor: string;
  badgeBg: string;
  badgeBorder: string;
}

interface MatrixEtfEntry {
  ticker: string;
  name: string;
  expenseRatio: string;
  aum: string;
  benchmarkNote?: string;
  indexId?: string;
}

interface MatrixCell {
  etfs?: MatrixEtfEntry[];
  naTooltip?: string;
  mutualFundNote?: string;
}

interface BroadMarketMatrixRow {
  id: string;
  label: string;
  indexId?: string;
  constituents: string;
  marketCapCoverage: string;
  methodologyNote: string;
  cells: Record<MatrixProviderId, MatrixCell>;
}

const MATRIX_PROVIDERS: MatrixProvider[] = [
  {
    id: "blackrock",
    name: "BlackRock",
    brandSubtitle: "iShares ETFs",
    accentColor: "#38bdf8",
    badgeBg: "rgba(56, 189, 248, 0.14)",
    badgeBorder: "rgba(56, 189, 248, 0.35)",
  },
  {
    id: "schwab",
    name: "Charles Schwab",
    brandSubtitle: "Schwab ETFs",
    accentColor: "#60a5fa",
    badgeBg: "rgba(96, 165, 250, 0.14)",
    badgeBorder: "rgba(96, 165, 250, 0.35)",
  },
  {
    id: "vanguard",
    name: "Vanguard",
    brandSubtitle: "Vanguard ETFs",
    accentColor: "#f87171",
    badgeBg: "rgba(248, 113, 113, 0.14)",
    badgeBorder: "rgba(248, 113, 113, 0.35)",
  },
  {
    id: "statestreet",
    name: "State Street",
    brandSubtitle: "SPDR ETFs",
    accentColor: "#00DD94",
    badgeBg: "rgba(0, 221, 148, 0.14)",
    badgeBorder: "rgba(0, 221, 148, 0.35)",
  },
  {
    id: "invesco",
    name: "Invesco",
    brandSubtitle: "Invesco ETFs",
    accentColor: "#fbbf24",
    badgeBg: "rgba(245, 158, 11, 0.14)",
    badgeBorder: "rgba(245, 158, 11, 0.35)",
  },
];

const US_BROAD_MARKET_ROWS: BroadMarketMatrixRow[] = [
  {
    id: "total-us-equity",
    label: "Total U.S. Equity Market",
    constituents: "~3,500–4,000 stocks",
    marketCapCoverage: "~100% U.S. Cap",
    methodologyNote:
      "Full all-cap U.S. equity market (S&P Total Market Index, CRSP US Total Market)",
    cells: {
      blackrock: {
        etfs: [
          {
            ticker: "ITOT",
            name: "iShares Core S&P Total U.S. Stock Market ETF",
            expenseRatio: "0.03%",
            aum: "$95.6B",
            benchmarkNote: "S&P Total Market",
            indexId: "sp-total-market",
          },
        ],
      },
      schwab: {
        naTooltip:
          "Schwab tracks the 2,500-stock Dow Jones U.S. Broad Stock Market Index via SCHB below (offers mutual fund SWTSX at 0.03% for Dow Jones U.S. Total Stock Market).",
        mutualFundNote: "MF only: SWTSX",
      },
      vanguard: {
        etfs: [
          {
            ticker: "VTI",
            name: "Vanguard Total Stock Market ETF",
            expenseRatio: "0.03%",
            aum: "$678.6B",
            benchmarkNote: "CRSP US Total Market",
            indexId: "crsp-us-total-market",
          },
        ],
      },
      statestreet: {
        naTooltip:
          "State Street covers broad U.S. equity via the S&P Composite 1500 (SPTM) row below rather than a 3,500+ stock total-market ETF.",
      },
      invesco: {
        naTooltip:
          "Invesco covers broad U.S. large/mid equities via MSCI USA (PBUS) and factor/equal-weight ETFs rather than a 3,500+ stock total-market ETF.",
      },
    },
  },
  {
    id: "russell-3000",
    label: "Russell 3000 Index",
    indexId: "russell-3000",
    constituents: "~3,000 stocks",
    marketCapCoverage: "~98% U.S. Cap",
    methodologyNote:
      "FTSE Russell all-cap U.S. benchmark (Russell 1000 + Russell 2000)",
    cells: {
      blackrock: {
        etfs: [
          {
            ticker: "IWV",
            name: "iShares Russell 3000 ETF",
            expenseRatio: "0.20%",
            aum: "$20.7B",
          },
        ],
      },
      schwab: {
        naTooltip:
          "Schwab licenses Dow Jones U.S. Broad Stock Market (SCHB) rather than FTSE Russell 3000.",
      },
      vanguard: {
        etfs: [
          {
            ticker: "VTHR",
            name: "Vanguard Russell 3000 ETF",
            expenseRatio: "0.06%",
            aum: "$4.7B",
          },
        ],
      },
      statestreet: {
        naTooltip:
          "State Street does not currently offer a passive Russell 3000 ETF.",
      },
      invesco: {
        naTooltip: "Invesco does not offer a cap-weighted Russell 3000 ETF.",
      },
    },
  },
  {
    id: "dj-us-broad-2500",
    label: "Dow Jones U.S. Broad Stock Market (2,500)",
    indexId: "dow-jones-us-broad-market",
    constituents: "~2,500 stocks",
    marketCapCoverage: "~98% U.S. Cap",
    methodologyNote:
      "Top 2,500 U.S. equities by float-adjusted market cap (ranks 1–2,500; SCHX + SCHA)",
    cells: {
      blackrock: {
        naTooltip:
          "BlackRock uses S&P Total Market (ITOT) and Russell 3000 (IWV) for broad U.S. market ETFs.",
      },
      schwab: {
        etfs: [
          {
            ticker: "SCHB",
            name: "Schwab U.S. Broad Market ETF",
            expenseRatio: "0.03%",
            aum: "$44.0B",
          },
        ],
      },
      vanguard: {
        naTooltip:
          "Vanguard uses CRSP US Total Market (VTI) and Russell 3000 (VTHR).",
      },
      statestreet: {
        naTooltip:
          "State Street uses S&P Composite 1500 (SPTM) for broad U.S. market exposure.",
      },
      invesco: {
        naTooltip:
          "Invesco does not offer a Dow Jones U.S. Broad Stock Market ETF.",
      },
    },
  },
  {
    id: "sp-1500",
    label: "S&P Composite 1500",
    indexId: "sp-composite-1500",
    constituents: "1,500 companies",
    marketCapCoverage: "~90% U.S. Cap",
    methodologyNote:
      "Combines S&P 500 + S&P MidCap 400 + S&P SmallCap 600 (GAAP profitability screen)",
    cells: {
      blackrock: {
        naTooltip:
          "BlackRock tracks S&P Total Market via ITOT and separate IVV + IJH + IJR ETFs rather than a single S&P 1500 ETF.",
      },
      schwab: {
        naTooltip: "Schwab does not offer an S&P Composite 1500 ETF.",
      },
      vanguard: {
        naTooltip: "Vanguard does not offer an S&P Composite 1500 ETF.",
      },
      statestreet: {
        etfs: [
          {
            ticker: "SPTM",
            name: "SPDR Portfolio S&P 1500 Composite Stock Market ETF",
            expenseRatio: "0.03%",
            aum: "$14.0B",
          },
        ],
      },
      invesco: {
        naTooltip:
          "Invesco does not offer a cap-weighted S&P Composite 1500 ETF (offers FTSE RAFI US 1500 Small-Mid via PRFZ).",
      },
    },
  },
  {
    id: "russell-1000",
    label: "Russell 1000 Index",
    indexId: "russell-1000",
    constituents: "~1,000 stocks",
    marketCapCoverage: "~93% U.S. Cap",
    methodologyNote:
      "FTSE Russell U.S. large- and mid-cap tier (top 1,000 of Russell 3000)",
    cells: {
      blackrock: {
        etfs: [
          {
            ticker: "IWB",
            name: "iShares Russell 1000 ETF",
            expenseRatio: "0.15%",
            aum: "$49.2B",
          },
        ],
      },
      schwab: {
        naTooltip:
          "Schwab uses Dow Jones U.S. Large-Cap 750 (SCHX) rather than Russell 1000.",
      },
      vanguard: {
        etfs: [
          {
            ticker: "VONE",
            name: "Vanguard Russell 1000 ETF",
            expenseRatio: "0.06%",
            aum: "$9.9B",
          },
        ],
      },
      statestreet: {
        naTooltip:
          "State Street offers Russell 1000 factor ETFs (e.g., ONEV, ONEO) but no plain-vanilla market-cap Russell 1000 ETF.",
      },
      invesco: {
        naTooltip:
          "Invesco offers Russell 1000 Equal Weight (EQAL) and FTSE RAFI US 1000 (PRF), but no cap-weighted Russell 1000 ETF.",
      },
    },
  },
  {
    id: "dj-us-large-750",
    label: "Dow Jones U.S. Large-Cap 750",
    indexId: "dow-jones-us-large-cap-total-stock-market",
    constituents: "~750 stocks",
    marketCapCoverage: "~90% U.S. Cap",
    methodologyNote:
      "Dow Jones U.S. Large-Cap Total Stock Market Index (top 750 U.S. equities)",
    cells: {
      blackrock: {
        naTooltip:
          "BlackRock uses S&P 500 (IVV) and Russell 1000 (IWB) for U.S. large-cap ETFs.",
      },
      schwab: {
        etfs: [
          {
            ticker: "SCHX",
            name: "Schwab U.S. Large-Cap ETF",
            expenseRatio: "0.03%",
            aum: "$73.0B",
          },
        ],
      },
      vanguard: {
        naTooltip:
          "Vanguard uses S&P 500 (VOO), CRSP US Large Cap (VV), and Russell 1000 (VONE).",
      },
      statestreet: {
        naTooltip:
          "State Street uses S&P 500 (SPY / SPYM) for U.S. large-cap ETFs.",
      },
      invesco: {
        naTooltip:
          "Invesco uses MSCI USA (PBUS) for low-cost cap-weighted U.S. large/mid-cap exposure.",
      },
    },
  },
  {
    id: "msci-usa",
    label: "MSCI USA Index",
    indexId: "msci-usa",
    constituents: "~500–600 stocks",
    marketCapCoverage: "~85% U.S. Cap",
    methodologyNote:
      "MSCI U.S. large- and mid-cap institutional benchmark (global MSCI standard)",
    cells: {
      blackrock: {
        naTooltip:
          "BlackRock offers MSCI USA Equal Weighted (EUSA) in the U.S. and CSUS (UCITS) in Europe, but uses IVV (S&P 500) for U.S. cap-weighted core.",
      },
      schwab: {
        naTooltip:
          "Schwab uses Dow Jones U.S. Large-Cap 750 (SCHX) instead of MSCI USA.",
      },
      vanguard: {
        naTooltip:
          "Vanguard uses CRSP US Large Cap (VV) and S&P 500 (VOO) instead of MSCI USA.",
      },
      statestreet: {
        naTooltip:
          "State Street uses S&P 500 (SPY / SPYM) instead of MSCI USA.",
      },
      invesco: {
        etfs: [
          {
            ticker: "PBUS",
            name: "Invesco MSCI USA ETF",
            expenseRatio: "0.04%",
            aum: "$11.0B",
          },
        ],
      },
    },
  },
  {
    id: "sp-500",
    label: "S&P 500 Index",
    indexId: "sp-500",
    constituents: "500 companies",
    marketCapCoverage: "~80% U.S. Cap",
    methodologyNote:
      "Flagship U.S. large-cap benchmark with S&P Committee & GAAP profitability screen",
    cells: {
      blackrock: {
        etfs: [
          {
            ticker: "IVV",
            name: "iShares Core S&P 500 ETF",
            expenseRatio: "0.03%",
            aum: "$870.2B",
          },
        ],
      },
      schwab: {
        naTooltip:
          "Schwab does not issue an S&P 500 ETF (offers mutual fund SWPPX at 0.02% and uses SCHX ETF for large-cap).",
        mutualFundNote: "MF only: SWPPX",
      },
      vanguard: {
        etfs: [
          {
            ticker: "VOO",
            name: "Vanguard S&P 500 ETF",
            expenseRatio: "0.03%",
            aum: "$1.05T+",
          },
        ],
      },
      statestreet: {
        etfs: [
          {
            ticker: "SPY",
            name: "SPDR S&P 500 ETF Trust",
            expenseRatio: "0.0945%",
            aum: "$776.4B",
          },
          {
            ticker: "SPYM",
            name: "SPDR Portfolio S&P 500 ETF (formerly SPLG)",
            expenseRatio: "0.02%",
            aum: "$189.8B",
          },
        ],
      },
      invesco: {
        naTooltip:
          "Invesco focuses on S&P 500 Equal Weight (RSP below), S&P 500 Top 50 (XLG), and S&P 500 Momentum (SPMO) rather than a U.S.-listed cap-weighted S&P 500 ETF.",
      },
    },
  },
  {
    id: "sp-500-equal-weight",
    label: "S&P 500 Equal Weight Index",
    indexId: "sp-500-equal-weight",
    constituents: "500 companies",
    marketCapCoverage: "0.2% Equal Weight",
    methodologyNote:
      "Every S&P 500 constituent weighted equally (~0.2%) at quarterly rebalance",
    cells: {
      blackrock: {
        naTooltip:
          "BlackRock offers S&P 500 Equal Weight in Europe (UCITS: EWSP) rather than a U.S.-listed ETF.",
      },
      schwab: {
        naTooltip: "Schwab does not offer an S&P 500 Equal Weight ETF.",
      },
      vanguard: {
        naTooltip: "Vanguard does not offer an S&P 500 Equal Weight ETF.",
      },
      statestreet: {
        naTooltip: "State Street does not offer an S&P 500 Equal Weight ETF.",
      },
      invesco: {
        etfs: [
          {
            ticker: "RSP",
            name: "Invesco S&P 500 Equal Weight ETF",
            expenseRatio: "0.20%",
            aum: "$107.5B",
          },
        ],
      },
    },
  },
  {
    id: "nasdaq-100",
    label: "Nasdaq-100 Index",
    indexId: "nasdaq-100",
    constituents: "100 companies",
    marketCapCoverage: "Top 100 Non-Financial",
    methodologyNote:
      "100 largest non-financial Nasdaq-listed innovation and technology leaders",
    cells: {
      blackrock: {
        etfs: [
          {
            ticker: "IQQ",
            name: "iShares Nasdaq 100 ETF",
            expenseRatio: "0.10%",
            aum: "$1.4B",
          },
        ],
      },
      schwab: {
        naTooltip: "Schwab does not offer a Nasdaq-100 ETF.",
      },
      vanguard: {
        naTooltip:
          "Vanguard does not offer a Nasdaq-100 ETF (uses VUG / MGK for large-cap growth).",
      },
      statestreet: {
        etfs: [
          {
            ticker: "QNDX",
            name: "SPDR Portfolio Nasdaq 100 ETF",
            expenseRatio: "0.10%",
            aum: "$1.5B",
          },
        ],
      },
      invesco: {
        etfs: [
          {
            ticker: "QQQ",
            name: "Invesco QQQ Trust Series I",
            expenseRatio: "0.18%",
            aum: "$471.7B",
          },
          {
            ticker: "QQQM",
            name: "Invesco NASDAQ 100 ETF",
            expenseRatio: "0.15%",
            aum: "$112.3B",
          },
        ],
      },
    },
  },
];

const INTERNATIONAL_BROAD_MARKET_ROWS: BroadMarketMatrixRow[] = [
  {
    id: "global-all-world",
    label: "Global All-World (U.S. + Intl)",
    indexId: "ftse-global-all-cap",
    constituents: "~2,400–10,200 stocks",
    marketCapCoverage: "~100% Global Cap",
    methodologyNote:
      "Single-fund global equities combining U.S., Developed ex-U.S., and Emerging Markets",
    cells: {
      blackrock: {
        etfs: [
          {
            ticker: "ACWI",
            name: "iShares MSCI ACWI ETF",
            expenseRatio: "0.32%",
            aum: "$34.0B",
            benchmarkNote: "MSCI ACWI",
            indexId: "msci-acwi",
          },
        ],
      },
      schwab: {
        naTooltip:
          "Schwab does not offer a single all-world ETF; investors pair SCHB (U.S.) + SCHF (Developed) + SCHE (Emerging).",
      },
      vanguard: {
        etfs: [
          {
            ticker: "VT",
            name: "Vanguard Total World Stock ETF",
            expenseRatio: "0.06%",
            aum: "$83.2B",
            benchmarkNote: "FTSE Global All Cap",
            indexId: "ftse-global-all-cap",
          },
        ],
      },
      statestreet: {
        etfs: [
          {
            ticker: "SPGM",
            name: "SPDR Portfolio MSCI Global Stock Market ETF",
            expenseRatio: "0.09%",
            aum: "$1.9B",
            benchmarkNote: "MSCI ACWI IMI",
            indexId: "msci-acwi",
          },
        ],
      },
      invesco: {
        naTooltip:
          "Invesco does not offer a U.S.-listed cap-weighted Global All-World ETF.",
      },
    },
  },
  {
    id: "total-international",
    label: "Total International (ex-U.S.)",
    indexId: "ftse-global-all-cap-ex-us",
    constituents: "~1,100–8,900 stocks",
    marketCapCoverage: "~100% ex-U.S. Cap",
    methodologyNote:
      "Complete non-U.S. equity markets combining Developed ex-U.S. + Emerging Markets",
    cells: {
      blackrock: {
        etfs: [
          {
            ticker: "IXUS",
            name: "iShares Core MSCI Total International Stock ETF",
            expenseRatio: "0.07%",
            aum: "$56.9B",
            benchmarkNote: "MSCI ACWI ex USA IMI",
            indexId: "msci-acwi-ex-usa-imi",
          },
          {
            ticker: "ACWX",
            name: "iShares MSCI ACWI ex U.S. ETF",
            expenseRatio: "0.32%",
            aum: "$18.5B",
            benchmarkNote: "MSCI ACWI ex USA",
            indexId: "msci-acwi-ex-usa-imi",
          },
        ],
      },
      schwab: {
        naTooltip:
          "Schwab splits international exposure into Developed (SCHF) + Emerging (SCHE) below rather than a single Total International ETF.",
      },
      vanguard: {
        etfs: [
          {
            ticker: "VXUS",
            name: "Vanguard Total International Stock ETF",
            expenseRatio: "0.05%",
            aum: "$157.6B",
            benchmarkNote: "FTSE Global All Cap ex US",
            indexId: "ftse-global-all-cap-ex-us",
          },
          {
            ticker: "VEU",
            name: "Vanguard FTSE All-World ex-US ETF",
            expenseRatio: "0.04%",
            aum: "$65.3B",
            benchmarkNote: "FTSE All-World ex US",
            indexId: "ftse-all-world-ex-us",
          },
        ],
      },
      statestreet: {
        etfs: [
          {
            ticker: "CWI",
            name: "SPDR MSCI ACWI ex-US ETF",
            expenseRatio: "0.30%",
            aum: "$2.9B",
            benchmarkNote: "MSCI ACWI ex USA",
            indexId: "msci-acwi-ex-usa-imi",
          },
        ],
      },
      invesco: {
        naTooltip:
          "Invesco does not offer a combined cap-weighted Total International ex-U.S. ETF.",
      },
    },
  },
  {
    id: "ftse-developed-all-cap-ex-us",
    label: "FTSE Developed All Cap ex-U.S.",
    indexId: "ftse-developed-all-cap",
    constituents: "~3,900 stocks",
    marketCapCoverage: "All-Cap • +Canada & S. Korea",
    methodologyNote:
      "FTSE Developed ex-U.S. Large, Mid & Small Cap (includes Canada & South Korea)",
    cells: {
      blackrock: {
        naTooltip:
          "BlackRock uses MSCI World ex-USA IMI (IDEV) and MSCI EAFE (IEFA / EFA) instead of FTSE.",
      },
      schwab: {
        naTooltip:
          "Schwab tracks FTSE Developed Large & Mid Cap only via SCHF below (and puts small caps in SCHC).",
      },
      vanguard: {
        etfs: [
          {
            ticker: "VEA",
            name: "Vanguard FTSE Developed Markets ETF",
            expenseRatio: "0.03%",
            aum: "$222.4B",
          },
        ],
      },
      statestreet: {
        naTooltip:
          "State Street tracks S&P Developed ex-U.S. BMI (SPDW) rather than FTSE Developed.",
      },
      invesco: {
        naTooltip:
          "Invesco offers fundamental-weighted FTSE RAFI Developed ex-U.S. (PXF, 0.43% ER) rather than cap-weighted FTSE Developed.",
      },
    },
  },
  {
    id: "ftse-developed-ex-us-lm",
    label: "FTSE Developed ex-U.S. (Large & Mid)",
    indexId: "ftse-developed-all-cap",
    constituents: "~1,440 stocks",
    marketCapCoverage: "Large & Mid • +Canada & S. Korea",
    methodologyNote:
      "FTSE Developed ex-U.S. Large & Mid Cap only (includes Canada & South Korea; excludes small caps)",
    cells: {
      blackrock: {
        naTooltip:
          "BlackRock uses MSCI World ex-USA IMI (IDEV) and MSCI EAFE (IEFA / EFA).",
      },
      schwab: {
        etfs: [
          {
            ticker: "SCHF",
            name: "Schwab International Equity ETF",
            expenseRatio: "0.03%",
            aum: "$66.1B",
          },
        ],
      },
      vanguard: {
        naTooltip:
          "Vanguard tracks the broader All-Cap version (including small caps) via VEA above.",
      },
      statestreet: {
        naTooltip:
          "State Street tracks S&P Developed ex-U.S. BMI (SPDW) rather than FTSE Developed.",
      },
      invesco: {
        naTooltip:
          "Invesco offers FTSE RAFI Developed ex-U.S. (PXF) rather than cap-weighted FTSE Developed.",
      },
    },
  },
  {
    id: "msci-world-ex-usa-imi",
    label: "MSCI World ex-USA IMI",
    indexId: "msci-world-ex-usa-imi",
    constituents: "~2,260 stocks",
    marketCapCoverage: "All-Cap • +Canada, ex-S. Korea",
    methodologyNote:
      "MSCI Developed ex-U.S. Large, Mid & Small Cap (includes Canada; classifies South Korea as Emerging)",
    cells: {
      blackrock: {
        etfs: [
          {
            ticker: "IDEV",
            name: "iShares Core MSCI International Developed Markets ETF",
            expenseRatio: "0.04%",
            aum: "$34.7B",
          },
        ],
      },
      schwab: {
        naTooltip:
          "Schwab uses FTSE Developed ex-U.S. (SCHF) rather than MSCI World ex-USA.",
      },
      vanguard: {
        naTooltip:
          "Vanguard uses FTSE Developed All Cap ex-U.S. (VEA) rather than MSCI World ex-USA.",
      },
      statestreet: {
        naTooltip:
          "State Street uses S&P Developed ex-U.S. BMI (SPDW) rather than MSCI World ex-USA.",
      },
      invesco: {
        naTooltip:
          "Invesco does not offer a cap-weighted MSCI World ex-USA ETF (offers S&P Intl Developed Momentum IDMO & Quality IDHQ).",
      },
    },
  },
  {
    id: "sp-developed-ex-us-bmi",
    label: "S&P Developed ex-U.S. BMI",
    constituents: "~2,450 stocks",
    marketCapCoverage: "All-Cap • +Canada & S. Korea",
    methodologyNote:
      "S&P Global Broad Market Developed ex-U.S. All-Cap (includes Canada & South Korea)",
    cells: {
      blackrock: {
        naTooltip:
          "BlackRock uses MSCI World ex-USA IMI (IDEV) and MSCI EAFE (IEFA / EFA).",
      },
      schwab: {
        naTooltip:
          "Schwab uses FTSE Developed ex-U.S. (SCHF) rather than S&P Developed BMI.",
      },
      vanguard: {
        naTooltip:
          "Vanguard uses FTSE Developed All Cap ex-U.S. (VEA) rather than S&P Developed BMI.",
      },
      statestreet: {
        etfs: [
          {
            ticker: "SPDW",
            name: "SPDR Portfolio Developed World ex-US ETF",
            expenseRatio: "0.03%",
            aum: "$40.1B",
          },
        ],
      },
      invesco: {
        naTooltip:
          "Invesco does not offer a cap-weighted S&P Developed ex-U.S. BMI ETF.",
      },
    },
  },
  {
    id: "msci-eafe",
    label: "MSCI EAFE (ex-North America)",
    indexId: "msci-eafe",
    constituents: "~650–2,600 stocks",
    marketCapCoverage: "Europe, Japan, Aus.",
    methodologyNote:
      "Developed Europe, Australasia & Far East — excludes U.S., Canada, and South Korea",
    cells: {
      blackrock: {
        etfs: [
          {
            ticker: "IEFA",
            name: "iShares Core MSCI EAFE ETF",
            expenseRatio: "0.08%",
            aum: "$185.2B",
            benchmarkNote: "MSCI EAFE IMI",
            indexId: "msci-eafe",
          },
          {
            ticker: "EFA",
            name: "iShares MSCI EAFE ETF",
            expenseRatio: "0.32%",
            aum: "$75.7B",
            benchmarkNote: "MSCI EAFE",
            indexId: "msci-eafe",
          },
        ],
      },
      schwab: {
        naTooltip:
          "Schwab tracks FTSE Developed ex-US (SCHF above, which includes Canada & South Korea) rather than MSCI EAFE.",
      },
      vanguard: {
        naTooltip:
          "Vanguard tracks FTSE Developed Markets (VEA above, which includes Canada & South Korea) rather than MSCI EAFE.",
      },
      statestreet: {
        naTooltip:
          "State Street tracks S&P Developed ex-U.S. BMI (SPDW above) rather than MSCI EAFE.",
      },
      invesco: {
        naTooltip:
          "Invesco does not offer a cap-weighted MSCI EAFE ETF (offers fundamental FTSE RAFI Developed ex-U.S. via PXF).",
      },
    },
  },
  {
    id: "emerging-markets",
    label: "Emerging Markets",
    indexId: "msci-emerging-markets",
    constituents: "~1,150–5,050 stocks",
    marketCapCoverage: "~25% ex-U.S. Cap",
    methodologyNote:
      "China, India, Taiwan, Brazil & developing nations (MSCI includes South Korea; FTSE/S&P do not)",
    cells: {
      blackrock: {
        etfs: [
          {
            ticker: "IEMG",
            name: "iShares Core MSCI Emerging Markets ETF",
            expenseRatio: "0.09%",
            aum: "$138.9B",
            benchmarkNote: "MSCI EM IMI",
            indexId: "msci-emerging-markets-imi",
          },
          {
            ticker: "EEM",
            name: "iShares MSCI Emerging Markets ETF",
            expenseRatio: "0.72%",
            aum: "$26.5B",
            benchmarkNote: "MSCI Emerging Markets",
            indexId: "msci-emerging-markets",
          },
        ],
      },
      schwab: {
        etfs: [
          {
            ticker: "SCHE",
            name: "Schwab Emerging Markets Equity ETF",
            expenseRatio: "0.06%",
            aum: "$11.8B",
            benchmarkNote: "FTSE Emerging",
            indexId: "ftse-emerging-index",
          },
        ],
      },
      vanguard: {
        etfs: [
          {
            ticker: "VWO",
            name: "Vanguard FTSE Emerging Markets ETF",
            expenseRatio: "0.06%",
            aum: "$112.9B",
            benchmarkNote: "FTSE Emerging All Cap",
            indexId: "ftse-emerging-all-cap",
          },
        ],
      },
      statestreet: {
        etfs: [
          {
            ticker: "SPEM",
            name: "SPDR Portfolio Emerging Markets ETF",
            expenseRatio: "0.07%",
            aum: "$15.5B",
            benchmarkNote: "S&P Emerging BMI",
            indexId: "sp-emerging-bmi",
          },
        ],
      },
      invesco: {
        etfs: [
          {
            ticker: "PXH",
            name: "Invesco RAFI Emerging Markets ETF",
            expenseRatio: "0.47%",
            aum: "$1.9B",
            benchmarkNote: "FTSE RAFI Emerging",
          },
        ],
      },
    },
  },
  {
    id: "intl-small-cap",
    label: "International Small-Cap (ex-U.S.)",
    indexId: "msci-world-ex-usa-small-cap",
    constituents: "~1,500–5,000 stocks",
    marketCapCoverage: "ex-U.S. Small-Cap",
    methodologyNote:
      "Small-cap equities outside the U.S. (VSS includes EM small-caps; SCZ, SCHC, GWX & PDN are Developed)",
    cells: {
      blackrock: {
        etfs: [
          {
            ticker: "SCZ",
            name: "iShares MSCI EAFE Small-Cap ETF",
            expenseRatio: "0.40%",
            aum: "$12.4B",
            benchmarkNote: "MSCI EAFE Small Cap",
            indexId: "msci-world-ex-usa-small-cap",
          },
        ],
      },
      schwab: {
        etfs: [
          {
            ticker: "SCHC",
            name: "Schwab International Small-Cap Equity ETF",
            expenseRatio: "0.06%",
            aum: "$5.4B",
            benchmarkNote: "FTSE Dev Small Cap ex US",
          },
        ],
      },
      vanguard: {
        etfs: [
          {
            ticker: "VSS",
            name: "Vanguard FTSE All-World ex-US Small-Cap ETF",
            expenseRatio: "0.06%",
            aum: "$10.4B",
            benchmarkNote: "FTSE Global Small Cap ex US",
          },
        ],
      },
      statestreet: {
        etfs: [
          {
            ticker: "GWX",
            name: "SPDR S&P International Small Cap ETF",
            expenseRatio: "0.40%",
            aum: "$876M",
            benchmarkNote: "S&P Developed ex-U.S. Small",
          },
        ],
      },
      invesco: {
        etfs: [
          {
            ticker: "PDN",
            name: "Invesco RAFI Developed Markets ex-U.S. Small-Mid ETF",
            expenseRatio: "0.47%",
            aum: "$327M",
            benchmarkNote: "FTSE RAFI Dev ex-US S/M",
          },
        ],
      },
    },
  },
];

interface FundMatrixTableProps {
  rows: BroadMarketMatrixRow[];
  firstColHeading: string;
  firstColSubheading: string;
  ariaLabel: string;
  accentColor?: string;
}

const FundMatrixTable: React.FC<FundMatrixTableProps> = ({
  rows,
  firstColHeading,
  firstColSubheading,
  ariaLabel,
  accentColor = "#00DD94",
}) => {
  const providerCoverageCounts = MATRIX_PROVIDERS.reduce<
    Record<MatrixProviderId, number>
  >(
    (acc, provider) => {
      acc[provider.id] = rows.filter(
        (row) => (row.cells[provider.id].etfs?.length || 0) > 0,
      ).length;
      return acc;
    },
    {
      blackrock: 0,
      schwab: 0,
      vanguard: 0,
      statestreet: 0,
      invesco: 0,
    },
  );

  return (
    <TableContainer
      component={Paper}
      variant="outlined"
      sx={{
        borderRadius: 3.5,
        backgroundColor: "rgba(15, 23, 42, 0.65)",
        backdropFilter: "blur(12px)",
        borderColor: "rgba(255, 255, 255, 0.1)",
        boxShadow: "0 10px 36px rgba(0, 0, 0, 0.35)",
        overflowX: "auto",
        "& .MuiTableCell-root": {
          borderColor: "rgba(255, 255, 255, 0.08)",
          verticalAlign: "middle",
        },
      }}
    >
      <Table sx={{ minWidth: 960 }} aria-label={ariaLabel}>
        <TableHead>
          <TableRow sx={{ backgroundColor: "rgba(0, 0, 0, 0.42)" }}>
            <TableCell
              sx={{
                minWidth: 250,
                width: 265,
                py: 2,
                px: 2.25,
                position: { md: "sticky" },
                left: 0,
                zIndex: 2,
                backgroundColor: "#0a1512",
                borderRight: "1px solid rgba(255, 255, 255, 0.1) !important",
              }}
            >
              <Typography
                variant="caption"
                sx={{
                  fontWeight: 800,
                  textTransform: "uppercase",
                  letterSpacing: "0.06em",
                  color: accentColor,
                  display: "block",
                }}
              >
                {firstColHeading}
              </Typography>
              <Typography
                variant="caption"
                sx={{ color: "text.secondary", fontSize: "0.7rem" }}
              >
                {firstColSubheading}
              </Typography>
            </TableCell>

            {MATRIX_PROVIDERS.map((provider) => (
              <TableCell
                key={provider.id}
                align="center"
                sx={{ minWidth: 155, py: 2, px: 1.5 }}
              >
                <Stack alignItems="center" spacing={0.4}>
                  <Typography
                    variant="subtitle2"
                    sx={{
                      fontWeight: 800,
                      color: "text.primary",
                      fontSize: "0.9rem",
                      lineHeight: 1.2,
                    }}
                  >
                    {provider.name}
                  </Typography>
                  <Chip
                    label={`${provider.brandSubtitle} • ${providerCoverageCounts[provider.id]}/${rows.length}`}
                    size="small"
                    sx={{
                      height: 20,
                      fontSize: "0.66rem",
                      fontWeight: 800,
                      backgroundColor: provider.badgeBg,
                      color: provider.accentColor,
                      border: `1px solid ${provider.badgeBorder}`,
                    }}
                  />
                </Stack>
              </TableCell>
            ))}
          </TableRow>
        </TableHead>

        <TableBody>
          {rows.map((row) => (
            <TableRow
              key={row.id}
              hover
              sx={{
                "&:last-child td, &:last-child th": { borderBottom: 0 },
                "&:hover": {
                  backgroundColor: "rgba(0, 221, 148, 0.04)",
                },
              }}
            >
              {/* Sticky Row Header: Benchmark Index */}
              <TableCell
                component="th"
                scope="row"
                sx={{
                  py: 2,
                  px: 2.25,
                  position: { md: "sticky" },
                  left: 0,
                  zIndex: 1,
                  backgroundColor: "rgba(9, 20, 17, 0.96)",
                  borderRight:
                    "1px solid rgba(255, 255, 255, 0.09) !important",
                }}
              >
                <Stack spacing={0.55}>
                  {row.indexId ? (
                    <Typography
                      component={RouterLink}
                      to={`/index/${row.indexId}`}
                      variant="subtitle2"
                      sx={{
                        fontWeight: 800,
                        fontSize: "0.92rem",
                        color: "text.primary",
                        textDecoration: "none",
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 0.5,
                        "&:hover": {
                          color: accentColor,
                          textDecoration: "underline",
                        },
                      }}
                    >
                      {row.label}
                    </Typography>
                  ) : (
                    <Typography
                      variant="subtitle2"
                      sx={{
                        fontWeight: 800,
                        fontSize: "0.92rem",
                        color: "text.primary",
                      }}
                    >
                      {row.label}
                    </Typography>
                  )}

                  <Stack
                    direction="row"
                    spacing={0.65}
                    flexWrap="wrap"
                    useFlexGap
                  >
                    <Chip
                      label={row.constituents}
                      size="small"
                      sx={{
                        height: 19,
                        fontSize: "0.65rem",
                        fontWeight: 700,
                        backgroundColor: "rgba(255, 255, 255, 0.06)",
                        color: "text.secondary",
                      }}
                    />
                    <Chip
                      label={row.marketCapCoverage}
                      size="small"
                      sx={{
                        height: 19,
                        fontSize: "0.65rem",
                        fontWeight: 700,
                        backgroundColor:
                          accentColor === "#38bdf8"
                            ? "rgba(56, 189, 248, 0.14)"
                            : "rgba(0, 221, 148, 0.12)",
                        color: accentColor,
                        border: `1px solid ${
                          accentColor === "#38bdf8"
                            ? "rgba(56, 189, 248, 0.3)"
                            : "rgba(0, 221, 148, 0.25)"
                        }`,
                      }}
                    />
                  </Stack>

                  <Typography
                    variant="caption"
                    sx={{
                      color: "text.secondary",
                      fontSize: "0.71rem",
                      lineHeight: 1.35,
                    }}
                  >
                    {row.methodologyNote}
                  </Typography>
                </Stack>
              </TableCell>

              {/* Provider ETF Cells */}
              {MATRIX_PROVIDERS.map((provider) => {
                const cell = row.cells[provider.id];
                const etfs = cell.etfs;

                if (!etfs || etfs.length === 0) {
                  return (
                    <TableCell
                      key={provider.id}
                      align="center"
                      sx={{ py: 2, px: 1.25 }}
                    >
                      <Stack alignItems="center" spacing={0.45}>
                        <Tooltip
                          title={
                            cell.naTooltip ||
                            `No passive ETF offered by ${provider.name} for ${row.label}`
                          }
                          arrow
                        >
                          <Chip
                            label="N/A"
                            size="small"
                            sx={{
                              height: 24,
                              minWidth: 50,
                              fontWeight: 800,
                              fontSize: "0.72rem",
                              letterSpacing: "0.04em",
                              borderRadius: 1.5,
                              backgroundColor: "rgba(255, 255, 255, 0.04)",
                              color: "rgba(255, 255, 255, 0.42)",
                              border: "1px dashed rgba(255, 255, 255, 0.14)",
                            }}
                          />
                        </Tooltip>
                        {cell.mutualFundNote && (
                          <Typography
                            variant="caption"
                            sx={{
                              fontSize: "0.64rem",
                              color: "text.disabled",
                              fontWeight: 600,
                            }}
                          >
                            {cell.mutualFundNote}
                          </Typography>
                        )}
                      </Stack>
                    </TableCell>
                  );
                }

                return (
                  <TableCell
                    key={provider.id}
                    align="center"
                    sx={{ py: 1.75, px: 1.25 }}
                  >
                    <Stack spacing={1} alignItems="center">
                      {etfs.map((etf) => {
                        const url = getStockAnalysisEtfUrl(etf.ticker, true);
                        return (
                          <Box
                            key={etf.ticker}
                            sx={{
                              width: "100%",
                              maxWidth: 174,
                              p: 1,
                              borderRadius: 2,
                              backgroundColor:
                                accentColor === "#38bdf8"
                                  ? "rgba(56, 189, 248, 0.06)"
                                  : "rgba(0, 221, 148, 0.06)",
                              border: `1px solid ${
                                accentColor === "#38bdf8"
                                  ? "rgba(56, 189, 248, 0.25)"
                                  : "rgba(0, 221, 148, 0.24)"
                              }`,
                              transition: "all 0.16s ease",
                              "&:hover": {
                                borderColor: accentColor,
                                backgroundColor:
                                  accentColor === "#38bdf8"
                                    ? "rgba(56, 189, 248, 0.13)"
                                    : "rgba(0, 221, 148, 0.12)",
                              },
                            }}
                          >
                            <Tooltip title={etf.name} arrow>
                              <Box
                                component={url ? "a" : "div"}
                                {...(url
                                  ? {
                                      href: url,
                                      target: "_blank",
                                      rel: "noopener noreferrer",
                                    }
                                  : {})}
                                sx={{
                                  display: "inline-flex",
                                  alignItems: "center",
                                  justifyContent: "center",
                                  gap: 0.4,
                                  color: accentColor,
                                  fontWeight: 900,
                                  fontSize: "0.94rem",
                                  letterSpacing: "0.02em",
                                  textDecoration: "none",
                                  "&:hover": { textDecoration: "underline" },
                                }}
                              >
                                <span>{etf.ticker}</span>
                                {url && (
                                  <OpenInNewIcon
                                    sx={{ fontSize: 12, opacity: 0.75 }}
                                  />
                                )}
                              </Box>
                            </Tooltip>

                            <Stack
                              direction="row"
                              justifyContent="center"
                              alignItems="center"
                              spacing={0.6}
                              sx={{ mt: 0.35 }}
                            >
                              <Typography
                                variant="caption"
                                sx={{
                                  fontSize: "0.68rem",
                                  fontWeight: 800,
                                  color: "text.primary",
                                }}
                              >
                                {etf.expenseRatio} ER
                              </Typography>
                              <Typography
                                variant="caption"
                                sx={{
                                  fontSize: "0.66rem",
                                  color: "text.secondary",
                                }}
                              >
                                • {etf.aum}
                              </Typography>
                            </Stack>

                            {etf.benchmarkNote && (
                              <Typography
                                component={etf.indexId ? RouterLink : "span"}
                                {...(etf.indexId
                                  ? { to: `/index/${etf.indexId}` }
                                  : {})}
                                variant="caption"
                                sx={{
                                  display: "block",
                                  mt: 0.3,
                                  fontSize: "0.64rem",
                                  fontWeight: 600,
                                  color: "text.secondary",
                                  textDecoration: "none",
                                  "&:hover": etf.indexId
                                    ? {
                                        color: "#38bdf8",
                                        textDecoration: "underline",
                                      }
                                    : undefined,
                                }}
                              >
                                {etf.benchmarkNote}
                              </Typography>
                            )}
                          </Box>
                        );
                      })}
                    </Stack>
                  </TableCell>
                );
              })}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export const BroadMarketFundMatrixView: React.FC = () => {
  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <Box sx={{ width: "100%", mt: 1 }}>
      {/* Intro Header Banner */}
      <Paper
        variant="outlined"
        sx={{
          p: { xs: 2.25, sm: 3 },
          mb: 3,
          borderRadius: 3.5,
          background:
            "linear-gradient(135deg, rgba(16, 185, 129, 0.09) 0%, rgba(56, 189, 248, 0.08) 55%, rgba(11, 26, 20, 0.9) 100%)",
          borderColor: "rgba(0, 221, 148, 0.28)",
          boxShadow: "0 8px 32px -4px rgba(0, 0, 0, 0.35)",
        }}
      >
        <Stack
          direction={{ xs: "column", md: "row" }}
          alignItems={{ xs: "flex-start", md: "center" }}
          justifyContent="space-between"
          gap={2}
        >
          <Box>
            <Stack
              direction="row"
              alignItems="center"
              spacing={1}
              flexWrap="wrap"
              useFlexGap
              sx={{ mb: 0.85 }}
            >
              <Chip
                icon={
                  <TableChartOutlinedIcon sx={{ fontSize: "1rem !important" }} />
                }
                label="U.S. & International ETF Matrices"
                size="small"
                sx={{
                  fontWeight: 800,
                  fontSize: "0.72rem",
                  letterSpacing: "0.04em",
                  textTransform: "uppercase",
                  borderRadius: 1.75,
                  backgroundColor: "rgba(0, 221, 148, 0.2)",
                  color: "#00DD94",
                  border: "1px solid rgba(0, 221, 148, 0.4)",
                }}
              />
              <Chip
                label={`Jump to U.S. (${US_BROAD_MARKET_ROWS.length})`}
                size="small"
                clickable
                onClick={() => scrollToSection("us-broad-market-matrix")}
                sx={{
                  height: 24,
                  fontSize: "0.7rem",
                  fontWeight: 700,
                  backgroundColor: "rgba(255, 255, 255, 0.06)",
                  color: "text.primary",
                  border: "1px solid rgba(255, 255, 255, 0.14)",
                  "&:hover": {
                    borderColor: "#00DD94",
                    color: "#00DD94",
                  },
                }}
              />
              <Chip
                icon={<PublicIcon sx={{ fontSize: "0.9rem !important" }} />}
                label={`Jump to International (${INTERNATIONAL_BROAD_MARKET_ROWS.length})`}
                size="small"
                clickable
                onClick={() => scrollToSection("intl-broad-market-matrix")}
                sx={{
                  height: 24,
                  fontSize: "0.7rem",
                  fontWeight: 700,
                  backgroundColor: "rgba(56, 189, 248, 0.12)",
                  color: "#38bdf8",
                  border: "1px solid rgba(56, 189, 248, 0.32)",
                  "&:hover": {
                    backgroundColor: "rgba(56, 189, 248, 0.22)",
                  },
                }}
              />
            </Stack>

            <Typography
              variant="h5"
              component="h2"
              sx={{
                fontWeight: 800,
                color: "text.primary",
                letterSpacing: "-0.02em",
                mb: 0.65,
              }}
            >
              Broad Market Fund Matrix
            </Typography>

            <Typography
              variant="body2"
              sx={{
                color: "text.secondary",
                maxWidth: 860,
                lineHeight: 1.55,
              }}
            >
              Side-by-side comparison of flagship passive U.S. and International
              broad-market ETFs across BlackRock (iShares), Charles Schwab,
              Vanguard, State Street (SPDR), and Invesco. Click any benchmark to
              explore its methodology, or click any ticker to view its Stock
              Analysis profile.
            </Typography>
          </Box>

          {/* Compact Legend */}
          <Paper
            variant="outlined"
            sx={{
              px: 2,
              py: 1.25,
              borderRadius: 2.5,
              backgroundColor: "rgba(0, 0, 0, 0.28)",
              borderColor: "rgba(255, 255, 255, 0.08)",
              flexShrink: 0,
            }}
          >
            <Stack spacing={0.6}>
              <Stack direction="row" alignItems="center" spacing={0.8}>
                <CheckCircleOutlineIcon
                  sx={{ fontSize: 15, color: "#00DD94" }}
                />
                <Typography
                  variant="caption"
                  sx={{ color: "text.primary", fontWeight: 700 }}
                >
                  Passive ETF available (ER &amp; AUM shown)
                </Typography>
              </Stack>
              <Stack direction="row" alignItems="center" spacing={0.8}>
                <InfoOutlinedIcon
                  sx={{ fontSize: 15, color: "text.secondary" }}
                />
                <Typography
                  variant="caption"
                  sx={{ color: "text.secondary", fontWeight: 600 }}
                >
                  N/A = No passive ETF from that issuer
                </Typography>
              </Stack>
            </Stack>
          </Paper>
        </Stack>
      </Paper>

      {/* ================= Section 1: U.S. Broad Market Matrix ================= */}
      <Box id="us-broad-market-matrix" sx={{ scrollMarginTop: 84, mb: 4.5 }}>
        <Stack
          direction={{ xs: "column", sm: "row" }}
          alignItems={{ xs: "flex-start", sm: "center" }}
          justifyContent="space-between"
          spacing={1}
          sx={{ mb: 1.5, px: 0.5 }}
        >
          <Stack direction="row" alignItems="center" spacing={1}>
            <TableChartOutlinedIcon sx={{ color: "#00DD94", fontSize: 21 }} />
            <Typography
              variant="h6"
              component="h3"
              sx={{ fontWeight: 800, color: "text.primary" }}
            >
              U.S. Broad Market Equity Matrix
            </Typography>
            <Chip
              label={`${US_BROAD_MARKET_ROWS.length} Benchmarks`}
              size="small"
              sx={{
                height: 22,
                fontSize: "0.7rem",
                fontWeight: 800,
                backgroundColor: "rgba(0, 221, 148, 0.14)",
                color: "#00DD94",
                border: "1px solid rgba(0, 221, 148, 0.3)",
              }}
            />
          </Stack>
          <Typography
            variant="caption"
            sx={{ color: "text.secondary", fontWeight: 600 }}
          >
            Total Market → Russell 3000 → DJ 2,500 → S&amp;P 1500 → Russell 1000
            → DJ 750 → MSCI USA → S&amp;P 500 → Equal Weight → Nasdaq-100
          </Typography>
        </Stack>

        <FundMatrixTable
          rows={US_BROAD_MARKET_ROWS}
          firstColHeading="U.S. Broad Market Index"
          firstColSubheading="Ordered broadest to mega/large-cap"
          ariaLabel="us broad market fund matrix table"
          accentColor="#00DD94"
        />
      </Box>

      {/* ================= Section 2: International & Global Broad Market Matrix ================= */}
      <Box id="intl-broad-market-matrix" sx={{ scrollMarginTop: 84, mb: 4 }}>
        <Stack
          direction={{ xs: "column", sm: "row" }}
          alignItems={{ xs: "flex-start", sm: "center" }}
          justifyContent="space-between"
          spacing={1}
          sx={{ mb: 1.5, px: 0.5 }}
        >
          <Stack direction="row" alignItems="center" spacing={1}>
            <PublicIcon sx={{ color: "#38bdf8", fontSize: 21 }} />
            <Typography
              variant="h6"
              component="h3"
              sx={{ fontWeight: 800, color: "text.primary" }}
            >
              International &amp; Global Broad Market Matrix
            </Typography>
            <Chip
              label={`${INTERNATIONAL_BROAD_MARKET_ROWS.length} Benchmarks`}
              size="small"
              sx={{
                height: 22,
                fontSize: "0.7rem",
                fontWeight: 800,
                backgroundColor: "rgba(56, 189, 248, 0.14)",
                color: "#38bdf8",
                border: "1px solid rgba(56, 189, 248, 0.32)",
              }}
            />
          </Stack>
          <Typography
            variant="caption"
            sx={{ color: "text.secondary", fontWeight: 600 }}
          >
            All-World → Total Intl → FTSE Dev All Cap (VEA) → FTSE Dev L/M (SCHF)
            → MSCI World ex-USA (IDEV) → S&amp;P Dev BMI (SPDW) → EAFE → EM →
            Small-Cap
          </Typography>
        </Stack>

        <FundMatrixTable
          rows={INTERNATIONAL_BROAD_MARKET_ROWS}
          firstColHeading="International / Global Index"
          firstColSubheading="Ordered broadest to regional & small-cap"
          ariaLabel="international broad market fund matrix table"
          accentColor="#38bdf8"
        />
      </Box>

      {/* Methodology & Provider Takeaways */}
      <Paper
        variant="outlined"
        sx={{
          mt: 3,
          p: { xs: 2, sm: 2.75 },
          borderRadius: 3,
          backgroundColor: "rgba(15, 23, 42, 0.45)",
          borderColor: "rgba(255, 255, 255, 0.08)",
        }}
      >
        <Typography
          variant="subtitle1"
          sx={{ fontWeight: 800, color: "text.primary", mb: 1.5 }}
        >
          Key Provider &amp; Index Differences (Why Some Cells Show N/A)
        </Typography>
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              md: "repeat(2, 1fr)",
              lg: "repeat(4, 1fr)",
            },
            gap: 2,
          }}
        >
          <Box>
            <Typography
              variant="subtitle2"
              sx={{ fontWeight: 800, color: "#38bdf8", mb: 0.4 }}
            >
              FTSE / S&amp;P vs. MSCI (South Korea &amp; Canada)
            </Typography>
            <Typography
              variant="body2"
              sx={{
                color: "text.secondary",
                fontSize: "0.81rem",
                lineHeight: 1.55,
              }}
            >
              <strong>FTSE</strong> (<strong>VEA</strong>, <strong>SCHF</strong>
              ) and <strong>S&amp;P</strong> (<strong>SPDW</strong>) classify
              South Korea as <em>Developed</em>, while <strong>MSCI</strong> (
              <strong>IEMG</strong>, <strong>EEM</strong>) puts it in{" "}
              <em>Emerging</em>. Avoid mixing FTSE Developed + MSCI Emerging or
              you&apos;ll double-count South Korea.
            </Typography>
          </Box>

          <Box>
            <Typography
              variant="subtitle2"
              sx={{ fontWeight: 800, color: "#60a5fa", mb: 0.4 }}
            >
              Charles Schwab: Split Intl &amp; Dow Jones U.S.
            </Typography>
            <Typography
              variant="body2"
              sx={{
                color: "text.secondary",
                fontSize: "0.81rem",
                lineHeight: 1.55,
              }}
            >
              Schwab uses Dow Jones U.S. ETFs (<strong>SCHB</strong> 2,500 &amp;{" "}
              <strong>SCHX</strong> 750 at 0.03%) and splits non-U.S. into{" "}
              <strong>SCHF</strong> (Developed, 0.03%) + <strong>SCHE</strong>{" "}
              (Emerging, 0.06%) instead of a combined VXUS/IXUS ETF.
            </Typography>
          </Box>

          <Box>
            <Typography
              variant="subtitle2"
              sx={{ fontWeight: 800, color: "#fbbf24", mb: 0.4 }}
            >
              Invesco: Nasdaq-100, Equal Weight &amp; RAFI
            </Typography>
            <Typography
              variant="body2"
              sx={{
                color: "text.secondary",
                fontSize: "0.81rem",
                lineHeight: 1.55,
              }}
            >
              Invesco anchors the <strong>Nasdaq-100</strong> (
              <strong>QQQ</strong> / <strong>QQQM</strong>),{" "}
              <strong>S&amp;P 500 Equal Weight</strong> (<strong>RSP</strong>,
              $107B+), and <strong>MSCI USA</strong> (<strong>PBUS</strong>,
              0.04%), while using fundamental <strong>FTSE RAFI</strong> abroad
              (<strong>PXF</strong>, <strong>PXH</strong>, <strong>PDN</strong>
              ).
            </Typography>
          </Box>

          <Box>
            <Typography
              variant="subtitle2"
              sx={{ fontWeight: 800, color: "#00DD94", mb: 0.4 }}
            >
              State Street: S&amp;P Portfolio Lineup
            </Typography>
            <Typography
              variant="body2"
              sx={{
                color: "text.secondary",
                fontSize: "0.81rem",
                lineHeight: 1.55,
              }}
            >
              State Street&apos;s ultra-low-cost SPDR Portfolio suite pairs{" "}
              <strong>SPYM</strong> (0.02%), <strong>SPTM</strong> (0.03%), and{" "}
              <strong>QNDX</strong> (0.10%) in the U.S. with{" "}
              <strong>SPDW</strong> (0.03% Developed) and <strong>SPEM</strong>{" "}
              (0.07% Emerging) abroad.
            </Typography>
          </Box>
        </Box>
      </Paper>
    </Box>
  );
};
