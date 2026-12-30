import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import MailOutlineIcon from "@mui/icons-material/MailOutline";
import { Box, Button, Stack, Typography } from "@mui/material";
import React, { useState } from "react";
import { Link as RouterLink } from "react-router-dom";
import FeedbackDialog from "../common/FeedbackDialog";
import AppVersionBadge from "./AppVersionBadge";
import CopyrightBadge from "./CopyrightBadge";

interface SiteFooterProps {
  sx?: object;
}

export const SiteFooter: React.FC<SiteFooterProps> = ({ sx = {} }) => {
  const [feedbackOpen, setFeedbackOpen] = useState(false);

  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <Box
      component="footer"
      sx={{
        mt: { xs: 6, sm: 8 },
        pt: 3.5,
        pb: { xs: 4, sm: 5 },
        borderTop: "1px solid var(--indices-border, rgba(255, 255, 255, 0.08))",
        display: "flex",
        flexDirection: "column",
        gap: 2.5,
        width: "100%",
        ...sx,
      }}
    >
      {/* Primary Site Navigation for Users and Search Engines */}
      <Stack
        direction="row"
        alignItems="center"
        spacing={{ xs: 1.5, sm: 2.5 }}
        flexWrap="wrap"
        useFlexGap
        sx={{
          fontSize: { xs: "0.8rem", sm: "0.85rem" },
          fontWeight: 600,
        }}
      >
        <Typography
          component={RouterLink}
          to="/indices"
          sx={{
            color: "text.secondary",
            textDecoration: "none",
            transition: "color 0.2s ease",
            "&:hover": { color: "#00DD94" },
          }}
        >
          Indices Directory
        </Typography>
        <Typography
          component={RouterLink}
          to="/tracker"
          sx={{
            color: "text.secondary",
            textDecoration: "none",
            transition: "color 0.2s ease",
            "&:hover": { color: "#00DD94" },
          }}
        >
          Live Tracker
        </Typography>
        <Typography
          component={RouterLink}
          to="/13f"
          sx={{
            color: "#00DD94",
            textDecoration: "none",
            fontWeight: 700,
            transition: "color 0.2s ease",
            "&:hover": { color: "#22c55e" },
          }}
        >
          13F Institutional Filings
        </Typography>
        <Typography
          component={RouterLink}
          to="/stock-act"
          sx={{
            color: "text.secondary",
            textDecoration: "none",
            transition: "color 0.2s ease",
            "&:hover": { color: "#00DD94" },
          }}
        >
          STOCK act Trades
        </Typography>
        <Typography
          component={RouterLink}
          to="/events"
          sx={{
            color: "text.secondary",
            textDecoration: "none",
            transition: "color 0.2s ease",
            "&:hover": { color: "#00DD94" },
          }}
        >
          Events Calendar
        </Typography>
        <Typography
          component={RouterLink}
          to="/markets"
          sx={{
            color: "text.secondary",
            textDecoration: "none",
            transition: "color 0.2s ease",
            "&:hover": { color: "#00DD94" },
          }}
        >
          World Exchanges
        </Typography>
        <Typography
          component={RouterLink}
          to="/terms"
          sx={{
            color: "text.secondary",
            textDecoration: "none",
            transition: "color 0.2s ease",
            "&:hover": { color: "#00DD94" },
          }}
        >
          Terms of Use
        </Typography>
      </Stack>

      {/* Popular 13F Portfolios Cross-Links for Discovery & Crawl Depth */}
      <Stack
        direction="row"
        alignItems="center"
        spacing={{ xs: 1.25, sm: 1.75 }}
        flexWrap="wrap"
        useFlexGap
        sx={{
          fontSize: { xs: "0.72rem", sm: "0.76rem" },
        }}
      >
        <Typography
          variant="caption"
          sx={{
            color: "text.secondary",
            fontWeight: 800,
            textTransform: "uppercase",
            letterSpacing: "0.05em",
            fontSize: "0.68rem",
          }}
        >
          Popular 13F Filings:
        </Typography>
        {[
          { id: "berkshire-hathaway", label: "Berkshire Hathaway" },
          { id: "blackrock-inc", label: "BlackRock" },
          { id: "vanguard-group", label: "Vanguard" },
          { id: "citadel-advisors", label: "Citadel" },
          { id: "bridgewater-associates", label: "Bridgewater" },
          { id: "renaissance-technologies", label: "Renaissance" },
          { id: "jane-street-group", label: "Jane Street" },
          { id: "hudson-river-trading", label: "Hudson River Trading" },
          { id: "pershing-square", label: "Pershing Square" },
          { id: "duquesne-family-office", label: "Duquesne" },
          { id: "scion-asset-management", label: "Scion (Burry)" },
        ].map((fund) => (
          <Typography
            key={fund.id}
            component={RouterLink}
            to={`/13f/${fund.id}/`}
            sx={{
              color: "text.secondary",
              textDecoration: "none",
              fontWeight: 600,
              fontSize: "inherit",
              transition: "color 0.2s ease",
              "&:hover": { color: "#00DD94" },
            }}
          >
            {fund.label}
          </Typography>
        ))}
        <Typography
          component={RouterLink}
          to="/13f/"
          sx={{
            color: "#00DD94",
            textDecoration: "none",
            fontWeight: 700,
            fontSize: "inherit",
            "&:hover": { textDecoration: "underline" },
          }}
        >
          All 100 13F Portfolios →
        </Typography>
      </Stack>

      {/* Bottom Bar: Badges on Left, Back to Top on Right */}
      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", sm: "row" },
          justifyContent: "space-between",
          alignItems: { xs: "flex-start", sm: "center" },
          gap: 2,
          pt: 1,
          borderTop: "1px solid rgba(255, 255, 255, 0.04)",
        }}
      >
        <Stack
          direction={{ xs: "column", sm: "row" }}
          alignItems={{ xs: "flex-start", sm: "center" }}
          spacing={{ xs: 1.5, sm: 2 }}
          flexWrap="wrap"
        >
          <CopyrightBadge />
          <AppVersionBadge />
        </Stack>

        <Stack
          direction="row"
          alignItems="center"
          spacing={1.25}
          sx={{ alignSelf: { xs: "flex-start", sm: "auto" } }}
        >
          <Button
            size="small"
            variant="outlined"
            onClick={() => setFeedbackOpen(true)}
            startIcon={<MailOutlineIcon sx={{ fontSize: 16 }} />}
            sx={{
              fontSize: "0.75rem",
              fontWeight: 700,
              color: "#00DD94",
              borderColor: "rgba(0, 221, 148, 0.32)",
              backgroundColor: "rgba(0, 221, 148, 0.06)",
              borderRadius: "8px",
              textTransform: "none",
              px: 1.4,
              py: 0.45,
              "&:hover": {
                borderColor: "#00DD94",
                backgroundColor: "rgba(0, 221, 148, 0.14)",
              },
            }}
          >
            Send Feedback
          </Button>

          <Button
            size="small"
            onClick={handleScrollTop}
            endIcon={<KeyboardArrowUpIcon sx={{ fontSize: 18 }} />}
            sx={{
              fontSize: "0.75rem",
              color: "text.secondary",
              borderRadius: "8px",
              textTransform: "none",
              "&:hover": {
                color: "text.primary",
                backgroundColor:
                  "var(--indices-card-hover-bg, rgba(255, 255, 255, 0.05))",
              },
            }}
          >
            Back to Top
          </Button>
        </Stack>
      </Box>

      <FeedbackDialog
        open={feedbackOpen}
        onClose={() => setFeedbackOpen(false)}
      />
    </Box>
  );
};

export default SiteFooter;
