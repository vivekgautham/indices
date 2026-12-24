import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import ClearIcon from "@mui/icons-material/Clear";
import ManageSearchIcon from "@mui/icons-material/ManageSearch";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";
import SearchIcon from "@mui/icons-material/Search";
import TrendingDownIcon from "@mui/icons-material/TrendingDown";
import TrendingFlatIcon from "@mui/icons-material/TrendingFlat";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import {
  Autocomplete,
  Avatar,
  Box,
  Button,
  Chip,
  IconButton,
  InputAdornment,
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TableSortLabel,
  TextField,
  Tooltip,
  Typography,
} from "@mui/material";
import React, { useEffect, useMemo, useState } from "react";
import {
  Holding13F,
  InstitutionalInvestor13F,
  PositionChangeStatus,
} from "../../types/institutional13F";
import { getStockAnalysisHoldingUrl } from "../../utils/stockAnalysis";

interface SymbolHoldingsLookupViewProps {
  investors: InstitutionalInvestor13F[];
  initialSymbol?: string;
  onSymbolChange?: (symbol: string) => void;
  onSelectInvestor: (investor: InstitutionalInvestor13F) => void;
}

interface SymbolHolderEntry {
  key: string;
  investor: InstitutionalInvestor13F;
  holding: Holding13F;
  rankInFund: number;
}

interface SymbolIndexItem {
  ticker: string;
  name: string;
  entries: SymbolHolderEntry[];
  uniqueFundsCount: number;
  totalValue: number;
  totalShares: number;
  buyingCount: number;
  newCount: number;
  increasedCount: number;
  sellingCount: number;
  unmodifiedCount: number;
  exitedCount: number;
}

type ActivityFilter = "all" | "buying" | "new" | "selling" | "unmodified";
type HolderSortField =
  | "value"
  | "shares"
  | "weight"
  | "rankInFund"
  | "firm"
  | "change";
type SortOrder = "asc" | "desc";

const CATEGORY_CHIP_COLORS: Record<
  string,
  { bg: string; text: string; border: string }
> = {
  hedge_fund: {
    bg: "rgba(245, 158, 11, 0.15)",
    text: "#fbbf24",
    border: "rgba(245, 158, 11, 0.35)",
  },
  asset_manager: {
    bg: "rgba(0, 221, 148, 0.15)",
    text: "#00DD94",
    border: "rgba(0, 221, 148, 0.35)",
  },
  family_office: {
    bg: "rgba(139, 92, 246, 0.15)",
    text: "#a78bfa",
    border: "rgba(139, 92, 246, 0.35)",
  },
  activist: {
    bg: "rgba(239, 68, 68, 0.15)",
    text: "#f87171",
    border: "rgba(239, 68, 68, 0.35)",
  },
  pension_sovereign: {
    bg: "rgba(59, 130, 246, 0.15)",
    text: "#60a5fa",
    border: "rgba(59, 130, 246, 0.35)",
  },
  tech_growth: {
    bg: "rgba(236, 72, 153, 0.15)",
    text: "#f472b6",
    border: "rgba(236, 72, 153, 0.35)",
  },
  corporate_strategic: {
    bg: "rgba(6, 182, 212, 0.15)",
    text: "#22d3ee",
    border: "rgba(6, 182, 212, 0.35)",
  },
};

function formatCategoryLabel(cat: string): string {
  switch (cat) {
    case "hedge_fund":
      return "Hedge Fund";
    case "asset_manager":
      return "Asset Manager";
    case "family_office":
      return "Family Office";
    case "activist":
      return "Activist";
    case "pension_sovereign":
      return "Sovereign / Pension";
    case "tech_growth":
      return "Growth Tech";
    case "corporate_strategic":
      return "Corporate / Strategic";
    default:
      return cat;
  }
}

function formatDollar(val: number): string {
  if (val >= 1e12) return `$${(val / 1e12).toFixed(2)} T`;
  if (val >= 1e9) return `$${(val / 1e9).toFixed(2)} B`;
  if (val >= 1e6) return `$${(val / 1e6).toFixed(1)} M`;
  if (val >= 1e3) return `$${(val / 1e3).toFixed(1)} K`;
  return `$${val.toLocaleString()}`;
}

function formatCompactShares(shares: number): string {
  if (shares >= 1e9) return `${(shares / 1e9).toFixed(2)}B`;
  if (shares >= 1e6) return `${(shares / 1e6).toFixed(2)}M`;
  if (shares >= 1e3) return `${(shares / 1e3).toFixed(1)}K`;
  return shares.toLocaleString();
}

function getChangeSortValue(
  status: PositionChangeStatus,
  changePct?: number,
): number {
  if (status === "new") return 1e9;
  if (status === "exited") return -1e9;
  if (typeof changePct === "number" && !Number.isNaN(changePct)) {
    return changePct;
  }
  if (status === "increased") return 0.01;
  if (status === "reduced") return -0.01;
  return 0;
}

function renderRankBadge(rank: number) {
  let bg = "rgba(255, 255, 255, 0.08)";
  let text = "rgba(255, 255, 255, 0.72)";
  let border = "rgba(255, 255, 255, 0.15)";

  if (rank === 1) {
    bg = "rgba(245, 158, 11, 0.22)";
    text = "#fbbf24";
    border = "rgba(245, 158, 11, 0.45)";
  } else if (rank === 2) {
    bg = "rgba(148, 163, 184, 0.22)";
    text = "#cbd5e1";
    border = "rgba(148, 163, 184, 0.45)";
  } else if (rank === 3) {
    bg = "rgba(217, 119, 6, 0.22)";
    text = "#f59e0b";
    border = "rgba(217, 119, 6, 0.45)";
  }

  return (
    <Box
      sx={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        minWidth: 28,
        height: 24,
        px: 0.75,
        borderRadius: 1.5,
        backgroundColor: bg,
        color: text,
        border: `1px solid ${border}`,
        fontWeight: 800,
        fontSize: "0.7rem",
      }}
    >
      #{rank}
    </Box>
  );
}

function renderActionBadge(status: PositionChangeStatus, changePct?: number) {
  if (status === "new") {
    return (
      <Tooltip title="Initiated a brand-new position in the latest 13F filing">
        <Chip
          icon={<TrendingUpIcon sx={{ fontSize: "13px !important" }} />}
          label="NEW STAKE"
          size="small"
          sx={{
            height: 22,
            fontSize: "0.66rem",
            fontWeight: 800,
            backgroundColor: "rgba(16, 185, 129, 0.22)",
            color: "#34d399",
            border: "1px solid rgba(16, 185, 129, 0.45)",
          }}
        />
      </Tooltip>
    );
  }
  if (status === "increased") {
    return (
      <Tooltip
        title={`Bought / added shares (${changePct ? `+${changePct}%` : "increased"} QoQ) — currently holding`}
      >
        <Chip
          icon={<TrendingUpIcon sx={{ fontSize: "13px !important" }} />}
          label={changePct !== undefined ? `BUYING +${changePct}%` : "BUYING"}
          size="small"
          sx={{
            height: 22,
            fontSize: "0.66rem",
            fontWeight: 800,
            backgroundColor: "rgba(0, 221, 148, 0.16)",
            color: "#00DD94",
            border: "1px solid rgba(0, 221, 148, 0.35)",
          }}
        />
      </Tooltip>
    );
  }
  if (status === "reduced") {
    return (
      <Tooltip
        title={`Sold / trimmed shares (${changePct ? `${changePct}%` : "reduced"} QoQ) — still holding remaining stake`}
      >
        <Chip
          icon={<TrendingDownIcon sx={{ fontSize: "13px !important" }} />}
          label={changePct !== undefined ? `SELLING ${changePct}%` : "SELLING"}
          size="small"
          sx={{
            height: 22,
            fontSize: "0.66rem",
            fontWeight: 800,
            backgroundColor: "rgba(245, 158, 11, 0.16)",
            color: "#fbbf24",
            border: "1px solid rgba(245, 158, 11, 0.38)",
          }}
        />
      </Tooltip>
    );
  }
  if (status === "exited") {
    return (
      <Tooltip title="Closed out position in the latest 13F filing">
        <Chip
          icon={<TrendingDownIcon sx={{ fontSize: "13px !important" }} />}
          label="EXITED"
          size="small"
          sx={{
            height: 22,
            fontSize: "0.66rem",
            fontWeight: 800,
            backgroundColor: "rgba(239, 68, 68, 0.16)",
            color: "#f87171",
            border: "1px solid rgba(239, 68, 68, 0.38)",
          }}
        />
      </Tooltip>
    );
  }
  return (
    <Tooltip title="Held position unchanged quarter-over-quarter">
      <Chip
        icon={<TrendingFlatIcon sx={{ fontSize: "13px !important" }} />}
        label="HELD UNCHANGED"
        size="small"
        sx={{
          height: 22,
          fontSize: "0.64rem",
          fontWeight: 700,
          backgroundColor: "rgba(255, 255, 255, 0.06)",
          color: "text.secondary",
          border: "1px solid rgba(255, 255, 255, 0.1)",
        }}
      />
    </Tooltip>
  );
}

export const SymbolHoldingsLookupView: React.FC<
  SymbolHoldingsLookupViewProps
> = ({ investors, initialSymbol = "", onSymbolChange, onSelectInvestor }) => {
  // Build reverse index of every ticker across all 100 institutional portfolios
  const { symbolMap, sortedSymbols } = useMemo(() => {
    const map = new Map<
      string,
      {
        ticker: string;
        nameCounts: Map<string, number>;
        entries: SymbolHolderEntry[];
        investorIds: Set<string>;
        totalValue: number;
        totalShares: number;
        newCount: number;
        increasedCount: number;
        sellingCount: number;
        unmodifiedCount: number;
        exitedCount: number;
      }
    >();

    for (const inv of investors) {
      for (let i = 0; i < inv.topHoldings.length; i++) {
        const h = inv.topHoldings[i];
        const ticker = h.ticker.trim().toUpperCase();
        if (!ticker) continue;

        let bucket = map.get(ticker);
        if (!bucket) {
          bucket = {
            ticker,
            nameCounts: new Map<string, number>(),
            entries: [],
            investorIds: new Set<string>(),
            totalValue: 0,
            totalShares: 0,
            newCount: 0,
            increasedCount: 0,
            sellingCount: 0,
            unmodifiedCount: 0,
            exitedCount: 0,
          };
          map.set(ticker, bucket);
        }

        const cleanName = h.name.trim();
        if (cleanName) {
          bucket.nameCounts.set(
            cleanName,
            (bucket.nameCounts.get(cleanName) || 0) + 1,
          );
        }

        bucket.entries.push({
          key: `${inv.id}-${i + 1}`,
          investor: inv,
          holding: h,
          rankInFund: i + 1,
        });
        bucket.investorIds.add(inv.id);
        bucket.totalValue += h.value;
        bucket.totalShares += h.shares;

        if (h.changeStatus === "new") bucket.newCount++;
        else if (h.changeStatus === "increased") bucket.increasedCount++;
        else if (h.changeStatus === "reduced") bucket.sellingCount++;
        else if (h.changeStatus === "exited") bucket.exitedCount++;
        else bucket.unmodifiedCount++;
      }
    }

    const indexMap = new Map<string, SymbolIndexItem>();
    const list: SymbolIndexItem[] = [];

    for (const bucket of map.values()) {
      let bestName = bucket.ticker;
      let bestCount = -1;
      for (const [name, count] of bucket.nameCounts.entries()) {
        if (count > bestCount) {
          bestCount = count;
          bestName = name;
        }
      }

      const item: SymbolIndexItem = {
        ticker: bucket.ticker,
        name: bestName,
        entries: bucket.entries,
        uniqueFundsCount: bucket.investorIds.size,
        totalValue: bucket.totalValue,
        totalShares: bucket.totalShares,
        buyingCount: bucket.newCount + bucket.increasedCount,
        newCount: bucket.newCount,
        increasedCount: bucket.increasedCount,
        sellingCount: bucket.sellingCount,
        unmodifiedCount: bucket.unmodifiedCount,
        exitedCount: bucket.exitedCount,
      };
      indexMap.set(bucket.ticker, item);
      list.push(item);
    }

    list.sort(
      (a, b) =>
        b.uniqueFundsCount - a.uniqueFundsCount || b.totalValue - a.totalValue,
    );

    return { symbolMap: indexMap, sortedSymbols: list };
  }, [investors]);

  const normalizedInitial = initialSymbol.trim().toUpperCase();
  const [selectedTicker, setSelectedTicker] =
    useState<string>(normalizedInitial);
  const [inputValue, setInputValue] = useState<string>(normalizedInitial);
  const [activityFilter, setActivityFilter] = useState<ActivityFilter>("all");
  const [holderFilterQuery, setHolderFilterQuery] = useState<string>("");
  const [sortField, setSortField] = useState<HolderSortField>("value");
  const [sortOrder, setSortOrder] = useState<SortOrder>("desc");

  // Sync when parent updates initialSymbol externally (e.g., jumping from Consensus or URL navigation)
  useEffect(() => {
    const next = initialSymbol.trim().toUpperCase();
    setSelectedTicker((prev) => {
      if (prev === next) return prev;
      setInputValue(next);
      setActivityFilter("all");
      setHolderFilterQuery("");
      return next;
    });
  }, [initialSymbol]);

  const handleSelectSymbol = (ticker: string) => {
    const clean = ticker.trim().toUpperCase();
    setSelectedTicker(clean);
    setInputValue(clean);
    setActivityFilter("all");
    setHolderFilterQuery("");
    setSortField("value");
    setSortOrder("desc");
    onSymbolChange?.(clean);
  };

  const handleClearSymbol = () => {
    setSelectedTicker("");
    setInputValue("");
    setActivityFilter("all");
    setHolderFilterQuery("");
    onSymbolChange?.("");
  };

  const selectedData = useMemo(() => {
    if (!selectedTicker) return null;
    return symbolMap.get(selectedTicker) || null;
  }, [selectedTicker, symbolMap]);

  // Suggestions when user typed a partial query without picking an exact match
  const partialMatches = useMemo(() => {
    const q = inputValue.trim().toLowerCase();
    if (!q || selectedData) return [];
    const exactPrefix: SymbolIndexItem[] = [];
    const nameOrSub: SymbolIndexItem[] = [];
    for (const item of sortedSymbols) {
      const t = item.ticker.toLowerCase();
      const n = item.name.toLowerCase();
      if (t.startsWith(q)) {
        exactPrefix.push(item);
      } else if (t.includes(q) || n.includes(q)) {
        nameOrSub.push(item);
      }
      if (exactPrefix.length + nameOrSub.length >= 24) break;
    }
    return [...exactPrefix, ...nameOrSub].slice(0, 16);
  }, [inputValue, selectedData, sortedSymbols]);

  const popularSymbols = useMemo(
    () => sortedSymbols.slice(0, 12),
    [sortedSymbols],
  );

  // Filter & sort holder rows for the selected symbol
  const filteredEntries = useMemo(() => {
    if (!selectedData) return [];
    let list = selectedData.entries;

    if (activityFilter === "buying") {
      list = list.filter(
        (e) =>
          e.holding.changeStatus === "new" ||
          e.holding.changeStatus === "increased",
      );
    } else if (activityFilter === "new") {
      list = list.filter((e) => e.holding.changeStatus === "new");
    } else if (activityFilter === "selling") {
      list = list.filter((e) => e.holding.changeStatus === "reduced");
    } else if (activityFilter === "unmodified") {
      list = list.filter((e) => e.holding.changeStatus === "unmodified");
    }

    const q = holderFilterQuery.trim().toLowerCase();
    if (q) {
      list = list.filter((e) =>
        `${e.investor.name} ${e.investor.manager} ${e.investor.cik} ${formatCategoryLabel(e.investor.category)}`
          .toLowerCase()
          .includes(q),
      );
    }

    return [...list].sort((a, b) => {
      let comp = 0;
      switch (sortField) {
        case "value":
          comp = a.holding.value - b.holding.value;
          break;
        case "shares":
          comp = a.holding.shares - b.holding.shares;
          break;
        case "weight":
          comp = a.holding.portfolioWeight - b.holding.portfolioWeight;
          break;
        case "rankInFund":
          comp = a.rankInFund - b.rankInFund;
          break;
        case "firm":
          comp = a.investor.name.localeCompare(b.investor.name);
          break;
        case "change":
          comp =
            getChangeSortValue(a.holding.changeStatus, a.holding.changePct) -
            getChangeSortValue(b.holding.changeStatus, b.holding.changePct);
          break;
      }
      return sortOrder === "asc" ? comp : -comp;
    });
  }, [selectedData, activityFilter, holderFilterQuery, sortField, sortOrder]);

  const maxWeightInSelection = useMemo(() => {
    if (!selectedData || selectedData.entries.length === 0) return 1;
    return Math.max(
      ...selectedData.entries.map((e) => e.holding.portfolioWeight),
      1,
    );
  }, [selectedData]);

  const handleSort = (field: HolderSortField) => {
    if (sortField === field) {
      setSortOrder((prev) => (prev === "desc" ? "asc" : "desc"));
    } else {
      setSortField(field);
      setSortOrder(field === "rankInFund" || field === "firm" ? "asc" : "desc");
    }
  };

  const sortLabelSx = {
    color: "text.secondary !important",
    fontWeight: 800,
    fontSize: "0.75rem",
    "&.Mui-active": {
      color: "#00DD94 !important",
      "& .MuiTableSortLabel-icon": {
        color: "#00DD94 !important",
      },
    },
    "&:hover": {
      color: "text.primary !important",
    },
  };

  const stockAnalysisUrl = selectedData
    ? getStockAnalysisHoldingUrl(selectedData.ticker)
    : null;

  // Activity bar percentages
  const totalPositions = selectedData?.entries.length || 0;
  const buyingPct =
    totalPositions > 0
      ? Math.round(((selectedData?.buyingCount || 0) / totalPositions) * 100)
      : 0;
  const sellingPct =
    totalPositions > 0
      ? Math.round(((selectedData?.sellingCount || 0) / totalPositions) * 100)
      : 0;
  const unchangedPct = Math.max(0, 100 - buyingPct - sellingPct);

  return (
    <Box sx={{ width: "100%" }}>
      {/* Search & Intro Card */}
      <Paper
        variant="outlined"
        sx={{
          p: { xs: 2, sm: 2.75 },
          mb: 3,
          borderRadius: 3,
          backgroundColor: "rgba(11, 26, 20, 0.72)",
          borderColor: "rgba(0, 221, 148, 0.25)",
        }}
      >
        <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 0.75 }}>
          <ManageSearchIcon sx={{ color: "#00DD94", fontSize: 22 }} />
          <Typography
            variant="h6"
            sx={{ fontWeight: 800, color: "text.primary" }}
          >
            Symbol Holdings Lookup ({sortedSymbols.length.toLocaleString()}{" "}
            Tracked Symbols)
          </Typography>
        </Stack>
        <Typography
          variant="body2"
          sx={{
            color: "text.secondary",
            maxWidth: 920,
            lineHeight: 1.55,
            mb: 2,
          }}
        >
          Search any stock or ETF ticker to see every institutional manager
          holding it across our {investors.length} SEC Form 13F portfolios — including
          funds actively buying/adding, selling/trimming, or holding unchanged.
        </Typography>

        {/* Autocomplete Symbol Search */}
        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={1.25}
          alignItems={{ xs: "stretch", sm: "center" }}
        >
          <Autocomplete<SymbolIndexItem, false, false, true>
            freeSolo
            fullWidth
            options={sortedSymbols}
            value={selectedData}
            inputValue={inputValue}
            onInputChange={(_, newInput, reason) => {
              setInputValue(newInput);
              if (reason === "clear") {
                handleClearSymbol();
                return;
              }
              if (reason !== "input") {
                return;
              }
              const upper = newInput.trim().toUpperCase();
              if (!upper) {
                setSelectedTicker("");
                onSymbolChange?.("");
              } else if (symbolMap.has(upper)) {
                setSelectedTicker(upper);
                setActivityFilter("all");
                setHolderFilterQuery("");
                onSymbolChange?.(upper);
              } else {
                setSelectedTicker("");
              }
            }}
            onChange={(_, newValue) => {
              if (!newValue) {
                handleClearSymbol();
              } else if (typeof newValue === "string") {
                const upper = newValue.trim().toUpperCase();
                if (symbolMap.has(upper)) {
                  handleSelectSymbol(upper);
                } else {
                  // Try matching first prefix or company name hit
                  const q = upper.toLowerCase();
                  const hit =
                    sortedSymbols.find((s) =>
                      s.ticker.toLowerCase().startsWith(q),
                    ) ||
                    sortedSymbols.find((s) => s.name.toLowerCase().includes(q));
                  if (hit) {
                    handleSelectSymbol(hit.ticker);
                  } else {
                    setSelectedTicker(upper);
                    onSymbolChange?.(upper);
                  }
                }
              } else {
                handleSelectSymbol(newValue.ticker);
              }
            }}
            getOptionLabel={(option) =>
              typeof option === "string"
                ? option
                : `${option.ticker} — ${option.name}`
            }
            filterOptions={(options, state) => {
              const q = state.inputValue.trim().toLowerCase();
              if (!q) return options.slice(0, 30);
              const exact: SymbolIndexItem[] = [];
              const prefix: SymbolIndexItem[] = [];
              const rest: SymbolIndexItem[] = [];
              for (const opt of options) {
                const t = opt.ticker.toLowerCase();
                const n = opt.name.toLowerCase();
                if (t === q) exact.push(opt);
                else if (t.startsWith(q)) prefix.push(opt);
                else if (t.includes(q) || n.includes(q)) rest.push(opt);
                if (exact.length + prefix.length + rest.length >= 40) break;
              }
              return [...exact, ...prefix, ...rest].slice(0, 30);
            }}
            renderOption={(
              optionProps: React.HTMLAttributes<HTMLLIElement> & {
                key?: React.Key;
              },
              option: SymbolIndexItem,
            ) => {
              const { key: optionKey, ...restProps } = optionProps;
              return (
                <Box
                  component="li"
                  key={optionKey ?? option.ticker}
                  {...restProps}
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 1.5,
                    py: "9px !important",
                    px: "14px !important",
                    borderBottom: "1px solid rgba(255, 255, 255, 0.05)",
                  }}
                >
                  <Stack
                    direction="row"
                    alignItems="center"
                    spacing={1.25}
                    sx={{ minWidth: 0 }}
                  >
                    <Chip
                      label={option.ticker}
                      size="small"
                      sx={{
                        height: 22,
                        minWidth: 58,
                        fontWeight: 800,
                        fontSize: "0.74rem",
                        backgroundColor: "rgba(0, 221, 148, 0.14)",
                        color: "#00DD94",
                        border: "1px solid rgba(0, 221, 148, 0.35)",
                      }}
                    />
                    <Typography
                      variant="body2"
                      noWrap
                      sx={{ fontWeight: 600, color: "text.primary" }}
                    >
                      {option.name}
                    </Typography>
                  </Stack>

                  <Stack
                    direction="row"
                    alignItems="center"
                    spacing={1}
                    sx={{ flexShrink: 0 }}
                  >
                    <Typography
                      variant="caption"
                      sx={{
                        fontWeight: 800,
                        color: "text.primary",
                        fontSize: "0.74rem",
                      }}
                    >
                      {option.uniqueFundsCount}{" "}
                      {option.uniqueFundsCount === 1 ? "fund" : "funds"}
                    </Typography>
                    <Typography
                      variant="caption"
                      sx={{
                        fontWeight: 700,
                        color: "#00DD94",
                        fontSize: "0.74rem",
                      }}
                    >
                      {formatDollar(option.totalValue)}
                    </Typography>
                  </Stack>
                </Box>
              );
            }}
            PaperComponent={({ children, ...paperProps }) => (
              <Paper
                {...paperProps}
                sx={{
                  mt: 0.75,
                  borderRadius: 2.5,
                  backgroundColor: "#0a1712",
                  border: "1px solid rgba(0, 221, 148, 0.3)",
                  boxShadow: "0 12px 36px rgba(0, 0, 0, 0.65)",
                }}
              >
                {children}
              </Paper>
            )}
            renderInput={(params) => (
              <TextField
                {...params}
                placeholder="Search symbol or company (e.g., NVDA, AAPL, MSFT, BRK.B, Eli Lilly, Palantir)..."
                InputProps={{
                  ...params.InputProps,
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchIcon sx={{ color: "#00DD94", fontSize: 21 }} />
                    </InputAdornment>
                  ),
                }}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    minHeight: 50,
                    borderRadius: 2.75,
                    backgroundColor: "rgba(5, 13, 10, 0.75)",
                    color: "text.primary",
                    fontSize: "0.94rem",
                    fontWeight: 600,
                    "& fieldset": {
                      borderColor: "rgba(0, 221, 148, 0.28)",
                      borderWidth: "1.5px",
                    },
                    "&:hover fieldset": {
                      borderColor: "rgba(0, 221, 148, 0.55)",
                    },
                    "&.Mui-focused fieldset": {
                      borderColor: "#00DD94",
                      boxShadow: "0 0 18px rgba(0, 221, 148, 0.2)",
                    },
                  },
                }}
              />
            )}
          />

          {(selectedTicker || inputValue) && (
            <Button
              variant="outlined"
              onClick={handleClearSymbol}
              startIcon={<ClearIcon sx={{ fontSize: 16 }} />}
              sx={{
                height: 50,
                px: 2.25,
                borderRadius: 2.5,
                fontWeight: 700,
                textTransform: "none",
                whiteSpace: "nowrap",
                borderColor: "rgba(255, 255, 255, 0.16)",
                color: "text.secondary",
                "&:hover": {
                  borderColor: "#00DD94",
                  color: "text.primary",
                },
              }}
            >
              Clear
            </Button>
          )}
        </Stack>

        {/* Popular Quick-Pick Symbols */}
        <Stack
          direction="row"
          alignItems="center"
          flexWrap="wrap"
          gap={0.75}
          sx={{ mt: 1.75 }}
        >
          <Typography
            variant="caption"
            sx={{
              color: "text.secondary",
              fontWeight: 700,
              fontSize: "0.72rem",
              mr: 0.5,
            }}
          >
            Most Held:
          </Typography>
          {popularSymbols.map((sym) => {
            const isActive = selectedData?.ticker === sym.ticker;
            return (
              <Chip
                key={sym.ticker}
                label={`${sym.ticker} (${sym.uniqueFundsCount})`}
                size="small"
                clickable
                onClick={() => handleSelectSymbol(sym.ticker)}
                sx={{
                  height: 26,
                  fontSize: "0.72rem",
                  fontWeight: 800,
                  borderRadius: 1.75,
                  backgroundColor: isActive
                    ? "#00DD94"
                    : "rgba(255, 255, 255, 0.06)",
                  color: isActive ? "#050D0A" : "text.primary",
                  border: isActive
                    ? "1px solid #00DD94"
                    : "1px solid rgba(255, 255, 255, 0.12)",
                  "&:hover": {
                    backgroundColor: isActive
                      ? "#00c483"
                      : "rgba(0, 221, 148, 0.16)",
                    borderColor: "rgba(0, 221, 148, 0.45)",
                  },
                }}
              />
            );
          })}
        </Stack>
      </Paper>

      {/* ================= Selected Symbol Details & Holders Table ================= */}
      {selectedData ? (
        <Box>
          {/* Symbol Summary Banner & KPI Cards */}
          <Paper
            variant="outlined"
            sx={{
              p: { xs: 2, sm: 2.75 },
              mb: 2.5,
              borderRadius: 3,
              backgroundColor: "rgba(15, 23, 42, 0.6)",
              backdropFilter: "blur(12px)",
              borderColor: "rgba(0, 221, 148, 0.25)",
              boxShadow: "0 8px 28px rgba(0, 0, 0, 0.3)",
            }}
          >
            {/* Title Row */}
            <Stack
              direction={{ xs: "column", sm: "row" }}
              alignItems={{ xs: "flex-start", sm: "center" }}
              justifyContent="space-between"
              spacing={1.5}
              sx={{ mb: 2.25 }}
            >
              <Stack direction="row" alignItems="center" spacing={1.5} flexWrap="wrap" useFlexGap>
                <Box
                  component={stockAnalysisUrl ? "a" : "div"}
                  {...(stockAnalysisUrl
                    ? {
                        href: stockAnalysisUrl,
                        target: "_blank",
                        rel: "noopener noreferrer",
                      }
                    : {})}
                  sx={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 0.5,
                    textDecoration: "none",
                    px: 1.5,
                    py: 0.5,
                    borderRadius: 2,
                    backgroundColor: "rgba(0, 221, 148, 0.16)",
                    border: "1.5px solid rgba(0, 221, 148, 0.45)",
                    color: "#00DD94",
                    fontWeight: 900,
                    fontSize: "1.1rem",
                    letterSpacing: "0.02em",
                    "&:hover": { textDecoration: "underline" },
                  }}
                >
                  <span>{selectedData.ticker}</span>
                  {stockAnalysisUrl && (
                    <OpenInNewIcon sx={{ fontSize: 14, opacity: 0.8 }} />
                  )}
                </Box>

                <Box>
                  <Typography
                    variant="h5"
                    sx={{
                      fontWeight: 800,
                      color: "text.primary",
                      fontSize: { xs: "1.15rem", sm: "1.35rem" },
                      lineHeight: 1.25,
                    }}
                  >
                    {selectedData.name}
                  </Typography>
                  <Typography
                    variant="caption"
                    sx={{ color: "text.secondary", fontWeight: 600 }}
                  >
                    Showing all {selectedData.uniqueFundsCount} institutional
                    holders (buyers, sellers, and unchanged positions)
                  </Typography>
                </Box>
              </Stack>

              <Chip
                label={`${selectedData.uniqueFundsCount} / ${investors.length} Tracked 13F Filers Holding`}
                size="small"
                sx={{
                  fontWeight: 800,
                  fontSize: "0.75rem",
                  height: 28,
                  borderRadius: 2,
                  backgroundColor: "rgba(56, 189, 248, 0.14)",
                  color: "#38bdf8",
                  border: "1px solid rgba(56, 189, 248, 0.35)",
                }}
              />
            </Stack>

            {/* 5 KPI Cards */}
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: {
                  xs: "repeat(2, 1fr)",
                  sm: "repeat(3, 1fr)",
                  md: "repeat(5, 1fr)",
                },
                gap: 1.5,
                mb: 2.25,
              }}
            >
              <Paper
                variant="outlined"
                sx={{
                  p: 1.5,
                  borderRadius: 2.25,
                  backgroundColor: "rgba(0, 0, 0, 0.3)",
                  borderColor: "rgba(255, 255, 255, 0.08)",
                  textAlign: "center",
                }}
              >
                <Typography
                  variant="caption"
                  sx={{
                    color: "text.secondary",
                    fontWeight: 700,
                    display: "block",
                  }}
                >
                  Funds Holding
                </Typography>
                <Typography
                  variant="h6"
                  sx={{
                    fontWeight: 900,
                    color: "text.primary",
                    fontSize: "1.25rem",
                  }}
                >
                  {selectedData.uniqueFundsCount}
                  <span
                    style={{
                      fontSize: "0.78rem",
                      color: "rgba(255,255,255,0.45)",
                      fontWeight: 700,
                    }}
                  >
                    {" "}
                    / {investors.length}
                  </span>
                </Typography>
                <Typography
                  variant="caption"
                  sx={{ color: "text.secondary", fontSize: "0.68rem" }}
                >
                  {selectedData.entries.length === selectedData.uniqueFundsCount
                    ? "Active 13F holders"
                    : `${selectedData.entries.length} reported lines`}
                </Typography>
              </Paper>

              <Paper
                variant="outlined"
                sx={{
                  p: 1.5,
                  borderRadius: 2.25,
                  backgroundColor: "rgba(0, 0, 0, 0.3)",
                  borderColor: "rgba(255, 255, 255, 0.08)",
                  textAlign: "center",
                }}
              >
                <Typography
                  variant="caption"
                  sx={{
                    color: "text.secondary",
                    fontWeight: 700,
                    display: "block",
                  }}
                >
                  Combined 13F Value
                </Typography>
                <Typography
                  variant="h6"
                  sx={{
                    fontWeight: 900,
                    color: "#00DD94",
                    fontSize: "1.25rem",
                  }}
                >
                  {formatDollar(selectedData.totalValue)}
                </Typography>
                <Typography
                  variant="caption"
                  sx={{ color: "text.secondary", fontSize: "0.68rem" }}
                >
                  {formatCompactShares(selectedData.totalShares)} shares
                </Typography>
              </Paper>

              <Paper
                variant="outlined"
                sx={{
                  p: 1.5,
                  borderRadius: 2.25,
                  backgroundColor: "rgba(0, 221, 148, 0.07)",
                  borderColor: "rgba(0, 221, 148, 0.25)",
                  textAlign: "center",
                }}
              >
                <Typography
                  variant="caption"
                  sx={{
                    color: "#00DD94",
                    fontWeight: 700,
                    display: "block",
                  }}
                >
                  Buying / Adding
                </Typography>
                <Typography
                  variant="h6"
                  sx={{
                    fontWeight: 900,
                    color: "#00DD94",
                    fontSize: "1.25rem",
                  }}
                >
                  {selectedData.buyingCount}
                </Typography>
                <Typography
                  variant="caption"
                  sx={{ color: "text.secondary", fontSize: "0.68rem" }}
                >
                  {selectedData.newCount} new • {selectedData.increasedCount}{" "}
                  added
                </Typography>
              </Paper>

              <Paper
                variant="outlined"
                sx={{
                  p: 1.5,
                  borderRadius: 2.25,
                  backgroundColor: "rgba(245, 158, 11, 0.07)",
                  borderColor: "rgba(245, 158, 11, 0.25)",
                  textAlign: "center",
                }}
              >
                <Typography
                  variant="caption"
                  sx={{
                    color: "#fbbf24",
                    fontWeight: 700,
                    display: "block",
                  }}
                >
                  Selling / Trimming
                </Typography>
                <Typography
                  variant="h6"
                  sx={{
                    fontWeight: 900,
                    color: "#fbbf24",
                    fontSize: "1.25rem",
                  }}
                >
                  {selectedData.sellingCount}
                </Typography>
                <Typography
                  variant="caption"
                  sx={{ color: "text.secondary", fontSize: "0.68rem" }}
                >
                  Trimmed but still holding
                </Typography>
              </Paper>

              <Paper
                variant="outlined"
                sx={{
                  p: 1.5,
                  borderRadius: 2.25,
                  backgroundColor: "rgba(0, 0, 0, 0.3)",
                  borderColor: "rgba(255, 255, 255, 0.08)",
                  textAlign: "center",
                  gridColumn: { xs: "span 2", sm: "span 1" },
                }}
              >
                <Typography
                  variant="caption"
                  sx={{
                    color: "text.secondary",
                    fontWeight: 700,
                    display: "block",
                  }}
                >
                  Held Unchanged
                </Typography>
                <Typography
                  variant="h6"
                  sx={{
                    fontWeight: 900,
                    color: "text.primary",
                    fontSize: "1.25rem",
                  }}
                >
                  {selectedData.unmodifiedCount}
                </Typography>
                <Typography
                  variant="caption"
                  sx={{ color: "text.secondary", fontSize: "0.68rem" }}
                >
                  Unmodified share count
                </Typography>
              </Paper>
            </Box>

            {/* Activity Distribution Segmented Bar */}
            <Box
              sx={{
                p: 1.5,
                borderRadius: 2,
                backgroundColor: "rgba(0, 0, 0, 0.26)",
                border: "1px solid rgba(255, 255, 255, 0.06)",
              }}
            >
              <Stack
                direction={{ xs: "column", sm: "row" }}
                justifyContent="space-between"
                alignItems={{ xs: "flex-start", sm: "center" }}
                spacing={0.5}
                sx={{ mb: 0.85 }}
              >
                <Typography
                  variant="caption"
                  sx={{ fontWeight: 700, color: "text.secondary" }}
                >
                  Holder Quarterly Activity Breakdown (All Holders Included)
                </Typography>
                <Stack direction="row" spacing={1.5} flexWrap="wrap" useFlexGap>
                  <Typography
                    variant="caption"
                    sx={{ fontWeight: 800, color: "#00DD94" }}
                  >
                    ● Buying {buyingPct}% ({selectedData.buyingCount})
                  </Typography>
                  <Typography
                    variant="caption"
                    sx={{ fontWeight: 800, color: "#fbbf24" }}
                  >
                    ● Selling {sellingPct}% ({selectedData.sellingCount})
                  </Typography>
                  <Typography
                    variant="caption"
                    sx={{ fontWeight: 700, color: "text.secondary" }}
                  >
                    ● Unchanged {unchangedPct}% ({selectedData.unmodifiedCount})
                  </Typography>
                </Stack>
              </Stack>
              <Box
                sx={{
                  width: "100%",
                  height: 8,
                  borderRadius: 4,
                  backgroundColor: "rgba(255, 255, 255, 0.08)",
                  overflow: "hidden",
                  display: "flex",
                }}
              >
                {buyingPct > 0 && (
                  <Box
                    sx={{
                      width: `${buyingPct}%`,
                      height: "100%",
                      backgroundColor: "#00DD94",
                    }}
                  />
                )}
                {unchangedPct > 0 && (
                  <Box
                    sx={{
                      width: `${unchangedPct}%`,
                      height: "100%",
                      backgroundColor: "rgba(148, 163, 184, 0.55)",
                    }}
                  />
                )}
                {sellingPct > 0 && (
                  <Box
                    sx={{
                      width: `${sellingPct}%`,
                      height: "100%",
                      backgroundColor: "#f59e0b",
                    }}
                  />
                )}
              </Box>
            </Box>
          </Paper>

          {/* Filter Toolbar: Activity Filter Chips + Manager Filter */}
          <Stack
            direction={{ xs: "column", md: "row" }}
            spacing={1.5}
            alignItems={{ xs: "stretch", md: "center" }}
            justifyContent="space-between"
            sx={{ mb: 2 }}
          >
            <Stack
              direction="row"
              alignItems="center"
              flexWrap="wrap"
              gap={0.75}
            >
              {(
                [
                  {
                    id: "all",
                    label: `All Holders (${selectedData.entries.length})`,
                  },
                  {
                    id: "buying",
                    label: `Buying / Adding (${selectedData.buyingCount})`,
                  },
                  ...(selectedData.newCount > 0
                    ? [
                        {
                          id: "new" as ActivityFilter,
                          label: `New Stakes (${selectedData.newCount})`,
                        },
                      ]
                    : []),
                  {
                    id: "selling",
                    label: `Selling / Trimming (${selectedData.sellingCount})`,
                  },
                  {
                    id: "unmodified",
                    label: `Unchanged (${selectedData.unmodifiedCount})`,
                  },
                ] as { id: ActivityFilter; label: string }[]
              ).map((chip) => {
                const isSelected = activityFilter === chip.id;
                let activeBg = "#00DD94";
                let activeText = "#050D0A";
                if (chip.id === "selling" && isSelected) {
                  activeBg = "#f59e0b";
                  activeText = "#050D0A";
                } else if (chip.id === "unmodified" && isSelected) {
                  activeBg = "#94a3b8";
                  activeText = "#050D0A";
                }
                return (
                  <Chip
                    key={chip.id}
                    label={chip.label}
                    size="small"
                    clickable
                    onClick={() => setActivityFilter(chip.id)}
                    sx={{
                      height: 28,
                      fontWeight: isSelected ? 800 : 600,
                      fontSize: "0.74rem",
                      borderRadius: 2,
                      backgroundColor: isSelected
                        ? activeBg
                        : "rgba(30, 41, 59, 0.45)",
                      color: isSelected ? activeText : "text.primary",
                      border: isSelected
                        ? `1px solid ${activeBg}`
                        : "1px solid rgba(255, 255, 255, 0.12)",
                      "&:hover": {
                        borderColor: "rgba(0, 221, 148, 0.5)",
                      },
                    }}
                  />
                );
              })}
            </Stack>

            <Stack direction="row" alignItems="center" spacing={1.25}>
              <TextField
                size="small"
                placeholder="Filter by firm or manager..."
                value={holderFilterQuery}
                onChange={(e) => setHolderFilterQuery(e.target.value)}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchIcon
                        sx={{ color: "text.secondary", fontSize: 17 }}
                      />
                    </InputAdornment>
                  ),
                  endAdornment: holderFilterQuery ? (
                    <InputAdornment position="end">
                      <IconButton
                        size="small"
                        onClick={() => setHolderFilterQuery("")}
                        sx={{ color: "text.secondary" }}
                      >
                        <ClearIcon sx={{ fontSize: 15 }} />
                      </IconButton>
                    </InputAdornment>
                  ) : null,
                  sx: {
                    height: 36,
                    borderRadius: 2,
                    fontSize: "0.82rem",
                    backgroundColor: "rgba(15, 23, 42, 0.6)",
                    "& fieldset": {
                      borderColor: "rgba(255, 255, 255, 0.14)",
                    },
                    "&:hover fieldset": {
                      borderColor: "rgba(0, 221, 148, 0.45)",
                    },
                    "&.Mui-focused fieldset": {
                      borderColor: "#00DD94",
                    },
                  },
                }}
                sx={{ minWidth: { xs: "100%", sm: 230 } }}
              />
              <Typography
                variant="caption"
                sx={{
                  color: "text.secondary",
                  fontWeight: 700,
                  fontSize: "0.75rem",
                  whiteSpace: "nowrap",
                  display: { xs: "none", sm: "block" },
                }}
              >
                {filteredEntries.length} of {selectedData.entries.length}
              </Typography>
            </Stack>
          </Stack>

          {/* Holders Table */}
          {filteredEntries.length === 0 ? (
            <Paper
              variant="outlined"
              sx={{
                py: 6,
                px: 2,
                textAlign: "center",
                borderRadius: 3,
                backgroundColor: "rgba(15, 23, 42, 0.45)",
                borderColor: "rgba(255, 255, 255, 0.08)",
              }}
            >
              <Typography
                variant="subtitle1"
                sx={{ fontWeight: 700, color: "text.secondary", mb: 1 }}
              >
                No holders match the active filter
              </Typography>
              <Button
                variant="outlined"
                size="small"
                onClick={() => {
                  setActivityFilter("all");
                  setHolderFilterQuery("");
                }}
                sx={{
                  textTransform: "none",
                  fontWeight: 700,
                  borderColor: "rgba(0, 221, 148, 0.45)",
                  color: "#00DD94",
                }}
              >
                Show All {selectedData.entries.length} Holders
              </Button>
            </Paper>
          ) : (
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
                  py: 1.4,
                  px: { xs: 1.5, sm: 2 },
                },
              }}
            >
              <Table
                sx={{ minWidth: 920 }}
                aria-label={`${selectedData.ticker} institutional holders table`}
              >
                <TableHead sx={{ backgroundColor: "rgba(0, 0, 0, 0.35)" }}>
                  <TableRow>
                    <TableCell>
                      <TableSortLabel
                        active={sortField === "firm"}
                        direction={sortField === "firm" ? sortOrder : "asc"}
                        onClick={() => handleSort("firm")}
                        sx={sortLabelSx}
                      >
                        Institutional Manager & Firm
                      </TableSortLabel>
                    </TableCell>
                    <TableCell
                      sx={{
                        fontWeight: 800,
                        color: "text.secondary",
                        fontSize: "0.75rem",
                      }}
                    >
                      Archetype
                    </TableCell>
                    <TableCell align="center">
                      <TableSortLabel
                        active={sortField === "rankInFund"}
                        direction={
                          sortField === "rankInFund" ? sortOrder : "asc"
                        }
                        onClick={() => handleSort("rankInFund")}
                        sx={sortLabelSx}
                      >
                        Fund Rank
                      </TableSortLabel>
                    </TableCell>
                    <TableCell align="right">
                      <TableSortLabel
                        active={sortField === "value"}
                        direction={sortField === "value" ? sortOrder : "desc"}
                        onClick={() => handleSort("value")}
                        sx={{
                          ...sortLabelSx,
                          "& .MuiTableSortLabel-icon": { order: 0 },
                        }}
                      >
                        Position Value
                      </TableSortLabel>
                    </TableCell>
                    <TableCell align="right">
                      <TableSortLabel
                        active={sortField === "shares"}
                        direction={sortField === "shares" ? sortOrder : "desc"}
                        onClick={() => handleSort("shares")}
                        sx={{
                          ...sortLabelSx,
                          "& .MuiTableSortLabel-icon": { order: 0 },
                        }}
                      >
                        Shares Held
                      </TableSortLabel>
                    </TableCell>
                    <TableCell align="right" sx={{ minWidth: 130 }}>
                      <TableSortLabel
                        active={sortField === "weight"}
                        direction={sortField === "weight" ? sortOrder : "desc"}
                        onClick={() => handleSort("weight")}
                        sx={{
                          ...sortLabelSx,
                          "& .MuiTableSortLabel-icon": { order: 0 },
                        }}
                      >
                        % of Fund
                      </TableSortLabel>
                    </TableCell>
                    <TableCell align="right">
                      <TableSortLabel
                        active={sortField === "change"}
                        direction={sortField === "change" ? sortOrder : "desc"}
                        onClick={() => handleSort("change")}
                        sx={{
                          ...sortLabelSx,
                          "& .MuiTableSortLabel-icon": { order: 0 },
                        }}
                      >
                        Quarterly Action
                      </TableSortLabel>
                    </TableCell>
                    <TableCell
                      align="center"
                      sx={{
                        fontWeight: 800,
                        color: "text.secondary",
                        fontSize: "0.75rem",
                        width: 48,
                      }}
                    >
                      Fund
                    </TableCell>
                  </TableRow>
                </TableHead>

                <TableBody>
                  {filteredEntries.map((entry) => {
                    const { investor, holding, rankInFund } = entry;
                    const catColor = CATEGORY_CHIP_COLORS[
                      investor.category
                    ] || {
                      bg: "rgba(255, 255, 255, 0.08)",
                      text: "text.secondary",
                      border: "rgba(255, 255, 255, 0.12)",
                    };
                    const relativeBarPct =
                      maxWeightInSelection > 0
                        ? (holding.portfolioWeight / maxWeightInSelection) * 100
                        : 0;

                    return (
                      <TableRow
                        key={entry.key}
                        hover
                        onClick={() => onSelectInvestor(investor)}
                        sx={{
                          cursor: "pointer",
                          "&:last-child td, &:last-child th": { border: 0 },
                          transition: "background-color 0.15s ease",
                          "&:hover": {
                            backgroundColor: "rgba(0, 221, 148, 0.05)",
                          },
                        }}
                      >
                        {/* Firm & Manager */}
                        <TableCell component="th" scope="row">
                          <Stack
                            direction="row"
                            alignItems="center"
                            spacing={1.5}
                          >
                            <Avatar
                              sx={{
                                width: 34,
                                height: 34,
                                backgroundColor: "rgba(0, 221, 148, 0.12)",
                                border: "1px solid rgba(0, 221, 148, 0.3)",
                                color: "#00DD94",
                                fontWeight: 800,
                                fontSize: "0.76rem",
                              }}
                            >
                              {investor.avatarInitials ||
                                investor.name.slice(0, 2).toUpperCase()}
                            </Avatar>
                            <Box>
                              <Typography
                                variant="body2"
                                sx={{
                                  fontWeight: 700,
                                  color: "text.primary",
                                  fontSize: "0.86rem",
                                  lineHeight: 1.3,
                                }}
                              >
                                {investor.name}
                              </Typography>
                              <Typography
                                variant="caption"
                                sx={{
                                  color: "text.secondary",
                                  fontSize: "0.72rem",
                                }}
                              >
                                {investor.manager} • {investor.reportPeriod}
                              </Typography>
                            </Box>
                          </Stack>
                        </TableCell>

                        {/* Archetype */}
                        <TableCell>
                          <Chip
                            label={formatCategoryLabel(investor.category)}
                            size="small"
                            sx={{
                              height: 22,
                              fontSize: "0.68rem",
                              fontWeight: 700,
                              borderRadius: 1.5,
                              backgroundColor: catColor.bg,
                              color: catColor.text,
                              border: `1px solid ${catColor.border}`,
                            }}
                          />
                        </TableCell>

                        {/* Rank in Fund */}
                        <TableCell align="center">
                          {renderRankBadge(rankInFund)}
                        </TableCell>

                        {/* Position Value */}
                        <TableCell align="right">
                          <Typography
                            variant="body2"
                            sx={{
                              fontWeight: 800,
                              color: "#00DD94",
                              fontSize: "0.9rem",
                            }}
                          >
                            {formatDollar(holding.value)}
                          </Typography>
                        </TableCell>

                        {/* Shares Held */}
                        <TableCell align="right">
                          <Typography
                            variant="body2"
                            sx={{
                              fontWeight: 700,
                              color: "text.primary",
                              fontSize: "0.82rem",
                            }}
                          >
                            {holding.shares.toLocaleString()}
                          </Typography>
                        </TableCell>

                        {/* Portfolio Weight */}
                        <TableCell align="right">
                          <Typography
                            variant="body2"
                            sx={{
                              fontWeight: 800,
                              color: "text.primary",
                              fontSize: "0.84rem",
                            }}
                          >
                            {holding.portfolioWeight}%
                          </Typography>
                          <Box
                            sx={{
                              width: "100%",
                              maxWidth: 88,
                              ml: "auto",
                              mt: 0.4,
                              height: 4,
                              borderRadius: 2,
                              backgroundColor: "rgba(255, 255, 255, 0.08)",
                              overflow: "hidden",
                            }}
                          >
                            <Box
                              sx={{
                                width: `${Math.min(100, Math.max(4, relativeBarPct))}%`,
                                height: "100%",
                                borderRadius: 2,
                                backgroundColor: "#00DD94",
                              }}
                            />
                          </Box>
                        </TableCell>

                        {/* Quarterly Action */}
                        <TableCell align="right">
                          {renderActionBadge(
                            holding.changeStatus,
                            holding.changePct,
                          )}
                        </TableCell>

                        {/* Arrow */}
                        <TableCell align="center">
                          <Tooltip title={`Open ${investor.name} 13F portfolio`}>
                            <ArrowForwardIcon
                              sx={{
                                fontSize: 16,
                                color: "text.secondary",
                                opacity: 0.65,
                              }}
                            />
                          </Tooltip>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </TableContainer>
          )}
        </Box>
      ) : inputValue.trim() ? (
        /* ================= Partial Matches or Not Found ================= */
        partialMatches.length > 0 ? (
          <Box>
            <Typography
              variant="subtitle2"
              sx={{
                color: "text.secondary",
                fontWeight: 700,
                mb: 1.5,
                fontSize: "0.82rem",
              }}
            >
              Matching Symbols for &quot;{inputValue.trim()}&quot; — click a
              symbol to view all institutional holders:
            </Typography>
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: {
                  xs: "1fr",
                  sm: "repeat(2, 1fr)",
                  md: "repeat(4, 1fr)",
                },
                gap: 1.5,
              }}
            >
              {partialMatches.map((sym) => (
                <Paper
                  key={sym.ticker}
                  variant="outlined"
                  onClick={() => handleSelectSymbol(sym.ticker)}
                  sx={{
                    p: 2,
                    borderRadius: 2.5,
                    cursor: "pointer",
                    backgroundColor: "rgba(15, 23, 42, 0.55)",
                    borderColor: "rgba(255, 255, 255, 0.08)",
                    transition: "all 0.15s ease",
                    "&:hover": {
                      borderColor: "#00DD94",
                      backgroundColor: "rgba(0, 221, 148, 0.06)",
                      transform: "translateY(-1px)",
                    },
                  }}
                >
                  <Stack
                    direction="row"
                    justifyContent="space-between"
                    alignItems="center"
                    sx={{ mb: 0.75 }}
                  >
                    <Chip
                      label={sym.ticker}
                      size="small"
                      sx={{
                        fontWeight: 800,
                        fontSize: "0.78rem",
                        backgroundColor: "rgba(0, 221, 148, 0.14)",
                        color: "#00DD94",
                        border: "1px solid rgba(0, 221, 148, 0.35)",
                      }}
                    />
                    <Typography
                      variant="caption"
                      sx={{ fontWeight: 800, color: "#00DD94" }}
                    >
                      {formatDollar(sym.totalValue)}
                    </Typography>
                  </Stack>
                  <Typography
                    variant="body2"
                    noWrap
                    sx={{ fontWeight: 700, color: "text.primary", mb: 1 }}
                  >
                    {sym.name}
                  </Typography>
                  <Stack
                    direction="row"
                    justifyContent="space-between"
                    alignItems="center"
                  >
                    <Typography
                      variant="caption"
                      sx={{ fontWeight: 700, color: "text.secondary" }}
                    >
                      {sym.uniqueFundsCount}{" "}
                      {sym.uniqueFundsCount === 1 ? "fund" : "funds"} holding
                    </Typography>
                    <Typography
                      variant="caption"
                      sx={{ fontSize: "0.7rem", color: "text.secondary" }}
                    >
                      <span style={{ color: "#00DD94", fontWeight: 700 }}>
                        {sym.buyingCount} buy
                      </span>{" "}
                      •{" "}
                      <span style={{ color: "#fbbf24", fontWeight: 700 }}>
                        {sym.sellingCount} sell
                      </span>
                    </Typography>
                  </Stack>
                </Paper>
              ))}
            </Box>
          </Box>
        ) : (
          <Paper
            variant="outlined"
            sx={{
              py: 7,
              px: 3,
              textAlign: "center",
              borderRadius: 3,
              backgroundColor: "rgba(15, 23, 42, 0.45)",
              borderColor: "rgba(255, 255, 255, 0.08)",
            }}
          >
            <ManageSearchIcon
              sx={{ fontSize: 44, color: "text.secondary", mb: 1.5 }}
            />
            <Typography
              variant="h6"
              sx={{ fontWeight: 800, color: "text.primary", mb: 0.75 }}
            >
              No institutional holdings found for &quot;
              {inputValue.trim().toUpperCase()}&quot;
            </Typography>
            <Typography
              variant="body2"
              sx={{
                color: "text.secondary",
                maxWidth: 560,
                mx: "auto",
                mb: 2.5,
              }}
            >
              This symbol does not appear in the Top 50 pure-equity 13F holdings
              of our {investors.length} tracked institutional managers. Try
              another ticker or pick one of the most widely held stocks above.
            </Typography>
            <Button
              variant="outlined"
              size="small"
              onClick={handleClearSymbol}
              sx={{
                textTransform: "none",
                fontWeight: 700,
                borderColor: "rgba(0, 221, 148, 0.45)",
                color: "#00DD94",
              }}
            >
              Browse Most Widely Held Symbols
            </Button>
          </Paper>
        )
      ) : (
        /* ================= Discovery Grid (Default Before Searching) ================= */
        <Box>
          <Stack
            direction="row"
            alignItems="center"
            justifyContent="space-between"
            sx={{ mb: 1.75 }}
          >
            <Typography
              variant="subtitle1"
              sx={{ fontWeight: 800, color: "text.primary" }}
            >
              Most Widely Held Symbols Across {investors.length} 13F Filers
            </Typography>
            <Typography
              variant="caption"
              sx={{ color: "text.secondary", fontWeight: 600 }}
            >
              Click any symbol to inspect all buyers, sellers &amp; holders
            </Typography>
          </Stack>

          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "1fr",
                sm: "repeat(2, 1fr)",
                md: "repeat(4, 1fr)",
              },
              gap: 1.5,
            }}
          >
            {sortedSymbols.slice(0, 16).map((sym) => (
              <Paper
                key={sym.ticker}
                variant="outlined"
                onClick={() => handleSelectSymbol(sym.ticker)}
                sx={{
                  p: 2,
                  borderRadius: 2.75,
                  cursor: "pointer",
                  backgroundColor: "rgba(15, 23, 42, 0.58)",
                  borderColor: "rgba(255, 255, 255, 0.08)",
                  transition: "all 0.16s ease",
                  "&:hover": {
                    borderColor: "#00DD94",
                    backgroundColor: "rgba(0, 221, 148, 0.06)",
                    transform: "translateY(-1px)",
                  },
                }}
              >
                <Stack
                  direction="row"
                  justifyContent="space-between"
                  alignItems="center"
                  sx={{ mb: 0.85 }}
                >
                  <Chip
                    label={sym.ticker}
                    size="small"
                    sx={{
                      fontWeight: 800,
                      fontSize: "0.8rem",
                      backgroundColor: "rgba(0, 221, 148, 0.14)",
                      color: "#00DD94",
                      border: "1px solid rgba(0, 221, 148, 0.35)",
                    }}
                  />
                  <Typography
                    variant="body2"
                    sx={{
                      fontWeight: 800,
                      color: "#00DD94",
                      fontSize: "0.85rem",
                    }}
                  >
                    {formatDollar(sym.totalValue)}
                  </Typography>
                </Stack>

                <Typography
                  variant="body2"
                  noWrap
                  sx={{
                    fontWeight: 700,
                    color: "text.primary",
                    fontSize: "0.84rem",
                    mb: 1.1,
                  }}
                >
                  {sym.name}
                </Typography>

                <Stack
                  direction="row"
                  justifyContent="space-between"
                  alignItems="center"
                >
                  <Typography
                    variant="caption"
                    sx={{
                      fontWeight: 800,
                      color: "text.primary",
                      fontSize: "0.74rem",
                    }}
                  >
                    {sym.uniqueFundsCount}{" "}
                    <span
                      style={{
                        color: "rgba(255, 255, 255, 0.5)",
                        fontWeight: 600,
                      }}
                    >
                      / {investors.length} funds
                    </span>
                  </Typography>

                  <Stack direction="row" spacing={0.75} alignItems="center">
                    <Typography
                      variant="caption"
                      sx={{
                        color: "#00DD94",
                        fontWeight: 700,
                        fontSize: "0.7rem",
                      }}
                    >
                      {sym.buyingCount} buy
                    </Typography>
                    <Typography
                      variant="caption"
                      sx={{ color: "text.secondary", fontSize: "0.68rem" }}
                    >
                      •
                    </Typography>
                    <Typography
                      variant="caption"
                      sx={{
                        color: "#fbbf24",
                        fontWeight: 700,
                        fontSize: "0.7rem",
                      }}
                    >
                      {sym.sellingCount} sell
                    </Typography>
                  </Stack>
                </Stack>
              </Paper>
            ))}
          </Box>
        </Box>
      )}
    </Box>
  );
};
