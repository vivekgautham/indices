import AccountBalanceOutlinedIcon from "@mui/icons-material/AccountBalanceOutlined";
import CalendarMonthOutlinedIcon from "@mui/icons-material/CalendarMonthOutlined";
import GavelOutlinedIcon from "@mui/icons-material/GavelOutlined";
import HomeOutlinedIcon from "@mui/icons-material/HomeOutlined";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import LayersOutlinedIcon from "@mui/icons-material/LayersOutlined";
import MoreHorizIcon from "@mui/icons-material/MoreHoriz";
import PublicOutlinedIcon from "@mui/icons-material/PublicOutlined";
import ShowChartIcon from "@mui/icons-material/ShowChart";
import {
  AppBar,
  Box,
  Button,
  Chip,
  Container,
  ListItemIcon,
  ListItemText,
  Menu,
  MenuItem,
  Stack,
  Toolbar,
  Typography,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import React, { useMemo, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { AppLogo } from "../common/AppLogo";
import ShareButton from "../ShareButton";

export interface NavItem {
  id: string;
  label: string;
  to: string;
  icon: React.ReactNode;
  badge?: {
    label: string;
    color?: "default" | "primary" | "secondary" | "success" | "warning";
  };
  isActive: (pathname: string) => boolean;
}

export const NAV_ITEMS: NavItem[] = [
  {
    id: "home",
    label: "Home",
    to: "/",
    icon: <HomeOutlinedIcon sx={{ fontSize: 18 }} />,
    isActive: (pathname) => pathname === "/" || pathname === "",
  },
  {
    id: "indices",
    label: "Indices",
    to: "/indices",
    icon: <LayersOutlinedIcon sx={{ fontSize: 18 }} />,
    isActive: (pathname) =>
      pathname.startsWith("/indices") || pathname.startsWith("/index/"),
  },
  {
    id: "tracker",
    label: "Tracker",
    to: "/tracker",
    icon: <ShowChartIcon sx={{ fontSize: 18 }} />,
    isActive: (pathname) =>
      pathname.startsWith("/tracker") ||
      pathname.startsWith("/benchmark-tracker"),
  },
  {
    id: "13f",
    label: "13F",
    to: "/13f",
    icon: <AccountBalanceOutlinedIcon sx={{ fontSize: 18 }} />,
    isActive: (pathname) =>
      pathname.startsWith("/13f") || pathname.startsWith("/filings"),
  },
  {
    id: "stock-act",
    label: "STOCK",
    to: "/stock-act",
    icon: <GavelOutlinedIcon sx={{ fontSize: 18 }} />,
    isActive: (pathname) =>
      pathname.startsWith("/stock-act") || pathname.startsWith("/congress"),
  },
  {
    id: "events",
    label: "Events",
    to: "/events",
    icon: <CalendarMonthOutlinedIcon sx={{ fontSize: 18 }} />,
    isActive: (pathname) =>
      pathname.startsWith("/events") || pathname.startsWith("/calendar"),
  },
  {
    id: "markets",
    label: "Markets",
    to: "/markets",
    icon: <PublicOutlinedIcon sx={{ fontSize: 18 }} />,
    isActive: (pathname) =>
      pathname.startsWith("/markets") || pathname.startsWith("/exchanges"),
  },
];

// Desktop shows first 5 primary tabs directly (Home, Indices, Tracker, 13F, STOCK Act) + More;
// Mobile keeps 4 primary tabs + More (with STOCK Act at the top of More) so tabs never cramp.
export const DESKTOP_PRIMARY_NAV_ITEMS: NavItem[] = NAV_ITEMS.slice(0, 5);
export const PRIMARY_NAV_ITEMS: NavItem[] = NAV_ITEMS.slice(0, 4);

const TERMS_NAV_ITEM: NavItem = {
  id: "terms",
  label: "Terms & Legal",
  to: "/terms",
  icon: <InfoOutlinedIcon sx={{ fontSize: 18 }} />,
  isActive: (pathname) =>
    pathname.startsWith("/terms") ||
    pathname.startsWith("/disclaimer") ||
    pathname.startsWith("/terms-of-use"),
};

export const DESKTOP_MORE_NAV_ITEMS: NavItem[] = [
  ...NAV_ITEMS.slice(5),
  TERMS_NAV_ITEM,
];

export const MORE_NAV_ITEMS: NavItem[] = [
  ...NAV_ITEMS.slice(4),
  TERMS_NAV_ITEM,
];

export const AppNavbar: React.FC = () => {
  const theme = useTheme();
  const location = useLocation();
  const isSmUp = useMediaQuery(theme.breakpoints.up("sm"));
  const isMdUp = useMediaQuery(theme.breakpoints.up("md"));
  const isLgUp = useMediaQuery(theme.breakpoints.up("lg"));

  const activeMoreNavItems = isMdUp ? DESKTOP_MORE_NAV_ITEMS : MORE_NAV_ITEMS;

  // More menu anchor state (shared for desktop "More" button and mobile "More" tab)
  const [moreMenuAnchor, setMoreMenuAnchor] = useState<null | HTMLElement>(
    null,
  );
  const isMoreMenuOpen = Boolean(moreMenuAnchor);

  const handleOpenMoreMenu = (event: React.MouseEvent<HTMLElement>) => {
    setMoreMenuAnchor(event.currentTarget);
  };

  const handleCloseMoreMenu = () => {
    setMoreMenuAnchor(null);
  };

  const isMoreActive = useMemo(() => {
    return activeMoreNavItems.some((item) => item.isActive(location.pathname));
  }, [activeMoreNavItems, location.pathname]);

  const shareItem = useMemo(() => {
    const fullPath = `${location.pathname}${location.search}`;
    if (
      location.pathname.startsWith("/tracker") ||
      location.pathname.startsWith("/benchmark-tracker")
    ) {
      return {
        title: "FRED Benchmark Tracker | U.S. Equity & Macroeconomic Indexes",
        text: "Explore daily and historical charts for major US equity benchmarks from FRED.",
        path: fullPath,
      };
    }
    if (
      location.pathname.startsWith("/13f") ||
      location.pathname.startsWith("/filings")
    ) {
      return {
        title:
          "Top 100 Institutional 13F Filings & Smart Money Portfolios | Market Indices",
        text: "Explore Form 13F-HR quarterly equity holdings of the world's premier 100 institutional managers and hedge funds.",
        path: fullPath,
      };
    }
    if (
      location.pathname.startsWith("/stock-act") ||
      location.pathname.startsWith("/congress")
    ) {
      return {
        title:
          "Congressional Stock Trades (STOCK act PTR Disclosures) | Market Indices",
        text: "Track official U.S. House STOCK act Periodic Transaction Reports (PTRs), most active tickers, and direct source PDFs.",
        path: fullPath,
      };
    }
    if (
      location.pathname.startsWith("/events") ||
      location.pathname.startsWith("/calendar")
    ) {
      return {
        title: "Market Events & Index Rebalance Calendar | Market Indices",
        text: "Institutional calendar tracking index reconstitutions, quadruple witching, options expirations, and FOMC meetings.",
        path: fullPath,
      };
    }
    if (
      location.pathname.startsWith("/markets") ||
      location.pathname.startsWith("/exchanges")
    ) {
      return {
        title: "World Exchanges & Markets | Market Indices",
        text: "Real-time trading status, session countdowns, and trading hours across the world's top 30 financial exchanges.",
        path: fullPath,
      };
    }
    if (location.pathname.startsWith("/index/")) {
      return {
        title:
          document.title || "Market Benchmark Index Profile | Market Indices",
        text: "Explore market benchmark index details, tracking ETFs, and methodologies.",
        path: fullPath,
      };
    }
    return {
      title:
        "Market Indices Explorer | Global Benchmark Catalog & ETF Trackers",
      text: "Explore and compare global market benchmark indices, tracking ETFs, and constituent methodologies.",
      path: fullPath,
    };
  }, [location.pathname, location.search]);

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        top: 0,
        zIndex: 1100,
        backdropFilter: "blur(14px)",
        backgroundColor: "var(--indices-navbar-bg, rgba(15, 23, 42, 0.88))",
        borderBottom:
          "1px solid var(--indices-border, rgba(255, 255, 255, 0.08))",
        color: "text.primary",
        transition: "background-color 0.2s ease, border-color 0.2s ease",
      }}
    >
      <Container maxWidth={false} sx={{ px: { xs: 1.25, sm: 2.5, lg: 3 } }}>
        <Toolbar
          disableGutters
          sx={{
            minHeight: { xs: 52, sm: 58, md: 62 },
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: { xs: 1, sm: 1.5, md: 2 },
          }}
        >
          {/* Left: Brand Logo & Title (Protected against shrinking) */}
          <Box
            component={Link}
            to="/"
            onClick={() => {
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            sx={{
              display: "flex",
              alignItems: "center",
              gap: { xs: 0.75, sm: 1.2 },
              textDecoration: "none",
              color: "inherit",
              cursor: "pointer",
              py: 0.5,
              flexShrink: 0,
              "&:hover .brand-text": {
                opacity: 0.9,
              },
            }}
          >
            <AppLogo size={32} showGlow />
            <Box>
              <Typography
                className="brand-text"
                sx={{
                  fontWeight: 800,
                  fontSize: { xs: "0.95rem", sm: "1.1rem", lg: "1.18rem" },
                  letterSpacing: "-0.025em",
                  lineHeight: 1.1,
                  background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 100%)`,
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  display: "flex",
                  alignItems: "center",
                  whiteSpace: "nowrap",
                }}
              >
                Market Indices
              </Typography>
              <Typography
                variant="caption"
                sx={{
                  display: { xs: "none", lg: "block" },
                  fontSize: "0.66rem",
                  color: "text.secondary",
                  fontWeight: 600,
                  letterSpacing: "0.04em",
                  textTransform: "uppercase",
                  lineHeight: 1,
                  mt: 0.2,
                }}
              >
                Global Benchmark Catalog
              </Typography>
            </Box>
          </Box>

          {/* Center (Desktop md+ only): 5 Primary Tabs + "..." More */}
          <Stack
            direction="row"
            alignItems="center"
            spacing={{ md: 1.1, lg: 1.75 }}
            sx={{
              display: { xs: "none", md: "flex" },
              py: 0.5,
              flexShrink: 1,
              minWidth: 0,
            }}
          >
            {DESKTOP_PRIMARY_NAV_ITEMS.map((item) => {
              const active = item.isActive(location.pathname);
              return (
                <Button
                  key={item.id}
                  component={Link}
                  to={item.to}
                  onClick={() => {
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  startIcon={item.icon}
                  sx={{
                    position: "relative",
                    textTransform: "none",
                    fontWeight: active ? 800 : 600,
                    fontSize: { md: "0.82rem", lg: "0.85rem" },
                    letterSpacing: "-0.01em",
                    px: { md: 1.35, lg: 1.75 },
                    py: 0.7,
                    borderRadius: 2,
                    color: active ? "text.primary" : "text.secondary",
                    backgroundColor: active
                      ? "var(--indices-subtle-bg, rgba(0, 221, 148, 0.12))"
                      : "transparent",
                    border: "1px solid",
                    borderColor: active
                      ? `${theme.palette.primary.main}55`
                      : "transparent",
                    transition: "all 0.18s ease-in-out",
                    whiteSpace: "nowrap",
                    "&:hover": {
                      color: "text.primary",
                      backgroundColor:
                        "var(--indices-card-hover-bg, rgba(255, 255, 255, 0.06))",
                      borderColor: active
                        ? theme.palette.primary.main
                        : "var(--indices-border, rgba(255, 255, 255, 0.1))",
                    },
                    "&::after": active
                      ? {
                          content: '""',
                          position: "absolute",
                          bottom: -2,
                          left: "20%",
                          right: "20%",
                          height: "2.5px",
                          borderRadius: "3px 3px 0 0",
                          backgroundColor: theme.palette.primary.main,
                          boxShadow: `0 0 8px ${theme.palette.primary.main}`,
                        }
                      : {},
                  }}
                >
                  <span>{item.label}</span>
                  {item.badge && (
                    <Chip
                      label={item.badge.label}
                      size="small"
                      color={item.badge.color}
                      sx={{
                        ml: 0.75,
                        height: 16,
                        fontSize: "0.62rem",
                        fontWeight: 800,
                        px: 0.2,
                        textTransform: "uppercase",
                        letterSpacing: "0.04em",
                        "& .MuiChip-label": {
                          px: 0.6,
                        },
                      }}
                    />
                  )}
                </Button>
              );
            })}

            {/* Desktop "..." More Button for 5th+ Tabs (Events, Markets, Terms, etc.) */}
            <Button
              onClick={handleOpenMoreMenu}
              startIcon={<MoreHorizIcon sx={{ fontSize: 18 }} />}
              sx={{
                position: "relative",
                textTransform: "none",
                fontWeight: isMoreActive ? 800 : 600,
                fontSize: { md: "0.82rem", lg: "0.85rem" },
                letterSpacing: "-0.01em",
                px: { md: 1.25, lg: 1.6 },
                py: 0.7,
                borderRadius: 2,
                color: isMoreActive ? "text.primary" : "text.secondary",
                backgroundColor: isMoreActive
                  ? "var(--indices-subtle-bg, rgba(0, 221, 148, 0.12))"
                  : "transparent",
                border: "1px solid",
                borderColor: isMoreActive
                  ? `${theme.palette.primary.main}55`
                  : "transparent",
                transition: "all 0.18s ease-in-out",
                whiteSpace: "nowrap",
                "&:hover": {
                  color: "text.primary",
                  backgroundColor:
                    "var(--indices-card-hover-bg, rgba(255, 255, 255, 0.06))",
                  borderColor: isMoreActive
                    ? theme.palette.primary.main
                    : "var(--indices-border, rgba(255, 255, 255, 0.1))",
                },
                "&::after": isMoreActive
                  ? {
                      content: '""',
                      position: "absolute",
                      bottom: -2,
                      left: "20%",
                      right: "20%",
                      height: "2.5px",
                      borderRadius: "3px 3px 0 0",
                      backgroundColor: theme.palette.primary.main,
                      boxShadow: `0 0 8px ${theme.palette.primary.main}`,
                    }
                  : {},
              }}
            >
              <span>More</span>
            </Button>
          </Stack>

          {/* Right: Share View Button (Strict flexShrink: 0 so it never disappears) */}
          <Box sx={{ flexShrink: 0, display: "flex", alignItems: "center" }}>
            <ShareButton
              item={shareItem}
              label={isLgUp ? "Share View" : isSmUp ? "Share" : undefined}
              variant={isSmUp ? "outlined" : "icon"}
              size="small"
              tooltip="Share current page or filtered view"
              sx={{
                borderRadius: 2,
                px: { xs: 0.75, sm: 1.25, lg: 1.5 },
                py: 0.45,
                fontWeight: 700,
                fontSize: { xs: "0.74rem", sm: "0.78rem" },
                textTransform: "none",
                borderColor: "var(--indices-border, rgba(0, 221, 148, 0.2))",
                backgroundColor:
                  "var(--indices-subtle-bg, rgba(0, 221, 148, 0.08))",
                color: "text.primary",
                "&:hover": {
                  backgroundColor:
                    "var(--indices-card-hover-bg, rgba(16, 36, 28, 0.92))",
                  borderColor: "primary.light",
                },
              }}
            />
          </Box>
        </Toolbar>

        {/* Mobile / Tablet (< md): Sleek Dedicated Segmented Navigation Bar */}
        <Box
          sx={{
            display: { xs: "block", md: "none" },
            pb: 1.25,
            pt: 0.25,
            width: "100%",
          }}
        >
          <Box
            sx={{
              maxWidth: { xs: "100%", sm: 540 },
              mx: "auto",
              width: "100%",
              display: "grid",
              gridTemplateColumns: `repeat(${PRIMARY_NAV_ITEMS.length + 1}, 1fr)`,
              gap: { xs: 0.5, sm: 1 },
              p: 0.45,
              borderRadius: 2.5,
              backgroundColor:
                "var(--indices-subtle-bg, rgba(255, 255, 255, 0.04))",
              border:
                "1px solid var(--indices-border, rgba(255, 255, 255, 0.08))",
            }}
          >
            {PRIMARY_NAV_ITEMS.map((item) => {
              const active = item.isActive(location.pathname);
              return (
                <Button
                  key={item.id}
                  component={Link}
                  to={item.to}
                  onClick={() => {
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  startIcon={item.icon}
                  sx={{
                    position: "relative",
                    textTransform: "none",
                    fontWeight: active ? 800 : 600,
                    fontSize: { xs: "0.68rem", sm: "0.78rem" },
                    letterSpacing: "-0.01em",
                    py: { xs: 0.55, sm: 0.65 },
                    px: { xs: 0.2, sm: 1 },
                    minWidth: 0,
                    borderRadius: 2,
                    justifyContent: "center",
                    color: active ? "text.primary" : "text.secondary",
                    backgroundColor: active
                      ? "var(--indices-card-hover-bg, rgba(0, 221, 148, 0.14))"
                      : "transparent",
                    border: "1px solid",
                    borderColor: active
                      ? `${theme.palette.primary.main}66`
                      : "transparent",
                    boxShadow: active
                      ? `0 2px 8px ${theme.palette.primary.main}25`
                      : "none",
                    transition: "all 0.18s ease-in-out",
                    whiteSpace: "nowrap",
                    "& .MuiButton-startIcon": {
                      mr: { xs: 0.35, sm: 0.75 },
                      ml: 0,
                      "& .MuiSvgIcon-root": {
                        fontSize: {
                          xs: "15px !important",
                          sm: "17px !important",
                        },
                      },
                    },
                    "&:hover": {
                      color: "text.primary",
                      backgroundColor:
                        "var(--indices-card-hover-bg, rgba(255, 255, 255, 0.08))",
                    },
                  }}
                >
                  <span>{item.label}</span>
                </Button>
              );
            })}

            {/* Mobile / Tablet "..." More Tab */}
            <Button
              onClick={handleOpenMoreMenu}
              startIcon={<MoreHorizIcon />}
              sx={{
                position: "relative",
                textTransform: "none",
                fontWeight: isMoreActive ? 800 : 600,
                fontSize: { xs: "0.68rem", sm: "0.78rem" },
                letterSpacing: "-0.01em",
                py: { xs: 0.55, sm: 0.65 },
                px: { xs: 0.2, sm: 1 },
                minWidth: 0,
                borderRadius: 2,
                justifyContent: "center",
                color: isMoreActive ? "text.primary" : "text.secondary",
                backgroundColor: isMoreActive
                  ? "var(--indices-card-hover-bg, rgba(0, 221, 148, 0.14))"
                  : "transparent",
                border: "1px solid",
                borderColor: isMoreActive
                  ? `${theme.palette.primary.main}66`
                  : "transparent",
                boxShadow: isMoreActive
                  ? `0 2px 8px ${theme.palette.primary.main}25`
                  : "none",
                transition: "all 0.18s ease-in-out",
                whiteSpace: "nowrap",
                "& .MuiButton-startIcon": {
                  mr: { xs: 0.35, sm: 0.75 },
                  ml: 0,
                  "& .MuiSvgIcon-root": {
                    fontSize: { xs: "15px !important", sm: "17px !important" },
                  },
                },
                "&:hover": {
                  color: "text.primary",
                  backgroundColor:
                    "var(--indices-card-hover-bg, rgba(255, 255, 255, 0.08))",
                },
              }}
            >
              <span>More</span>
            </Button>
          </Box>
        </Box>
      </Container>

      {/* Shared Dropdown Menu for Overflowing Tabs (Events, Markets, Terms & Legal) */}
      <Menu
        anchorEl={moreMenuAnchor}
        open={isMoreMenuOpen}
        onClose={handleCloseMoreMenu}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
        transformOrigin={{ vertical: "top", horizontal: "right" }}
        slotProps={{
          paper: {
            elevation: 8,
            sx: {
              mt: 1,
              minWidth: 210,
              borderRadius: 2.5,
              backgroundColor: "rgba(15, 23, 42, 0.95)",
              backdropFilter: "blur(16px)",
              border: "1px solid rgba(255, 255, 255, 0.12)",
              boxShadow: "0 12px 36px rgba(0, 0, 0, 0.5)",
              p: 0.75,
            },
          },
        }}
      >
        {activeMoreNavItems.map((item) => {
          const active = item.isActive(location.pathname);
          return (
            <MenuItem
              key={item.id}
              component={Link}
              to={item.to}
              onClick={() => {
                handleCloseMoreMenu();
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              sx={{
                borderRadius: 2,
                py: 1,
                px: 1.5,
                my: 0.3,
                color: active ? "#00DD94" : "text.primary",
                backgroundColor: active
                  ? "rgba(0, 221, 148, 0.1)"
                  : "transparent",
                fontWeight: active ? 800 : 600,
                transition: "all 0.15s ease",
                "&:hover": {
                  backgroundColor: "rgba(255, 255, 255, 0.08)",
                },
              }}
            >
              <ListItemIcon
                sx={{
                  color: active ? "#00DD94" : "text.secondary",
                  minWidth: 32,
                }}
              >
                {item.icon}
              </ListItemIcon>
              <ListItemText
                primary={item.label}
                primaryTypographyProps={{
                  fontSize: "0.85rem",
                  fontWeight: active ? 800 : 600,
                }}
              />
            </MenuItem>
          );
        })}
      </Menu>
    </AppBar>
  );
};

export default AppNavbar;
