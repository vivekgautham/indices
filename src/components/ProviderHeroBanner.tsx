import ExpandLessIcon from "@mui/icons-material/ExpandLess";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import LaunchIcon from "@mui/icons-material/Launch";
import {
  Box,
  Button,
  Card,
  Chip,
  Collapse,
  Stack,
  Tooltip,
  Typography,
  useTheme,
} from "@mui/material";
import React, { useState } from "react";
import { IndexProvider } from "../types";
import { ProviderLogo } from "./ProviderLogo";
import ShareButton from "./ShareButton";

interface ProviderHeroBannerProps {
  provider?: IndexProvider;
}

export const ProviderHeroBanner: React.FC<ProviderHeroBannerProps> = ({
  provider,
}) => {
  const theme = useTheme();
  const [isExpanded, setIsExpanded] = useState(false);

  if (!provider) {
    return null;
  }

  return (
    <Card
      variant="outlined"
      sx={{
        mb: 3.5,
        p: { xs: 2, sm: 2.75 },
        borderRadius: 3.5,
        background: `linear-gradient(135deg, ${theme.palette.primary.main}18 0%, var(--indices-card-bg, rgba(15, 23, 42, 0.9)) 100%)`,
        backdropFilter: "blur(16px)",
        border: `1.5px solid ${theme.palette.primary.main}33`,
        boxShadow: `0 8px 32px ${theme.palette.primary.main}15`,
        position: "relative",
        overflow: "hidden",
        transition: "all 0.3s ease",
      }}
    >
      {/* Decorative background glow */}
      <Box
        sx={{
          position: "absolute",
          top: -40,
          right: -40,
          width: 200,
          height: 200,
          borderRadius: "50%",
          background: theme.palette.primary.main,
          opacity: 0.08,
          filter: "blur(40px)",
          pointerEvents: "none",
        }}
      />

      <Stack spacing={isExpanded ? 2 : 0}>
        {/* Header Bar: Title, Tagline, Actions */}
        <Stack
          direction={{ xs: "column", sm: "row" }}
          justifyContent="space-between"
          alignItems={{ xs: "flex-start", sm: "center" }}
          gap={1.5}
        >
          <Box sx={{ flexGrow: 1 }}>
            <Stack
              direction="row"
              alignItems="center"
              spacing={1.25}
              sx={{ mb: 0.25 }}
            >
              <ProviderLogo providerId={provider.id} size={26} />
              <Chip
                label={provider.shortName}
                size="small"
                sx={{
                  backgroundColor: theme.palette.primary.main,
                  color: theme.palette.primary.contrastText,
                  fontWeight: 800,
                  fontSize: "0.75rem",
                  borderRadius: 1.5,
                }}
              />
              <Typography
                variant="h6"
                component="h2"
                sx={{
                  fontWeight: 800,
                  color: "text.primary",
                  fontSize: { xs: "1.1rem", sm: "1.25rem" },
                }}
              >
                {provider.name}
              </Typography>
            </Stack>
            <Typography
              variant="body2"
              sx={{
                color: "text.secondary",
                fontWeight: 500,
                fontSize: "0.85rem",
              }}
            >
              {provider.tagline}
            </Typography>
          </Box>

          <Stack direction="row" alignItems="center" spacing={1}>
            <ShareButton
              item={{
                title: `${provider.name} (${provider.shortName}) | Market Indices`,
                text: `Explore ${provider.name} market benchmark indices, ETF tracking vehicles, and methodologies. ${provider.tagline}`,
                path: `/indices?provider=${provider.id}`,
              }}
              variant="outlined"
              size="small"
              label="Share"
              color={theme.palette.primary.main}
              tooltip={`Share ${provider.shortName} overview`}
              sx={{
                fontSize: "0.75rem",
                borderRadius: 2,
                px: 1.5,
                py: 0.5,
              }}
            />

            <Button
              variant="outlined"
              size="small"
              href={provider.website}
              target="_blank"
              rel="noopener noreferrer"
              endIcon={<LaunchIcon sx={{ fontSize: 13 }} />}
              sx={{
                borderColor: `${theme.palette.primary.main}66`,
                color: "text.primary",
                backgroundColor: `${theme.palette.primary.main}11`,
                fontWeight: 700,
                fontSize: "0.75rem",
                borderRadius: 2,
                px: 1.75,
                py: 0.5,
                "&:hover": {
                  borderColor: theme.palette.primary.main,
                  backgroundColor: `${theme.palette.primary.main}22`,
                },
              }}
            >
              Website
            </Button>

            <Tooltip
              title={
                isExpanded
                  ? `Collapse ${provider.shortName} overview`
                  : `Expand ${provider.shortName} overview`
              }
              arrow
            >
              <Button
                variant="outlined"
                size="small"
                onClick={() => setIsExpanded((prev) => !prev)}
                endIcon={
                  isExpanded ? (
                    <ExpandLessIcon sx={{ fontSize: 16 }} />
                  ) : (
                    <ExpandMoreIcon sx={{ fontSize: 16 }} />
                  )
                }
                sx={{
                  borderColor:
                    "var(--indices-border, rgba(255, 255, 255, 0.15))",
                  backgroundColor:
                    "var(--indices-subtle-bg, rgba(255, 255, 255, 0.05))",
                  color: "text.secondary",
                  fontWeight: 600,
                  fontSize: "0.75rem",
                  borderRadius: 2,
                  px: 1.5,
                  py: 0.5,
                  "&:hover": {
                    borderColor: theme.palette.primary.main,
                    color: "text.primary",
                    backgroundColor: `${theme.palette.primary.main}15`,
                  },
                }}
              >
                {isExpanded ? "Collapse" : "Details"}
              </Button>
            </Tooltip>
          </Stack>
        </Stack>

        {/* Collapsible Body Section */}
        <Collapse in={isExpanded} timeout="auto">
          <Stack spacing={2} sx={{ pt: 1 }}>
            <Typography
              variant="body2"
              sx={{
                color: "rgba(248, 250, 252, 0.88)",
                lineHeight: 1.6,
                fontSize: "0.88rem",
              }}
            >
              {provider.description}
            </Typography>

            {/* Vertical specs list */}
            <Stack
              spacing={1}
              sx={{
                pt: 1.5,
                borderTop: "1px solid rgba(255, 255, 255, 0.08)",
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  flexDirection: { xs: "column", sm: "row" },
                  alignItems: { xs: "flex-start", sm: "center" },
                  gap: { xs: 0.25, sm: 1.5 },
                  p: 1.25,
                  borderRadius: 2,
                  backgroundColor: "rgba(15, 23, 42, 0.5)",
                  border: "1px solid rgba(255, 255, 255, 0.05)",
                }}
              >
                <Typography
                  variant="caption"
                  sx={{
                    color: "text.secondary",
                    fontWeight: 700,
                    minWidth: 180,
                    fontSize: "0.8rem",
                  }}
                >
                  🏢 Headquarters:
                </Typography>
                <Typography
                  variant="body2"
                  sx={{ fontWeight: 700, color: "text.primary" }}
                >
                  {provider.headquarters}
                </Typography>
              </Box>

              <Box
                sx={{
                  display: "flex",
                  flexDirection: { xs: "column", sm: "row" },
                  alignItems: { xs: "flex-start", sm: "center" },
                  gap: { xs: 0.25, sm: 1.5 },
                  p: 1.25,
                  borderRadius: 2,
                  backgroundColor:
                    "var(--indices-subtle-bg, rgba(15, 23, 42, 0.5))",
                  border:
                    "1px solid var(--indices-border, rgba(255, 255, 255, 0.05))",
                }}
              >
                <Typography
                  variant="caption"
                  sx={{
                    color: "text.secondary",
                    fontWeight: 700,
                    minWidth: 180,
                    fontSize: "0.8rem",
                  }}
                >
                  🏛️ History / Founded:
                </Typography>
                <Typography
                  variant="body2"
                  sx={{ fontWeight: 700, color: "text.primary" }}
                >
                  {provider.founded}
                </Typography>
              </Box>

              <Box
                sx={{
                  display: "flex",
                  flexDirection: { xs: "column", sm: "row" },
                  alignItems: { xs: "flex-start", sm: "center" },
                  gap: { xs: 0.25, sm: 1.5 },
                  p: 1.25,
                  borderRadius: 2,
                  backgroundColor:
                    "var(--indices-subtle-bg, rgba(15, 23, 42, 0.5))",
                  border:
                    "1px solid var(--indices-border, rgba(255, 255, 255, 0.05))",
                }}
              >
                <Typography
                  variant="caption"
                  sx={{
                    color: "text.secondary",
                    fontWeight: 700,
                    minWidth: 180,
                    fontSize: "0.8rem",
                  }}
                >
                  🤝 Primary ETF Partners:
                </Typography>
                <Typography
                  variant="body2"
                  sx={{ fontWeight: 700, color: "text.primary" }}
                >
                  {provider.keyEtfPartners.join(", ")}
                </Typography>
              </Box>

              <Box
                sx={{
                  display: "flex",
                  flexDirection: { xs: "column", sm: "row" },
                  alignItems: { xs: "flex-start", sm: "center" },
                  gap: { xs: 0.25, sm: 1.5 },
                  p: 1.25,
                  borderRadius: 2,
                  backgroundColor: "rgba(15, 23, 42, 0.5)",
                  border: "1px solid rgba(255, 255, 255, 0.05)",
                }}
              >
                <Typography
                  variant="caption"
                  sx={{
                    color: "text.secondary",
                    fontWeight: 700,
                    minWidth: 180,
                    fontSize: "0.8rem",
                  }}
                >
                  📊 Market Footprint:
                </Typography>
                <Typography
                  variant="body2"
                  sx={{ fontWeight: 700, color: theme.palette.primary.main }}
                >
                  {provider.marketShareSummary}
                </Typography>
              </Box>
            </Stack>
          </Stack>
        </Collapse>
      </Stack>
    </Card>
  );
};
