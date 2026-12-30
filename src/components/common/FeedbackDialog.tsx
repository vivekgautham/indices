import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import CloseIcon from "@mui/icons-material/Close";
import ErrorOutlineIcon from "@mui/icons-material/ErrorOutline";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import MailOutlineIcon from "@mui/icons-material/MailOutline";
import SendOutlinedIcon from "@mui/icons-material/SendOutlined";
import {
  Alert,
  Box,
  Button,
  Checkbox,
  Chip,
  CircularProgress,
  Dialog,
  DialogContent,
  DialogTitle,
  FormControlLabel,
  IconButton,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  WEB3FORMS_ACCESS_KEY,
  WEB3FORMS_ENDPOINT,
} from "../../constants/feedback";

export interface FeedbackDialogProps {
  open: boolean;
  onClose: () => void;
}

type FeedbackTopicId =
  | "suggest"
  | "correction"
  | "feature"
  | "bug"
  | "general";

interface FeedbackTopic {
  id: FeedbackTopicId;
  label: string;
  subjectLabel: string;
  placeholder: string;
}

const FEEDBACK_TOPICS: FeedbackTopic[] = [
  {
    id: "suggest",
    label: "Suggest Index / ETF",
    subjectLabel: "Index or ETF Suggestion",
    placeholder:
      "Which benchmark index or tracking ETF would you like us to add? (Include ticker/ISIN or provider if handy)",
  },
  {
    id: "correction",
    label: "Data Correction",
    subjectLabel: "Data Correction",
    placeholder:
      "Spot an outdated ticker, AUM figure, methodology detail, or filing entry? Let us know what should be updated...",
  },
  {
    id: "feature",
    label: "Feature Request",
    subjectLabel: "Feature Request",
    placeholder:
      "Tell us what tool, comparison view, filter, or dataset would make MarketIndices.xyz more useful...",
  },
  {
    id: "bug",
    label: "Bug Report",
    subjectLabel: "Bug Report",
    placeholder:
      "Describe what happened, what you expected to see, and your browser/device if relevant...",
  },
  {
    id: "general",
    label: "General Feedback",
    subjectLabel: "Comments & Feedback",
    placeholder:
      "Share any comments, questions, or thoughts about MarketIndices.xyz...",
  },
];

const MAX_NAME_LENGTH = 100;
const MAX_EMAIL_LENGTH = 160;
const MAX_MESSAGE_LENGTH = 2000;
const SUBMIT_COOLDOWN_MS = 30_000;
const LAST_SUBMIT_STORAGE_KEY = "mi_feedback_last_submit_ts";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function sanitizeLine(input: string, maxLen: number): string {
  return input.replace(/[\r\n\t]+/g, " ").trim().slice(0, maxLen);
}

function sanitizeBodyText(input: string): string {
  let out = "";
  for (let i = 0; i < input.length && out.length < MAX_MESSAGE_LENGTH; i++) {
    const code = input.charCodeAt(i);
    if (code === 9 || code === 10 || code === 13 || code >= 32) {
      out += input[i];
    }
  }
  return out;
}

export const FeedbackDialog: React.FC<FeedbackDialogProps> = ({
  open,
  onClose,
}) => {
  const [topicId, setTopicId] = useState<FeedbackTopicId>("general");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [includePageUrl, setIncludePageUrl] = useState(true);
  // Hidden anti-bot honeypot checkbox (must remain unchecked for human users; avoids browser text-autofill false positives)
  const [botChecked, setBotChecked] = useState(false);

  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [errorMsg, setErrorMsg] = useState<string>("");

  const openedAtRef = useRef<number>(Date.now());

  useEffect(() => {
    if (open) {
      openedAtRef.current = Date.now();
      setErrorMsg("");
      setStatus((prev) => (prev === "error" ? "idle" : prev));
    }
  }, [open]);

  const activeTopic = useMemo(
    () => FEEDBACK_TOPICS.find((t) => t.id === topicId) || FEEDBACK_TOPICS[4],
    [topicId],
  );

  const trimmedName = name.trim();
  const trimmedEmail = email.trim();
  const trimmedMessage = message.trim();
  const isEmailValid =
    trimmedEmail.length === 0 || EMAIL_REGEX.test(trimmedEmail);
  const isSubmitting = status === "submitting";

  const handleResetAndClose = () => {
    if (status === "success") {
      setMessage("");
      setStatus("idle");
      setErrorMsg("");
    }
    onClose();
  };

  const handleSendAnother = () => {
    setMessage("");
    setStatus("idle");
    setErrorMsg("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    // Silent drop only if hidden honeypot checkbox was checked by an automated bot
    if (botChecked) {
      setStatus("success");
      return;
    }

    // Block sub-second automated script submissions
    if (Date.now() - openedAtRef.current < 1200) {
      setErrorMsg("Please wait a moment before submitting.");
      setStatus("error");
      return;
    }

    if (trimmedName.length < 2) {
      setErrorMsg("Please enter your name.");
      setStatus("error");
      return;
    }

    if (!EMAIL_REGEX.test(trimmedEmail)) {
      setErrorMsg("Please enter a valid email address.");
      setStatus("error");
      return;
    }

    if (trimmedMessage.length < 5) {
      setErrorMsg("Please enter a brief message (at least 5 characters).");
      setStatus("error");
      return;
    }

    // Client-side rate-limit cooldown (30s between submissions)
    try {
      const lastTs = Number(
        sessionStorage.getItem(LAST_SUBMIT_STORAGE_KEY) || "0",
      );
      if (lastTs > 0 && Date.now() - lastTs < SUBMIT_COOLDOWN_MS) {
        const secsLeft = Math.ceil(
          (SUBMIT_COOLDOWN_MS - (Date.now() - lastTs)) / 1000,
        );
        setErrorMsg(
          `Please wait ${secsLeft}s before sending another submission.`,
        );
        setStatus("error");
        return;
      }
    } catch {
      // Ignore storage access errors in strict privacy modes
    }

    if (!WEB3FORMS_ACCESS_KEY) {
      setErrorMsg(
        "Missing Web3Forms access key on localhost: paste your UUID into WEB3FORMS_ACCESS_KEY in src/constants/feedback.ts (or add VITE_WEB3FORMS_ACCESS_KEY=... to .env.local and restart Vite).",
      );
      setStatus("error");
      return;
    }

    setStatus("submitting");

    const cleanName = sanitizeLine(trimmedName, MAX_NAME_LENGTH);
    const cleanEmail = sanitizeLine(trimmedEmail, MAX_EMAIL_LENGTH);
    const cleanMessage = sanitizeBodyText(trimmedMessage);
    // Send relative route path rather than full http(s):// URL so Web3Forms spam filters don't score it as link spam
    const currentPagePath =
      typeof window !== "undefined"
        ? `${window.location.pathname}${window.location.search}`
        : "";

    try {
      const formData = new FormData();
      formData.append("access_key", WEB3FORMS_ACCESS_KEY);
      formData.append("from_name", "MarketIndices.xyz Feedback");
      formData.append(
        "subject",
        `[MarketIndices.xyz] ${activeTopic.subjectLabel} — from ${cleanName}`,
      );
      formData.append("name", cleanName);
      formData.append("email", cleanEmail);
      formData.append("replyto", cleanEmail);
      formData.append("topic", activeTopic.label);
      formData.append("message", cleanMessage);
      if (includePageUrl && currentPagePath) {
        formData.append("page", currentPagePath);
      }

      const res = await fetch(WEB3FORMS_ENDPOINT, {
        method: "POST",
        headers: {
          Accept: "application/json",
        },
        body: formData,
      });

      const data = (await res.json().catch(() => null)) as {
        success?: boolean;
        message?: string;
      } | null;

      if (res.ok && data?.success) {
        try {
          sessionStorage.setItem(
            LAST_SUBMIT_STORAGE_KEY,
            String(Date.now()),
          );
        } catch {
          // Ignore storage error
        }
        setStatus("success");
      } else {
        setErrorMsg(
          data?.message ||
            "Unable to submit feedback right now. Please try again in a moment.",
        );
        setStatus("error");
      }
    } catch {
      setErrorMsg(
        "Network error while submitting feedback. Please check your connection and try again.",
      );
      setStatus("error");
    }
  };

  const inputStyles = {
    "& .MuiOutlinedInput-root": {
      borderRadius: 2.25,
      backgroundColor: "rgba(15, 23, 42, 0.72)",
      fontSize: "0.88rem",
      color: "#f8fafc",
      "& fieldset": {
        borderColor: "rgba(255, 255, 255, 0.14)",
      },
      "&:hover fieldset": {
        borderColor: "rgba(0, 221, 148, 0.4)",
      },
      "&.Mui-focused fieldset": {
        borderColor: "#00DD94",
      },
    },
    "& .MuiInputLabel-root": {
      fontSize: "0.85rem",
      color: "text.secondary",
      "&.Mui-focused": {
        color: "#00DD94",
      },
    },
  };

  return (
    <Dialog
      open={open}
      onClose={handleResetAndClose}
      fullWidth
      maxWidth="sm"
      PaperProps={{
        sx: {
          borderRadius: 3.5,
          backgroundColor: "rgba(10, 22, 17, 0.98)",
          backgroundImage:
            "linear-gradient(145deg, rgba(15, 23, 42, 0.95) 0%, rgba(8, 20, 16, 0.98) 100%)",
          border: "1px solid rgba(0, 221, 148, 0.28)",
          boxShadow: "0 20px 50px -10px rgba(0, 0, 0, 0.75)",
          backdropFilter: "blur(16px)",
        },
      }}
    >
      <DialogTitle
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          pb: 1,
          pt: 2.25,
          px: { xs: 2.25, sm: 3 },
        }}
      >
        <Stack direction="row" spacing={1.25} alignItems="center">
          <Box
            sx={{
              width: 34,
              height: 34,
              borderRadius: 2,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              backgroundColor: "rgba(0, 221, 148, 0.14)",
              border: "1px solid rgba(0, 221, 148, 0.35)",
            }}
          >
            <MailOutlineIcon sx={{ fontSize: 19, color: "#00DD94" }} />
          </Box>
          <Box>
            <Typography
              sx={{
                fontWeight: 800,
                fontSize: "1.08rem",
                color: "#f8fafc",
                lineHeight: 1.25,
              }}
            >
              Send Comments &amp; Feedback
            </Typography>
            <Typography
              variant="caption"
              sx={{ color: "text.secondary", fontSize: "0.75rem" }}
            >
              Suggest benchmarks, report data fixes, or share ideas
            </Typography>
          </Box>
        </Stack>
        <IconButton
          onClick={handleResetAndClose}
          size="small"
          aria-label="Close feedback dialog"
          sx={{
            color: "text.secondary",
            "&:hover": {
              color: "#fff",
              backgroundColor: "rgba(255, 255, 255, 0.08)",
            },
          }}
        >
          <CloseIcon fontSize="small" />
        </IconButton>
      </DialogTitle>

      <DialogContent sx={{ px: { xs: 2.25, sm: 3 }, pb: 2.75, pt: 1 }}>
        {status === "success" ? (
          <Box
            sx={{
              py: 3.5,
              px: 2,
              textAlign: "center",
              borderRadius: 3,
              backgroundColor: "rgba(0, 221, 148, 0.06)",
              border: "1px solid rgba(0, 221, 148, 0.25)",
              mt: 1,
            }}
          >
            <CheckCircleOutlineIcon
              sx={{ fontSize: 46, color: "#00DD94", mb: 1 }}
            />
            <Typography
              sx={{
                fontWeight: 800,
                fontSize: "1.08rem",
                color: "#f8fafc",
                mb: 0.75,
              }}
            >
              Thank you for your feedback!
            </Typography>
            <Typography
              variant="body2"
              sx={{
                color: "text.secondary",
                maxWidth: 420,
                mx: "auto",
                mb: 2.5,
                fontSize: "0.84rem",
                lineHeight: 1.55,
              }}
            >
              Your message has been delivered to our team. If a reply is needed,
              we&apos;ll follow up at{" "}
              <strong style={{ color: "#e2e8f0" }}>{trimmedEmail}</strong>.
            </Typography>
            <Stack
              direction="row"
              spacing={1.25}
              justifyContent="center"
            >
              <Button
                variant="outlined"
                size="small"
                onClick={handleSendAnother}
                sx={{
                  borderRadius: 2,
                  textTransform: "none",
                  fontWeight: 700,
                  borderColor: "rgba(255, 255, 255, 0.16)",
                  color: "text.primary",
                }}
              >
                Send Another Note
              </Button>
              <Button
                variant="contained"
                size="small"
                onClick={handleResetAndClose}
                sx={{
                  borderRadius: 2,
                  textTransform: "none",
                  fontWeight: 800,
                  backgroundColor: "#00DD94",
                  color: "#04120c",
                  "&:hover": { backgroundColor: "#10b981" },
                }}
              >
                Done
              </Button>
            </Stack>
          </Box>
        ) : (
          <Box component="form" onSubmit={handleSubmit} noValidate>
            {/* Topic Selector Chips */}
            <Typography
              variant="caption"
              sx={{
                display: "block",
                color: "text.secondary",
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: "0.05em",
                mb: 0.85,
                fontSize: "0.7rem",
              }}
            >
              Topic
            </Typography>
            <Stack
              direction="row"
              spacing={0.75}
              sx={{ flexWrap: "wrap", rowGap: 0.75, mb: 2 }}
            >
              {FEEDBACK_TOPICS.map((t) => {
                const selected = t.id === topicId;
                return (
                  <Chip
                    key={t.id}
                    label={t.label}
                    size="small"
                    clickable
                    onClick={() => setTopicId(t.id)}
                    sx={{
                      height: 28,
                      fontSize: "0.76rem",
                      fontWeight: selected ? 800 : 600,
                      borderRadius: 2,
                      backgroundColor: selected
                        ? "rgba(0, 221, 148, 0.18)"
                        : "rgba(255, 255, 255, 0.05)",
                      color: selected ? "#00DD94" : "text.secondary",
                      border: `1px solid ${
                        selected
                          ? "rgba(0, 221, 148, 0.5)"
                          : "rgba(255, 255, 255, 0.1)"
                      }`,
                      "&:hover": {
                        backgroundColor: selected
                          ? "rgba(0, 221, 148, 0.24)"
                          : "rgba(255, 255, 255, 0.09)",
                      },
                    }}
                  />
                );
              })}
            </Stack>

            {/* Name & Email Row */}
            <Stack
              direction={{ xs: "column", sm: "row" }}
              spacing={1.5}
              sx={{ mb: 1.75 }}
            >
              <TextField
                name="name"
                label="Your Name"
                required
                size="small"
                fullWidth
                autoFocus
                value={name}
                onChange={(e) =>
                  setName(e.target.value.slice(0, MAX_NAME_LENGTH))
                }
                placeholder="Jane Doe"
                inputProps={{
                  maxLength: MAX_NAME_LENGTH,
                  autoComplete: "name",
                }}
                sx={inputStyles}
              />
              <TextField
                name="email"
                label="Your Email"
                type="email"
                required
                size="small"
                fullWidth
                value={email}
                onChange={(e) =>
                  setEmail(e.target.value.slice(0, MAX_EMAIL_LENGTH))
                }
                placeholder="jane@example.com"
                error={!isEmailValid}
                helperText={
                  !isEmailValid ? "Enter a valid email address" : undefined
                }
                inputProps={{
                  maxLength: MAX_EMAIL_LENGTH,
                  autoComplete: "email",
                }}
                sx={inputStyles}
              />
            </Stack>

            {/* Message Input */}
            <TextField
              name="message"
              label="Comments or Feedback"
              required
              multiline
              minRows={4}
              maxRows={8}
              fullWidth
              value={message}
              onChange={(e) =>
                setMessage(e.target.value.slice(0, MAX_MESSAGE_LENGTH))
              }
              placeholder={activeTopic.placeholder}
              inputProps={{
                maxLength: MAX_MESSAGE_LENGTH,
              }}
              sx={inputStyles}
            />

            <Stack
              direction="row"
              justifyContent="space-between"
              alignItems="center"
              sx={{ mt: 0.65, mb: 1.5 }}
            >
              <FormControlLabel
                control={
                  <Checkbox
                    size="small"
                    checked={includePageUrl}
                    onChange={(e) => setIncludePageUrl(e.target.checked)}
                    sx={{
                      color: "rgba(255, 255, 255, 0.35)",
                      py: 0.25,
                      "&.Mui-checked": { color: "#00DD94" },
                    }}
                  />
                }
                label={
                  <Typography
                    variant="caption"
                    sx={{ color: "text.secondary", fontSize: "0.75rem" }}
                  >
                    Include current page URL for context
                  </Typography>
                }
              />
              <Typography
                variant="caption"
                sx={{
                  color: "text.secondary",
                  fontSize: "0.72rem",
                  fontVariantNumeric: "tabular-nums",
                }}
              >
                {message.length} / {MAX_MESSAGE_LENGTH}
              </Typography>
            </Stack>

            {status === "error" && errorMsg && (
              <Alert
                severity="error"
                icon={<ErrorOutlineIcon fontSize="small" />}
                sx={{
                  mb: 1.75,
                  borderRadius: 2,
                  py: 0.4,
                  fontSize: "0.8rem",
                  backgroundColor: "rgba(239, 68, 68, 0.12)",
                  color: "#fecaca",
                  border: "1px solid rgba(239, 68, 68, 0.35)",
                  "& .MuiAlert-icon": { color: "#f87171" },
                }}
              >
                {errorMsg}
              </Alert>
            )}

            <Button
              type="submit"
              variant="contained"
              fullWidth
              disabled={isSubmitting}
              startIcon={
                isSubmitting ? (
                  <CircularProgress size={16} sx={{ color: "#04120c" }} />
                ) : (
                  <SendOutlinedIcon sx={{ fontSize: 18 }} />
                )
              }
              sx={{
                py: 1.15,
                borderRadius: 2.5,
                fontWeight: 800,
                fontSize: "0.88rem",
                textTransform: "none",
                backgroundColor: "#00DD94",
                color: "#04120c",
                boxShadow: "0 6px 20px -4px rgba(0, 221, 148, 0.4)",
                "&:hover": {
                  backgroundColor: "#10b981",
                },
                "&.Mui-disabled": {
                  backgroundColor: "rgba(255, 255, 255, 0.1)",
                  color: "rgba(255, 255, 255, 0.38)",
                },
              }}
            >
              {status === "submitting" ? "Sending Feedback..." : "Send Feedback"}
            </Button>

            <Stack
              direction="row"
              spacing={0.75}
              alignItems="center"
              justifyContent="center"
              sx={{ mt: 1.5 }}
            >
              <LockOutlinedIcon sx={{ fontSize: 14, color: "#00DD94" }} />
              <Typography
                variant="caption"
                sx={{ color: "text.secondary", fontSize: "0.72rem" }}
              >
                Your email is only used if we need to reply to your feedback.
              </Typography>
            </Stack>

            {/* Official Web3Forms Checkbox Honeypot (placed at end so browser autofill never touches it) */}
            <input
              type="checkbox"
              name="botcheck"
              tabIndex={-1}
              aria-hidden="true"
              checked={botChecked}
              onChange={(e) => setBotChecked(e.target.checked)}
              style={{ display: "none" }}
            />
          </Box>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default FeedbackDialog;
