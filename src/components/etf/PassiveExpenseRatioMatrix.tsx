import OpenInNewIcon from "@mui/icons-material/OpenInNew";
import SortIcon from "@mui/icons-material/Sort";
import {
  Box,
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
import { FlatEtfItem } from "../../types";
import { parseAumValue } from "../../utils/etfClassification";
import { getStockAnalysisEtfUrl } from "../../utils/stockAnalysis";

export interface PassiveExpenseRatioMatrixProps {
  etfs: FlatEtfItem[];
}

type FeeTier = "all" | "zero" | "ultra-low" | "low" | "moderate" | "higher" | "unreported";
type MatrixSort = "er-asc" | "er-desc" | "count-desc";

interface ExpenseRatioGroup {
  key: string;
  numericEr: number | null;
  bpsLabel: string;
  tier: Exclude<FeeTier, "all">;
  etfs: FlatEtfItem[];
}

function getFeeTier(numericEr: number | null): Exclude<FeeTier, "all"> {
  if (numericEr === null) return "unreported";
  if (numericEr === 0) return "zero";
  if (numericEr <= 0.05) return "ultra-low";
  if (numericEr <= 0.15) return "low";
  if (numericEr <= 0.4) return "moderate";
  return "higher";
}

function getTierColors(tier: Exclude<FeeTier, "all">) {
  switch (tier) {
    case "zero":
      return {
        color: "#34d399",
        bg: "rgba(16, 185, 129, 0.16)",
        border: "rgba(16, 185, 129, 0.45)",
      };
    case "ultra-low":
      return {
        color: "#00DD94",
        bg: "rgba(0, 221, 148, 0.12)",
        border: "rgba(0, 221, 148, 0.35)",
      };
    case "low":
      return {
        color: "#38bdf8",
        bg: "rgba(56, 189, 248, 0.12)",
        border: "rgba(56, 189, 248, 0.35)",
      };
    case "moderate":
      return {
        color: "#fbbf24",
        bg: "rgba(245, 158, 11, 0.12)",
        border: "rgba(245, 158, 11, 0.35)",
      };
    case "higher":
      return {
        color: "#fb7185",
        bg: "rgba(244, 63, 94, 0.12)",
        border: "rgba(244, 63, 94, 0.35)",
      };
    case "unreported":
      return {
        color: "#94a3b8",
        bg: "rgba(148, 163, 184, 0.1)",
        border: "rgba(148, 163, 184, 0.25)",
      };
  }
}

function formatBpsLabel(numericEr: number | null): string {
  if (numericEr === null) return "Not reported";
  if (numericEr === 0) return "0 bps • Zero Fee";
  const bps = +(numericEr * 100).toFixed(2);
  return `${bps} bps`;
}

/**
 * Groups passive ETFs by expense ratio so each row represents a single expense ratio
 * and displays all passive ETFs charging that ratio.
 */
export const PassiveExpenseRatioMatrix: React.FC<PassiveExpenseRatioMatrixProps> = ({
  etfs,
}) => {
  const [selectedTier, setSelectedTier] = useState<FeeTier>("all");
  const [matrixSort, setMatrixSort] = useState<MatrixSort>("er-asc");

  const allGroups = useMemo<ExpenseRatioGroup[]>(() => {
    const map = new Map<string, FlatEtfItem[]>();
    for (const etf of etfs) {
      const key = etf.expenseRatio?.trim() || "Unreported";
      const list = map.get(key);
      if (list) {
        list.push(etf);
      } else {
        map.set(key, [etf]);
      }
    }

    const groups: ExpenseRatioGroup[] = [];
    for (const [key, groupEtfs] of map.entries()) {
      const parsed = key === "Unreported" ? NaN : parseFloat(key.replace("%", ""));
      const numericEr = Number.isFinite(parsed) ? parsed : null;
      const sortedEtfs = [...groupEtfs].sort((a, b) => {
        const aumDiff = parseAumValue(b.aum) - parseAumValue(a.aum);
        if (aumDiff !== 0) return aumDiff;
        return a.ticker.localeCompare(b.ticker);
      });
      groups.push({
        key,
        numericEr,
        bpsLabel: formatBpsLabel(numericEr),
        tier: getFeeTier(numericEr),
        etfs: sortedEtfs,
      });
    }
    return groups;
  }, [etfs]);

  const tierCounts = useMemo(() => {
    const counts: Record<FeeTier, number> = {
      all: etfs.length,
      zero: 0,
      "ultra-low": 0,
      low: 0,
      moderate: 0,
      higher: 0,
      unreported: 0,
    };
    for (const g of allGroups) {
      counts[g.tier] += g.etfs.length;
    }
    return counts;
  }, [allGroups, etfs.length]);

  const visibleGroups = useMemo(() => {
    const filtered =
      selectedTier === "all"
        ? allGroups
        : allGroups.filter((g) => g.tier === selectedTier);

    return [...filtered].sort((a, b) => {
      if (matrixSort === "count-desc") {
        if (b.etfs.length !== a.etfs.length) return b.etfs.length - a.etfs.length;
        if (a.numericEr === null) return 1;
        if (b.numericEr === null) return -1;
        return a.numericEr - b.numericEr;
      }
      if (a.numericEr === null && b.numericEr === null) return 0;
      if (a.numericEr === null) return 1;
      if (b.numericEr === null) return -1;
      return matrixSort === "er-asc"
        ? a.numericEr - b.numericEr
        : b.numericEr - a.numericEr;
    });
  }, [allGroups, selectedTier, matrixSort]);

  const reportedGroupCount = allGroups.filter((g) => g.numericEr !== null).length;

  const tierOptions: { id: FeeTier; label: string }[] = [
    { id: "all", label: `All (${tierCounts.all})` },
    { id: "zero", label: `0.00% Zero-Fee (${tierCounts.zero})` },
    { id: "ultra-low", label: `0.01%–0.05% (${tierCounts["ultra-low"]})` },
    { id: "low", label: `0.06%–0.15% (${tierCounts.low})` },
    { id: "moderate", label: `0.16%–0.40% (${tierCounts.moderate})` },
    { id: "higher", label: `> 0.40% (${tierCounts.higher})` },
    { id: "unreported", label: `Unreported (${tierCounts.unreported})` },
  ];

  return (
    <Box sx={{ width: "100%" }}>
      {/* Matrix Controls & Fee Tier Filter Bar */}
      <Paper
        variant="outlined"
        sx={{
          p: { xs: 1.5, sm: 2 },
          mb: 2,
          borderRadius: 3,
          backgroundColor: "rgba(15, 23, 42, 0.55)",
          borderColor: "rgba(0, 221, 148, 0.2)",
        }}
      >
        <Stack
          direction={{ xs: "column", md: "row" }}
          alignItems={{ xs: "flex-start", md: "center" }}
          justifyContent="space-between"
          gap={1.5}
        >
          <Box>
            <Typography
              variant="subtitle1"
              sx={{ fontWeight: 800, color: "text.primary", fontSize: "0.98rem" }}
            >
              Passive ETF Expense Ratio Matrix
            </Typography>
            <Typography variant="caption" sx={{ color: "text.secondary", fontSize: "0.78rem" }}>
              {reportedGroupCount} distinct expense ratios across {etfs.length} passive ETFs
              (sorted by AUM within each row)
            </Typography>
          </Box>

          <FormControl
            size="small"
            sx={{
              minWidth: 205,
              "& .MuiOutlinedInput-root": {
                height: 38,
                borderRadius: 2,
                backgroundColor: "rgba(30, 41, 59, 0.5)",
                borderColor: "rgba(255, 255, 255, 0.12)",
                color: "text.primary",
                fontSize: "0.8rem",
                fontWeight: 600,
              },
            }}
          >
            <Select
              value={matrixSort}
              onChange={(e) => setMatrixSort(e.target.value as MatrixSort)}
              renderValue={(val) => (
                <Stack direction="row" alignItems="center" spacing={0.75}>
                  <SortIcon sx={{ fontSize: 16, color: "#00DD94" }} />
                  <span>
                    {val === "er-asc"
                      ? "Lowest Fee First"
                      : val === "er-desc"
                        ? "Highest Fee First"
                        : "Most ETFs First"}
                  </span>
                </Stack>
              )}
            >
              <MenuItem value="er-asc">Lowest Fee First (0.00% → High)</MenuItem>
              <MenuItem value="er-desc">Highest Fee First (High → 0.00%)</MenuItem>
              <MenuItem value="count-desc">Most ETFs First</MenuItem>
            </Select>
          </FormControl>
        </Stack>

        <Stack direction="row" flexWrap="wrap" gap={0.75} sx={{ mt: 1.5 }}>
          {tierOptions.map((opt) => {
            if (opt.id !== "all" && tierCounts[opt.id] === 0) return null;
            const isSelected = selectedTier === opt.id;
            return (
              <Chip
                key={opt.id}
                label={opt.label}
                size="small"
                clickable
                onClick={() => setSelectedTier(opt.id)}
                variant={isSelected ? "filled" : "outlined"}
                sx={{
                  fontWeight: 700,
                  fontSize: "0.72rem",
                  borderRadius: 1.75,
                  height: 26,
                  color: isSelected ? "#04120c" : "text.secondary",
                  backgroundColor: isSelected ? "#00DD94" : "rgba(30, 41, 59, 0.4)",
                  borderColor: isSelected ? "#00DD94" : "rgba(255, 255, 255, 0.12)",
                  "&:hover": {
                    borderColor: "#00DD94",
                    backgroundColor: isSelected
                      ? "#00DD94"
                      : "rgba(0, 221, 148, 0.12)",
                  },
                }}
              />
            );
          })}
        </Stack>
      </Paper>

      {/* Expense Ratio Rows Table */}
      <TableContainer
        component={Paper}
        variant="outlined"
        sx={{
          borderRadius: 3.5,
          backgroundColor: "rgba(15, 23, 42, 0.6)",
          backdropFilter: "blur(12px)",
          borderColor: "rgba(255, 255, 255, 0.08)",
          boxShadow: "0 8px 32px rgba(0, 0, 0, 0.3)",
          overflowX: "auto",
          "& .MuiTableCell-root": {
            borderColor: "rgba(255, 255, 255, 0.07)",
            py: 1.5,
            px: { xs: 1.5, sm: 2 },
            verticalAlign: "top",
          },
        }}
      >
        <Table sx={{ minWidth: 700 }} aria-label="passive etf expense ratio matrix">
          <TableHead sx={{ backgroundColor: "rgba(0, 0, 0, 0.35)" }}>
            <TableRow>
              <TableCell
                sx={{
                  width: 165,
                  fontWeight: 800,
                  color: "text.secondary",
                  fontSize: "0.78rem",
                }}
              >
                Expense Ratio
              </TableCell>
              <TableCell
                align="center"
                sx={{
                  width: 95,
                  fontWeight: 800,
                  color: "text.secondary",
                  fontSize: "0.78rem",
                }}
              >
                Funds
              </TableCell>
              <TableCell
                sx={{
                  fontWeight: 800,
                  color: "text.secondary",
                  fontSize: "0.78rem",
                }}
              >
                Passive ETFs in This Ratio
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {visibleGroups.map((group) => {
              const palette = getTierColors(group.tier);
              return (
                <TableRow
                  key={group.key}
                  hover
                  sx={{
                    "&:last-child td, &:last-child th": { border: 0 },
                    "&:hover": {
                      backgroundColor: "rgba(0, 221, 148, 0.03)",
                    },
                  }}
                >
                  {/* Expense Ratio Cell */}
                  <TableCell component="th" scope="row">
                    <Box
                      sx={{
                        display: "inline-flex",
                        flexDirection: "column",
                        px: 1.5,
                        py: 0.75,
                        borderRadius: 2,
                        backgroundColor: palette.bg,
                        border: `1px solid ${palette.border}`,
                        minWidth: 118,
                      }}
                    >
                      <Typography
                        variant="body1"
                        sx={{
                          fontWeight: 800,
                          color: palette.color,
                          fontSize: "0.98rem",
                          lineHeight: 1.2,
                        }}
                      >
                        {group.key}
                      </Typography>
                      <Typography
                        variant="caption"
                        sx={{
                          color: "text.secondary",
                          fontSize: "0.68rem",
                          fontWeight: 600,
                          mt: 0.25,
                        }}
                      >
                        {group.bpsLabel}
                      </Typography>
                    </Box>
                  </TableCell>

                  {/* Fund Count Cell */}
                  <TableCell align="center">
                    <Chip
                      label={group.etfs.length}
                      size="small"
                      sx={{
                        mt: 0.5,
                        fontWeight: 800,
                        fontSize: "0.78rem",
                        minWidth: 36,
                        height: 26,
                        backgroundColor: "rgba(255, 255, 255, 0.07)",
                        color: "text.primary",
                        border: "1px solid rgba(255, 255, 255, 0.12)",
                      }}
                    />
                  </TableCell>

                  {/* ETFs Cell */}
                  <TableCell>
                    <Box
                      sx={{
                        display: "flex",
                        flexWrap: "wrap",
                        gap: 1,
                      }}
                    >
                      {group.etfs.map((etf) => {
                        const url = getStockAnalysisEtfUrl(
                          etf.ticker,
                          etf.hasStockAnalysis
                        );
                        return (
                          <Tooltip
                            key={`${group.key}-${etf.ticker}-${etf.indexId}`}
                            arrow
                            placement="top"
                            title={
                              <Box sx={{ p: 0.5 }}>
                                <Typography
                                  variant="caption"
                                  sx={{ fontWeight: 800, display: "block", color: "#fff" }}
                                >
                                  {etf.ticker} — {etf.name}
                                </Typography>
                                <Typography
                                  variant="caption"
                                  sx={{ display: "block", color: "rgba(255,255,255,0.8)" }}
                                >
                                  Sponsor: {etf.issuer} • AUM: {etf.aum || "N/A"}
                                </Typography>
                                <Typography
                                  variant="caption"
                                  sx={{ display: "block", color: "#00DD94" }}
                                >
                                  Benchmark: {etf.indexName} ({etf.indexSymbol})
                                </Typography>
                              </Box>
                            }
                          >
                            <Paper
                              variant="outlined"
                              sx={{
                                display: "inline-flex",
                                alignItems: "center",
                                gap: 0.75,
                                px: 1.1,
                                py: 0.55,
                                borderRadius: 2,
                                backgroundColor: "rgba(30, 41, 59, 0.45)",
                                borderColor: "rgba(255, 255, 255, 0.1)",
                                transition: "all 0.15s ease",
                                "&:hover": {
                                  borderColor: palette.border,
                                  backgroundColor: "rgba(30, 41, 59, 0.8)",
                                },
                              }}
                            >
                              <Box
                                component={url ? "a" : "span"}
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
                                  gap: 0.35,
                                  textDecoration: "none",
                                  fontWeight: 800,
                                  fontSize: "0.8rem",
                                  color: palette.color,
                                  "&:hover": url ? { textDecoration: "underline" } : {},
                                }}
                              >
                                <span>{etf.ticker}</span>
                                {url && (
                                  <OpenInNewIcon sx={{ fontSize: 11, opacity: 0.7 }} />
                                )}
                              </Box>

                              <Typography
                                variant="caption"
                                sx={{
                                  color: "text.secondary",
                                  fontSize: "0.7rem",
                                  fontWeight: 600,
                                  maxWidth: 165,
                                  whiteSpace: "nowrap",
                                  overflow: "hidden",
                                  textOverflow: "ellipsis",
                                }}
                              >
                                {etf.issuer}
                                {etf.aum ? ` · ${etf.aum}` : ""}
                              </Typography>

                              <Box
                                component={RouterLink}
                                to={`/index/${etf.indexId}`}
                                sx={{
                                  textDecoration: "none",
                                  px: 0.65,
                                  py: 0.1,
                                  borderRadius: 1,
                                  fontSize: "0.64rem",
                                  fontWeight: 700,
                                  color: "primary.light",
                                  backgroundColor: "rgba(0, 221, 148, 0.08)",
                                  border: "1px solid rgba(0, 221, 148, 0.2)",
                                  "&:hover": {
                                    backgroundColor: "rgba(0, 221, 148, 0.2)",
                                  },
                                }}
                              >
                                {etf.indexSymbol}
                              </Box>
                            </Paper>
                          </Tooltip>
                        );
                      })}
                    </Box>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
};

export default PassiveExpenseRatioMatrix;
