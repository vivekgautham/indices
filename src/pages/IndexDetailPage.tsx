import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import LaunchIcon from "@mui/icons-material/Launch";
import ShowChartIcon from "@mui/icons-material/ShowChart";
import {
  Box,
  Button,
  Card,
  CardActionArea,
  CardContent,
  Chip,
  CircularProgress,
  Container,
  Divider,
  Paper,
  Stack,
  Tooltip,
  Typography,
  useTheme,
} from "@mui/material";
import { useEffect, useMemo } from "react";
import { Link as RouterLink, useNavigate, useParams } from "react-router-dom";
import { useIndicesData, useProvidersData } from "../api/indicesApi";
import SiteFooter from "../components/layout/SiteFooter";
import { ProviderLogo } from "../components/ProviderLogo";
import ShareButton from "../components/ShareButton";
import {
  getEtfStrategyDescription,
  isActivelyManagedEtf,
} from "../utils/etfClassification";
import { INDEX_TO_FRED_SERIES_ID } from "../data/fredSeriesData";
import { usePageSeo } from "../hooks/usePageSeo";
import { getStockAnalysisEtfUrl } from "../utils/stockAnalysis";

export default function IndexDetailPage() {
  const { indexId = "" } = useParams<{ indexId: string }>();
  const navigate = useNavigate();
  const theme = useTheme();
  const { data: indices = [], isLoading: loadingIndices } = useIndicesData();
  const { data: providers = [], isLoading: loadingProviders } =
    useProvidersData();

  // Scroll to top when indexId changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [indexId]);

  // Find index by id or symbol (case-insensitive)
  const index = useMemo(() => {
    const target = indexId.trim().toLowerCase();
    if (!target) return null;
    return (
      indices.find(
        (idx) =>
          idx.id.toLowerCase() === target ||
          idx.symbol.toLowerCase() === target ||
          idx.altSymbols?.some(
            (alt) =>
              alt.toLowerCase() === target ||
              alt.toLowerCase().replace(/[^a-z0-9]/g, "") === target,
          ),
      ) || null
    );
  }, [indices, indexId]);

  // Sync SEO metadata, description, and canonical URL for index detail page
  usePageSeo(
    index
      ? {
          title: `${index.name} (${index.symbol}) | Tracking ETFs & Methodology | MarketIndices`,
          description: `${index.name} (${index.symbol}): methodology, ${index.constituentsCount} constituents, ${index.rebalanceFrequency} rebalancing, and tracking ETFs${
            index.trackingEtfs?.length
              ? ` (${index.trackingEtfs
                  .slice(0, 4)
                  .map((e) => e.ticker)
                  .join(", ")})`
              : ""
          }.`.slice(0, 160),
          canonicalPath: `/index/${index.id}/`,
        }
      : {
          title: "Global Market Indices Directory | MarketIndices",
          description:
            "Explore and compare 213+ global market benchmark indices, methodologies, and tracking ETFs.",
          canonicalPath: "/indices/",
        },
  );

  // Provider object
  const provider = useMemo(() => {
    if (!index) return null;
    return providers.find((p) => p.id === index.providerId) || null;
  }, [index, providers]);

  // Related indices from the same provider, supplemented with category/theme peers if sparse
  const { relatedIndices, isSameProviderOnly } = useMemo(() => {
    if (!index) return { relatedIndices: [], isSameProviderOnly: true };
    const sameProvider = indices.filter(
      (idx) => idx.providerId === index.providerId && idx.id !== index.id,
    );
    if (sameProvider.length >= 3) {
      return {
        relatedIndices: sameProvider.slice(0, 6),
        isSameProviderOnly: true,
      };
    }
    // Supplement with category or theme peers
    const peers = indices.filter(
      (idx) =>
        idx.id !== index.id &&
        idx.providerId !== index.providerId &&
        (idx.category === index.category ||
          (idx.assetClass === index.assetClass &&
            idx.tags.some((t) => index.tags.includes(t)))),
    );
    const combined = [...sameProvider, ...peers];
    return {
      relatedIndices: combined.slice(0, 6),
      isSameProviderOnly: false,
    };
  }, [indices, index]);

  const isLoading = loadingIndices || loadingProviders;

  if (isLoading && indices.length === 0) {
    return (
      <Container maxWidth="lg" sx={{ py: 6 }}>
        <Paper
          variant="outlined"
          sx={{
            p: 8,
            textAlign: "center",
            borderRadius: 4,
            backgroundColor: "var(--indices-subtle-bg, rgba(30, 41, 59, 0.3))",
            borderColor: "var(--indices-border, rgba(255, 255, 255, 0.12))",
            borderStyle: "dashed",
          }}
        >
          <Stack spacing={2} alignItems="center">
            <CircularProgress color="primary" />
            <Typography color="text.secondary">
              Loading benchmark details...
            </Typography>
          </Stack>
        </Paper>
      </Container>
    );
  }

  if (!index) {
    return (
      <Container maxWidth="md" sx={{ py: 8 }}>
        <Paper
          variant="outlined"
          sx={{
            p: 6,
            textAlign: "center",
            borderRadius: 4,
            backgroundColor: "var(--indices-subtle-bg, rgba(30, 41, 59, 0.3))",
            borderColor: "var(--indices-border, rgba(255, 255, 255, 0.12))",
            borderStyle: "dashed",
          }}
        >
          <Stack spacing={2} alignItems="center">
            <Typography sx={{ fontSize: "3.5rem" }}>🔍</Typography>
            <Typography variant="h4" component="h1" sx={{ fontWeight: 800 }}>
              Index Not Found
            </Typography>
            <Typography color="text.secondary" sx={{ maxWidth: 500 }}>
              No market benchmark index found matching identifier &quot;
              {indexId}&quot;.
            </Typography>
            <Button
              component={RouterLink}
              to="/indices"
              variant="contained"
              startIcon={<ArrowBackIcon />}
              sx={{ mt: 2, borderRadius: 2.5, fontWeight: 700 }}
            >
              Back to Indices
            </Button>
          </Stack>
        </Paper>
      </Container>
    );
  }

  const accentColor = theme.palette.primary.main;

  return (
    <Container
      maxWidth={false}
      sx={{
        maxWidth: 1440,
        py: { xs: 2.5, sm: 4 },
        px: { xs: 1.5, sm: 3 },
      }}
    >
      {/* Navigation Bar / Breadcrumb */}
      <Stack
        direction="row"
        alignItems="center"
        justifyContent="space-between"
        flexWrap="wrap"
        gap={1.5}
        sx={{ mb: 3.5 }}
      >
        <Button
          component={RouterLink}
          to="/indices"
          startIcon={<ArrowBackIcon />}
          sx={{
            borderRadius: 2.5,
            fontWeight: 700,
            fontSize: "0.88rem",
            color: "text.secondary",
            px: 2,
            py: 0.75,
            border: "1px solid var(--indices-border, rgba(255, 255, 255, 0.1))",
            backgroundColor: "var(--indices-subtle-bg, rgba(30, 41, 59, 0.5))",
            backdropFilter: "blur(8px)",
            "&:hover": {
              color: "text.primary",
              backgroundColor:
                "var(--indices-card-hover-bg, rgba(30, 41, 59, 0.85))",
              borderColor: "primary.light",
            },
          }}
        >
          Back to Indices
        </Button>

        <Stack
          direction="row"
          spacing={{ xs: 1, sm: 1.5 }}
          alignItems="center"
          flexWrap="wrap"
        >
          {INDEX_TO_FRED_SERIES_ID[index.id] && (
            <Button
              component={RouterLink}
              to={`/tracker?series=${INDEX_TO_FRED_SERIES_ID[index.id]}`}
              variant="contained"
              startIcon={<ShowChartIcon sx={{ fontSize: 16 }} />}
              sx={{
                borderRadius: 2.5,
                backgroundColor: "#00DD94",
                color: "#050D0A",
                fontWeight: 800,
                fontSize: "0.82rem",
                px: 2,
                py: 0.75,
                textTransform: "none",
                boxShadow: "0 4px 14px rgba(0, 221, 148, 0.3)",
                "&:hover": {
                  backgroundColor: "#00f0a0",
                },
              }}
            >
              Open in Tracker
            </Button>
          )}
          <ShareButton
            item={{
              title: `${index.name} (${index.symbol}) | Market Indices`,
              text: `Explore ${index.name} (${index.symbol}) - ${index.summary}`,
              path: `/index/${index.id}`,
            }}
            variant="outlined"
            label="Share"
            color={accentColor}
            tooltip={`Share ${index.symbol} index profile`}
            sx={{
              borderRadius: 2.5,
              fontWeight: 700,
              fontSize: "0.82rem",
              px: 2,
              py: 0.75,
            }}
          />
          {index.officialUrl && (
            <Button
              variant="outlined"
              href={index.officialUrl}
              target="_blank"
              rel="noopener noreferrer"
              endIcon={<LaunchIcon sx={{ fontSize: 14 }} />}
              sx={{
                borderRadius: 2.5,
                borderColor: `${accentColor}66`,
                color: accentColor,
                backgroundColor: `${accentColor}10`,
                fontWeight: 700,
                fontSize: "0.82rem",
                px: 2,
                py: 0.75,
                "&:hover": {
                  borderColor: accentColor,
                  backgroundColor: `${accentColor}20`,
                },
              }}
            >
              Official Factsheet
            </Button>
          )}
        </Stack>
      </Stack>

      {/* Hero Header Card */}
      <Card
        variant="outlined"
        sx={{
          mb: 4,
          p: { xs: 2.5, sm: 4 },
          borderRadius: 4,
          background: `linear-gradient(135deg, ${provider?.badgeBg || "rgba(99, 102, 241, 0.15)"} 0%, var(--indices-card-bg, rgba(15, 23, 42, 0.95)) 100%)`,
          backdropFilter: "blur(20px)",
          border: `1.5px solid ${accentColor}33`,
          boxShadow: `0 12px 36px rgba(0, 0, 0, 0.4), 0 0 30px ${accentColor}18`,
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Glow orb */}
        <Box
          sx={{
            position: "absolute",
            top: -60,
            right: -60,
            width: 260,
            height: 260,
            borderRadius: "50%",
            background: accentColor,
            opacity: 0.12,
            filter: "blur(60px)",
            pointerEvents: "none",
          }}
        />

        <Stack spacing={2.5}>
          {/* Tag row */}
          <Stack direction="row" flexWrap="wrap" alignItems="center" gap={1}>
            <Chip
              label={index.symbol}
              sx={{
                fontWeight: 800,
                fontSize: "0.88rem",
                height: 32,
                px: 0.75,
                backgroundColor: theme.palette.primary.main,
                color: theme.palette.primary.contrastText,
                borderRadius: 2,
              }}
            />

            {provider && (
              <Chip
                icon={<ProviderLogo providerId={provider.id} size={18} />}
                label={provider.name}
                sx={{
                  fontWeight: 700,
                  fontSize: "0.82rem",
                  borderColor: `${accentColor}55`,
                  color: accentColor,
                  borderRadius: 2,
                  border: "1px solid",
                  backgroundColor: `${accentColor}15`,
                  height: 32,
                  pl: 1,
                  pr: 1.25,
                  "& .MuiChip-icon": {
                    ml: 0,
                    mr: 0.75,
                  },
                  "& .MuiChip-label": {
                    pl: 0,
                    pr: 0,
                  },
                }}
              />
            )}

            <Chip
              label={index.category}
              sx={{
                fontSize: "0.8rem",
                fontWeight: 600,
                height: 32,
                px: 0.5,
                backgroundColor: "rgba(255, 255, 255, 0.08)",
                color: "text.secondary",
                borderRadius: 2,
              }}
            />

            <Chip
              label={index.region}
              sx={{
                fontSize: "0.8rem",
                fontWeight: 600,
                height: 32,
                px: 0.5,
                backgroundColor: "rgba(255, 255, 255, 0.08)",
                color: "text.secondary",
                borderRadius: 2,
              }}
            />

            {index.altSymbols && index.altSymbols.length > 0 && (
              <Typography
                variant="caption"
                sx={{ color: "text.secondary", fontWeight: 600, ml: 0.5 }}
              >
                Alt Tickers: {index.altSymbols.join(", ")}
              </Typography>
            )}
          </Stack>

          {/* Main Title */}
          <Box>
            <Typography
              variant="h3"
              component="h1"
              sx={{
                fontWeight: 800,
                letterSpacing: "-0.02em",
                color: "text.primary",
                fontSize: { xs: "1.85rem", sm: "2.5rem" },
                mb: 1,
              }}
            >
              {index.name}
            </Typography>

            <Typography
              variant="body1"
              sx={{
                color: "text.secondary",
                fontSize: { xs: "0.95rem", sm: "1.1rem" },
                lineHeight: 1.65,
                maxWidth: 1050,
              }}
            >
              {index.summary}
            </Typography>
          </Box>
        </Stack>
      </Card>

      {/* Main Grid: Specifications & Detailed Sections */}
      <Stack spacing={4}>
        {/* Key Metrics Grid */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr 1fr",
              sm: "repeat(2, 1fr)",
              md: "repeat(4, 1fr)",
            },
            gap: 2,
          }}
        >
          <Card
            variant="outlined"
            sx={{
              p: 2.5,
              borderRadius: 3,
              backgroundColor: "var(--indices-card-bg, rgba(30, 41, 59, 0.6))",
              backdropFilter: "blur(12px)",
              border:
                "1px solid var(--indices-border, rgba(255, 255, 255, 0.08))",
            }}
          >
            <Typography
              variant="caption"
              sx={{
                color: "text.secondary",
                fontWeight: 600,
                display: "block",
              }}
            >
              👥 Total Constituents
            </Typography>
            <Typography
              variant="h4"
              sx={{ fontWeight: 800, color: "text.primary", mt: 0.5 }}
            >
              {typeof index.constituentsCount === "number"
                ? index.constituentsCount.toLocaleString()
                : index.constituentsCount}
            </Typography>
            <Typography variant="caption" sx={{ color: "text.secondary" }}>
              Active basket members
            </Typography>
          </Card>

          <Card
            variant="outlined"
            sx={{
              p: 2.5,
              borderRadius: 3,
              backgroundColor: "var(--indices-card-bg, rgba(30, 41, 59, 0.6))",
              backdropFilter: "blur(12px)",
              border:
                "1px solid var(--indices-border, rgba(255, 255, 255, 0.08))",
            }}
          >
            <Typography
              variant="caption"
              sx={{
                color: "text.secondary",
                fontWeight: 600,
                display: "block",
              }}
            >
              ⚖️ Weighting Scheme
            </Typography>
            <Typography
              variant="h6"
              sx={{
                fontWeight: 800,
                color: "text.primary",
                mt: 0.5,
                lineHeight: 1.3,
              }}
            >
              {index.weightingMethodology}
            </Typography>
            <Typography variant="caption" sx={{ color: "text.secondary" }}>
              Portfolio weighting rule
            </Typography>
          </Card>

          <Card
            variant="outlined"
            sx={{
              p: 2.5,
              borderRadius: 3,
              backgroundColor: "var(--indices-card-bg, rgba(30, 41, 59, 0.6))",
              backdropFilter: "blur(12px)",
              border:
                "1px solid var(--indices-border, rgba(255, 255, 255, 0.08))",
            }}
          >
            <Typography
              variant="caption"
              sx={{
                color: "text.secondary",
                fontWeight: 600,
                display: "block",
              }}
            >
              🔄 Rebalance Cadence
            </Typography>
            <Typography
              variant="h6"
              sx={{
                fontWeight: 800,
                color: "text.primary",
                mt: 0.5,
                lineHeight: 1.3,
              }}
            >
              {index.rebalanceFrequency}
            </Typography>
            <Typography variant="caption" sx={{ color: "text.secondary" }}>
              Review & reconstitution
            </Typography>
          </Card>

          <Card
            variant="outlined"
            sx={{
              p: 2.5,
              borderRadius: 3,
              backgroundColor: "var(--indices-card-bg, rgba(30, 41, 59, 0.6))",
              backdropFilter: "blur(12px)",
              border:
                "1px solid var(--indices-border, rgba(255, 255, 255, 0.08))",
            }}
          >
            <Typography
              variant="caption"
              sx={{
                color: "text.secondary",
                fontWeight: 600,
                display: "block",
              }}
            >
              🚀 Launch Inception Year
            </Typography>
            <Typography
              variant="h4"
              sx={{ fontWeight: 800, color: "text.primary", mt: 0.5 }}
            >
              {index.launchYear}
            </Typography>
            <Typography variant="caption" sx={{ color: "text.secondary" }}>
              Official benchmark launch
            </Typography>
          </Card>
        </Box>

        {/* Detailed Narrative & Tracking ETFs */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", lg: "1.7fr 1fr" },
            gap: 3,
          }}
        >
          {/* Left Column: Methodology & Criteria */}
          <Stack spacing={3}>
            {/* Overview Card */}
            <Card
              variant="outlined"
              sx={{
                p: { xs: 2.5, sm: 3.5 },
                borderRadius: 3.5,
                backgroundColor:
                  "var(--indices-card-bg, rgba(30, 41, 59, 0.6))",
                border:
                  "1px solid var(--indices-border, rgba(255, 255, 255, 0.08))",
              }}
            >
              <Typography
                variant="h6"
                sx={{ fontWeight: 800, color: "text.primary", mb: 1.5 }}
              >
                📖 Benchmark Methodology & Description
              </Typography>
              <Typography
                variant="body1"
                sx={{ color: "text.secondary", lineHeight: 1.75 }}
              >
                {index.description}
              </Typography>
            </Card>

            {/* Inclusion Criteria */}
            {index.eligibilityCriteria &&
              index.eligibilityCriteria.length > 0 && (
                <Card
                  variant="outlined"
                  sx={{
                    p: { xs: 2.5, sm: 3.5 },
                    borderRadius: 3.5,
                    backgroundColor:
                      "var(--indices-card-bg, rgba(30, 41, 59, 0.6))",
                    border:
                      "1px solid var(--indices-border, rgba(255, 255, 255, 0.08))",
                  }}
                >
                  <Typography
                    variant="h6"
                    sx={{ fontWeight: 800, color: "text.primary", mb: 2 }}
                  >
                    📋 Constituent Inclusion & Eligibility Criteria
                  </Typography>
                  <Stack spacing={1.5}>
                    {index.eligibilityCriteria.map((crit, idx) => (
                      <Box
                        key={idx}
                        sx={{
                          display: "flex",
                          alignItems: "flex-start",
                          gap: 1.5,
                        }}
                      >
                        <CheckCircleOutlineIcon
                          sx={{
                            fontSize: 20,
                            color: accentColor,
                            mt: "2px",
                            flexShrink: 0,
                          }}
                        />
                        <Typography
                          variant="body1"
                          sx={{ color: "text.secondary", lineHeight: 1.5 }}
                        >
                          {crit}
                        </Typography>
                      </Box>
                    ))}
                  </Stack>
                </Card>
              )}

            {/* Key Characteristics */}
            {index.keyCharacteristics &&
              index.keyCharacteristics.length > 0 && (
                <Card
                  variant="outlined"
                  sx={{
                    p: { xs: 2.5, sm: 3.5 },
                    borderRadius: 3.5,
                    backgroundColor:
                      "var(--indices-card-bg, rgba(30, 41, 59, 0.6))",
                    border:
                      "1px solid var(--indices-border, rgba(255, 255, 255, 0.08))",
                  }}
                >
                  <Typography
                    variant="h6"
                    sx={{ fontWeight: 800, color: "text.primary", mb: 2 }}
                  >
                    ⭐ Key Benchmark Highlights
                  </Typography>
                  <Stack spacing={1.5}>
                    {index.keyCharacteristics.map((char, idx) => (
                      <Box
                        key={idx}
                        sx={{
                          display: "flex",
                          alignItems: "flex-start",
                          gap: 1.5,
                        }}
                      >
                        <Box
                          component="span"
                          sx={{
                            width: 8,
                            height: 8,
                            borderRadius: "50%",
                            backgroundColor: "primary.light",
                            mt: 1,
                            flexShrink: 0,
                          }}
                        />
                        <Typography
                          variant="body1"
                          sx={{ color: "#cbd5e1", lineHeight: 1.5 }}
                        >
                          {char}
                        </Typography>
                      </Box>
                    ))}
                  </Stack>
                </Card>
              )}

            {/* Tags */}
            <Stack direction="row" flexWrap="wrap" gap={1}>
              {index.tags.map((tag) => (
                <Chip
                  key={tag}
                  label={`# ${tag}`}
                  sx={{
                    borderRadius: 2,
                    backgroundColor: "rgba(255, 255, 255, 0.05)",
                    color: "text.secondary",
                    fontSize: "0.8rem",
                    fontWeight: 600,
                  }}
                />
              ))}
            </Stack>
          </Stack>

          {/* Right Column: Tracking ETFs & Provider Spotlight */}
          <Stack spacing={3}>
            {/* Top Tracking ETFs */}
            {index.trackingEtfs && index.trackingEtfs.length > 0 && (
              <Card
                variant="outlined"
                sx={{
                  p: { xs: 2.5, sm: 3 },
                  borderRadius: 3.5,
                  backgroundColor:
                    "var(--indices-card-bg, rgba(30, 41, 59, 0.6))",
                  border:
                    "1px solid var(--indices-border, rgba(255, 255, 255, 0.08))",
                }}
              >
                <Typography
                  variant="h6"
                  sx={{ fontWeight: 800, color: "text.primary", mb: 2 }}
                >
                  📦 Benchmark Tracking ETFs & Funds
                </Typography>
                <Stack spacing={1.5}>
                  {index.trackingEtfs.map((etf) => (
                    <Box
                      key={etf.ticker}
                      sx={{
                        p: 1.75,
                        borderRadius: 2.5,
                        backgroundColor:
                          "var(--indices-subtle-bg, rgba(15, 23, 42, 0.7))",
                        border:
                          "1px solid var(--indices-border, rgba(255, 255, 255, 0.08))",
                        transition: "all 0.2s ease",
                        "&:hover": {
                          borderColor: "primary.light",
                          backgroundColor:
                            "var(--indices-card-hover-bg, rgba(15, 23, 42, 0.95))",
                        },
                      }}
                    >
                      <Stack
                        direction="row"
                        justifyContent="space-between"
                        alignItems="center"
                        flexWrap="wrap"
                        gap={1}
                        sx={{ mb: 0.75 }}
                      >
                        <Stack
                          direction="row"
                          alignItems="center"
                          spacing={1}
                          flexWrap="wrap"
                        >
                          {(() => {
                            const url = getStockAnalysisEtfUrl(
                              etf.ticker,
                              etf.hasStockAnalysis,
                            );
                            const isActive = isActivelyManagedEtf(etf);
                            const strategyDesc = getEtfStrategyDescription(etf);

                            return (
                              <>
                                {url ? (
                                  <>
                                    <Chip
                                      component="a"
                                      href={url}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      clickable
                                      label={etf.ticker}
                                      size="small"
                                      sx={{
                                        fontWeight: 800,
                                        backgroundColor:
                                          "rgba(99, 102, 241, 0.25)",
                                        color: "primary.light",
                                        border:
                                          "1px solid rgba(99, 102, 241, 0.4)",
                                        borderRadius: 1.5,
                                        cursor: "pointer",
                                        textDecoration: "none",
                                        "&:hover": {
                                          backgroundColor:
                                            "rgba(99, 102, 241, 0.4)",
                                        },
                                      }}
                                    />
                                    <Tooltip
                                      title={`View ${etf.ticker} on Stock Analysis`}
                                      arrow
                                    >
                                      <Button
                                        component="a"
                                        href={url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        size="small"
                                        endIcon={
                                          <LaunchIcon
                                            sx={{
                                              fontSize: "11px !important",
                                            }}
                                          />
                                        }
                                        sx={{
                                          textTransform: "none",
                                          fontSize: "0.72rem",
                                          fontWeight: 600,
                                          color: "primary.light",
                                          py: 0.2,
                                          px: 0.9,
                                          height: 24,
                                          borderRadius: 1.5,
                                          backgroundColor:
                                            "rgba(99, 102, 241, 0.12)",
                                          border:
                                            "1px solid rgba(99, 102, 241, 0.25)",
                                          textDecoration: "none",
                                          "&:hover": {
                                            backgroundColor:
                                              "rgba(99, 102, 241, 0.25)",
                                            color: "#ffffff",
                                            borderColor:
                                              "rgba(99, 102, 241, 0.5)",
                                          },
                                        }}
                                      >
                                        Stock Analysis
                                      </Button>
                                    </Tooltip>
                                  </>
                                ) : (
                                  <Chip
                                    label={etf.ticker}
                                    size="small"
                                    sx={{
                                      fontWeight: 800,
                                      backgroundColor:
                                        "rgba(148, 163, 184, 0.12)",
                                      color: "text.secondary",
                                      border:
                                        "1px solid rgba(148, 163, 184, 0.25)",
                                      borderRadius: 1.5,
                                    }}
                                  />
                                )}

                                <Tooltip
                                  title={strategyDesc}
                                  arrow
                                  placement="top"
                                >
                                  <Chip
                                    label={
                                      isActive
                                        ? "Active Benchmark"
                                        : "Passive Replication"
                                    }
                                    size="small"
                                    sx={{
                                      fontWeight: 700,
                                      fontSize: "0.68rem",
                                      height: 22,
                                      borderRadius: 1,
                                      backgroundColor: isActive
                                        ? "rgba(245, 158, 11, 0.15)"
                                        : "rgba(16, 185, 129, 0.12)",
                                      color: isActive ? "#f59e0b" : "#10b981",
                                      border: isActive
                                        ? "1px solid rgba(245, 158, 11, 0.35)"
                                        : "1px solid rgba(16, 185, 129, 0.28)",
                                      cursor: "help",
                                    }}
                                  />
                                </Tooltip>
                              </>
                            );
                          })()}
                        </Stack>
                        {etf.aum && (
                          <Typography
                            variant="caption"
                            sx={{
                              color: "primary.light",
                              fontWeight: 800,
                              fontSize: "0.78rem",
                            }}
                          >
                            AUM: {etf.aum}
                          </Typography>
                        )}
                      </Stack>
                      <Typography
                        variant="body2"
                        sx={{ fontWeight: 600, color: "text.primary" }}
                      >
                        {etf.name}
                      </Typography>
                      {etf.strategyNote && (
                        <Typography
                          variant="caption"
                          sx={{
                            display: "block",
                            mt: 0.5,
                            color: "#94a3b8",
                            fontSize: "0.74rem",
                            fontStyle: "italic",
                          }}
                        >
                          ℹ️ {etf.strategyNote}
                        </Typography>
                      )}
                    </Box>
                  ))}
                </Stack>
              </Card>
            )}

            {/* Provider Info Card */}
            {provider && (
              <Card
                variant="outlined"
                sx={{
                  p: { xs: 2.5, sm: 3 },
                  borderRadius: 3.5,
                  background: `linear-gradient(135deg, ${provider.badgeBg} 0%, var(--indices-card-bg, rgba(15, 23, 42, 0.85)) 100%)`,
                  border: `1.5px solid ${accentColor}33`,
                }}
              >
                <Stack spacing={1.5}>
                  <Stack direction="row" alignItems="center" spacing={1.25}>
                    <ProviderLogo providerId={provider.id} size={32} />
                    <Box>
                      <Stack direction="row" alignItems="center" spacing={1}>
                        <Chip
                          label={provider.shortName}
                          size="small"
                          sx={{
                            backgroundColor: accentColor,
                            color: "#ffffff",
                            fontWeight: 800,
                            borderRadius: 1.5,
                          }}
                        />
                        <Typography
                          variant="subtitle1"
                          sx={{ fontWeight: 800, color: "text.primary" }}
                        >
                          {provider.name}
                        </Typography>
                      </Stack>
                    </Box>
                  </Stack>

                  <Typography
                    variant="body2"
                    sx={{ color: "text.secondary", fontSize: "0.85rem" }}
                  >
                    {provider.tagline}
                  </Typography>

                  <Divider sx={{ borderColor: "rgba(255, 255, 255, 0.08)" }} />

                  <Box>
                    <Typography
                      variant="caption"
                      sx={{ color: "text.secondary", display: "block" }}
                    >
                      🏢 Headquarters
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{ fontWeight: 700, color: "text.primary" }}
                    >
                      {provider.headquarters}
                    </Typography>
                  </Box>

                  <Box>
                    <Typography
                      variant="caption"
                      sx={{ color: "text.secondary", display: "block" }}
                    >
                      🏛️ Founded / Inception
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{ fontWeight: 700, color: "text.primary" }}
                    >
                      {provider.founded}
                    </Typography>
                  </Box>

                  <Button
                    variant="outlined"
                    href={provider.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    endIcon={<LaunchIcon sx={{ fontSize: 13 }} />}
                    sx={{
                      mt: 1,
                      borderColor: `${accentColor}66`,
                      color: "#ffffff",
                      backgroundColor: `${accentColor}15`,
                      fontWeight: 700,
                      fontSize: "0.78rem",
                      borderRadius: 2,
                      "&:hover": {
                        borderColor: accentColor,
                        backgroundColor: `${accentColor}30`,
                      },
                    }}
                  >
                    Visit {provider.shortName} Website
                  </Button>
                </Stack>
              </Card>
            )}
          </Stack>
        </Box>

        {/* Related Indices Section */}
        {relatedIndices.length > 0 && (
          <Box sx={{ pt: 2 }}>
            <Typography
              variant="h5"
              component="h2"
              sx={{ fontWeight: 800, color: "text.primary", mb: 2 }}
            >
              {isSameProviderOnly
                ? `🔗 More Famous Indices from ${provider?.shortName || "Same Provider"}`
                : "🔗 Related & Benchmark Peers"}
            </Typography>

            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: {
                  xs: "1fr",
                  sm: "repeat(2, 1fr)",
                  md: "repeat(3, 1fr)",
                },
                gap: 2,
              }}
            >
              {relatedIndices.map((rel) => (
                <Card
                  key={rel.id}
                  variant="outlined"
                  sx={{
                    borderRadius: 3,
                    backgroundColor:
                      "var(--indices-card-bg, rgba(30, 41, 59, 0.6))",
                    border:
                      "1px solid var(--indices-border, rgba(255, 255, 255, 0.08))",
                    transition: "all 0.2s ease",
                    "&:hover": {
                      borderColor: accentColor,
                      transform: "translateY(-3px)",
                    },
                  }}
                >
                  <CardActionArea
                    onClick={() => navigate(`/index/${rel.id}`)}
                    sx={{ p: 2, height: "100%" }}
                  >
                    <CardContent sx={{ p: 0, "&:last-child": { pb: 0 } }}>
                      <Stack
                        direction="row"
                        justifyContent="space-between"
                        alignItems="center"
                        sx={{ mb: 0.75 }}
                      >
                        <Chip
                          label={rel.symbol}
                          size="small"
                          sx={{
                            fontWeight: 800,
                            backgroundColor: accentColor,
                            color: "#ffffff",
                            borderRadius: 1.5,
                          }}
                        />
                        <Typography
                          variant="caption"
                          sx={{ color: "text.secondary", fontWeight: 600 }}
                        >
                          {rel.assetClass}
                        </Typography>
                      </Stack>

                      <Box sx={{ mb: 1 }}>
                        <Chip
                          label={rel.category}
                          size="small"
                          sx={{
                            fontSize: "0.68rem",
                            fontWeight: 600,
                            backgroundColor: "rgba(255, 255, 255, 0.06)",
                            color: "#cbd5e1",
                            borderRadius: 1,
                            maxWidth: "100%",
                            height: "auto",
                            py: 0.25,
                            "& .MuiChip-label": {
                              whiteSpace: "normal",
                              lineHeight: 1.3,
                            },
                          }}
                        />
                      </Box>

                      <Typography
                        variant="subtitle1"
                        sx={{ fontWeight: 800, color: "text.primary", mb: 0.5 }}
                      >
                        {rel.name}
                      </Typography>

                      <Typography
                        variant="body2"
                        sx={{
                          color: "text.secondary",
                          fontSize: "0.8rem",
                          display: "-webkit-box",
                          WebkitLineClamp: 2,
                          WebkitBoxOrient: "vertical",
                          overflow: "hidden",
                        }}
                      >
                        {rel.summary}
                      </Typography>
                    </CardContent>
                  </CardActionArea>
                </Card>
              ))}
            </Box>
          </Box>
        )}
      </Stack>

      {/* Page Footer */}
      <SiteFooter />
    </Container>
  );
}
