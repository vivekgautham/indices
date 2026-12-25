import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";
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
  | "fidelity";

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
    id: "fidelity",
    name: "Fidelity",
    brandSubtitle: "Fidelity ETFs",
    accentColor: "#a78bfa",
    badgeBg: "rgba(167, 139, 250, 0.14)",
    badgeBorder: "rgba(167, 139, 250, 0.35)",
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
      fidelity: {
        naTooltip:
          "Fidelity does not issue a passive Total U.S. Market ETF; it offers index mutual funds (FSKAX at 0.015%, FZROX at 0.00%).",
        mutualFundNote: "MF only: FSKAX / FZROX",
      },
    },
  },
  {
    id: "nasdaq-composite",
    label: "Nasdaq Composite Index",
    indexId: "nasdaq-composite",
    constituents: "~3,400 stocks",
    marketCapCoverage: "Nasdaq Exchange",
    methodologyNote:
      "All common equities & ADRs listed on the Nasdaq Stock Market (tech & growth tilted)",
    cells: {
      blackrock: {
        naTooltip:
          "BlackRock tracks Nasdaq-100 (IQQ) rather than the full Nasdaq Composite Index.",
      },
      schwab: {
        naTooltip: "Schwab does not offer a Nasdaq Composite ETF.",
      },
      vanguard: {
        naTooltip: "Vanguard does not offer a Nasdaq Composite ETF.",
      },
      statestreet: {
        naTooltip:
          "State Street tracks Nasdaq-100 (QNDX) rather than the full Nasdaq Composite Index.",
      },
      fidelity: {
        etfs: [
          {
            ticker: "ONEQ",
            name: "Fidelity Nasdaq Composite Index ETF",
            expenseRatio: "0.21%",
            aum: "$10.9B",
          },
        ],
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
      fidelity: {
        naTooltip: "Fidelity does not offer a Russell 3000 ETF.",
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
      fidelity: {
        naTooltip:
          "Fidelity does not offer a Dow Jones U.S. Broad Stock Market ETF.",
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
      fidelity: {
        naTooltip: "Fidelity does not offer an S&P Composite 1500 ETF.",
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
      fidelity: {
        naTooltip: "Fidelity does not offer a passive Russell 1000 ETF.",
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
      fidelity: {
        naTooltip:
          "Fidelity does not offer a Dow Jones U.S. Large-Cap 750 ETF.",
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
      fidelity: {
        naTooltip:
          "Fidelity does not issue a passive S&P 500 ETF; it offers the FXAIX mutual fund (0.015% ER).",
        mutualFundNote: "MF only: FXAIX",
      },
    },
  },
];

export const BroadMarketFundMatrixView: React.FC = () => {
  const providerCoverageCounts = MATRIX_PROVIDERS.reduce<
    Record<MatrixProviderId, number>
  >(
    (acc, provider) => {
      acc[provider.id] = US_BROAD_MARKET_ROWS.filter(
        (row) => (row.cells[provider.id].etfs?.length || 0) > 0,
      ).length;
      return acc;
    },
    {
      blackrock: 0,
      schwab: 0,
      vanguard: 0,
      statestreet: 0,
      fidelity: 0,
    },
  );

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
                label="U.S. Broad Market ETF Matrix"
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
              <Typography
                variant="caption"
                sx={{ color: "text.secondary", fontWeight: 700 }}
              >
                {US_BROAD_MARKET_ROWS.length} Benchmarks ×{" "}
                {MATRIX_PROVIDERS.length} Major ETF Providers
              </Typography>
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
              Side-by-side comparison of flagship passive U.S. broad-market ETFs
              across BlackRock (iShares), Charles Schwab, Vanguard, State Street
              (SPDR), and Fidelity. Click any benchmark name to explore its
              index methodology, or click an ETF ticker to open its Stock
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

      {/* Main Comparison Matrix Table */}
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
        <Table
          sx={{ minWidth: 960 }}
          aria-label="broad market fund matrix table"
        >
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
                    color: "#00DD94",
                    display: "block",
                  }}
                >
                  Broad Market Index
                </Typography>
                <Typography
                  variant="caption"
                  sx={{ color: "text.secondary", fontSize: "0.7rem" }}
                >
                  Ordered broadest to mega/large-cap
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
                      label={`${provider.brandSubtitle} • ${providerCoverageCounts[provider.id]}/${US_BROAD_MARKET_ROWS.length}`}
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
            {US_BROAD_MARKET_ROWS.map((row) => (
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
                            color: "#00DD94",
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
                          backgroundColor: "rgba(0, 221, 148, 0.12)",
                          color: "#00DD94",
                          border: "1px solid rgba(0, 221, 148, 0.25)",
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
                                maxWidth: 168,
                                p: 1,
                                borderRadius: 2,
                                backgroundColor: "rgba(0, 221, 148, 0.06)",
                                border: "1px solid rgba(0, 221, 148, 0.24)",
                                transition: "all 0.16s ease",
                                "&:hover": {
                                  borderColor: "#00DD94",
                                  backgroundColor: "rgba(0, 221, 148, 0.12)",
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
                                    color: "#00DD94",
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
          Why Do Some Providers Show N/A?
        </Typography>
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "repeat(3, 1fr)" },
            gap: 2,
          }}
        >
          <Box>
            <Typography
              variant="subtitle2"
              sx={{ fontWeight: 800, color: "#60a5fa", mb: 0.4 }}
            >
              Charles Schwab: Dow Jones Indexing
            </Typography>
            <Typography
              variant="body2"
              sx={{
                color: "text.secondary",
                fontSize: "0.82rem",
                lineHeight: 1.55,
              }}
            >
              Schwab licenses Dow Jones benchmarks for its ultra-low-cost ETFs (
              <strong>SCHB</strong> for 2,500-stock broad market and{" "}
              <strong>SCHX</strong> for 750-stock large-cap at 0.03% ER) rather
              than offering S&amp;P 500 or Russell ETFs (its S&amp;P 500 fund{" "}
              <strong>SWPPX</strong> is a mutual fund).
            </Typography>
          </Box>

          <Box>
            <Typography
              variant="subtitle2"
              sx={{ fontWeight: 800, color: "#a78bfa", mb: 0.4 }}
            >
              Fidelity: Index Mutual Funds Over ETFs
            </Typography>
            <Typography
              variant="body2"
              sx={{
                color: "text.secondary",
                fontSize: "0.82rem",
                lineHeight: 1.55,
              }}
            >
              Fidelity&apos;s sole flagship passive U.S. broad-market ETF is{" "}
              <strong>ONEQ</strong> (Nasdaq Composite, 0.21% ER). For S&amp;P
              500 and Total U.S. Market exposure, Fidelity issues ultra-low-cost
              index mutual funds (<strong>FXAIX</strong> 0.015%,{" "}
              <strong>FSKAX</strong> 0.015%, <strong>FZROX</strong> 0.00%).
            </Typography>
          </Box>

          <Box>
            <Typography
              variant="subtitle2"
              sx={{ fontWeight: 800, color: "#00DD94", mb: 0.4 }}
            >
              State Street: S&amp;P 1500 &amp; Dual S&amp;P 500
            </Typography>
            <Typography
              variant="body2"
              sx={{
                color: "text.secondary",
                fontSize: "0.82rem",
                lineHeight: 1.55,
              }}
            >
              State Street anchors its broad-market lineup with{" "}
              <strong>SPTM</strong> (S&amp;P Composite 1500 at 0.03% ER) and
              pairs the institutional trading giant <strong>SPY</strong>{" "}
              (0.0945%) with long-term core <strong>SPYM</strong> (formerly
              SPLG, 0.02% ER).
            </Typography>
          </Box>
        </Box>
      </Paper>
    </Box>
  );
};
