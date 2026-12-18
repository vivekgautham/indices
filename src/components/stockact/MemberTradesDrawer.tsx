import CloseIcon from "@mui/icons-material/Close";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";
import PictureAsPdfOutlinedIcon from "@mui/icons-material/PictureAsPdfOutlined";
import TrendingDownIcon from "@mui/icons-material/TrendingDown";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import {
  Box,
  Chip,
  Divider,
  Drawer,
  IconButton,
  Paper,
  Stack,
  Tooltip,
  Typography,
} from "@mui/material";
import React from "react";
import {
  CONSENSUS_13F_TICKER_SET,
  formatEstVolume,
  isPurchaseTrade,
} from "../../api/stockActApi";
import type { StockActMemberSummary } from "../../types/stockAct";

const MONO_FONT =
  'ui-monospace, "JetBrains Mono", "Roboto Mono", "SF Mono", Menlo, Consolas, monospace';

export interface MemberTradesDrawerProps {
  member: StockActMemberSummary | null;
  onClose: () => void;
  onFilterByTicker?: (ticker: string) => void;
}

export function getPartyColor(party: string): {
  bg: string;
  color: string;
  border: string;
  label: string;
} {
  if (party === "D") {
    return {
      bg: "rgba(59, 130, 246, 0.16)",
      color: "#60a5fa",
      border: "rgba(59, 130, 246, 0.45)",
      label: "Democrat",
    };
  }
  if (party === "R") {
    return {
      bg: "rgba(239, 68, 68, 0.16)",
      color: "#f87171",
      border: "rgba(239, 68, 68, 0.45)",
      label: "Republican",
    };
  }
  return {
    bg: "rgba(148, 163, 184, 0.16)",
    color: "#cbd5e1",
    border: "rgba(148, 163, 184, 0.4)",
    label: party === "I" ? "Independent" : "Unknown",
  };
}

export const MemberTradesDrawer: React.FC<MemberTradesDrawerProps> = ({
  member,
  onClose,
  onFilterByTicker,
}) => {
  if (!member) {
    return <Drawer anchor="right" open={false} onClose={onClose} />;
  }

  const partyStyle = getPartyColor(member.party);

  return (
    <Drawer
      anchor="right"
      open={Boolean(member)}
      onClose={onClose}
      PaperProps={{
        sx: {
          width: { xs: "100%", sm: 540, md: 600 },
          backgroundColor: "#06100C",
          borderLeft: "1px solid rgba(0, 221, 148, 0.22)",
          backgroundImage: "none",
        },
      }}
    >
      {/* Header */}
      <Box
        sx={{
          p: 2.5,
          borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
          background:
            "linear-gradient(135deg, rgba(0, 221, 148, 0.1) 0%, rgba(11, 26, 20, 0.9) 100%)",
        }}
      >
        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="flex-start"
          spacing={1.5}
        >
          <Box>
            <Stack
              direction="row"
              alignItems="center"
              spacing={0.75}
              flexWrap="wrap"
              sx={{ mb: 0.75 }}
            >
              <Chip
                label={`${partyStyle.label} (${member.party})`}
                size="small"
                sx={{
                  height: 22,
                  fontSize: "0.7rem",
                  fontWeight: 800,
                  backgroundColor: partyStyle.bg,
                  color: partyStyle.color,
                  border: `1px solid ${partyStyle.border}`,
                }}
              />
              <Chip
                label={`U.S. ${member.chamber} • ${member.district}`}
                size="small"
                sx={{
                  height: 22,
                  fontSize: "0.7rem",
                  fontWeight: 700,
                  backgroundColor: "rgba(255, 255, 255, 0.06)",
                  color: "text.secondary",
                }}
              />
            </Stack>

            <Typography
              variant="h5"
              sx={{ fontWeight: 800, fontSize: "1.3rem", lineHeight: 1.2 }}
            >
              Rep. {member.memberName}
            </Typography>
            <Typography
              variant="caption"
              sx={{ color: "text.secondary", fontSize: "0.76rem" }}
            >
              Latest PTR Filed: {member.latestFilingDate} • Avg Reporting Delay:{" "}
              <strong>{member.avgDelayDays}d</strong>
            </Typography>
          </Box>

          <IconButton onClick={onClose} size="small" aria-label="Close drawer">
            <CloseIcon />
          </IconButton>
        </Stack>

        {/* Member KPI Strip */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: 1,
            mt: 2,
          }}
        >
          <Paper
            variant="outlined"
            sx={{ p: 1.1, borderRadius: 2, textAlign: "center" }}
          >
            <Typography
              sx={{
                fontSize: "0.64rem",
                color: "text.secondary",
                fontWeight: 700,
                textTransform: "uppercase",
              }}
            >
              Trades
            </Typography>
            <Typography
              sx={{
                fontFamily: MONO_FONT,
                fontWeight: 800,
                fontSize: "1rem",
              }}
            >
              {member.totalTrades}
            </Typography>
          </Paper>

          <Paper
            variant="outlined"
            sx={{ p: 1.1, borderRadius: 2, textAlign: "center" }}
          >
            <Typography
              sx={{
                fontSize: "0.64rem",
                color: "text.secondary",
                fontWeight: 700,
                textTransform: "uppercase",
              }}
            >
              Buys / Sells
            </Typography>
            <Typography
              sx={{
                fontFamily: MONO_FONT,
                fontWeight: 800,
                fontSize: "0.95rem",
              }}
            >
              <Box component="span" sx={{ color: "#10b981" }}>
                {member.buys}
              </Box>
              {" / "}
              <Box component="span" sx={{ color: "#ef4444" }}>
                {member.sells}
              </Box>
            </Typography>
          </Paper>

          <Paper
            variant="outlined"
            sx={{ p: 1.1, borderRadius: 2, textAlign: "center" }}
          >
            <Typography
              sx={{
                fontSize: "0.64rem",
                color: "text.secondary",
                fontWeight: 700,
                textTransform: "uppercase",
              }}
            >
              Est. Vol
            </Typography>
            <Typography
              sx={{
                fontFamily: MONO_FONT,
                fontWeight: 800,
                fontSize: "0.95rem",
                color: "#00DD94",
              }}
            >
              {formatEstVolume(member.totalVolumeMid)}
            </Typography>
          </Paper>

          <Paper
            variant="outlined"
            sx={{ p: 1.1, borderRadius: 2, textAlign: "center" }}
          >
            <Typography
              sx={{
                fontSize: "0.64rem",
                color: "text.secondary",
                fontWeight: 700,
                textTransform: "uppercase",
              }}
            >
              Avg Delay
            </Typography>
            <Typography
              sx={{
                fontFamily: MONO_FONT,
                fontWeight: 800,
                fontSize: "0.95rem",
                color: member.avgDelayDays > 45 ? "#f59e0b" : "text.primary",
              }}
            >
              {member.avgDelayDays}d
            </Typography>
          </Paper>
        </Box>

        {/* Most Active Tickers */}
        {member.topTickers.length > 0 && (
          <Stack
            direction="row"
            spacing={0.75}
            alignItems="center"
            flexWrap="wrap"
            useFlexGap
            sx={{ mt: 1.5 }}
          >
            <Typography
              sx={{
                fontSize: "0.7rem",
                fontWeight: 700,
                color: "text.secondary",
              }}
            >
              Top Tickers:
            </Typography>
            {member.topTickers.map((tk) => (
              <Chip
                key={tk}
                label={tk}
                size="small"
                clickable={Boolean(onFilterByTicker)}
                onClick={() => {
                  if (onFilterByTicker) {
                    onFilterByTicker(tk);
                    onClose();
                  }
                }}
                sx={{
                  height: 21,
                  fontFamily: MONO_FONT,
                  fontSize: "0.7rem",
                  fontWeight: 800,
                  backgroundColor: "rgba(0, 221, 148, 0.14)",
                  color: "#00DD94",
                  border: "1px solid rgba(0, 221, 148, 0.35)",
                }}
              />
            ))}
          </Stack>
        )}
      </Box>

      {/* Disclosed Transactions List */}
      <Box sx={{ p: 2, overflowY: "auto", flex: 1 }}>
        <Typography
          variant="overline"
          sx={{
            display: "block",
            fontWeight: 800,
            color: "text.secondary",
            letterSpacing: "0.08em",
            mb: 1.25,
          }}
        >
          Disclosed PTR Transactions ({member.trades.length})
        </Typography>

        <Stack spacing={1.25}>
          {member.trades.map((trade) => {
            const isBuy = isPurchaseTrade(trade.transactionType);
            const is13F =
              trade.ticker &&
              CONSENSUS_13F_TICKER_SET.has(trade.ticker.toUpperCase());

            return (
              <Paper
                key={trade.id}
                variant="outlined"
                sx={{
                  p: 1.5,
                  borderRadius: 2.5,
                  borderColor: "rgba(255, 255, 255, 0.09)",
                  backgroundColor: "rgba(11, 26, 20, 0.55)",
                }}
              >
                <Stack
                  direction="row"
                  justifyContent="space-between"
                  alignItems="flex-start"
                  spacing={1}
                >
                  <Box sx={{ minWidth: 0 }}>
                    <Stack
                      direction="row"
                      alignItems="center"
                      spacing={0.75}
                      flexWrap="wrap"
                      useFlexGap
                      sx={{ mb: 0.4 }}
                    >
                      {trade.ticker && (
                        <Chip
                          label={trade.ticker}
                          size="small"
                          clickable={Boolean(onFilterByTicker)}
                          onClick={() => {
                            if (onFilterByTicker) {
                              onFilterByTicker(trade.ticker);
                              onClose();
                            }
                          }}
                          sx={{
                            height: 20,
                            fontFamily: MONO_FONT,
                            fontWeight: 800,
                            fontSize: "0.7rem",
                            backgroundColor: "rgba(99, 102, 241, 0.2)",
                            color: "#a5b4fc",
                          }}
                        />
                      )}
                      <Chip
                        icon={
                          isBuy ? (
                            <TrendingUpIcon
                              sx={{ fontSize: "13px !important" }}
                            />
                          ) : (
                            <TrendingDownIcon
                              sx={{ fontSize: "13px !important" }}
                            />
                          )
                        }
                        label={trade.transactionType}
                        size="small"
                        sx={{
                          height: 20,
                          fontSize: "0.68rem",
                          fontWeight: 800,
                          backgroundColor: isBuy
                            ? "rgba(16, 185, 129, 0.16)"
                            : "rgba(239, 68, 68, 0.16)",
                          color: isBuy ? "#34d399" : "#f87171",
                        }}
                      />
                      <Chip
                        label={trade.assetType}
                        size="small"
                        sx={{
                          height: 20,
                          fontSize: "0.66rem",
                          fontWeight: 700,
                          backgroundColor: "rgba(255, 255, 255, 0.06)",
                          color: "text.secondary",
                        }}
                      />
                      {is13F && (
                        <Chip
                          label="13F Consensus"
                          size="small"
                          sx={{
                            height: 20,
                            fontSize: "0.64rem",
                            fontWeight: 800,
                            backgroundColor: "rgba(250, 204, 21, 0.16)",
                            color: "#FACC15",
                          }}
                        />
                      )}
                    </Stack>

                    <Typography
                      sx={{
                        fontWeight: 700,
                        fontSize: "0.82rem",
                        color: "#ffffff",
                        lineHeight: 1.35,
                      }}
                    >
                      {trade.assetName}
                    </Typography>
                  </Box>

                  <Tooltip title="Open official House Clerk PTR PDF">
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
                      <PictureAsPdfOutlinedIcon sx={{ fontSize: 17 }} />
                    </IconButton>
                  </Tooltip>
                </Stack>

                <Divider
                  sx={{ my: 1, borderColor: "rgba(255, 255, 255, 0.06)" }}
                />

                <Stack
                  direction="row"
                  justifyContent="space-between"
                  alignItems="center"
                  flexWrap="wrap"
                  gap={1}
                >
                  <Typography
                    sx={{
                      fontFamily: MONO_FONT,
                      fontWeight: 800,
                      fontSize: "0.78rem",
                      color: "#00DD94",
                    }}
                  >
                    {trade.amountRange}
                  </Typography>

                  <Stack
                    direction="row"
                    spacing={1.25}
                    alignItems="center"
                    sx={{ fontSize: "0.7rem", color: "text.secondary" }}
                  >
                    <span>Traded: {trade.transactionDate}</span>
                    <span>Filed: {trade.filingDate}</span>
                    <Box
                      component="span"
                      sx={{
                        fontFamily: MONO_FONT,
                        fontWeight: 700,
                        color:
                          trade.reportingDelayDays > 45
                            ? "#f59e0b"
                            : "text.secondary",
                      }}
                    >
                      +{trade.reportingDelayDays}d
                    </Box>
                    <span>Owner: {trade.owner}</span>
                  </Stack>
                </Stack>
              </Paper>
            );
          })}
        </Stack>

        <Box sx={{ mt: 2.5, textAlign: "center" }}>
          <Typography
            component="a"
            href="https://disclosures-clerk.house.gov/FinancialDisclosure"
            target="_blank"
            rel="noopener noreferrer"
            sx={{
              display: "inline-flex",
              alignItems: "center",
              gap: 0.5,
              fontSize: "0.74rem",
              color: "primary.main",
              textDecoration: "none",
              "&:hover": { textDecoration: "underline" },
            }}
          >
            Verify filings at Office of the Clerk, U.S. House of Representatives
            <OpenInNewIcon sx={{ fontSize: 13 }} />
          </Typography>
        </Box>
      </Box>
    </Drawer>
  );
};
