import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import { Box, Button, Stack, Typography } from "@mui/material";
import React from "react";
import { Link as RouterLink } from "react-router-dom";
import AppVersionBadge from "./AppVersionBadge";
import CopyrightBadge from "./CopyrightBadge";

interface SiteFooterProps {
  sx?: object;
}

export const SiteFooter: React.FC<SiteFooterProps> = ({ sx = {} }) => {
  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <Box
      component="footer"
      sx={{
        mt: { xs: 6, sm: 8 },
        pt: 3,
        pb: { xs: 4, sm: 5 },
        borderTop: "1px solid var(--indices-border, rgba(255, 255, 255, 0.08))",
        display: "flex",
        flexDirection: { xs: "column", sm: "row" },
        justifyContent: "space-between",
        alignItems: { xs: "flex-start", sm: "center" },
        gap: 2,
        width: "100%",
        ...sx,
      }}
    >
      {/* Left side: Copyright, Version, Terms of Use */}
      <Stack
        direction={{ xs: "column", sm: "row" }}
        alignItems={{ xs: "flex-start", sm: "center" }}
        spacing={{ xs: 1.5, sm: 2 }}
        flexWrap="wrap"
      >
        <CopyrightBadge />
        <AppVersionBadge />
        <Typography
          component={RouterLink}
          to="/terms"
          sx={{
            color: "text.secondary",
            textDecoration: "none",
            fontSize: "0.75rem",
            fontWeight: 500,
            transition: "color 0.2s ease",
            "&:hover": { color: "#00DD94" },
          }}
        >
          Terms of Use
        </Typography>
      </Stack>

      {/* Right side: Back to Top */}
      <Button
        size="small"
        onClick={handleScrollTop}
        endIcon={<KeyboardArrowUpIcon sx={{ fontSize: 18 }} />}
        sx={{
          fontSize: "0.75rem",
          color: "text.secondary",
          borderRadius: "8px",
          textTransform: "none",
          alignSelf: { xs: "flex-start", sm: "auto" },
          "&:hover": {
            color: "text.primary",
            backgroundColor:
              "var(--indices-card-hover-bg, rgba(255, 255, 255, 0.05))",
          },
        }}
      >
        Back to Top
      </Button>
    </Box>
  );
};

export default SiteFooter;
