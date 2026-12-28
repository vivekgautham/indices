import CalendarTodayOutlinedIcon from "@mui/icons-material/CalendarTodayOutlined";
import EmojiEventsIcon from "@mui/icons-material/EmojiEvents";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";
import TrendingDownIcon from "@mui/icons-material/TrendingDown";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import {
  Box,
  Card,
  CardContent,
  Chip,
  FormControl,
  MenuItem,
  Paper,
  Select,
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
import React, { useMemo, useState } from "react";
import { Link as RouterLink } from "react-router-dom";
import leaderboardRaw from "../data/indexLeaderboardData.json";
import { PROVIDERS_DATA } from "../data/providersData";
import {
  IndexLeaderboardDataset,
  LeaderboardBenchmarkEntry,
  LeaderboardYearReturn,
  MarketIndex,
} from "../types";
import { getStockAnalysisEtfUrl } from "../utils/stockAnalysis";
import { ProviderLogo } from "./ProviderLogo";

const LEADERBOARD_DATA = leaderboardRaw as unknown as IndexLeaderboardDataset;

type AssetFilter = "all" | "Equity" | "Fixed Income";

const ASSET_FILTERS: { id: AssetFilter; label: string }[] = [
  { id: "all", label: "All U.S. Benchmarks" },
  { id: "Equity", label: "U.S. Equities" },
  { id: "Fixed Income", label: "U.S. Fixed Income" },
];

export interface IndexLeaderboardViewProps {
  indices: MarketIndex[];
  selectedYear: number;
  onSelectYear: (year: number) => void;
}

interface RankedBenchmarkRow {
  rank: number;
  index: MarketIndex;
  entry: LeaderboardBenchmarkEntry;
  yearReturn: LeaderboardYearReturn;
}

function formatSignedPct(val: number): string {
  const sign = val > 0 ? "+" : "";
  return `${sign}${val.toFixed(2)}%`;
}

function getRankBadgeStyles(rank: number) {
  if (rank === 1) {
    return {
      medal: "🥇",
      accent: "#fbbf24",
      bg: "rgba(251, 191, 36, 0.16)",
      border: "rgba(251, 191, 36, 0.45)",
      glow: "0 8px 28px -6px rgba(251, 191, 36, 0.25)",
    };
  }
  if (rank === 2) {
    return {
      medal: "🥈",
      accent: "#cbd5e1",
      bg: "rgba(203, 213, 225, 0.14)",
      border: "rgba(203, 213, 225, 0.38)",
      glow: "0 8px 26px -6px rgba(148, 163, 184, 0.2)",
    };
  }
  if (rank === 3) {
    return {
      medal: "🥉",
      accent: "#fb923c",
      bg: "rgba(251, 146, 60, 0.15)",
      border: "rgba(251, 146, 60, 0.4)",
      glow: "0 8px 26px -6px rgba(251, 146, 60, 0.2)",
    };
  }
  return {
    medal: "",
    accent: "#94a3b8",
    bg: "rgba(255, 255, 255, 0.05)",
    border: "rgba(255, 255, 255, 0.1)",
    glow: "none",
  };
}

export const IndexLeaderboardView: React.FC<IndexLeaderboardViewProps> = ({
  indices,
  selectedYear,
  onSelectYear,
}) => {
  const [assetFilter, setAssetFilter] = useState<AssetFilter>("all");

  const availableYears = LEADERBOARD_DATA.years;
  const currentYear = LEADERBOARD_DATA.currentYear;
  const activeYear = availableYears.includes(selectedYear)
    ? selectedYear
    : currentYear;

  const indexMap = useMemo(() => {
    const m = new Map<string, MarketIndex>();
    for (const idx of indices) {
      m.set(idx.id, idx);
    }
    return m;
  }, [indices]);

  // All eligible benchmarks for the selected year (filtered by asset class if chosen)
  const { top20, eligibleCount } = useMemo(() => {
    const yearKey = String(activeYear);
    const matched: Omit<RankedBenchmarkRow, "rank">[] = [];

    for (const entry of LEADERBOARD_DATA.benchmarks) {
      const yr = entry.returns[yearKey];
      if (!yr) continue;
      const idx = indexMap.get(entry.indexId);
      if (!idx || idx.region !== "United States") continue;
      if (assetFilter !== "all" && idx.assetClass !== assetFilter) {
        continue;
      }
      matched.push({
        index: idx,
        entry,
        yearReturn: yr,
      });
    }

    matched.sort(
      (a, b) => b.yearReturn.totalReturnPct - a.yearReturn.totalReturnPct,
    );

    const sliced: RankedBenchmarkRow[] = matched
      .slice(0, 20)
      .map((item, i) => ({
        ...item,
        rank: i + 1,
      }));

    return {
      top20: sliced,
      eligibleCount: matched.length,
    };
  }, [activeYear, assetFilter, indexMap]);

  const maxAbsReturn = useMemo(() => {
    if (top20.length === 0) return 100;
    return Math.max(
      1,
      ...top20.map((r) => Math.abs(r.yearReturn.totalReturnPct)),
    );
  }, [top20]);

  const podiumRows = top20.slice(0, 3);
  const isYtd = activeYear === currentYear;

  return (
    <Box sx={{ width: "100%", maxWidth: 1440, mx: "auto" }}>
      {/* Hero Banner & Year Dropdown Header */}
      <Paper
        elevation={0}
        sx={{
          p: { xs: 2, sm: 3 },
          mb: 2.5,
          borderRadius: 3.5,
          background:
            "linear-gradient(135deg, rgba(15, 23, 42, 0.92) 0%, rgba(11, 26, 20, 0.9) 60%, rgba(30, 27, 15, 0.88) 100%)",
          border: "1px solid rgba(251, 191, 36, 0.25)",
          boxShadow: "0 10px 32px -6px rgba(0, 0, 0, 0.45)",
        }}
      >
        <Stack
          direction={{ xs: "column", md: "row" }}
          justifyContent="space-between"
          alignItems={{ xs: "flex-start", md: "center" }}
          spacing={2}
        >
          <Box>
            <Stack
              direction="row"
              alignItems="center"
              spacing={1.25}
              sx={{ mb: 0.75, flexWrap: "wrap", rowGap: 0.75 }}
            >
              <Box
                sx={{
                  width: 36,
                  height: 36,
                  borderRadius: 2,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  backgroundColor: "rgba(251, 191, 36, 0.16)",
                  border: "1px solid rgba(251, 191, 36, 0.4)",
                }}
              >
                <EmojiEventsIcon sx={{ color: "#fbbf24", fontSize: 22 }} />
              </Box>
              <Typography
                component="h1"
                sx={{
                  fontSize: { xs: "1.25rem", sm: "1.55rem" },
                  fontWeight: 800,
                  letterSpacing: "-0.02em",
                  color: "#fff",
                }}
              >
                Top 20 U.S. Benchmark Leaderboard
              </Typography>
              <Chip
                size="small"
                label={
                  isYtd
                    ? `${activeYear} YTD • As of ${LEADERBOARD_DATA.asOfDate}`
                    : `${activeYear} Full Year`
                }
                sx={{
                  height: 23,
                  fontSize: "0.72rem",
                  fontWeight: 700,
                  backgroundColor: "rgba(0, 221, 148, 0.14)",
                  color: "#00DD94",
                  border: "1px solid rgba(0, 221, 148, 0.35)",
                }}
              />
            </Stack>
            <Typography
              variant="body2"
              sx={{
                color: "text.secondary",
                maxWidth: 780,
                lineHeight: 1.55,
                fontSize: { xs: "0.83rem", sm: "0.88rem" },
              }}
            >
              Ranked Top 20 best-performing U.S. market indices in{" "}
              <strong style={{ color: "#f8fafc" }}>
                {activeYear}
                {isYtd ? " (YTD)" : ""}
              </strong>{" "}
              by <strong style={{ color: "#00DD94" }}>Total Return</strong>{" "}
              (factoring in reinvested dividends &amp; distributions via Yahoo
              Finance Adjusted Close across {eligibleCount} tracked U.S.-listed
              1x benchmark proxies).
            </Typography>
          </Box>

          {/* Year Selector Dropdown (Last 5 Years, Default Current Year) */}
          <Stack
            direction="row"
            alignItems="center"
            spacing={1.25}
            sx={{ alignSelf: { xs: "stretch", md: "center" } }}
          >
            <Typography
              variant="caption"
              sx={{
                color: "text.secondary",
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: "0.06em",
                whiteSpace: "nowrap",
              }}
            >
              Select Year
            </Typography>
            <FormControl size="small" sx={{ minWidth: 165 }}>
              <Select
                value={activeYear}
                onChange={(e) => onSelectYear(Number(e.target.value))}
                inputProps={{ "aria-label": "Select leaderboard year" }}
                startAdornment={
                  <CalendarTodayOutlinedIcon
                    sx={{ fontSize: 16, color: "#fbbf24", mr: 1 }}
                  />
                }
                sx={{
                  borderRadius: 2.5,
                  fontWeight: 800,
                  fontSize: "0.9rem",
                  color: "#fff",
                  backgroundColor: "rgba(15, 23, 42, 0.9)",
                  "& .MuiOutlinedInput-notchedOutline": {
                    borderColor: "rgba(251, 191, 36, 0.45)",
                  },
                  "&:hover .MuiOutlinedInput-notchedOutline": {
                    borderColor: "#fbbf24",
                  },
                  "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                    borderColor: "#fbbf24",
                  },
                  "& .MuiSelect-icon": {
                    color: "#fbbf24",
                  },
                }}
              >
                {availableYears.map((yr) => (
                  <MenuItem
                    key={yr}
                    value={yr}
                    sx={{ fontWeight: yr === activeYear ? 800 : 600 }}
                  >
                    {yr === currentYear ? `${yr} (YTD)` : `${yr} Full Year`}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Stack>
        </Stack>

        {/* Asset Class Filter Chips */}
        <Stack
          direction="row"
          spacing={0.85}
          alignItems="center"
          sx={{ mt: 2, flexWrap: "wrap", rowGap: 0.85 }}
        >
          <Typography
            variant="caption"
            sx={{
              color: "text.secondary",
              fontWeight: 700,
              mr: 0.5,
              fontSize: "0.75rem",
            }}
          >
            Universe:
          </Typography>
          {ASSET_FILTERS.map((f) => {
            const selected = assetFilter === f.id;
            return (
              <Chip
                key={f.id}
                label={f.label}
                size="small"
                clickable
                onClick={() => setAssetFilter(f.id)}
                sx={{
                  height: 28,
                  fontSize: "0.77rem",
                  fontWeight: selected ? 800 : 600,
                  borderRadius: 2,
                  backgroundColor: selected
                    ? "rgba(251, 191, 36, 0.2)"
                    : "rgba(255, 255, 255, 0.05)",
                  color: selected ? "#fde68a" : "text.secondary",
                  border: `1px solid ${
                    selected
                      ? "rgba(251, 191, 36, 0.55)"
                      : "rgba(255, 255, 255, 0.1)"
                  }`,
                  "&:hover": {
                    backgroundColor: selected
                      ? "rgba(251, 191, 36, 0.26)"
                      : "rgba(255, 255, 255, 0.09)",
                  },
                }}
              />
            );
          })}
        </Stack>
      </Paper>

      {/* Top 3 Podium Highlight Cards */}
      {podiumRows.length > 0 && (
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              md: "repeat(3, minmax(0, 1fr))",
            },
            gap: 2,
            mb: 2.5,
          }}
        >
          {podiumRows.map((row) => {
            const badge = getRankBadgeStyles(row.rank);
            const isPositive = row.yearReturn.totalReturnPct >= 0;
            const provider = PROVIDERS_DATA[row.index.providerId];
            const etfUrl = getStockAnalysisEtfUrl(row.yearReturn.proxyTicker);

            return (
              <Card
                key={row.index.id}
                elevation={0}
                sx={{
                  borderRadius: 3,
                  backgroundColor: "rgba(15, 23, 42, 0.82)",
                  border: `1px solid ${badge.border}`,
                  boxShadow: badge.glow,
                  transition: "transform 0.18s ease, border-color 0.18s ease",
                  "&:hover": {
                    transform: "translateY(-2px)",
                    borderColor: badge.accent,
                  },
                }}
              >
                <CardContent sx={{ p: 2.25, "&:last-child": { pb: 2.25 } }}>
                  <Stack
                    direction="row"
                    justifyContent="space-between"
                    alignItems="center"
                    sx={{ mb: 1.25 }}
                  >
                    <Chip
                      size="small"
                      label={`${badge.medal} Rank #${row.rank}`}
                      sx={{
                        fontWeight: 800,
                        fontSize: "0.76rem",
                        backgroundColor: badge.bg,
                        color: badge.accent,
                        border: `1px solid ${badge.border}`,
                      }}
                    />
                    <Stack direction="row" alignItems="center" spacing={0.75}>
                      <ProviderLogo
                        providerId={row.index.providerId}
                        size={16}
                      />
                      <Typography
                        variant="caption"
                        sx={{ color: "text.secondary", fontWeight: 700 }}
                      >
                        {provider?.shortName ||
                          row.index.providerId.toUpperCase()}
                      </Typography>
                    </Stack>
                  </Stack>

                  <Typography
                    component={RouterLink}
                    to={`/index/${row.index.id}/`}
                    sx={{
                      display: "block",
                      fontSize: "1.02rem",
                      fontWeight: 800,
                      color: "#f8fafc",
                      textDecoration: "none",
                      lineHeight: 1.35,
                      mb: 0.4,
                      "&:hover": {
                        color: "#00DD94",
                      },
                    }}
                  >
                    {row.index.name}
                  </Typography>

                  <Typography
                    variant="caption"
                    sx={{
                      display: "block",
                      color: "text.secondary",
                      mb: 1.5,
                      fontWeight: 600,
                    }}
                  >
                    {row.index.symbol} • {row.index.category}
                  </Typography>

                  <Stack
                    direction="row"
                    justifyContent="space-between"
                    alignItems="baseline"
                    sx={{
                      pt: 1.25,
                      borderTop: "1px solid rgba(255, 255, 255, 0.08)",
                    }}
                  >
                    <Box>
                      <Typography
                        variant="caption"
                        sx={{
                          display: "block",
                          color: "text.secondary",
                          fontSize: "0.7rem",
                          fontWeight: 700,
                          textTransform: "uppercase",
                        }}
                      >
                        {activeYear} Total Return
                      </Typography>
                      <Stack
                        direction="row"
                        alignItems="center"
                        spacing={0.5}
                      >
                        {isPositive ? (
                          <TrendingUpIcon
                            sx={{ fontSize: 20, color: "#00DD94" }}
                          />
                        ) : (
                          <TrendingDownIcon
                            sx={{ fontSize: 20, color: "#f87171" }}
                          />
                        )}
                        <Typography
                          sx={{
                            fontSize: "1.5rem",
                            fontWeight: 900,
                            letterSpacing: "-0.02em",
                            color: isPositive ? "#00DD94" : "#f87171",
                          }}
                        >
                          {formatSignedPct(row.yearReturn.totalReturnPct)}
                        </Typography>
                      </Stack>
                    </Box>

                    <Stack alignItems="flex-end" spacing={0.4}>
                      {etfUrl ? (
                        <Chip
                          component="a"
                          href={etfUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          clickable
                          size="small"
                          label={`Proxy: ${row.yearReturn.proxyTicker}`}
                          deleteIcon={
                            <OpenInNewIcon sx={{ fontSize: "12px !important" }} />
                          }
                          onDelete={() => window.open(etfUrl, "_blank", "noopener")}
                          sx={{
                            height: 22,
                            fontSize: "0.7rem",
                            fontWeight: 700,
                            backgroundColor: "rgba(59, 130, 246, 0.14)",
                            color: "#93c5fd",
                            border: "1px solid rgba(59, 130, 246, 0.3)",
                          }}
                        />
                      ) : (
                        <Chip
                          size="small"
                          label={`Proxy: ${row.yearReturn.proxyTicker}`}
                          sx={{
                            height: 22,
                            fontSize: "0.7rem",
                            fontWeight: 700,
                            backgroundColor: "rgba(255, 255, 255, 0.07)",
                            color: "text.secondary",
                          }}
                        />
                      )}
                      <Typography
                        variant="caption"
                        sx={{ color: "text.secondary", fontSize: "0.71rem" }}
                      >
                        Price: {formatSignedPct(row.yearReturn.priceReturnPct)}
                        {Math.abs(row.yearReturn.dividendContributionPct) >=
                        0.05
                          ? ` • Div: ${formatSignedPct(row.yearReturn.dividendContributionPct)}`
                          : ""}
                      </Typography>
                    </Stack>
                  </Stack>
                </CardContent>
              </Card>
            );
          })}
        </Box>
      )}

      {/* Top 20 Ranked Leaderboard Table */}
      <TableContainer
        component={Paper}
        elevation={0}
        sx={{
          borderRadius: 3,
          backgroundColor: "rgba(15, 23, 42, 0.78)",
          border: "1px solid rgba(255, 255, 255, 0.1)",
          overflowX: "auto",
        }}
      >
        <Table size="medium" aria-label={`Top 20 indices in ${activeYear}`}>
          <TableHead>
            <TableRow
              sx={{
                backgroundColor: "rgba(11, 26, 20, 0.85)",
                "& th": {
                  fontWeight: 800,
                  fontSize: "0.75rem",
                  textTransform: "uppercase",
                  letterSpacing: "0.05em",
                  color: "text.secondary",
                  borderBottom: "1px solid rgba(255, 255, 255, 0.1)",
                  py: 1.5,
                },
              }}
            >
              <TableCell sx={{ width: 72 }}>Rank</TableCell>
              <TableCell>Benchmark Index</TableCell>
              <TableCell sx={{ display: { xs: "none", md: "table-cell" } }}>
                Asset Class
              </TableCell>
              <TableCell>Tracking Proxy</TableCell>
              <TableCell
                align="right"
                sx={{ display: { xs: "none", sm: "table-cell" } }}
              >
                Price Return
              </TableCell>
              <TableCell
                align="right"
                sx={{ display: { xs: "none", sm: "table-cell" } }}
              >
                Div. Impact
              </TableCell>
              <TableCell align="right" sx={{ minWidth: 185 }}>
                {activeYear} Total Return
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {top20.map((row) => {
              const badge = getRankBadgeStyles(row.rank);
              const yr = row.yearReturn;
              const isPos = yr.totalReturnPct >= 0;
              const barWidthPct = Math.min(
                100,
                Math.max(4, (Math.abs(yr.totalReturnPct) / maxAbsReturn) * 100),
              );
              const provider = PROVIDERS_DATA[row.index.providerId];
              const etfUrl = getStockAnalysisEtfUrl(yr.proxyTicker);

              return (
                <TableRow
                  key={row.index.id}
                  hover
                  sx={{
                    "& td": {
                      borderBottom: "1px solid rgba(255, 255, 255, 0.06)",
                      py: 1.4,
                    },
                    "&:hover": {
                      backgroundColor: "rgba(0, 221, 148, 0.04) !important",
                    },
                  }}
                >
                  {/* Rank */}
                  <TableCell>
                    <Chip
                      size="small"
                      label={
                        badge.medal
                          ? `${badge.medal} #${row.rank}`
                          : `#${row.rank}`
                      }
                      sx={{
                        fontWeight: 800,
                        fontSize: "0.75rem",
                        height: 25,
                        backgroundColor: badge.bg,
                        color: row.rank <= 3 ? badge.accent : "#e2e8f0",
                        border: `1px solid ${badge.border}`,
                      }}
                    />
                  </TableCell>

                  {/* Benchmark Index */}
                  <TableCell>
                    <Stack direction="row" spacing={1.25} alignItems="center">
                      <ProviderLogo
                        providerId={row.index.providerId}
                        size={22}
                      />
                      <Box sx={{ minWidth: 0 }}>
                        <Stack
                          direction="row"
                          spacing={0.85}
                          alignItems="center"
                          sx={{ flexWrap: "wrap" }}
                        >
                          <Typography
                            component={RouterLink}
                            to={`/index/${row.index.id}/`}
                            sx={{
                              fontWeight: 800,
                              fontSize: "0.92rem",
                              color: "#f8fafc",
                              textDecoration: "none",
                              "&:hover": {
                                color: "#00DD94",
                              },
                            }}
                          >
                            {row.index.name}
                          </Typography>
                          <Chip
                            size="small"
                            label={row.index.symbol}
                            sx={{
                              height: 19,
                              fontSize: "0.67rem",
                              fontWeight: 800,
                              backgroundColor: "rgba(255, 255, 255, 0.07)",
                              color: "#cbd5e1",
                            }}
                          />
                        </Stack>
                        <Typography
                          variant="caption"
                          sx={{
                            color: "text.secondary",
                            display: "block",
                            fontSize: "0.74rem",
                          }}
                        >
                          {provider?.shortName ||
                            row.index.providerId.toUpperCase()}{" "}
                          • {row.index.category}
                        </Typography>
                      </Box>
                    </Stack>
                  </TableCell>

                  {/* Asset Class */}
                  <TableCell sx={{ display: { xs: "none", md: "table-cell" } }}>
                    <Chip
                      size="small"
                      label={row.index.assetClass}
                      sx={{
                        height: 22,
                        fontSize: "0.7rem",
                        fontWeight: 700,
                        backgroundColor: "rgba(255, 255, 255, 0.06)",
                        color: "text.secondary",
                      }}
                    />
                  </TableCell>

                  {/* Tracking Proxy */}
                  <TableCell>
                    <Tooltip
                      title={`${row.entry.proxyName} • U.S.-Listed 1x Passive ETF Proxy (USD Total Return)`}
                      arrow
                    >
                      {etfUrl ? (
                        <Chip
                          component="a"
                          href={etfUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          clickable
                          size="small"
                          label={yr.proxyTicker}
                          sx={{
                            height: 23,
                            fontSize: "0.73rem",
                            fontWeight: 800,
                            backgroundColor: "rgba(59, 130, 246, 0.14)",
                            color: "#93c5fd",
                            border: "1px solid rgba(59, 130, 246, 0.3)",
                            "&:hover": {
                              backgroundColor: "rgba(59, 130, 246, 0.24)",
                            },
                          }}
                        />
                      ) : (
                        <Chip
                          size="small"
                          label={yr.proxyTicker}
                          sx={{
                            height: 23,
                            fontSize: "0.73rem",
                            fontWeight: 800,
                            backgroundColor: "rgba(255, 255, 255, 0.08)",
                            color: "#cbd5e1",
                          }}
                        />
                      )}
                    </Tooltip>
                  </TableCell>

                  {/* Price Return */}
                  <TableCell
                    align="right"
                    sx={{
                      display: { xs: "none", sm: "table-cell" },
                      fontWeight: 600,
                      fontSize: "0.85rem",
                      color:
                        yr.priceReturnPct >= 0 ? "text.primary" : "#fca5a5",
                      fontVariantNumeric: "tabular-nums",
                    }}
                  >
                    {formatSignedPct(yr.priceReturnPct)}
                  </TableCell>

                  {/* Dividend Contribution */}
                  <TableCell
                    align="right"
                    sx={{
                      display: { xs: "none", sm: "table-cell" },
                      fontWeight: 700,
                      fontSize: "0.83rem",
                      color:
                        yr.dividendContributionPct >= 0.05
                          ? "#38bdf8"
                          : "text.secondary",
                      fontVariantNumeric: "tabular-nums",
                    }}
                  >
                    {Math.abs(yr.dividendContributionPct) >= 0.05
                      ? formatSignedPct(yr.dividendContributionPct)
                      : "—"}
                  </TableCell>

                  {/* Total Return (USD) + Visual Performance Bar */}
                  <TableCell align="right">
                    <Stack alignItems="flex-end" spacing={0.5}>
                      <Typography
                        sx={{
                          fontWeight: 900,
                          fontSize: "0.98rem",
                          color: isPos ? "#00DD94" : "#f87171",
                          fontVariantNumeric: "tabular-nums",
                        }}
                      >
                        {formatSignedPct(yr.totalReturnPct)}
                      </Typography>
                      <Box
                        sx={{
                          width: { xs: 90, sm: 130 },
                          height: 5,
                          borderRadius: 99,
                          backgroundColor: "rgba(255, 255, 255, 0.08)",
                          overflow: "hidden",
                        }}
                      >
                        <Box
                          sx={{
                            width: `${barWidthPct}%`,
                            height: "100%",
                            borderRadius: 99,
                            ml: "auto",
                            background: isPos
                              ? "linear-gradient(90deg, #059669 0%, #00DD94 100%)"
                              : "linear-gradient(90deg, #dc2626 0%, #f87171 100%)",
                          }}
                        />
                      </Box>
                    </Stack>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Methodology & Data Source Disclosure */}
      <Paper
        elevation={0}
        sx={{
          mt: 2,
          p: 2,
          borderRadius: 2.5,
          backgroundColor: "rgba(15, 23, 42, 0.6)",
          border: "1px solid rgba(255, 255, 255, 0.08)",
        }}
      >
        <Stack direction="row" spacing={1.25} alignItems="flex-start">
          <InfoOutlinedIcon
            sx={{ fontSize: 18, color: "#00DD94", mt: "2px", flexShrink: 0 }}
          />
          <Typography
            variant="caption"
            sx={{
              color: "text.secondary",
              lineHeight: 1.55,
              fontSize: "0.77rem",
            }}
          >
            <strong style={{ color: "#e2e8f0" }}>
              Total Return Methodology &amp; Data Source:
            </strong>{" "}
            This leaderboard covers strictly U.S. domestic market indices
            tracked by U.S.-listed 1x unleveraged passive ETFs. Annual
            performance is calculated from prior year-end market close to
            year-end close (or latest close as of{" "}
            <strong>{LEADERBOARD_DATA.asOfDate}</strong> for {currentYear} YTD)
            using Yahoo Finance dividend-and-split-adjusted closing prices (
            <code>adjclose</code>) so cash dividends and bond distributions are
            reinvested. International indices, leveraged/inverse funds, actively
            managed funds, and pure volatility gauges (VIX, MOVE) are excluded.
          </Typography>
        </Stack>
      </Paper>
    </Box>
  );
};
