import AccountBalanceIcon from "@mui/icons-material/AccountBalance";
import CompareArrowsIcon from "@mui/icons-material/CompareArrows";
import KeyIcon from "@mui/icons-material/Key";
import PublicIcon from "@mui/icons-material/Public";
import RefreshIcon from "@mui/icons-material/Refresh";
import ShowChartIcon from "@mui/icons-material/ShowChart";
import {
  Box,
  Button,
  Chip,
  CircularProgress,
  Container,
  IconButton,
  Paper,
  Stack,
  Tab,
  Tabs,
  Tooltip,
  Typography,
} from "@mui/material";
import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import {
  getInitialFredDataset,
  getStoredFredApiKey,
  useFredData,
} from "../api/fredApi";
import SiteFooter from "../components/layout/SiteFooter";
import {
  BenchmarkCompareView,
  COMPARE_ELIGIBLE_IDS,
  DEFAULT_COMPARE_IDS,
} from "../components/tracker/BenchmarkCompareView";
import { FredApiKeyDialog } from "../components/tracker/FredApiKeyDialog";
import {
  formatSeriesValue,
  FredSeriesChart,
} from "../components/tracker/FredSeriesChart";
import { InternationalBenchmarksCard } from "../components/tracker/InternationalBenchmarksCard";
import { Sp500BreadthInsightCard } from "../components/tracker/Sp500BreadthInsightCard";
import { Sp500SectorTrackerCard } from "../components/tracker/Sp500SectorTrackerCard";
import { TreasuryYieldCurveCard } from "../components/tracker/TreasuryYieldCurveCard";
import { usePageSeo } from "../hooks/usePageSeo";

export default function BenchmarkTrackerPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { data: fredData, refetch, isFetching } = useFredData();

  const [apiKeyDialogOpen, setApiKeyDialogOpen] = useState(false);
  const [hasApiKey, setHasApiKey] = useState(false);

  const dataset = fredData || getInitialFredDataset();

  const seriesParam = searchParams.get("series");
  const tabParam = searchParams.get("tab");
  const compareParam = searchParams.get("compare");

  const compareIds = useMemo(() => {
    if (compareParam === null) return DEFAULT_COMPARE_IDS;
    if (compareParam === "" || compareParam === "none") return [];
    const seen = new Set<string>();
    const parsed: string[] = [];
    for (const raw of compareParam.split(",")) {
      const id = raw.trim().toUpperCase();
      if (COMPARE_ELIGIBLE_IDS.includes(id) && !seen.has(id)) {
        seen.add(id);
        parsed.push(id);
      }
    }
    return parsed;
  }, [compareParam]);

  // Normalize seriesParam if passed as relatedIndexId (e.g. russell-1000) or case-insensitive ID
  const normalizedSeriesId = useMemo(() => {
    if (!seriesParam) return null;
    if (dataset.series[seriesParam]) return seriesParam;
    const directUpper = seriesParam.toUpperCase();
    if (dataset.series[directUpper]) return directUpper;
    const match = Object.values(dataset.series).find(
      (s) =>
        s.id.toLowerCase() === seriesParam.toLowerCase() ||
        (s.relatedIndexId && s.relatedIndexId.toLowerCase() === seriesParam.toLowerCase()),
    );
    return match ? match.id : seriesParam;
  }, [seriesParam, dataset.series]);

  // Automatically determine if the selected series is international, bond, or US equity
  const isSelectedInternational = useMemo(() => {
    return (
      normalizedSeriesId != null &&
      dataset.internationalSeries.some((s) => s.id === normalizedSeriesId)
    );
  }, [normalizedSeriesId, dataset.internationalSeries]);

  const isSelectedBond = useMemo(() => {
    return (
      normalizedSeriesId != null &&
      dataset.bondSeries.some((s) => s.id === normalizedSeriesId)
    );
  }, [normalizedSeriesId, dataset.bondSeries]);

  const isSelectedUS = useMemo(() => {
    return (
      normalizedSeriesId != null &&
      (dataset.equitySeries.some((s) => s.id === normalizedSeriesId) ||
        dataset.macroSeries.some((s) => s.id === normalizedSeriesId))
    );
  }, [normalizedSeriesId, dataset.equitySeries, dataset.macroSeries]);

  const activeTab: "us" | "international" | "bonds" | "compare" =
    tabParam === "compare"
      ? "compare"
      : isSelectedInternational
        ? "international"
        : isSelectedBond
          ? "bonds"
          : isSelectedUS
            ? "us"
            : tabParam === "international"
              ? "international"
              : tabParam === "bonds"
                ? "bonds"
                : "us";

  const selectedSeriesId =
    normalizedSeriesId ||
    (activeTab === "international"
      ? "FTSE_100"
      : activeTab === "bonds"
        ? "DGS10"
        : "SP500");

  useEffect(() => {
    if (seriesParam) {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }, [seriesParam]);

  const handleTabChange = (
    newTab: "us" | "international" | "bonds" | "compare",
  ) => {
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        if (newTab === "compare") {
          next.set("tab", "compare");
          next.delete("series");
        } else if (newTab === "international") {
          next.set("tab", "international");
          next.delete("compare");
          const isIntl = dataset.internationalSeries.some(
            (s) => s.id === selectedSeriesId,
          );
          if (!isIntl) {
            next.set("series", "FTSE_100");
          }
        } else if (newTab === "bonds") {
          next.set("tab", "bonds");
          next.delete("compare");
          const isBond = dataset.bondSeries.some(
            (s) => s.id === selectedSeriesId,
          );
          if (!isBond) {
            next.set("series", "DGS10");
          }
        } else {
          next.delete("tab");
          next.delete("compare");
          const isUS =
            dataset.equitySeries.some((s) => s.id === selectedSeriesId) ||
            dataset.macroSeries.some((s) => s.id === selectedSeriesId);
          if (!isUS) {
            next.delete("series");
          }
        }
        return next;
      },
      { replace: true },
    );
  };

  const handleChangeCompareIds = (nextIds: string[]) => {
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        next.set("tab", "compare");
        next.delete("series");
        if (nextIds.length === 0) {
          next.set("compare", "none");
        } else {
          next.set("compare", nextIds.join(","));
        }
        return next;
      },
      { replace: true },
    );
  };

  const handleSelectSeries = (seriesId: string) => {
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        next.delete("compare");
        const isIntl = dataset.internationalSeries.some((s) => s.id === seriesId);
        const isBond = dataset.bondSeries.some((s) => s.id === seriesId);

        if (isIntl) {
          next.set("tab", "international");
          next.set("series", seriesId);
        } else if (isBond) {
          next.set("tab", "bonds");
          next.set("series", seriesId);
        } else {
          if (activeTab !== "us") {
            next.delete("tab");
          }
          if (!seriesId || seriesId === "SP500") {
            next.delete("series");
          } else {
            next.set("series", seriesId);
          }
        }
        if (next.toString() === prev.toString()) {
          return prev;
        }
        return next;
      },
      { replace: true },
    );
  };

  useEffect(() => {
    setHasApiKey(Boolean(getStoredFredApiKey()));
  }, [apiKeyDialogOpen]);

  // Set SEO title, description, and canonical URL
  usePageSeo({
    title:
      activeTab === "compare"
        ? "Compare U.S. Equity & Gold Benchmarks | Side-by-Side Chart | MarketIndices"
        : activeTab === "international"
          ? "International Benchmarks | FTSE 100, Nikkei 225, DAX, Euro Stoxx 50 | MarketIndices"
          : activeTab === "bonds"
            ? "U.S. Treasury Yields & Bond Benchmarks | 10-Year, 2-Year, Yield Curve, TIPS, AGG | MarketIndices"
            : "Live Benchmark Tracker: U.S. & Global Indexes, Treasury Yields & Bonds | MarketIndices",
    description:
      activeTab === "compare"
        ? "Pick and drop U.S. equity benchmarks (S&P 500, Equal Weight, Nasdaq-100, Nasdaq Composite, Dow 30, Russell 1000, Russell 2000, MSCI USA) and Gold to compare normalized performance on a single interactive chart."
        : activeTab === "international"
          ? "Daily performance and 5-year historical charts for 19 major international equity benchmarks including FTSE 100, Nikkei 225, DAX 40, Hang Seng, Nifty 50, KOSPI, TAIEX, and MSCI EAFE/EM."
          : activeTab === "bonds"
            ? "Daily U.S. Treasury yield curve (3M to 30Y), 10Y-2Y and 10Y-3M recession spreads, 10-Year TIPS real yields, MOVE volatility index, and bond ETF proxies (AGG, TLT, LQD, HYG)."
            : "Live and historical tracking across 50 global market benchmarks: S&P 500, Nasdaq 100, Russell 2000, international indices, U.S. Treasury yield curves, and bond ETFs.",
    canonicalPath: "/tracker/",
  });

  // Active series for the featured top chart
  const activeSeries = useMemo(() => {
    return (
      dataset.series[selectedSeriesId] ||
      (activeTab === "international"
        ? dataset.series.FTSE_100 || dataset.internationalSeries[0]
        : activeTab === "bonds"
          ? dataset.series.DGS10 || dataset.bondSeries[0]
          : dataset.series.SP500 || dataset.seriesList[0])
    );
  }, [dataset, selectedSeriesId, activeTab]);

  // Key KPI summary metrics across major US equity benchmarks
  const usKpiSummary = useMemo(() => {
    const sp = dataset.series.SP500;
    const spew = dataset.series.SP500EW;
    const ndx = dataset.series.NASDAQ100;
    const nasdaqCom = dataset.series.NASDAQCOM;
    const djia = dataset.series.DJIA;
    const rui = dataset.series.RUI;
    const rut = dataset.series.RUT;
    const msciUsa = dataset.series.MSCI_USA;
    const vix = dataset.series.VIXCLS;
    const move = dataset.series.MOVE_INDEX;
    const gold = dataset.series.GOLD;

    return { sp, spew, ndx, nasdaqCom, djia, rui, rut, msciUsa, vix, move, gold };
  }, [dataset]);

  // International Quick KPI benchmarks
  const intlKpiSummary = useMemo(() => {
    const ids = [
      "FTSE_100",
      "NIKKEI_225",
      "DAX_40",
      "EURO_STOXX_50",
      "CAC_40",
      "HANG_SENG",
      "TSX_COMPOSITE",
      "ASX_200",
      "NIFTY_50",
      "KOSPI",
      "TAIEX",
      "CSI_300",
      "IBOVESPA",
      "MEXICO_IPC",
      "SMI",
      "FTSE_MIB",
      "STI",
      "MSCI_EAFE",
      "MSCI_EM",
    ];
    return ids.map((id) => dataset.series[id]).filter(Boolean);
  }, [dataset]);

  // Treasury Yield & Bond Quick KPI benchmarks
  const bondKpiSummary = useMemo(() => {
    const ids = [
      "DGS3MO",
      "DGS2",
      "DGS5",
      "DGS10",
      "DGS30",
      "T10Y2Y",
      "T10Y3M",
      "DFII10",
      "EFFR",
      "BAMLH0A0HYM2",
      "MOVE_INDEX",
    ];
    return ids.map((id) => dataset.series[id]).filter(Boolean);
  }, [dataset]);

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
        sx={{
          flex: 1,
          py: { xs: 2, sm: 3 },
          px: { xs: 1.5, sm: 3 },
        }}
      >
        {/* Dashboard Actions Bar */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 1.5,
            mb: { xs: 1.5, sm: 2 },
          }}
        >
          {/* Main Benchmark Navigation Tabs */}
          <Tabs
            value={activeTab}
            onChange={(_, val) => handleTabChange(val)}
            variant="scrollable"
            scrollButtons="auto"
            allowScrollButtonsMobile
            sx={{
              minHeight: 40,
              maxWidth: "100%",
              width: { xs: "100%", md: "auto" },
              backgroundColor: "rgba(15, 23, 42, 0.45)",
              p: 0.5,
              borderRadius: 3,
              border:
                "1px solid var(--indices-border, rgba(255, 255, 255, 0.08))",
              "& .MuiTabs-scroller": {
                overflowX: "auto !important",
              },
              "& .MuiTabs-flexContainer": {
                gap: { xs: 0.5, sm: 0.75 },
              },
              "& .MuiTabs-indicator": {
                display: "none",
              },
              "& .MuiTab-root": {
                minHeight: 32,
                minWidth: "unset",
                py: 0.6,
                px: { xs: 1.25, sm: 2 },
                fontSize: { xs: "0.74rem", sm: "0.82rem" },
                fontWeight: 700,
                textTransform: "none",
                borderRadius: 2.5,
                color: "text.secondary",
                flexShrink: 0,
                whiteSpace: "nowrap",
                transition: "all 0.15s ease-in-out",
                "&.Mui-selected": {
                  color: "#fff",
                  backgroundColor: "rgba(99, 102, 241, 0.25)",
                  border: "1px solid rgba(99, 102, 241, 0.5)",
                },
              },
            }}
          >
            <Tab
              icon={<ShowChartIcon sx={{ fontSize: { xs: 15, sm: 16 } }} />}
              iconPosition="start"
              label={
                <span>
                  <Box
                    component="span"
                    sx={{ display: { xs: "none", sm: "inline" } }}
                  >
                    U.S. Equity Benchmarks
                  </Box>
                  <Box
                    component="span"
                    sx={{ display: { xs: "inline", sm: "none" } }}
                  >
                    U.S. Equity
                  </Box>
                </span>
              }
              value="us"
            />
            <Tab
              icon={<PublicIcon sx={{ fontSize: { xs: 15, sm: 16 } }} />}
              iconPosition="start"
              label={
                <span>
                  <Box
                    component="span"
                    sx={{ display: { xs: "none", sm: "inline" } }}
                  >
                    {`International Benchmarks (${dataset.internationalSeries.length})`}
                  </Box>
                  <Box
                    component="span"
                    sx={{ display: { xs: "inline", sm: "none" } }}
                  >
                    {`International (${dataset.internationalSeries.length})`}
                  </Box>
                </span>
              }
              value="international"
            />
            <Tab
              icon={<AccountBalanceIcon sx={{ fontSize: { xs: 15, sm: 16 } }} />}
              iconPosition="start"
              label={
                <span>
                  <Box
                    component="span"
                    sx={{ display: { xs: "none", sm: "inline" } }}
                  >
                    {`U.S. Treasury Yields & Bonds (${dataset.bondSeries.length})`}
                  </Box>
                  <Box
                    component="span"
                    sx={{ display: { xs: "inline", sm: "none" } }}
                  >
                    {`Yields & Bonds (${dataset.bondSeries.length})`}
                  </Box>
                </span>
              }
              value="bonds"
            />
            <Tab
              icon={<CompareArrowsIcon sx={{ fontSize: { xs: 15, sm: 16 } }} />}
              iconPosition="start"
              label={
                <span>
                  <Box
                    component="span"
                    sx={{ display: { xs: "none", sm: "inline" } }}
                  >
                    Compare (U.S. Equity &amp; Gold)
                  </Box>
                  <Box
                    component="span"
                    sx={{ display: { xs: "inline", sm: "none" } }}
                  >
                    Compare
                  </Box>
                </span>
              }
              value="compare"
            />
          </Tabs>

          {/* Action buttons */}
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1.25,
              width: { xs: "100%", md: "auto" },
              justifyContent: { xs: "flex-end", md: "flex-start" },
            }}
          >
            <Tooltip title="Configure St. Louis Fed FRED API Key (Optional)">
              <Button
                variant="outlined"
                size="small"
                onClick={() => setApiKeyDialogOpen(true)}
                startIcon={<KeyIcon sx={{ fontSize: 15 }} />}
                sx={{
                  borderRadius: 2,
                  px: 1.25,
                  py: 0.4,
                  fontSize: "0.76rem",
                  fontWeight: 700,
                  borderColor: hasApiKey
                    ? "#10b981"
                    : "var(--indices-border, rgba(255, 255, 255, 0.15))",
                  color: hasApiKey ? "#10b981" : "text.secondary",
                  backgroundColor: hasApiKey
                    ? "rgba(16, 185, 129, 0.08)"
                    : undefined,
                }}
              >
                {hasApiKey ? "FRED Key Active" : "API Key"}
              </Button>
            </Tooltip>

            <Tooltip title="Refresh Observations">
              <IconButton
                size="small"
                onClick={() => refetch()}
                disabled={isFetching}
                sx={{
                  borderRadius: 2,
                  border:
                    "1px solid var(--indices-border, rgba(255, 255, 255, 0.15))",
                  backgroundColor:
                    "var(--indices-card-bg, rgba(30, 41, 59, 0.4))",
                  p: 0.75,
                }}
              >
                {isFetching ? (
                  <CircularProgress size={16} />
                ) : (
                  <RefreshIcon sx={{ fontSize: 16 }} />
                )}
              </IconButton>
            </Tooltip>
          </Box>
        </Box>

        {/* Hero Banner Header */}
        <Box
          component="header"
          sx={{
            mb: 3,
            p: { xs: 2.5, sm: 3.5 },
            borderRadius: 3.5,
            background:
              activeTab === "compare"
                ? "linear-gradient(135deg, rgba(0, 221, 148, 0.14) 0%, rgba(250, 204, 21, 0.08) 55%, rgba(56, 189, 248, 0.05) 100%)"
                : activeTab === "bonds"
                  ? "linear-gradient(135deg, rgba(99, 102, 241, 0.14) 0%, rgba(16, 185, 129, 0.08) 50%, rgba(245, 158, 11, 0.04) 100%)"
                  : activeTab === "international"
                    ? "linear-gradient(135deg, rgba(14, 165, 233, 0.12) 0%, rgba(99, 102, 241, 0.08) 50%, rgba(16, 185, 129, 0.04) 100%)"
                    : "linear-gradient(135deg, rgba(79, 70, 229, 0.12) 0%, rgba(124, 58, 237, 0.06) 50%, rgba(236, 72, 153, 0.04) 100%)",
            border:
              activeTab === "compare"
                ? "1px solid rgba(0, 221, 148, 0.3)"
                : activeTab === "bonds"
                  ? "1px solid rgba(99, 102, 241, 0.28)"
                  : activeTab === "international"
                    ? "1px solid rgba(14, 165, 233, 0.25)"
                    : "1px solid rgba(99, 102, 241, 0.22)",
            position: "relative",
            overflow: "hidden",
          }}
        >
          <Stack spacing={1.5} sx={{ maxWidth: 920 }}>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1.25,
                flexWrap: "wrap",
              }}
            >
              <Chip
                label={
                  activeTab === "compare"
                    ? "Pick & Drop Comparator"
                    : activeTab === "bonds"
                      ? "Federal Reserve (FRED®) & U.S. Treasury"
                      : activeTab === "international"
                        ? "Global Equity Closes"
                        : "FRED® Market Data (T-1)"
                }
                size="small"
                sx={{
                  fontWeight: 800,
                  fontSize: "0.72rem",
                  height: 22,
                  backgroundColor:
                    activeTab === "compare"
                      ? "rgba(250, 204, 21, 0.15)"
                      : activeTab === "bonds"
                        ? "rgba(99, 102, 241, 0.15)"
                        : activeTab === "international"
                          ? "rgba(14, 165, 233, 0.15)"
                          : "rgba(16, 185, 129, 0.15)",
                  color:
                    activeTab === "compare"
                      ? "#FACC15"
                      : activeTab === "bonds"
                        ? "#818cf8"
                        : activeTab === "international"
                          ? "#0ea5e9"
                          : "#10b981",
                  border:
                    activeTab === "compare"
                      ? "1px solid rgba(250, 204, 21, 0.4)"
                      : activeTab === "bonds"
                        ? "1px solid rgba(99, 102, 241, 0.35)"
                        : activeTab === "international"
                          ? "1px solid rgba(14, 165, 233, 0.35)"
                          : "1px solid rgba(16, 185, 129, 0.35)",
                }}
              />
              <Typography
                variant="caption"
                sx={{ color: "text.secondary", fontSize: "0.78rem" }}
              >
                {activeTab === "compare"
                  ? "U.S. Equity Indices & Gold (COMEX / LBMA)"
                  : activeTab === "international"
                    ? "Global Financial Exchanges & Index Providers"
                    : "Federal Reserve Bank of St. Louis"}
                {" • Updated: "}
                {new Date(dataset.updatedAt).toLocaleDateString()}
              </Typography>
            </Box>

            <Typography
              variant="h3"
              component="h1"
              sx={{
                fontWeight: 800,
                fontSize: { xs: "1.35rem", sm: "1.75rem" },
                letterSpacing: "-0.03em",
                lineHeight: 1.2,
              }}
            >
              {activeTab === "compare"
                ? "Compare U.S. Equity & Gold Benchmarks"
                : activeTab === "bonds"
                  ? "U.S. Treasury Yields & Bond Benchmarks"
                  : activeTab === "international"
                    ? "International Benchmark Tracker"
                    : "U.S. Equity Benchmark Tracker"}
            </Typography>

            <Typography
              variant="body1"
              sx={{
                color: "text.secondary",
                fontSize: { xs: "0.82rem", sm: "0.9rem" },
                lineHeight: 1.55,
              }}
            >
              {activeTab === "compare" ? (
                <>
                  Pick and drop any combination of <strong>U.S. Equity indices</strong>{" "}
                  (<strong>S&amp;P 500</strong>, <strong>Equal Weight</strong>,{" "}
                  <strong>Nasdaq-100</strong>, <strong>Nasdaq Composite</strong>,{" "}
                  <strong>Dow 30</strong>, <strong>Russell 1000</strong>,{" "}
                  <strong>Russell 2000</strong>, <strong>MSCI USA</strong>) alongside{" "}
                  <strong>Gold</strong> to compare normalized <strong>% returns</strong>{" "}
                  and <strong>$10k growth</strong> on a single interactive chart.
                </>
              ) : activeTab === "bonds" ? (
                <>
                  Daily sovereign yield curve (<strong>3M</strong>, <strong>2Y</strong>,{" "}
                  <strong>5Y</strong>, <strong>10Y</strong>, <strong>30Y</strong>),
                  recession-warning yield spreads (<strong>10Y - 2Y</strong>,{" "}
                  <strong>10Y - 3M</strong>), 10-year real yields (<strong>TIPS</strong>),
                  and institutional fixed-income proxies (<strong>AGG</strong>,{" "}
                  <strong>TLT</strong>, <strong>LQD</strong>, <strong>HYG</strong>,{" "}
                  <strong>TIP</strong>). Click any rate to inspect its 5-year interactive graph.
                </>
              ) : activeTab === "international" ? (
                <>
                  Daily performance and 5-year interactive charts across premier
                  global equity benchmarks: <strong>FTSE 100 🇬🇧</strong>,{" "}
                  <strong>Nikkei 225 🇯🇵</strong>, <strong>DAX 40 🇩🇪</strong>,{" "}
                  <strong>Euro Stoxx 50 🇪🇺</strong>, <strong>CAC 40 🇫🇷</strong>,{" "}
                  <strong>Hang Seng 🇭🇰</strong>, <strong>TSX Composite 🇨🇦</strong>,{" "}
                  <strong>ASX 200 🇦🇺</strong>, <strong>Nifty 50 🇮🇳</strong>,{" "}
                  <strong>KOSPI 🇰🇷</strong>, and global factor benchmarks.
                </>
              ) : (
                <>
                  Daily barometer tracking <strong>S&amp;P 500</strong>,{" "}
                  <strong>S&amp;P 500 Equal Weight</strong>,{" "}
                  <strong>NASDAQ 100</strong>, <strong>Nasdaq Composite</strong>,{" "}
                  <strong>Dow Jones</strong>, <strong>Russell 1000</strong>,{" "}
                  <strong>Russell 2000</strong>, <strong>MSCI USA (PBUS)</strong>, <strong>CBOE VIX</strong>, <strong>MOVE</strong>, and <strong>Gold</strong>. Click any benchmark to inspect its
                  detailed performance graph.
                </>
              )}
            </Typography>
          </Stack>

          {/* Quick Benchmark Bar (Hidden on Compare tab which has its own Pick & Drop Palette) */}
          {activeTab === "compare" ? null : activeTab === "us" ? (
            /* U.S. Quick Benchmark Bar */
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: {
                  xs: "repeat(2, 1fr)",
                  sm: "repeat(4, 1fr)",
                  md: "repeat(6, 1fr)",
                  lg: "repeat(11, 1fr)",
                },
                gap: 1,
                mt: 2.5,
              }}
            >
              {usKpiSummary.sp && (
                <Paper
                  variant="outlined"
                  onClick={() => handleSelectSeries("SP500")}
                  sx={{
                    p: 1,
                    borderRadius: 2,
                    cursor: "pointer",
                    minWidth: 0,
                    overflow: "hidden",
                    backgroundColor:
                      selectedSeriesId === "SP500"
                        ? "rgba(99, 102, 241, 0.15)"
                        : "var(--indices-card-bg, rgba(15, 23, 42, 0.4))",
                    borderColor:
                      selectedSeriesId === "SP500"
                        ? "primary.main"
                        : "var(--indices-border, rgba(255, 255, 255, 0.08))",
                    "&:hover": { borderColor: "primary.light" },
                  }}
                >
                  <Typography
                    sx={{
                      color: "text.secondary",
                      fontWeight: 700,
                      fontSize: "0.72rem",
                    }}
                  >
                    S&amp;P 500
                  </Typography>
                  <Typography
                    sx={{ fontWeight: 800, fontSize: "0.92rem", my: 0.1 }}
                  >
                    {formatSeriesValue(usKpiSummary.sp.latestValue, "number", 2)}
                  </Typography>
                  <Typography
                    sx={{
                      color:
                        usKpiSummary.sp.change >= 0 ? "#10b981" : "#ef4444",
                      fontWeight: 700,
                      fontSize: "0.72rem",
                    }}
                  >
                    {usKpiSummary.sp.change >= 0 ? "+" : ""}
                    {usKpiSummary.sp.changePct.toFixed(2)}%
                  </Typography>
                </Paper>
              )}

              {usKpiSummary.spew && (
                <Paper
                  variant="outlined"
                  onClick={() => handleSelectSeries("SP500EW")}
                  sx={{
                    p: 1,
                    borderRadius: 2,
                    cursor: "pointer",
                    minWidth: 0,
                    overflow: "hidden",
                    backgroundColor:
                      selectedSeriesId === "SP500EW"
                        ? "rgba(16, 185, 129, 0.15)"
                        : "var(--indices-card-bg, rgba(15, 23, 42, 0.4))",
                    borderColor:
                      selectedSeriesId === "SP500EW"
                        ? "#10b981"
                        : "var(--indices-border, rgba(255, 255, 255, 0.08))",
                    "&:hover": { borderColor: "#10b981" },
                  }}
                >
                  <Typography
                    sx={{
                      color: "text.secondary",
                      fontWeight: 700,
                      fontSize: "0.72rem",
                    }}
                  >
                    S&amp;P 500 Equal Wt
                  </Typography>
                  <Typography
                    sx={{ fontWeight: 800, fontSize: "0.92rem", my: 0.1 }}
                  >
                    {formatSeriesValue(
                      usKpiSummary.spew.latestValue,
                      "number",
                      2,
                    )}
                  </Typography>
                  <Typography
                    sx={{
                      color:
                        usKpiSummary.spew.change >= 0 ? "#10b981" : "#ef4444",
                      fontWeight: 700,
                      fontSize: "0.72rem",
                    }}
                  >
                    {usKpiSummary.spew.change >= 0 ? "+" : ""}
                    {usKpiSummary.spew.changePct.toFixed(2)}%
                  </Typography>
                </Paper>
              )}

              {usKpiSummary.ndx && (
                <Paper
                  variant="outlined"
                  onClick={() => handleSelectSeries("NASDAQ100")}
                  sx={{
                    p: 1,
                    borderRadius: 2,
                    cursor: "pointer",
                    minWidth: 0,
                    overflow: "hidden",
                    backgroundColor:
                      selectedSeriesId === "NASDAQ100"
                        ? "rgba(99, 102, 241, 0.15)"
                        : "var(--indices-card-bg, rgba(15, 23, 42, 0.4))",
                    borderColor:
                      selectedSeriesId === "NASDAQ100"
                        ? "primary.main"
                        : "var(--indices-border, rgba(255, 255, 255, 0.08))",
                    "&:hover": { borderColor: "primary.light" },
                  }}
                >
                  <Typography
                    sx={{
                      color: "text.secondary",
                      fontWeight: 700,
                      fontSize: "0.72rem",
                    }}
                  >
                    NASDAQ 100
                  </Typography>
                  <Typography
                    sx={{ fontWeight: 800, fontSize: "0.92rem", my: 0.1 }}
                  >
                    {formatSeriesValue(
                      usKpiSummary.ndx.latestValue,
                      "number",
                      2,
                    )}
                  </Typography>
                  <Typography
                    sx={{
                      color:
                        usKpiSummary.ndx.change >= 0 ? "#10b981" : "#ef4444",
                      fontWeight: 700,
                      fontSize: "0.72rem",
                    }}
                  >
                    {usKpiSummary.ndx.change >= 0 ? "+" : ""}
                    {usKpiSummary.ndx.changePct.toFixed(2)}%
                  </Typography>
                </Paper>
              )}

              {usKpiSummary.nasdaqCom && (
                <Paper
                  variant="outlined"
                  onClick={() => handleSelectSeries("NASDAQCOM")}
                  sx={{
                    p: 1,
                    borderRadius: 2,
                    cursor: "pointer",
                    minWidth: 0,
                    overflow: "hidden",
                    backgroundColor:
                      selectedSeriesId === "NASDAQCOM"
                        ? "rgba(99, 102, 241, 0.15)"
                        : "var(--indices-card-bg, rgba(15, 23, 42, 0.4))",
                    borderColor:
                      selectedSeriesId === "NASDAQCOM"
                        ? "primary.main"
                        : "var(--indices-border, rgba(255, 255, 255, 0.08))",
                    "&:hover": { borderColor: "primary.light" },
                  }}
                >
                  <Typography
                    sx={{
                      color: "text.secondary",
                      fontWeight: 700,
                      fontSize: "0.72rem",
                    }}
                  >
                    Nasdaq Composite
                  </Typography>
                  <Typography
                    sx={{ fontWeight: 800, fontSize: "0.92rem", my: 0.1 }}
                  >
                    {formatSeriesValue(
                      usKpiSummary.nasdaqCom.latestValue,
                      "number",
                      2,
                    )}
                  </Typography>
                  <Typography
                    sx={{
                      color:
                        usKpiSummary.nasdaqCom.change >= 0
                          ? "#10b981"
                          : "#ef4444",
                      fontWeight: 700,
                      fontSize: "0.72rem",
                    }}
                  >
                    {usKpiSummary.nasdaqCom.change >= 0 ? "+" : ""}
                    {usKpiSummary.nasdaqCom.changePct.toFixed(2)}%
                  </Typography>
                </Paper>
              )}

              {usKpiSummary.djia && (
                <Paper
                  variant="outlined"
                  onClick={() => handleSelectSeries("DJIA")}
                  sx={{
                    p: 1,
                    borderRadius: 2,
                    cursor: "pointer",
                    minWidth: 0,
                    overflow: "hidden",
                    backgroundColor:
                      selectedSeriesId === "DJIA"
                        ? "rgba(99, 102, 241, 0.15)"
                        : "var(--indices-card-bg, rgba(15, 23, 42, 0.4))",
                    borderColor:
                      selectedSeriesId === "DJIA"
                        ? "primary.main"
                        : "var(--indices-border, rgba(255, 255, 255, 0.08))",
                    "&:hover": { borderColor: "primary.light" },
                  }}
                >
                  <Typography
                    sx={{
                      color: "text.secondary",
                      fontWeight: 700,
                      fontSize: "0.72rem",
                    }}
                  >
                    Dow Jones
                  </Typography>
                  <Typography
                    sx={{ fontWeight: 800, fontSize: "0.92rem", my: 0.1 }}
                  >
                    {formatSeriesValue(
                      usKpiSummary.djia.latestValue,
                      "number",
                      2,
                    )}
                  </Typography>
                  <Typography
                    sx={{
                      color:
                        usKpiSummary.djia.change >= 0 ? "#10b981" : "#ef4444",
                      fontWeight: 700,
                      fontSize: "0.72rem",
                    }}
                  >
                    {usKpiSummary.djia.change >= 0 ? "+" : ""}
                    {usKpiSummary.djia.changePct.toFixed(2)}%
                  </Typography>
                </Paper>
              )}

              {usKpiSummary.rui && (
                <Paper
                  variant="outlined"
                  onClick={() => handleSelectSeries("RUI")}
                  sx={{
                    p: 1,
                    borderRadius: 2,
                    cursor: "pointer",
                    minWidth: 0,
                    overflow: "hidden",
                    backgroundColor:
                      selectedSeriesId === "RUI"
                        ? "rgba(99, 102, 241, 0.15)"
                        : "var(--indices-card-bg, rgba(15, 23, 42, 0.4))",
                    borderColor:
                      selectedSeriesId === "RUI"
                        ? "primary.main"
                        : "var(--indices-border, rgba(255, 255, 255, 0.08))",
                    "&:hover": { borderColor: "primary.light" },
                  }}
                >
                  <Typography
                    sx={{
                      color: "text.secondary",
                      fontWeight: 700,
                      fontSize: "0.72rem",
                    }}
                  >
                    Russell 1000
                  </Typography>
                  <Typography
                    sx={{ fontWeight: 800, fontSize: "0.92rem", my: 0.1 }}
                  >
                    {formatSeriesValue(
                      usKpiSummary.rui.latestValue,
                      "number",
                      2,
                    )}
                  </Typography>
                  <Typography
                    sx={{
                      color:
                        usKpiSummary.rui.change >= 0 ? "#10b981" : "#ef4444",
                      fontWeight: 700,
                      fontSize: "0.72rem",
                    }}
                  >
                    {usKpiSummary.rui.change >= 0 ? "+" : ""}
                    {usKpiSummary.rui.changePct.toFixed(2)}%
                  </Typography>
                </Paper>
              )}

              {usKpiSummary.rut && (
                <Paper
                  variant="outlined"
                  onClick={() => handleSelectSeries("RUT")}
                  sx={{
                    p: 1,
                    borderRadius: 2,
                    cursor: "pointer",
                    minWidth: 0,
                    overflow: "hidden",
                    backgroundColor:
                      selectedSeriesId === "RUT"
                        ? "rgba(139, 92, 246, 0.15)"
                        : "var(--indices-card-bg, rgba(15, 23, 42, 0.4))",
                    borderColor:
                      selectedSeriesId === "RUT"
                        ? "#8b5cf6"
                        : "var(--indices-border, rgba(255, 255, 255, 0.08))",
                    "&:hover": { borderColor: "#a78bfa" },
                  }}
                >
                  <Typography
                    sx={{
                      color: "text.secondary",
                      fontWeight: 700,
                      fontSize: "0.72rem",
                    }}
                  >
                    Russell 2000
                  </Typography>
                  <Typography
                    sx={{ fontWeight: 800, fontSize: "0.92rem", my: 0.1 }}
                  >
                    {formatSeriesValue(
                      usKpiSummary.rut.latestValue,
                      "number",
                      2,
                    )}
                  </Typography>
                  <Typography
                    sx={{
                      color:
                        usKpiSummary.rut.change >= 0 ? "#10b981" : "#ef4444",
                      fontWeight: 700,
                      fontSize: "0.72rem",
                    }}
                  >
                    {usKpiSummary.rut.change >= 0 ? "+" : ""}
                    {usKpiSummary.rut.changePct.toFixed(2)}%
                  </Typography>
                </Paper>
              )}

              {usKpiSummary.msciUsa && (
                <Paper
                  variant="outlined"
                  onClick={() => handleSelectSeries("MSCI_USA")}
                  sx={{
                    p: 1,
                    borderRadius: 2,
                    cursor: "pointer",
                    minWidth: 0,
                    overflow: "hidden",
                    backgroundColor:
                      selectedSeriesId === "MSCI_USA"
                        ? "rgba(16, 185, 129, 0.15)"
                        : "var(--indices-card-bg, rgba(15, 23, 42, 0.4))",
                    borderColor:
                      selectedSeriesId === "MSCI_USA"
                        ? "#10b981"
                        : "var(--indices-border, rgba(255, 255, 255, 0.08))",
                    "&:hover": { borderColor: "#34d399" },
                  }}
                >
                  <Typography
                    sx={{
                      color: "text.secondary",
                      fontWeight: 700,
                      fontSize: "0.72rem",
                    }}
                  >
                    MSCI USA
                  </Typography>
                  <Typography
                    sx={{ fontWeight: 800, fontSize: "0.92rem", my: 0.1 }}
                  >
                    {formatSeriesValue(
                      usKpiSummary.msciUsa.latestValue,
                      "currency",
                      2,
                    )}
                  </Typography>
                  <Typography
                    sx={{
                      color:
                        usKpiSummary.msciUsa.change >= 0 ? "#10b981" : "#ef4444",
                      fontWeight: 700,
                      fontSize: "0.72rem",
                    }}
                  >
                    {usKpiSummary.msciUsa.change >= 0 ? "+" : ""}
                    {usKpiSummary.msciUsa.changePct.toFixed(2)}%
                  </Typography>
                </Paper>
              )}

              {usKpiSummary.vix && (
                <Paper
                  variant="outlined"
                  onClick={() => handleSelectSeries("VIXCLS")}
                  sx={{
                    p: 1,
                    borderRadius: 2,
                    cursor: "pointer",
                    minWidth: 0,
                    overflow: "hidden",
                    backgroundColor:
                      selectedSeriesId === "VIXCLS"
                        ? "rgba(99, 102, 241, 0.15)"
                        : "var(--indices-card-bg, rgba(15, 23, 42, 0.4))",
                    borderColor:
                      selectedSeriesId === "VIXCLS"
                        ? "primary.main"
                        : "var(--indices-border, rgba(255, 255, 255, 0.08))",
                    "&:hover": { borderColor: "primary.light" },
                  }}
                >
                  <Typography
                    sx={{
                      color: "text.secondary",
                      fontWeight: 700,
                      fontSize: "0.72rem",
                    }}
                  >
                    VIX (Equity Vol)
                  </Typography>
                  <Typography
                    sx={{ fontWeight: 800, fontSize: "0.92rem", my: 0.1 }}
                  >
                    {usKpiSummary.vix.latestValue.toFixed(2)}
                  </Typography>
                  <Typography
                    sx={{
                      color:
                        usKpiSummary.vix.latestValue > 20
                          ? "#ef4444"
                          : "#10b981",
                      fontWeight: 700,
                      fontSize: "0.72rem",
                    }}
                  >
                    {usKpiSummary.vix.change >= 0 ? "+" : ""}
                    {usKpiSummary.vix.change.toFixed(2)} pts
                  </Typography>
                </Paper>
              )}

              {usKpiSummary.move && (
                <Paper
                  variant="outlined"
                  onClick={() => handleSelectSeries("MOVE_INDEX")}
                  sx={{
                    p: 1,
                    borderRadius: 2,
                    cursor: "pointer",
                    minWidth: 0,
                    overflow: "hidden",
                    backgroundColor:
                      selectedSeriesId === "MOVE_INDEX"
                        ? "rgba(245, 158, 11, 0.15)"
                        : "var(--indices-card-bg, rgba(15, 23, 42, 0.4))",
                    borderColor:
                      selectedSeriesId === "MOVE_INDEX"
                        ? "#f59e0b"
                        : "var(--indices-border, rgba(255, 255, 255, 0.08))",
                    "&:hover": { borderColor: "#f59e0b" },
                  }}
                >
                  <Typography
                    sx={{
                      color: "text.secondary",
                      fontWeight: 700,
                      fontSize: "0.72rem",
                    }}
                  >
                    MOVE (Bond Vol)
                  </Typography>
                  <Typography
                    sx={{ fontWeight: 800, fontSize: "0.92rem", my: 0.1 }}
                  >
                    {usKpiSummary.move.latestValue.toFixed(1)}
                  </Typography>
                  <Typography
                    sx={{
                      color:
                        usKpiSummary.move.latestValue > 115
                          ? "#ef4444"
                          : "#10b981",
                      fontWeight: 700,
                      fontSize: "0.72rem",
                    }}
                  >
                    {usKpiSummary.move.change >= 0 ? "+" : ""}
                    {usKpiSummary.move.change.toFixed(1)} pts
                  </Typography>
                </Paper>
              )}

              {usKpiSummary.gold && (
                <Paper
                  variant="outlined"
                  onClick={() => handleSelectSeries("GOLD")}
                  sx={{
                    p: 1,
                    borderRadius: 2,
                    cursor: "pointer",
                    minWidth: 0,
                    overflow: "hidden",
                    backgroundColor:
                      selectedSeriesId === "GOLD"
                        ? "rgba(234, 179, 8, 0.15)"
                        : "var(--indices-card-bg, rgba(15, 23, 42, 0.4))",
                    borderColor:
                      selectedSeriesId === "GOLD"
                        ? "#eab308"
                        : "var(--indices-border, rgba(255, 255, 255, 0.08))",
                    "&:hover": { borderColor: "#facc15" },
                  }}
                >
                  <Typography
                    sx={{
                      color: "text.secondary",
                      fontWeight: 700,
                      fontSize: "0.72rem",
                    }}
                  >
                    Gold
                  </Typography>
                  <Typography
                    sx={{ fontWeight: 800, fontSize: "0.92rem", my: 0.1 }}
                  >
                    {formatSeriesValue(
                      usKpiSummary.gold.latestValue,
                      "currency",
                      2,
                    )}
                  </Typography>
                  <Typography
                    sx={{
                      color:
                        usKpiSummary.gold.change >= 0 ? "#10b981" : "#ef4444",
                      fontWeight: 700,
                      fontSize: "0.72rem",
                    }}
                  >
                    {usKpiSummary.gold.change >= 0 ? "+" : ""}
                    {usKpiSummary.gold.changePct.toFixed(2)}%
                  </Typography>
                </Paper>
              )}
            </Box>
          ) : activeTab === "international" ? (
            /* International Quick Benchmark Bar */
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: {
                  xs: "repeat(2, 1fr)",
                  sm: "repeat(4, 1fr)",
                  md: "repeat(4, 1fr)",
                  lg: "repeat(8, 1fr)",
                },
                gap: 1,
                mt: 2.5,
              }}
            >
              {intlKpiSummary.map((item) => {
                const isSelected = selectedSeriesId === item.id;
                const isPositive = item.change >= 0;

                return (
                  <Paper
                    key={item.id}
                    variant="outlined"
                    onClick={() => handleSelectSeries(item.id)}
                    sx={{
                      p: 1.25,
                      borderRadius: 2,
                      cursor: "pointer",
                      minWidth: 0,
                      overflow: "hidden",
                      backgroundColor: isSelected
                        ? "rgba(14, 165, 233, 0.16)"
                        : "var(--indices-card-bg, rgba(15, 23, 42, 0.4))",
                      borderColor: isSelected
                        ? "#0ea5e9"
                        : "var(--indices-border, rgba(255, 255, 255, 0.08))",
                      transition: "all 0.15s ease",
                      "&:hover": { borderColor: "#0ea5e9" },
                    }}
                  >
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 0.75,
                        mb: 0.3,
                        minWidth: 0,
                        overflow: "hidden",
                      }}
                    >
                      <Typography sx={{ fontSize: "0.95rem", lineHeight: 1, flexShrink: 0 }}>
                        {item.icon}
                      </Typography>
                      <Typography
                        noWrap
                        sx={{
                          color: "text.secondary",
                          fontWeight: 700,
                          fontSize: "0.74rem",
                          minWidth: 0,
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                        }}
                      >
                        {item.shortName}
                      </Typography>
                    </Box>
                    <Typography
                      sx={{ fontWeight: 800, fontSize: "0.92rem", my: 0.1 }}
                    >
                      {formatSeriesValue(item.latestValue, item.format, 2)}
                    </Typography>
                    <Typography
                      sx={{
                        color: isPositive ? "#10b981" : "#ef4444",
                        fontWeight: 700,
                        fontSize: "0.72rem",
                      }}
                    >
                      {isPositive ? "+" : ""}
                      {item.changePct.toFixed(2)}%
                    </Typography>
                  </Paper>
                );
              })}
            </Box>
          ) : (
            /* U.S. Treasury Yields & Bonds Quick Benchmark Bar */
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: {
                  xs: "repeat(auto-fit, minmax(140px, 1fr))",
                  sm: "repeat(auto-fit, minmax(160px, 1fr))",
                  md: "repeat(auto-fit, minmax(180px, 1fr))",
                },
                gap: 1.25,
                mt: 2.5,
              }}
            >
              {bondKpiSummary.map((item) => {
                const isSelected = selectedSeriesId === item.id;
                const isPositive = item.change >= 0;

                return (
                  <Paper
                    key={item.id}
                    variant="outlined"
                    onClick={() => handleSelectSeries(item.id)}
                    sx={{
                      p: 1.25,
                      borderRadius: 2,
                      cursor: "pointer",
                      minWidth: 0,
                      overflow: "hidden",
                      backgroundColor: isSelected
                        ? "rgba(99, 102, 241, 0.18)"
                        : "var(--indices-card-bg, rgba(15, 23, 42, 0.4))",
                      borderColor: isSelected
                        ? "#818cf8"
                        : "var(--indices-border, rgba(255, 255, 255, 0.08))",
                      transition: "all 0.15s ease",
                      "&:hover": { borderColor: "#818cf8" },
                    }}
                  >
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "flex-start",
                        gap: 0.75,
                        mb: 0.4,
                        minWidth: 0,
                      }}
                    >
                      <Typography sx={{ fontSize: "0.95rem", lineHeight: 1.2, flexShrink: 0, mt: "1px" }}>
                        {item.icon}
                      </Typography>
                      <Typography
                        sx={{
                          color: "text.secondary",
                          fontWeight: 700,
                          fontSize: "0.75rem",
                          lineHeight: 1.25,
                          whiteSpace: "normal",
                          wordBreak: "break-word",
                          minWidth: 0,
                        }}
                      >
                        {item.shortName}
                      </Typography>
                    </Box>
                    <Typography
                      sx={{ fontWeight: 800, fontSize: "0.95rem", my: 0.2 }}
                    >
                      {formatSeriesValue(item.latestValue, item.format, 2)}
                    </Typography>
                    <Typography
                      sx={{
                        color: isPositive ? "#10b981" : "#ef4444",
                        fontWeight: 700,
                        fontSize: "0.72rem",
                        lineHeight: 1.2,
                        whiteSpace: "normal",
                        wordBreak: "break-word",
                      }}
                    >
                      {item.format === "percent"
                        ? `${isPositive ? "+" : ""}${(item.change * 100).toFixed(0)} bps (${isPositive ? "+" : ""}${item.change.toFixed(2)}%)`
                        : `${isPositive ? "+" : ""}${item.changePct.toFixed(2)}%`}
                    </Typography>
                  </Paper>
                );
              })}
            </Box>
          )}
        </Box>

        {activeTab === "compare" ? (
          <Box sx={{ mb: 4 }}>
            <BenchmarkCompareView
              seriesMap={dataset.series}
              selectedIds={compareIds}
              onChangeSelectedIds={handleChangeCompareIds}
              onInspectSeries={handleSelectSeries}
            />
          </Box>
        ) : (
          <>
            {/* Featured Interactive Benchmark Chart */}
            <Box sx={{ mb: 3.5 }}>
              <FredSeriesChart series={activeSeries} initialRange="3M" />
            </Box>

            {/* Tab-Specific Content */}
            {activeTab === "us" ? (
              <>
                {/* S&P 500 Market Breadth & Concentration Insight Card */}
                {dataset.series.SP500 && dataset.series.SP500EW && (
                  <Box sx={{ mb: 4 }}>
                    <Sp500BreadthInsightCard
                      sp500={dataset.series.SP500}
                      sp500ew={dataset.series.SP500EW}
                      onSelectSeries={handleSelectSeries}
                    />
                  </Box>
                )}

                {/* S&P 500 Sector Composition & Rotation Tracker (Active when S&P 500 is selected) */}
                {selectedSeriesId === "SP500" && (
                  <Box sx={{ mb: 4 }}>
                    <Sp500SectorTrackerCard
                      sectors={dataset.sectors}
                      updatedAt={dataset.updatedAt}
                    />
                  </Box>
                )}
              </>
            ) : activeTab === "international" ? (
              /* International Benchmarks & Regional Overview Section */
              <Box sx={{ mb: 4 }}>
                <InternationalBenchmarksCard
                  seriesList={dataset.internationalSeries}
                  selectedSeriesId={selectedSeriesId}
                  onSelectSeries={handleSelectSeries}
                  updatedAt={dataset.updatedAt}
                />
              </Box>
            ) : (
              /* U.S. Treasury Yields & Bond Benchmarks Section */
              <Box sx={{ mb: 4 }}>
                <TreasuryYieldCurveCard
                  seriesList={dataset.bondSeries}
                  selectedSeriesId={selectedSeriesId}
                  onSelectSeries={handleSelectSeries}
                  updatedAt={dataset.updatedAt}
                />
              </Box>
            )}
          </>
        )}
      </Container>

      {/* API Key Modal Dialog */}
      <FredApiKeyDialog
        open={apiKeyDialogOpen}
        onClose={() => setApiKeyDialogOpen(false)}
        onSaved={() => refetch()}
      />

      <SiteFooter />
    </Box>
  );
}
