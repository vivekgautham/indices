import ClearIcon from "@mui/icons-material/Clear";
import GavelOutlinedIcon from "@mui/icons-material/GavelOutlined";
import GroupsOutlinedIcon from "@mui/icons-material/GroupsOutlined";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";
import PictureAsPdfOutlinedIcon from "@mui/icons-material/PictureAsPdfOutlined";
import ReceiptLongOutlinedIcon from "@mui/icons-material/ReceiptLongOutlined";
import ReplayIcon from "@mui/icons-material/Replay";
import SearchIcon from "@mui/icons-material/Search";
import TrendingDownIcon from "@mui/icons-material/TrendingDown";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import WhatshotOutlinedIcon from "@mui/icons-material/WhatshotOutlined";
import {
  Box,
  Button,
  Chip,
  Container,
  FormControl,
  IconButton,
  InputBase,
  MenuItem,
  Paper,
  Select,
  Stack,
  Tab,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Tabs,
  Tooltip,
  Typography,
} from "@mui/material";
import React, { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import {
  buildMemberSummaries,
  buildTickerSummaries,
  formatEstVolume,
  isPurchaseTrade,
  isSaleTrade,
  useStockActData,
} from "../api/stockActApi";
import { SiteFooter } from "../components/layout/SiteFooter";
import {
  getPartyColor,
  MemberTradesDrawer,
} from "../components/stockact/MemberTradesDrawer";
import { usePageSeo } from "../hooks/usePageSeo";
import type { StockActMemberSummary } from "../types/stockAct";

type ActiveSubTab = "filings" | "tickers" | "members" | "scanned";
type TxFilter = "all" | "buy" | "sell";
type PartyFilter = "all" | "D" | "R";
type AssetFilter =
  | "all"
  | "Stock"
  | "ETF"
  | "Option"
  | "Treasury / Govt"
  | "Bond"
  | "Other";
type MinAmountFilter = "all" | "50000" | "100000" | "250000";
type SortOption = "filingDate" | "transactionDate" | "amount" | "delay";

const MONO_FONT =
  'ui-monospace, "JetBrains Mono", "Roboto Mono", "SF Mono", Menlo, Consolas, monospace';

const PAGE_SIZE = 40;

export const StockActPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { data: dataset } = useStockActData();

  const initialSubTab = (searchParams.get("view") || "filings") as ActiveSubTab;
  const activeSubTab: ActiveSubTab =
    initialSubTab === "tickers" ||
    initialSubTab === "members" ||
    initialSubTab === "scanned"
      ? initialSubTab
      : "filings";

  const [searchTerm, setSearchTerm] = useState(
    () => searchParams.get("q") || "",
  );
  const [txFilter, setTxFilter] = useState<TxFilter>("all");
  const [partyFilter, setPartyFilter] = useState<PartyFilter>("all");
  const [assetFilter, setAssetFilter] = useState<AssetFilter>("all");
  const [minAmount, setMinAmount] = useState<MinAmountFilter>("all");
  const [sortBy, setSortBy] = useState<SortOption>("filingDate");
  const [visibleCount, setVisibleCount] = useState<number>(PAGE_SIZE);
  const [visibleTickersCount, setVisibleTickersCount] = useState<number>(80);
  const [selectedMemberName, setSelectedMemberName] = useState<string | null>(
    null,
  );

  usePageSeo({
    title:
      "Congressional Stock Trades (STOCK act PTR Disclosures) | MarketIndices",
    description:
      "Track official U.S. House of Representatives STOCK act Periodic Transaction Reports (PTRs): latest congressional stock purchases and sales, most active tickers, member disclosures, and direct PDF filings.",
    canonicalPath: "/stock-act/",
  });

  const handleSubTabChange = (nextTab: ActiveSubTab) => {
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        if (nextTab === "filings") next.delete("view");
        else next.set("view", nextTab);
        return next;
      },
      { replace: true },
    );
  };

  const trades = useMemo(() => dataset?.trades || [], [dataset]);
  const scannedFilings = useMemo(
    () => dataset?.scannedFilings || [],
    [dataset],
  );

  // Global KPI summary metrics
  const kpis = useMemo(() => {
    let buys = 0;
    let sells = 0;
    let buyVol = 0;
    let sellVol = 0;
    let delaySum = 0;
    let dCount = 0;
    let rCount = 0;
    const dMembers = new Set<string>();
    const rMembers = new Set<string>();

    for (const t of trades) {
      if (isPurchaseTrade(t.transactionType)) {
        buys++;
        buyVol += t.amountMid || 0;
      } else if (isSaleTrade(t.transactionType)) {
        sells++;
        sellVol += t.amountMid || 0;
      }
      delaySum += t.reportingDelayDays || 0;
      if (t.party === "D") {
        dCount++;
        dMembers.add(t.memberName);
      } else if (t.party === "R") {
        rCount++;
        rMembers.add(t.memberName);
      }
    }

    const totalVol = buyVol + sellVol;
    const buyPct = totalVol > 0 ? Math.round((buyVol / totalVol) * 100) : 50;
    const avgDelay =
      trades.length > 0 ? Math.round(delaySum / trades.length) : 0;

    return {
      totalTrades: trades.length,
      buys,
      sells,
      buyVol,
      sellVol,
      totalVol,
      buyPct,
      avgDelay,
      dCount,
      rCount,
      dMembersCount: dMembers.size,
      rMembersCount: rMembers.size,
    };
  }, [trades]);

  // Aggregated Ticker & Member summaries
  const tickerSummaries = useMemo(() => buildTickerSummaries(trades), [trades]);
  const memberSummaries = useMemo(() => buildMemberSummaries(trades), [trades]);

  const memberByName = useMemo(() => {
    const map = new Map<string, StockActMemberSummary>();
    for (const m of memberSummaries) {
      map.set(m.memberName, m);
    }
    return map;
  }, [memberSummaries]);

  const selectedMember = selectedMemberName
    ? memberByName.get(selectedMemberName) || null
    : null;

  // Filtered & sorted trades for Filings Feed
  const filteredTrades = useMemo(() => {
    let list = trades;

    if (txFilter === "buy") {
      list = list.filter((t) => isPurchaseTrade(t.transactionType));
    } else if (txFilter === "sell") {
      list = list.filter((t) => isSaleTrade(t.transactionType));
    }

    if (partyFilter !== "all") {
      list = list.filter((t) => t.party === partyFilter);
    }

    if (assetFilter !== "all") {
      if (assetFilter === "Bond") {
        list = list.filter(
          (t) =>
            t.assetType === "Corporate Bond" ||
            t.assetType === "Bond" ||
            t.assetType === "Treasury / Govt",
        );
      } else if (assetFilter === "Other") {
        list = list.filter(
          (t) =>
            ![
              "Stock",
              "ETF",
              "Option",
              "Treasury / Govt",
              "Corporate Bond",
              "Bond",
            ].includes(t.assetType),
        );
      } else {
        list = list.filter((t) => t.assetType === assetFilter);
      }
    }

    if (minAmount !== "all") {
      const floor = Number(minAmount);
      list = list.filter((t) => t.amountMin >= floor);
    }

    const q = searchTerm.trim().toLowerCase();
    if (q) {
      const tokens = q.split(/\s+/).filter(Boolean);
      list = list.filter((t) => {
        const hay = [
          t.memberName,
          t.ticker,
          t.assetName,
          t.district,
          t.state,
          t.assetType,
          t.docId,
          t.party === "D"
            ? "democrat"
            : t.party === "R"
              ? "republican"
              : t.party === "I"
                ? "independent"
                : "",
        ]
          .join(" ")
          .toLowerCase();
        return tokens.every((tok) => hay.includes(tok));
      });
    }

    return [...list].sort((a, b) => {
      if (sortBy === "transactionDate") {
        return (
          b.transactionDate.localeCompare(a.transactionDate) ||
          b.filingDate.localeCompare(a.filingDate)
        );
      }
      if (sortBy === "amount") {
        return (
          b.amountMid - a.amountMid || b.filingDate.localeCompare(a.filingDate)
        );
      }
      if (sortBy === "delay") {
        return (
          b.reportingDelayDays - a.reportingDelayDays ||
          b.filingDate.localeCompare(a.filingDate)
        );
      }
      return (
        b.filingDate.localeCompare(a.filingDate) ||
        b.transactionDate.localeCompare(a.transactionDate)
      );
    });
  }, [
    trades,
    txFilter,
    partyFilter,
    assetFilter,
    minAmount,
    searchTerm,
    sortBy,
  ]);

  const filteredTickers = useMemo(() => {
    let list = tickerSummaries;
    const q = searchTerm.trim().toLowerCase();
    if (q) {
      list = list.filter(
        (t) =>
          t.ticker.toLowerCase().includes(q) ||
          t.assetName.toLowerCase().includes(q) ||
          t.memberNames.some((m) => m.toLowerCase().includes(q)),
      );
    }
    return list;
  }, [tickerSummaries, searchTerm]);

  const filteredMembers = useMemo(() => {
    let list = memberSummaries;
    if (partyFilter !== "all") {
      list = list.filter((m) => m.party === partyFilter);
    }
    const q = searchTerm.trim().toLowerCase();
    if (q) {
      list = list.filter(
        (m) =>
          m.memberName.toLowerCase().includes(q) ||
          m.district.toLowerCase().includes(q) ||
          m.topTickers.some((tk) => tk.toLowerCase().includes(q)),
      );
    }
    return list;
  }, [memberSummaries, partyFilter, searchTerm]);

  const filteredScannedFilings = useMemo(() => {
    let list = scannedFilings;
    if (partyFilter !== "all") {
      list = list.filter((f) => f.party === partyFilter);
    }
    const q = searchTerm.trim().toLowerCase();
    if (q) {
      const tokens = q.split(/\s+/).filter(Boolean);
      list = list.filter((f) => {
        const hay = [
          f.memberName,
          f.officialName || "",
          f.district,
          f.state,
          f.docId,
          f.party === "D" ? "democrat" : f.party === "R" ? "republican" : "",
        ]
          .join(" ")
          .toLowerCase();
        return tokens.every((tok) => hay.includes(tok));
      });
    }
    return list;
  }, [scannedFilings, partyFilter, searchTerm]);

  const handleJumpToTicker = (ticker: string) => {
    setSearchTerm(ticker);
    setVisibleCount(PAGE_SIZE);
    handleSubTabChange("filings");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleResetFilters = () => {
    setSearchTerm("");
    setTxFilter("all");
    setPartyFilter("all");
    setAssetFilter("all");
    setMinAmount("all");
    setSortBy("filingDate");
    setVisibleCount(PAGE_SIZE);
    setVisibleTickersCount(80);
  };

  const hasActiveFilters =
    searchTerm.trim() !== "" ||
    txFilter !== "all" ||
    partyFilter !== "all" ||
    assetFilter !== "all" ||
    minAmount !== "all";

  const topTicker = tickerSummaries[0];

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        backgroundColor: "background.default",
        color: "text.primary",
      }}
    >
      <Container
        maxWidth="xl"
        sx={{ flex: 1, pt: { xs: 2.5, sm: 3.5 }, pb: 4 }}
      >
        {/* Spotlight Hero Banner */}
        <Paper
          variant="outlined"
          sx={{
            p: { xs: 2.25, sm: 3.25 },
            mb: 3,
            borderRadius: 3.5,
            background:
              "linear-gradient(135deg, rgba(0, 221, 148, 0.1) 0%, rgba(99, 102, 241, 0.08) 50%, rgba(11, 26, 20, 0.9) 100%)",
            backdropFilter: "blur(16px)",
            borderColor: "rgba(0, 221, 148, 0.28)",
            boxShadow: "0 8px 32px -4px rgba(0, 0, 0, 0.4)",
          }}
        >
          <Stack spacing={1.5}>
            <Stack
              direction="row"
              alignItems="center"
              spacing={1.25}
              flexWrap="wrap"
              useFlexGap
            >
              <Chip
                icon={
                  <GavelOutlinedIcon sx={{ fontSize: "1rem !important" }} />
                }
                label="Official STOCK act PTR Disclosures"
                size="small"
                sx={{
                  fontWeight: 800,
                  fontSize: "0.73rem",
                  letterSpacing: "0.04em",
                  textTransform: "uppercase",
                  borderRadius: 1.75,
                  backgroundColor: "rgba(0, 221, 148, 0.2)",
                  color: "#00DD94",
                  border: "1px solid rgba(0, 221, 148, 0.4)",
                }}
              />
              <Chip
                label="Refreshed Daily"
                size="small"
                sx={{
                  height: 22,
                  fontWeight: 700,
                  fontSize: "0.68rem",
                  backgroundColor: "rgba(99, 102, 241, 0.18)",
                  color: "#a5b4fc",
                  border: "1px solid rgba(99, 102, 241, 0.4)",
                }}
              />
              <Typography
                variant="caption"
                sx={{
                  color: "text.secondary",
                  fontWeight: 600,
                  fontSize: "0.78rem",
                }}
              >
                Source:{" "}
                <Box
                  component="a"
                  href="https://disclosures-clerk.house.gov/FinancialDisclosure"
                  target="_blank"
                  rel="noopener noreferrer"
                  sx={{
                    color: "#00DD94",
                    fontWeight: 700,
                    textDecoration: "none",
                    "&:hover": { textDecoration: "underline" },
                  }}
                >
                  disclosures-clerk.house.gov
                </Box>
                {" • Latest Filing: "}
                <strong>{dataset.latestFilingDate}</strong>
                {" • Synced: "}
                {new Date(dataset.updatedAt).toLocaleDateString()}
              </Typography>
            </Stack>

            <Typography
              variant="h4"
              component="h1"
              sx={{
                fontWeight: 800,
                fontSize: { xs: "1.45rem", sm: "1.85rem" },
                letterSpacing: "-0.025em",
                lineHeight: 1.2,
              }}
            >
              Congressional Stock Trades (STOCK act)
            </Typography>

            <Typography
              variant="body2"
              sx={{
                color: "text.secondary",
                maxWidth: 920,
                fontSize: { xs: "0.82rem", sm: "0.9rem" },
                lineHeight: 1.55,
              }}
            >
              Under the <strong>STOCK act of 2012</strong>, U.S. lawmakers must
              publicly disclose covered securities trades over{" "}
              <strong>$1,000</strong> via Periodic Transaction Reports (PTRs)
              within <strong>30–45 days</strong>. Data is sourced directly from
              the{" "}
              <Box
                component="a"
                href="https://disclosures-clerk.house.gov/FinancialDisclosure"
                target="_blank"
                rel="noopener noreferrer"
                sx={{ color: "#00DD94", fontWeight: 700 }}
              >
                Office of the Clerk, U.S. House of Representatives
              </Box>{" "}
              and refreshed daily, with direct source PDF links on every row.
            </Typography>

            {/* 4 KPI Summary Cards */}
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: {
                  xs: "repeat(2, 1fr)",
                  md: "repeat(4, 1fr)",
                },
                gap: 1.5,
                pt: 1,
              }}
            >
              {/* KPI 1: Disclosed Trades */}
              <Paper
                variant="outlined"
                sx={{
                  p: 1.5,
                  borderRadius: 2.5,
                  backgroundColor: "rgba(5, 13, 10, 0.6)",
                  borderColor: "rgba(255, 255, 255, 0.08)",
                }}
              >
                <Typography
                  sx={{
                    fontSize: "0.68rem",
                    fontWeight: 700,
                    color: "text.secondary",
                    textTransform: "uppercase",
                  }}
                >
                  Disclosed Trades
                </Typography>
                <Typography
                  sx={{
                    fontFamily: MONO_FONT,
                    fontWeight: 800,
                    fontSize: "1.3rem",
                    my: 0.2,
                  }}
                >
                  {kpis.totalTrades.toLocaleString("en-US")}
                </Typography>
                <Typography sx={{ fontSize: "0.72rem", fontFamily: MONO_FONT }}>
                  <Box
                    component="span"
                    sx={{ color: "#10b981", fontWeight: 700 }}
                  >
                    {kpis.buys} Buys
                  </Box>
                  {" • "}
                  <Box
                    component="span"
                    sx={{ color: "#ef4444", fontWeight: 700 }}
                  >
                    {kpis.sells} Sells
                  </Box>
                </Typography>
              </Paper>

              {/* KPI 2: Est. Disclosed Volume */}
              <Paper
                variant="outlined"
                sx={{
                  p: 1.5,
                  borderRadius: 2.5,
                  backgroundColor: "rgba(5, 13, 10, 0.6)",
                  borderColor: "rgba(255, 255, 255, 0.08)",
                }}
              >
                <Typography
                  sx={{
                    fontSize: "0.68rem",
                    fontWeight: 700,
                    color: "text.secondary",
                    textTransform: "uppercase",
                  }}
                >
                  Est. Midpoint Volume
                </Typography>
                <Typography
                  sx={{
                    fontFamily: MONO_FONT,
                    fontWeight: 800,
                    fontSize: "1.3rem",
                    color: "#00DD94",
                    my: 0.2,
                  }}
                >
                  {formatEstVolume(kpis.totalVol)}
                </Typography>
                <Box sx={{ mt: 0.4 }}>
                  <Box
                    sx={{
                      height: 5,
                      borderRadius: 3,
                      overflow: "hidden",
                      display: "flex",
                      backgroundColor: "rgba(239, 68, 68, 0.65)",
                    }}
                  >
                    <Box
                      sx={{
                        width: `${kpis.buyPct}%`,
                        backgroundColor: "#10b981",
                      }}
                    />
                  </Box>
                  <Typography
                    sx={{
                      fontSize: "0.66rem",
                      color: "text.secondary",
                      mt: 0.35,
                    }}
                  >
                    {kpis.buyPct}% Buy / {100 - kpis.buyPct}% Sell volume
                  </Typography>
                </Box>
              </Paper>

              {/* KPI 3: Active Filing Members */}
              <Paper
                variant="outlined"
                sx={{
                  p: 1.5,
                  borderRadius: 2.5,
                  backgroundColor: "rgba(5, 13, 10, 0.6)",
                  borderColor: "rgba(255, 255, 255, 0.08)",
                }}
              >
                <Typography
                  sx={{
                    fontSize: "0.68rem",
                    fontWeight: 700,
                    color: "text.secondary",
                    textTransform: "uppercase",
                  }}
                >
                  Active Filing Members
                </Typography>
                <Typography
                  sx={{
                    fontFamily: MONO_FONT,
                    fontWeight: 800,
                    fontSize: "1.3rem",
                    my: 0.2,
                  }}
                >
                  {dataset.uniqueMembersCount}
                </Typography>
                <Typography sx={{ fontSize: "0.72rem", fontFamily: MONO_FONT }}>
                  <Box
                    component="span"
                    sx={{ color: "#60a5fa", fontWeight: 700 }}
                  >
                    {kpis.dMembersCount} D
                  </Box>
                  {" • "}
                  <Box
                    component="span"
                    sx={{ color: "#f87171", fontWeight: 700 }}
                  >
                    {kpis.rMembersCount} R
                  </Box>
                  {" • "}
                  <Box component="span" sx={{ color: "text.secondary" }}>
                    {dataset.filingsCount} PTRs
                  </Box>
                </Typography>
              </Paper>

              {/* KPI 4: Most Traded Ticker & Avg Delay */}
              <Paper
                variant="outlined"
                onClick={() =>
                  topTicker && handleJumpToTicker(topTicker.ticker)
                }
                sx={{
                  p: 1.5,
                  borderRadius: 2.5,
                  cursor: topTicker ? "pointer" : "default",
                  backgroundColor: "rgba(5, 13, 10, 0.6)",
                  borderColor: "rgba(255, 255, 255, 0.08)",
                  transition: "border-color 0.15s ease",
                  "&:hover": topTicker ? { borderColor: "#00DD94" } : {},
                }}
              >
                <Typography
                  sx={{
                    fontSize: "0.68rem",
                    fontWeight: 700,
                    color: "text.secondary",
                    textTransform: "uppercase",
                  }}
                >
                  Most Active Ticker
                </Typography>
                <Typography
                  sx={{
                    fontFamily: MONO_FONT,
                    fontWeight: 800,
                    fontSize: "1.3rem",
                    color: "#FACC15",
                    my: 0.2,
                  }}
                >
                  {topTicker ? topTicker.ticker : "—"}
                </Typography>
                <Typography
                  sx={{ fontSize: "0.72rem", color: "text.secondary" }}
                >
                  {topTicker
                    ? `${topTicker.totalTrades} trades • Avg delay ${kpis.avgDelay}d`
                    : `Avg delay ${kpis.avgDelay}d`}
                </Typography>
              </Paper>
            </Box>
          </Stack>
        </Paper>

        {/* Sub-Tabs Navigation */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 1.5,
            mb: 2.5,
          }}
        >
          <Tabs
            value={activeSubTab}
            onChange={(_, val) => handleSubTabChange(val)}
            variant="scrollable"
            scrollButtons="auto"
            allowScrollButtonsMobile
            sx={{
              minHeight: 40,
              backgroundColor: "rgba(15, 23, 42, 0.45)",
              p: 0.5,
              borderRadius: 3,
              border:
                "1px solid var(--indices-border, rgba(255, 255, 255, 0.08))",
              "& .MuiTabs-flexContainer": {
                gap: { xs: 0.75, sm: 1.25 },
              },
              "& .MuiTabs-indicator": { display: "none" },
              "& .MuiTab-root": {
                minHeight: 32,
                py: 0.6,
                px: { xs: 1.25, sm: 2 },
                fontSize: { xs: "0.75rem", sm: "0.82rem" },
                fontWeight: 700,
                textTransform: "none",
                borderRadius: 2.5,
                color: "text.secondary",
                "&.Mui-selected": {
                  color: "#fff",
                  backgroundColor: "rgba(0, 221, 148, 0.22)",
                  border: "1px solid rgba(0, 221, 148, 0.5)",
                },
              },
            }}
          >
            <Tab
              value="filings"
              icon={<ReceiptLongOutlinedIcon sx={{ fontSize: 16 }} />}
              iconPosition="start"
              label={`Latest Filings (${filteredTrades.length})`}
            />
            <Tab
              value="tickers"
              icon={<WhatshotOutlinedIcon sx={{ fontSize: 16 }} />}
              iconPosition="start"
              label={`Most Active Tickers (${filteredTickers.length})`}
            />
            <Tab
              value="members"
              icon={<GroupsOutlinedIcon sx={{ fontSize: 16 }} />}
              iconPosition="start"
              label={`Active Members (${filteredMembers.length})`}
            />
            <Tab
              value="scanned"
              icon={<PictureAsPdfOutlinedIcon sx={{ fontSize: 16 }} />}
              iconPosition="start"
              label={`Scanned Paper PTRs (${filteredScannedFilings.length})`}
            />
          </Tabs>
        </Box>

        {/* Search & Filter Controls Bar */}
        <Paper
          variant="outlined"
          sx={{
            p: { xs: 1.5, sm: 2 },
            mb: 2.5,
            borderRadius: 3,
            borderColor: "var(--indices-border, rgba(0, 221, 148, 0.16))",
            backgroundColor: "var(--indices-card-bg, rgba(11, 26, 20, 0.72))",
          }}
        >
          <Stack
            direction={{ xs: "column", lg: "row" }}
            spacing={1.5}
            alignItems={{ xs: "stretch", lg: "center" }}
            justifyContent="space-between"
          >
            {/* Search Box */}
            <Paper
              variant="outlined"
              sx={{
                display: "flex",
                alignItems: "center",
                px: 1.5,
                py: 0.4,
                borderRadius: 2.25,
                flex: 1,
                minWidth: { xs: "100%", lg: 260 },
                backgroundColor: "rgba(5, 13, 10, 0.65)",
                borderColor: "rgba(255, 255, 255, 0.12)",
              }}
            >
              <SearchIcon
                sx={{ fontSize: 18, color: "text.secondary", mr: 1 }}
              />
              <InputBase
                fullWidth
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  setVisibleCount(PAGE_SIZE);
                }}
                placeholder="Search ticker (NVDA, MSFT), member name, district (NJ07), or asset..."
                sx={{ fontSize: "0.82rem", color: "text.primary" }}
              />
              {searchTerm && (
                <IconButton
                  size="small"
                  onClick={() => setSearchTerm("")}
                  aria-label="Clear search"
                >
                  <ClearIcon sx={{ fontSize: 16 }} />
                </IconButton>
              )}
            </Paper>

            {/* Filter Selectors */}
            <Stack
              direction="row"
              spacing={1}
              flexWrap="wrap"
              useFlexGap
              alignItems="center"
            >
              {activeSubTab === "filings" && (
                <>
                  <FormControl size="small" sx={{ minWidth: 112 }}>
                    <Select
                      value={txFilter}
                      onChange={(e) => {
                        setTxFilter(e.target.value as TxFilter);
                        setVisibleCount(PAGE_SIZE);
                      }}
                      sx={{ fontSize: "0.76rem", borderRadius: 2 }}
                    >
                      <MenuItem value="all">All Trades</MenuItem>
                      <MenuItem value="buy">Purchases</MenuItem>
                      <MenuItem value="sell">Sales</MenuItem>
                    </Select>
                  </FormControl>

                  <FormControl size="small" sx={{ minWidth: 118 }}>
                    <Select
                      value={assetFilter}
                      onChange={(e) => {
                        setAssetFilter(e.target.value as AssetFilter);
                        setVisibleCount(PAGE_SIZE);
                      }}
                      sx={{ fontSize: "0.76rem", borderRadius: 2 }}
                    >
                      <MenuItem value="all">All Assets</MenuItem>
                      <MenuItem value="Stock">Stocks</MenuItem>
                      <MenuItem value="ETF">ETFs</MenuItem>
                      <MenuItem value="Option">Options</MenuItem>
                      <MenuItem value="Treasury / Govt">Treasuries</MenuItem>
                      <MenuItem value="Bond">Bonds / Fixed Inc</MenuItem>
                      <MenuItem value="Other">Other Assets</MenuItem>
                    </Select>
                  </FormControl>

                  <FormControl size="small" sx={{ minWidth: 115 }}>
                    <Select
                      value={minAmount}
                      onChange={(e) => {
                        setMinAmount(e.target.value as MinAmountFilter);
                        setVisibleCount(PAGE_SIZE);
                      }}
                      sx={{ fontSize: "0.76rem", borderRadius: 2 }}
                    >
                      <MenuItem value="all">Any Size</MenuItem>
                      <MenuItem value="50000">$50K+</MenuItem>
                      <MenuItem value="100000">$100K+</MenuItem>
                      <MenuItem value="250000">$250K+</MenuItem>
                    </Select>
                  </FormControl>

                  <FormControl size="small" sx={{ minWidth: 135 }}>
                    <Select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value as SortOption)}
                      sx={{ fontSize: "0.76rem", borderRadius: 2 }}
                    >
                      <MenuItem value="filingDate">Sort: Newest Filed</MenuItem>
                      <MenuItem value="transactionDate">
                        Sort: Trade Date
                      </MenuItem>
                      <MenuItem value="amount">Sort: Largest Size</MenuItem>
                      <MenuItem value="delay">Sort: Longest Delay</MenuItem>
                    </Select>
                  </FormControl>
                </>
              )}

              {activeSubTab !== "tickers" && (
                <FormControl size="small" sx={{ minWidth: 115 }}>
                  <Select
                    value={partyFilter}
                    onChange={(e) => {
                      setPartyFilter(e.target.value as PartyFilter);
                      setVisibleCount(PAGE_SIZE);
                    }}
                    sx={{ fontSize: "0.76rem", borderRadius: 2 }}
                  >
                    <MenuItem value="all">All Parties</MenuItem>
                    <MenuItem value="D">Democrat (D)</MenuItem>
                    <MenuItem value="R">Republican (R)</MenuItem>
                  </Select>
                </FormControl>
              )}

              {hasActiveFilters && (
                <Button
                  size="small"
                  variant="outlined"
                  startIcon={<ReplayIcon sx={{ fontSize: 15 }} />}
                  onClick={handleResetFilters}
                  sx={{ fontSize: "0.74rem", borderRadius: 2 }}
                >
                  Reset
                </Button>
              )}
            </Stack>
          </Stack>
        </Paper>

        {/* Cross-tab notice when search matches Scanned Paper PTRs (e.g., Ro Khanna, Michael McCaul) */}
        {activeSubTab !== "scanned" &&
          searchTerm.trim().length >= 2 &&
          filteredScannedFilings.length > 0 && (
            <Paper
              variant="outlined"
              sx={{
                px: 2,
                py: 1.25,
                mb: 2,
                borderRadius: 2.5,
                borderColor: "rgba(250, 204, 21, 0.4)",
                backgroundColor: "rgba(250, 204, 21, 0.08)",
              }}
            >
              <Stack
                direction={{ xs: "column", sm: "row" }}
                alignItems={{ xs: "flex-start", sm: "center" }}
                justifyContent="space-between"
                gap={1}
              >
                <Typography sx={{ fontSize: "0.8rem", color: "#fde68a" }}>
                  <strong>{filteredScannedFilings.length}</strong> official{" "}
                  <strong>scanned paper PTR PDFs</strong> match &ldquo;
                  {searchTerm.trim()}&rdquo; (submitted as image-only PDFs on
                  disclosures-clerk.house.gov).
                </Typography>
                <Button
                  size="small"
                  variant="outlined"
                  onClick={() => handleSubTabChange("scanned")}
                  sx={{
                    flexShrink: 0,
                    fontSize: "0.73rem",
                    fontWeight: 700,
                    borderRadius: 2,
                    borderColor: "rgba(250, 204, 21, 0.55)",
                    color: "#FACC15",
                    "&:hover": {
                      borderColor: "#FACC15",
                      backgroundColor: "rgba(250, 204, 21, 0.14)",
                    },
                  }}
                >
                  View Scanned PTRs ({filteredScannedFilings.length})
                </Button>
              </Stack>
            </Paper>
          )}

        {/* TAB 1: LATEST FILINGS FEED */}
        {activeSubTab === "filings" && (
          <Paper
            variant="outlined"
            sx={{
              borderRadius: 3.5,
              overflow: "hidden",
              borderColor: "var(--indices-border, rgba(0, 221, 148, 0.16))",
              backgroundColor: "var(--indices-card-bg, rgba(11, 26, 20, 0.72))",
            }}
          >
            <TableContainer>
              <Table size="small">
                <TableHead>
                  <TableRow
                    sx={{
                      backgroundColor: "rgba(5, 13, 10, 0.65)",
                      "& th": {
                        fontSize: "0.69rem",
                        fontWeight: 800,
                        color: "text.secondary",
                        textTransform: "uppercase",
                        letterSpacing: "0.05em",
                        py: 1.35,
                        borderColor: "rgba(255, 255, 255, 0.08)",
                        whiteSpace: "nowrap",
                      },
                    }}
                  >
                    <TableCell>Representative</TableCell>
                    <TableCell>Ticker / Asset</TableCell>
                    <TableCell>Transaction</TableCell>
                    <TableCell>Amount Range</TableCell>
                    <TableCell>Traded</TableCell>
                    <TableCell>Filed (Delay)</TableCell>
                    <TableCell>Owner</TableCell>
                    <TableCell align="right">PTR PDF</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {filteredTrades.length === 0 ? (
                    <TableRow>
                      <TableCell
                        colSpan={8}
                        align="center"
                        sx={{ py: 6, color: "text.secondary" }}
                      >
                        No STOCK act disclosures match your current filters.
                      </TableCell>
                    </TableRow>
                  ) : (
                    filteredTrades.slice(0, visibleCount).map((trade) => {
                      const partyStyle = getPartyColor(trade.party);
                      const isBuy = isPurchaseTrade(trade.transactionType);

                      return (
                        <TableRow
                          key={trade.id}
                          hover
                          sx={{
                            "& td": {
                              py: 1.2,
                              borderColor: "rgba(255, 255, 255, 0.06)",
                              fontSize: "0.78rem",
                            },
                          }}
                        >
                          {/* Representative */}
                          <TableCell>
                            <Box
                              onClick={() =>
                                setSelectedMemberName(trade.memberName)
                              }
                              sx={{
                                cursor: "pointer",
                                "&:hover .member-name": {
                                  color: "#00DD94",
                                  textDecoration: "underline",
                                },
                              }}
                            >
                              <Typography
                                className="member-name"
                                sx={{
                                  fontWeight: 700,
                                  fontSize: "0.8rem",
                                  color: "#ffffff",
                                  whiteSpace: "nowrap",
                                }}
                              >
                                {trade.memberName}
                              </Typography>
                              <Stack
                                direction="row"
                                spacing={0.6}
                                alignItems="center"
                                sx={{ mt: 0.25 }}
                              >
                                <Chip
                                  label={trade.party}
                                  size="small"
                                  sx={{
                                    height: 17,
                                    fontSize: "0.62rem",
                                    fontWeight: 800,
                                    backgroundColor: partyStyle.bg,
                                    color: partyStyle.color,
                                    border: `1px solid ${partyStyle.border}`,
                                  }}
                                />
                                <Typography
                                  sx={{
                                    fontFamily: MONO_FONT,
                                    fontSize: "0.68rem",
                                    color: "text.secondary",
                                  }}
                                >
                                  House • {trade.district}
                                </Typography>
                              </Stack>
                            </Box>
                          </TableCell>

                          {/* Ticker / Asset */}
                          <TableCell sx={{ maxWidth: 310 }}>
                            <Stack
                              direction="row"
                              spacing={0.6}
                              alignItems="center"
                              flexWrap="wrap"
                              useFlexGap
                            >
                              {trade.ticker && (
                                <Chip
                                  label={trade.ticker}
                                  size="small"
                                  clickable
                                  onClick={() =>
                                    handleJumpToTicker(trade.ticker)
                                  }
                                  sx={{
                                    height: 20,
                                    fontFamily: MONO_FONT,
                                    fontSize: "0.7rem",
                                    fontWeight: 800,
                                    backgroundColor: "rgba(99, 102, 241, 0.2)",
                                    color: "#a5b4fc",
                                  }}
                                />
                              )}
                              <Chip
                                label={trade.assetType}
                                size="small"
                                sx={{
                                  height: 18,
                                  fontSize: "0.62rem",
                                  fontWeight: 700,
                                  backgroundColor: "rgba(255, 255, 255, 0.06)",
                                  color: "text.secondary",
                                }}
                              />
                            </Stack>
                            <Typography
                              noWrap
                              title={trade.assetName}
                              sx={{
                                fontSize: "0.74rem",
                                color: "text.secondary",
                                mt: 0.3,
                              }}
                            >
                              {trade.assetName}
                            </Typography>
                          </TableCell>

                          {/* Transaction */}
                          <TableCell>
                            <Chip
                              icon={
                                isBuy ? (
                                  <TrendingUpIcon
                                    sx={{ fontSize: "14px !important" }}
                                  />
                                ) : (
                                  <TrendingDownIcon
                                    sx={{ fontSize: "14px !important" }}
                                  />
                                )
                              }
                              label={trade.transactionType}
                              size="small"
                              sx={{
                                height: 22,
                                fontSize: "0.7rem",
                                fontWeight: 800,
                                backgroundColor: isBuy
                                  ? "rgba(16, 185, 129, 0.16)"
                                  : trade.transactionType === "Sale (Partial)"
                                    ? "rgba(245, 158, 11, 0.16)"
                                    : "rgba(239, 68, 68, 0.16)",
                                color: isBuy
                                  ? "#34d399"
                                  : trade.transactionType === "Sale (Partial)"
                                    ? "#fbbf24"
                                    : "#f87171",
                              }}
                            />
                          </TableCell>

                          {/* Amount Range */}
                          <TableCell
                            sx={{
                              fontFamily: MONO_FONT,
                              fontWeight: 700,
                              whiteSpace: "nowrap",
                              color:
                                trade.amountMin >= 100000
                                  ? "#00DD94"
                                  : "text.primary",
                            }}
                          >
                            {trade.amountRange}
                          </TableCell>

                          {/* Traded Date */}
                          <TableCell
                            sx={{
                              fontFamily: MONO_FONT,
                              fontSize: "0.74rem",
                              whiteSpace: "nowrap",
                              color: "text.secondary",
                            }}
                          >
                            {trade.transactionDate}
                          </TableCell>

                          {/* Filed Date & Delay */}
                          <TableCell sx={{ whiteSpace: "nowrap" }}>
                            <Typography
                              sx={{
                                fontFamily: MONO_FONT,
                                fontSize: "0.74rem",
                                color: "text.primary",
                              }}
                            >
                              {trade.filingDate}
                            </Typography>
                            <Typography
                              sx={{
                                fontFamily: MONO_FONT,
                                fontSize: "0.66rem",
                                fontWeight: 700,
                                color:
                                  trade.reportingDelayDays > 45
                                    ? "#f59e0b"
                                    : "text.secondary",
                              }}
                            >
                              {trade.reportingDelayDays}d delay
                              {trade.reportingDelayDays > 45 ? " (>45d)" : ""}
                            </Typography>
                          </TableCell>

                          {/* Owner */}
                          <TableCell
                            sx={{
                              fontSize: "0.73rem",
                              color: "text.secondary",
                              whiteSpace: "nowrap",
                            }}
                          >
                            {trade.owner}
                          </TableCell>

                          {/* PDF Link */}
                          <TableCell align="right">
                            <Tooltip
                              title={`Open Official House PTR #${trade.docId} (PDF)`}
                            >
                              <IconButton
                                component="a"
                                href={trade.pdfUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                size="small"
                                sx={{
                                  color: "text.secondary",
                                  "&:hover": { color: "#00DD94" },
                                }}
                              >
                                <PictureAsPdfOutlinedIcon
                                  sx={{ fontSize: 17 }}
                                />
                              </IconButton>
                            </Tooltip>
                          </TableCell>
                        </TableRow>
                      );
                    })
                  )}
                </TableBody>
              </Table>
            </TableContainer>

            {visibleCount < filteredTrades.length && (
              <Box
                sx={{
                  p: 2,
                  textAlign: "center",
                  borderTop: "1px solid rgba(255, 255, 255, 0.06)",
                }}
              >
                <Button
                  variant="outlined"
                  size="small"
                  onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
                  sx={{ borderRadius: 2, px: 3, fontWeight: 700 }}
                >
                  Load More Filings (Showing {visibleCount} of{" "}
                  {filteredTrades.length})
                </Button>
              </Box>
            )}
          </Paper>
        )}

        {/* TAB 2: MOST ACTIVE TICKERS LEADERBOARD */}
        {activeSubTab === "tickers" && (
          <Paper
            variant="outlined"
            sx={{
              borderRadius: 3.5,
              overflow: "hidden",
              borderColor: "var(--indices-border, rgba(0, 221, 148, 0.16))",
              backgroundColor: "var(--indices-card-bg, rgba(11, 26, 20, 0.72))",
            }}
          >
            <TableContainer>
              <Table size="small">
                <TableHead>
                  <TableRow
                    sx={{
                      backgroundColor: "rgba(5, 13, 10, 0.65)",
                      "& th": {
                        fontSize: "0.69rem",
                        fontWeight: 800,
                        color: "text.secondary",
                        textTransform: "uppercase",
                        letterSpacing: "0.05em",
                        py: 1.35,
                        borderColor: "rgba(255, 255, 255, 0.08)",
                      },
                    }}
                  >
                    <TableCell>Rank</TableCell>
                    <TableCell>Ticker &amp; Company</TableCell>
                    <TableCell align="right">Trades</TableCell>
                    <TableCell align="right">Members</TableCell>
                    <TableCell>Buy vs. Sell Activity</TableCell>
                    <TableCell align="right">Est. Volume</TableCell>
                    <TableCell align="right">Latest Filing</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {filteredTickers.length === 0 ? (
                    <TableRow>
                      <TableCell
                        colSpan={7}
                        align="center"
                        sx={{ py: 5, color: "text.secondary" }}
                      >
                        No tickers match your current search.
                      </TableCell>
                    </TableRow>
                  ) : (
                    filteredTickers
                      .slice(0, visibleTickersCount)
                      .map((item, idx) => {
                        const totalBS = item.buys + item.sells || 1;
                        const buyPct = Math.round((item.buys / totalBS) * 100);
                        const sentiment =
                          item.buys > item.sells
                            ? "Net Buying"
                            : item.sells > item.buys
                              ? "Net Selling"
                              : "Balanced";

                        return (
                          <TableRow
                            key={item.ticker}
                            hover
                            onClick={() => handleJumpToTicker(item.ticker)}
                            sx={{
                              cursor: "pointer",
                              "& td": {
                                py: 1.25,
                                borderColor: "rgba(255, 255, 255, 0.06)",
                                fontSize: "0.78rem",
                              },
                            }}
                          >
                            <TableCell>
                              <Chip
                                label={`#${idx + 1}`}
                                size="small"
                                sx={{
                                  height: 20,
                                  fontFamily: MONO_FONT,
                                  fontSize: "0.68rem",
                                  fontWeight: 800,
                                  backgroundColor:
                                    idx < 3
                                      ? "rgba(250, 204, 21, 0.18)"
                                      : "rgba(255, 255, 255, 0.06)",
                                  color: idx < 3 ? "#FACC15" : "text.secondary",
                                }}
                              />
                            </TableCell>

                            <TableCell>
                              <Stack
                                direction="row"
                                alignItems="center"
                                spacing={0.75}
                                flexWrap="wrap"
                                useFlexGap
                              >
                                <Typography
                                  sx={{
                                    fontFamily: MONO_FONT,
                                    fontWeight: 800,
                                    fontSize: "0.84rem",
                                    color: "#00DD94",
                                  }}
                                >
                                  {item.ticker}
                                </Typography>
                              </Stack>
                              <Typography
                                noWrap
                                sx={{
                                  fontSize: "0.72rem",
                                  color: "text.secondary",
                                  maxWidth: 320,
                                }}
                              >
                                {item.assetName}
                              </Typography>
                            </TableCell>

                            <TableCell
                              align="right"
                              sx={{ fontFamily: MONO_FONT, fontWeight: 800 }}
                            >
                              {item.totalTrades}
                            </TableCell>

                            <TableCell
                              align="right"
                              sx={{ fontFamily: MONO_FONT, fontWeight: 700 }}
                            >
                              {item.uniqueMembers}
                            </TableCell>

                            <TableCell sx={{ minWidth: 185 }}>
                              <Stack spacing={0.4}>
                                <Stack
                                  direction="row"
                                  justifyContent="space-between"
                                  alignItems="center"
                                >
                                  <Typography
                                    sx={{
                                      fontFamily: MONO_FONT,
                                      fontSize: "0.7rem",
                                      fontWeight: 700,
                                    }}
                                  >
                                    <Box
                                      component="span"
                                      sx={{ color: "#10b981" }}
                                    >
                                      {item.buys}B
                                    </Box>
                                    {" / "}
                                    <Box
                                      component="span"
                                      sx={{ color: "#ef4444" }}
                                    >
                                      {item.sells}S
                                    </Box>
                                  </Typography>
                                  <Typography
                                    sx={{
                                      fontSize: "0.66rem",
                                      fontWeight: 700,
                                      color:
                                        sentiment === "Net Buying"
                                          ? "#10b981"
                                          : sentiment === "Net Selling"
                                            ? "#f87171"
                                            : "text.secondary",
                                    }}
                                  >
                                    {sentiment}
                                  </Typography>
                                </Stack>
                                <Box
                                  sx={{
                                    height: 6,
                                    borderRadius: 3,
                                    overflow: "hidden",
                                    display: "flex",
                                    backgroundColor: "rgba(239, 68, 68, 0.65)",
                                  }}
                                >
                                  <Box
                                    sx={{
                                      width: `${buyPct}%`,
                                      backgroundColor: "#10b981",
                                    }}
                                  />
                                </Box>
                              </Stack>
                            </TableCell>

                            <TableCell
                              align="right"
                              sx={{
                                fontFamily: MONO_FONT,
                                fontWeight: 700,
                                color: "#00DD94",
                              }}
                            >
                              {formatEstVolume(item.totalVolumeMid)}
                            </TableCell>

                            <TableCell
                              align="right"
                              sx={{
                                fontFamily: MONO_FONT,
                                fontSize: "0.74rem",
                                color: "text.secondary",
                              }}
                            >
                              {item.latestFilingDate}
                            </TableCell>
                          </TableRow>
                        );
                      })
                  )}
                </TableBody>
              </Table>
            </TableContainer>

            {visibleTickersCount < filteredTickers.length && (
              <Box
                sx={{
                  p: 2,
                  textAlign: "center",
                  borderTop: "1px solid rgba(255, 255, 255, 0.06)",
                }}
              >
                <Button
                  variant="outlined"
                  size="small"
                  onClick={() => setVisibleTickersCount((c) => c + 80)}
                  sx={{ borderRadius: 2, px: 3, fontWeight: 700 }}
                >
                  Load More Tickers (Showing {visibleTickersCount} of{" "}
                  {filteredTickers.length})
                </Button>
              </Box>
            )}
          </Paper>
        )}

        {/* TAB 3: ACTIVE MEMBERS DIRECTORY */}
        {activeSubTab === "members" && (
          <Paper
            variant="outlined"
            sx={{
              borderRadius: 3.5,
              overflow: "hidden",
              borderColor: "var(--indices-border, rgba(0, 221, 148, 0.16))",
              backgroundColor: "var(--indices-card-bg, rgba(11, 26, 20, 0.72))",
            }}
          >
            <TableContainer>
              <Table size="small">
                <TableHead>
                  <TableRow
                    sx={{
                      backgroundColor: "rgba(5, 13, 10, 0.65)",
                      "& th": {
                        fontSize: "0.69rem",
                        fontWeight: 800,
                        color: "text.secondary",
                        textTransform: "uppercase",
                        letterSpacing: "0.05em",
                        py: 1.35,
                        borderColor: "rgba(255, 255, 255, 0.08)",
                      },
                    }}
                  >
                    <TableCell>Member</TableCell>
                    <TableCell>District</TableCell>
                    <TableCell align="right">Trades</TableCell>
                    <TableCell align="right">Buys / Sells</TableCell>
                    <TableCell align="right">Est. Volume</TableCell>
                    <TableCell align="right">Avg Delay</TableCell>
                    <TableCell>Top Traded Tickers</TableCell>
                    <TableCell align="right">Latest PTR</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {filteredMembers.length === 0 ? (
                    <TableRow>
                      <TableCell
                        colSpan={8}
                        align="center"
                        sx={{ py: 5, color: "text.secondary" }}
                      >
                        No members match your current filters.
                      </TableCell>
                    </TableRow>
                  ) : (
                    filteredMembers.map((member) => {
                      const partyStyle = getPartyColor(member.party);
                      return (
                        <TableRow
                          key={member.memberName}
                          hover
                          onClick={() =>
                            setSelectedMemberName(member.memberName)
                          }
                          sx={{
                            cursor: "pointer",
                            "& td": {
                              py: 1.25,
                              borderColor: "rgba(255, 255, 255, 0.06)",
                              fontSize: "0.78rem",
                            },
                          }}
                        >
                          <TableCell>
                            <Stack
                              direction="row"
                              spacing={0.85}
                              alignItems="center"
                            >
                              <Chip
                                label={member.party}
                                size="small"
                                sx={{
                                  height: 19,
                                  fontSize: "0.65rem",
                                  fontWeight: 800,
                                  backgroundColor: partyStyle.bg,
                                  color: partyStyle.color,
                                  border: `1px solid ${partyStyle.border}`,
                                }}
                              />
                              <Typography
                                sx={{
                                  fontWeight: 700,
                                  fontSize: "0.8rem",
                                  color: "#ffffff",
                                }}
                              >
                                {member.memberName}
                              </Typography>
                            </Stack>
                          </TableCell>

                          <TableCell
                            sx={{
                              fontFamily: MONO_FONT,
                              fontSize: "0.74rem",
                              color: "text.secondary",
                            }}
                          >
                            {member.district}
                          </TableCell>

                          <TableCell
                            align="right"
                            sx={{ fontFamily: MONO_FONT, fontWeight: 800 }}
                          >
                            {member.totalTrades}
                          </TableCell>

                          <TableCell
                            align="right"
                            sx={{ fontFamily: MONO_FONT, fontWeight: 700 }}
                          >
                            <Box component="span" sx={{ color: "#10b981" }}>
                              {member.buys}
                            </Box>
                            {" / "}
                            <Box component="span" sx={{ color: "#ef4444" }}>
                              {member.sells}
                            </Box>
                          </TableCell>

                          <TableCell
                            align="right"
                            sx={{
                              fontFamily: MONO_FONT,
                              fontWeight: 700,
                              color: "#00DD94",
                            }}
                          >
                            {formatEstVolume(member.totalVolumeMid)}
                          </TableCell>

                          <TableCell
                            align="right"
                            sx={{
                              fontFamily: MONO_FONT,
                              fontWeight: 700,
                              color:
                                member.avgDelayDays > 45
                                  ? "#f59e0b"
                                  : "text.secondary",
                            }}
                          >
                            {member.avgDelayDays}d
                          </TableCell>

                          <TableCell>
                            <Stack
                              direction="row"
                              spacing={0.5}
                              flexWrap="wrap"
                              useFlexGap
                            >
                              {member.topTickers.length > 0 ? (
                                member.topTickers.map((tk) => (
                                  <Chip
                                    key={tk}
                                    label={tk}
                                    size="small"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      handleJumpToTicker(tk);
                                    }}
                                    sx={{
                                      height: 19,
                                      fontFamily: MONO_FONT,
                                      fontSize: "0.66rem",
                                      fontWeight: 700,
                                      backgroundColor:
                                        "rgba(99, 102, 241, 0.18)",
                                      color: "#a5b4fc",
                                    }}
                                  />
                                ))
                              ) : (
                                <Typography
                                  sx={{
                                    fontSize: "0.7rem",
                                    color: "text.secondary",
                                  }}
                                >
                                  Bonds / Other
                                </Typography>
                              )}
                            </Stack>
                          </TableCell>

                          <TableCell
                            align="right"
                            sx={{
                              fontFamily: MONO_FONT,
                              fontSize: "0.74rem",
                              color: "text.secondary",
                            }}
                          >
                            {member.latestFilingDate}
                          </TableCell>
                        </TableRow>
                      );
                    })
                  )}
                </TableBody>
              </Table>
            </TableContainer>
          </Paper>
        )}

        {/* TAB 4: SCANNED PAPER PTR FILINGS (IMAGE-ONLY PDFs) */}
        {activeSubTab === "scanned" && (
          <Paper
            variant="outlined"
            sx={{
              borderRadius: 3.5,
              overflow: "hidden",
              borderColor: "var(--indices-border, rgba(0, 221, 148, 0.16))",
              backgroundColor: "var(--indices-card-bg, rgba(11, 26, 20, 0.72))",
            }}
          >
            <Box
              sx={{
                px: 2.25,
                py: 1.5,
                borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
                backgroundColor: "rgba(250, 204, 21, 0.06)",
              }}
            >
              <Typography
                sx={{
                  fontSize: "0.78rem",
                  color: "text.secondary",
                  lineHeight: 1.5,
                }}
              >
                <Box
                  component="span"
                  sx={{ color: "#FACC15", fontWeight: 700 }}
                >
                  Why are these listed separately?
                </Box>{" "}
                Some members (including Rep. Ro Khanna, Rep. Michael McCaul, and
                Rep. Diana Harshbarger) submit PTRs as{" "}
                <strong>scanned image-only paper PDFs</strong> without embedded
                machine-readable text. Every official filing is indexed here
                with a direct link to the source PDF on{" "}
                <strong>disclosures-clerk.house.gov</strong>.
              </Typography>
            </Box>

            <TableContainer>
              <Table size="small">
                <TableHead>
                  <TableRow
                    sx={{
                      backgroundColor: "rgba(5, 13, 10, 0.65)",
                      "& th": {
                        fontSize: "0.69rem",
                        fontWeight: 800,
                        color: "text.secondary",
                        textTransform: "uppercase",
                        letterSpacing: "0.05em",
                        py: 1.35,
                        borderColor: "rgba(255, 255, 255, 0.08)",
                      },
                    }}
                  >
                    <TableCell>Member</TableCell>
                    <TableCell>District</TableCell>
                    <TableCell>Filing Date</TableCell>
                    <TableCell>Format</TableCell>
                    <TableCell>Filing ID</TableCell>
                    <TableCell align="right">Official PDF</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {filteredScannedFilings.length === 0 ? (
                    <TableRow>
                      <TableCell
                        colSpan={6}
                        align="center"
                        sx={{ py: 5, color: "text.secondary" }}
                      >
                        No scanned paper PTR filings match your current search.
                      </TableCell>
                    </TableRow>
                  ) : (
                    filteredScannedFilings.map((filing) => {
                      const partyStyle = getPartyColor(filing.party);
                      return (
                        <TableRow
                          key={filing.docId}
                          hover
                          sx={{
                            "& td": {
                              py: 1.2,
                              borderColor: "rgba(255, 255, 255, 0.06)",
                              fontSize: "0.78rem",
                            },
                          }}
                        >
                          <TableCell>
                            <Stack
                              direction="row"
                              spacing={0.85}
                              alignItems="center"
                              flexWrap="wrap"
                              useFlexGap
                            >
                              <Chip
                                label={filing.party}
                                size="small"
                                sx={{
                                  height: 19,
                                  fontSize: "0.65rem",
                                  fontWeight: 800,
                                  backgroundColor: partyStyle.bg,
                                  color: partyStyle.color,
                                  border: `1px solid ${partyStyle.border}`,
                                }}
                              />
                              <Box>
                                <Typography
                                  sx={{
                                    fontWeight: 700,
                                    fontSize: "0.8rem",
                                    color: "#ffffff",
                                  }}
                                >
                                  {filing.officialName || filing.memberName}
                                </Typography>
                                {filing.officialName && (
                                  <Typography
                                    sx={{
                                      fontSize: "0.68rem",
                                      color: "text.secondary",
                                    }}
                                  >
                                    Filed as: {filing.memberName}
                                  </Typography>
                                )}
                              </Box>
                            </Stack>
                          </TableCell>

                          <TableCell
                            sx={{
                              fontFamily: MONO_FONT,
                              fontSize: "0.74rem",
                              color: "text.secondary",
                            }}
                          >
                            House • {filing.district}
                          </TableCell>

                          <TableCell
                            sx={{
                              fontFamily: MONO_FONT,
                              fontWeight: 700,
                              fontSize: "0.76rem",
                            }}
                          >
                            {filing.filingDate}
                          </TableCell>

                          <TableCell>
                            <Chip
                              label="Scanned Image PDF"
                              size="small"
                              sx={{
                                height: 20,
                                fontSize: "0.66rem",
                                fontWeight: 700,
                                backgroundColor: "rgba(250, 204, 21, 0.14)",
                                color: "#FACC15",
                              }}
                            />
                          </TableCell>

                          <TableCell
                            sx={{
                              fontFamily: MONO_FONT,
                              fontSize: "0.74rem",
                              color: "text.secondary",
                            }}
                          >
                            #{filing.docId}
                          </TableCell>

                          <TableCell align="right">
                            <Button
                              component="a"
                              href={filing.pdfUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              size="small"
                              variant="outlined"
                              startIcon={
                                <PictureAsPdfOutlinedIcon
                                  sx={{ fontSize: 15 }}
                                />
                              }
                              sx={{
                                fontSize: "0.72rem",
                                fontWeight: 700,
                                borderRadius: 2,
                                py: 0.3,
                              }}
                            >
                              Open PDF
                            </Button>
                          </TableCell>
                        </TableRow>
                      );
                    })
                  )}
                </TableBody>
              </Table>
            </TableContainer>
          </Paper>
        )}

        {/* Official Attribution & Methodology Note */}
        <Paper
          variant="outlined"
          sx={{
            mt: 3,
            p: 2,
            borderRadius: 3,
            backgroundColor: "rgba(5, 13, 10, 0.55)",
            borderColor: "rgba(255, 255, 255, 0.08)",
          }}
        >
          <Stack
            direction={{ xs: "column", md: "row" }}
            justifyContent="space-between"
            alignItems={{ xs: "flex-start", md: "center" }}
            gap={1.5}
          >
            <Typography
              variant="caption"
              sx={{
                color: "text.secondary",
                fontSize: "0.73rem",
                lineHeight: 1.55,
              }}
            >
              <strong>Official Data Sources &amp; Refresh Schedule:</strong>{" "}
              Refreshed daily via automated pipeline from{" "}
              <Box
                component="a"
                href="https://disclosures-clerk.house.gov/FinancialDisclosure"
                target="_blank"
                rel="noopener noreferrer"
                sx={{ color: "#00DD94", fontWeight: 700 }}
              >
                Office of the Clerk, U.S. House of Representatives (Financial
                Disclosure PTR XML &amp; PDFs)
              </Box>{" "}
              under the STOCK act (Pub. L. 112-105), with party and district
              metadata from{" "}
              <Box
                component="a"
                href="https://github.com/unitedstates/congress-legislators"
                target="_blank"
                rel="noopener noreferrer"
                sx={{ color: "#a5b4fc", fontWeight: 700 }}
              >
                unitedstates/congress-legislators
              </Box>
              . Trade sizes are disclosed in statutory dollar brackets;
              estimated volumes use bracket midpoints for informational
              comparison only and do not constitute investment advice.
            </Typography>
            <Button
              component="a"
              href="https://disclosures-clerk.house.gov/FinancialDisclosure"
              target="_blank"
              rel="noopener noreferrer"
              size="small"
              variant="outlined"
              endIcon={<OpenInNewIcon sx={{ fontSize: 14 }} />}
              sx={{ flexShrink: 0, fontSize: "0.73rem", borderRadius: 2 }}
            >
              Official House Portal
            </Button>
          </Stack>
        </Paper>
      </Container>

      <MemberTradesDrawer
        member={selectedMember}
        onClose={() => setSelectedMemberName(null)}
        onFilterByTicker={handleJumpToTicker}
      />

      <SiteFooter />
    </Box>
  );
};

export default StockActPage;
