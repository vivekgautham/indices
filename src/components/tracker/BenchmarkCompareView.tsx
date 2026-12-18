import AddIcon from "@mui/icons-material/Add";
import AutoGraphIcon from "@mui/icons-material/AutoGraph";
import CameraAltIcon from "@mui/icons-material/CameraAlt";
import CheckIcon from "@mui/icons-material/Check";
import CloseIcon from "@mui/icons-material/Close";
import CompareArrowsIcon from "@mui/icons-material/CompareArrows";
import DeleteSweepIcon from "@mui/icons-material/DeleteSweep";
import DragIndicatorIcon from "@mui/icons-material/DragIndicator";
import FullscreenIcon from "@mui/icons-material/Fullscreen";
import FullscreenExitIcon from "@mui/icons-material/FullscreenExit";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";
import TouchAppIcon from "@mui/icons-material/TouchApp";
import {
  Box,
  Button,
  ButtonGroup,
  Card,
  CardContent,
  Chip,
  IconButton,
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Tooltip,
  Typography,
} from "@mui/material";
import React, { useEffect, useMemo, useRef, useState } from "react";
import { TimeRange } from "../../api/fredApi";
import { FredSeriesData } from "../../data/fredSeriesData";
import { exportCompareChartAsPng } from "../../utils/exportChartImage";
import { formatSeriesValue } from "./FredSeriesChart";

export const COMPARE_US_EQUITY_IDS = [
  "SP500",
  "SP500EW",
  "NASDAQ100",
  "NASDAQCOM",
  "DJIA",
  "RUI",
  "RUT",
] as const;

export const COMPARE_GOLD_IDS = ["GOLD"] as const;

export const COMPARE_ELIGIBLE_IDS: string[] = [
  ...COMPARE_US_EQUITY_IDS,
  ...COMPARE_GOLD_IDS,
];

export const DEFAULT_COMPARE_IDS: string[] = ["SP500", "NASDAQ100", "GOLD"];

export const COMPARE_SERIES_COLORS: Record<string, string> = {
  SP500: "#00DD94",
  GOLD: "#FACC15",
  NASDAQ100: "#38BDF8",
  SP500EW: "#A78BFA",
  DJIA: "#FB7185",
  RUT: "#F97316",
  RUI: "#60A5FA",
  NASDAQCOM: "#2DD4BF",
};

const RANGES: TimeRange[] = [
  "5D",
  "1M",
  "3M",
  "6M",
  "YTD",
  "1Y",
  "2Y",
  "3Y",
  "4Y",
  "5Y",
];

const MONO_FONT =
  'ui-monospace, "JetBrains Mono", "Roboto Mono", "SF Mono", Menlo, Consolas, monospace';

type ScaleMode = "pct" | "growth10k";

interface ParsedObs {
  date: string;
  ts: number;
  value: number;
}

interface ComputedSeriesPoint {
  date: string;
  ts: number;
  raw: number;
  pct: number;
  growth10k: number;
  x: number;
  y: number;
}

interface ComputedCompareSeries {
  series: FredSeriesData;
  color: string;
  isGold: boolean;
  startValue: number;
  endValue: number;
  returnPct: number;
  growth10k: number;
  maxDrawdownPct: number;
  highVal: number;
  lowVal: number;
  points: ComputedSeriesPoint[];
  pathD: string;
  obsLookup: ParsedObs[];
}

const COMPARE_PRESETS: { label: string; ids: string[] }[] = [
  { label: "S&P 500 vs Gold", ids: ["SP500", "GOLD"] },
  {
    label: "Large · Tech · Small · Gold",
    ids: ["SP500", "NASDAQ100", "RUT", "GOLD"],
  },
  {
    label: "Cap vs Equal Wt vs Gold",
    ids: ["SP500", "SP500EW", "GOLD"],
  },
];

function parseUtcDate(dateStr: string): number {
  const parts = dateStr.split("-").map(Number);
  if (parts.length !== 3 || parts.some(isNaN)) return 0;
  return Date.UTC(parts[0], parts[1] - 1, parts[2]);
}

function formatUtcDate(ts: number): string {
  const d = new Date(ts);
  const y = d.getUTCFullYear();
  const m = String(d.getUTCMonth() + 1).padStart(2, "0");
  const day = String(d.getUTCDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function formatAxisTickDate(ts: number, range: TimeRange): string {
  const d = new Date(ts);
  const months = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];
  const m = months[d.getUTCMonth()];
  const day = d.getUTCDate();
  const yr = String(d.getUTCFullYear()).slice(-2);
  if (
    range === "2Y" ||
    range === "3Y" ||
    range === "4Y" ||
    range === "5Y"
  ) {
    return `${m} '${yr}`;
  }
  if (range === "1Y" || range === "YTD" || range === "6M") {
    return `${m} ${day}`;
  }
  return `${m} ${day}`;
}

/**
 * Returns exact observation value if present at targetTs, otherwise linearly
 * interpolates between the two bracketing observations so mixed weekly/daily
 * historical series align smoothly across 5Y/MAX windows.
 */
function interpolateObsValue(obs: ParsedObs[], targetTs: number): number {
  const n = obs.length;
  if (n === 0) return 0;
  if (targetTs <= obs[0].ts) return obs[0].value;
  if (targetTs >= obs[n - 1].ts) return obs[n - 1].value;

  let lo = 0;
  let hi = n - 1;
  while (lo <= hi) {
    const mid = (lo + hi) >> 1;
    if (obs[mid].ts === targetTs) return obs[mid].value;
    if (obs[mid].ts < targetTs) lo = mid + 1;
    else hi = mid - 1;
  }

  const prev = obs[Math.max(0, hi)];
  const next = obs[Math.min(n - 1, lo)];
  if (!prev || !next || next.ts === prev.ts) return prev?.value ?? 0;
  const ratio = (targetTs - prev.ts) / (next.ts - prev.ts);
  return prev.value + (next.value - prev.value) * ratio;
}

export interface BenchmarkCompareViewProps {
  seriesMap: Record<string, FredSeriesData>;
  selectedIds: string[];
  onChangeSelectedIds: (nextIds: string[]) => void;
  onInspectSeries?: (seriesId: string) => void;
}

export const BenchmarkCompareView: React.FC<BenchmarkCompareViewProps> = ({
  seriesMap,
  selectedIds,
  onChangeSelectedIds,
  onInspectSeries,
}) => {
  const [selectedRange, setSelectedRange] = useState<TimeRange>("1Y");
  const [scaleMode, setScaleMode] = useState<ScaleMode>("pct");
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const [isDropActive, setIsDropActive] = useState<boolean>(false);
  const [focusedSeriesId, setFocusedSeriesId] = useState<string | null>(null);
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);

  const svgRef = useRef<SVGSVGElement>(null);
  const rafIdRef = useRef<number | null>(null);
  const hoverIdxRef = useRef<number | null>(null);

  // Cleanup rAF on unmount
  useEffect(() => {
    return () => {
      if (rafIdRef.current) cancelAnimationFrame(rafIdRef.current);
    };
  }, []);

  // Esc to exit fullscreen
  useEffect(() => {
    if (!isFullscreen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsFullscreen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isFullscreen]);

  // Available U.S. Equity and Gold series
  const usEquitySeries = useMemo(
    () => COMPARE_US_EQUITY_IDS.map((id) => seriesMap[id]).filter(Boolean),
    [seriesMap],
  );

  const goldSeries = useMemo(
    () => COMPARE_GOLD_IDS.map((id) => seriesMap[id]).filter(Boolean),
    [seriesMap],
  );

  const selectedSet = useMemo(() => new Set(selectedIds), [selectedIds]);

  const activeSeriesList = useMemo(
    () =>
      selectedIds
        .filter((id) => COMPARE_ELIGIBLE_IDS.includes(id))
        .map((id) => seriesMap[id])
        .filter(Boolean),
    [selectedIds, seriesMap],
  );

  const addSeries = (seriesId: string) => {
    if (!COMPARE_ELIGIBLE_IDS.includes(seriesId)) return;
    if (selectedSet.has(seriesId)) return;
    onChangeSelectedIds([...selectedIds, seriesId]);
  };

  const removeSeries = (seriesId: string) => {
    onChangeSelectedIds(selectedIds.filter((id) => id !== seriesId));
    if (focusedSeriesId === seriesId) setFocusedSeriesId(null);
  };

  const toggleSeries = (seriesId: string) => {
    if (selectedSet.has(seriesId)) {
      removeSeries(seriesId);
    } else {
      addSeries(seriesId);
    }
  };

  // Drag & Drop handlers
  const handleCardDragStart = (
    e: React.DragEvent<HTMLDivElement>,
    seriesId: string,
  ) => {
    e.dataTransfer.setData("text/plain", seriesId);
    e.dataTransfer.effectAllowed = "copy";
    setDraggingId(seriesId);
  };

  const handleCardDragEnd = () => {
    setDraggingId(null);
    setIsDropActive(false);
  };

  const handleZoneDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "copy";
    if (!isDropActive) setIsDropActive(true);
  };

  const handleZoneDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    if (!e.currentTarget.contains(e.relatedTarget as Node)) {
      setIsDropActive(false);
    }
  };

  const handleZoneDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDropActive(false);
    const droppedId = e.dataTransfer.getData("text/plain") || draggingId;
    setDraggingId(null);
    if (droppedId && COMPARE_ELIGIBLE_IDS.includes(droppedId)) {
      addSeries(droppedId);
    }
  };

  // Chart canvas geometry
  const plotW = 860;
  const plotH = 340;
  const padding = { top: 24, right: 16, bottom: 18, left: 12 };
  const chartW = plotW - padding.left - padding.right;
  const chartH = plotH - padding.top - padding.bottom;

  // Compute aligned multi-series chart data
  const chartData = useMemo(() => {
    if (activeSeriesList.length === 0) {
      return {
        series: [] as ComputedCompareSeries[],
        hoverTimeline: [] as { ts: number; date: string; x: number }[],
        startDate: "",
        endDate: "",
        gridLines: [] as { y: number; value: number; label: string }[],
        zeroY: null as number | null,
        dateTicks: [] as { x: number; label: string }[],
        yMin: 0,
        yMax: 0,
        yRange: 1,
      };
    }

    // Parse & sort each series' observations
    const parsedList = activeSeriesList
      .map((s) => {
        const obs: ParsedObs[] = [...(s.observations || [])]
          .map(([date, value]) => ({ date, ts: parseUtcDate(date), value }))
          .filter((o) => o.ts > 0 && !isNaN(o.value))
          .sort((a, b) => a.ts - b.ts);
        return { series: s, obs };
      })
      .filter((item) => item.obs.length >= 2);

    if (parsedList.length === 0) {
      return {
        series: [] as ComputedCompareSeries[],
        hoverTimeline: [] as { ts: number; date: string; x: number }[],
        startDate: "",
        endDate: "",
        gridLines: [] as { y: number; value: number; label: string }[],
        zeroY: null as number | null,
        dateTicks: [] as { x: number; label: string }[],
        yMin: 0,
        yMax: 0,
        yRange: 1,
      };
    }

    // Overlapping latest and earliest timestamps
    const windowEndTs = Math.min(
      ...parsedList.map((p) => p.obs[p.obs.length - 1].ts),
    );
    const earliestCommonTs = Math.max(...parsedList.map((p) => p.obs[0].ts));

    // Calculate range cutoff timestamp
    let cutoffTs: number;
    const endDateObj = new Date(windowEndTs);

    if (selectedRange === "5D") {
      const refObs = parsedList[0].obs.filter((o) => o.ts <= windowEndTs);
      const idx = Math.max(0, refObs.length - 5);
      cutoffTs = refObs[idx]?.ts ?? windowEndTs - 7 * 86400000;
    } else if (selectedRange === "1M") {
      const d = new Date(endDateObj);
      d.setUTCMonth(d.getUTCMonth() - 1);
      cutoffTs = d.getTime();
    } else if (selectedRange === "3M") {
      const d = new Date(endDateObj);
      d.setUTCMonth(d.getUTCMonth() - 3);
      cutoffTs = d.getTime();
    } else if (selectedRange === "6M") {
      const d = new Date(endDateObj);
      d.setUTCMonth(d.getUTCMonth() - 6);
      cutoffTs = d.getTime();
    } else if (selectedRange === "YTD") {
      cutoffTs = Date.UTC(endDateObj.getUTCFullYear(), 0, 1);
    } else if (selectedRange === "1Y") {
      const d = new Date(endDateObj);
      d.setUTCFullYear(d.getUTCFullYear() - 1);
      cutoffTs = d.getTime();
    } else if (selectedRange === "2Y") {
      const d = new Date(endDateObj);
      d.setUTCFullYear(d.getUTCFullYear() - 2);
      cutoffTs = d.getTime();
    } else if (selectedRange === "3Y") {
      const d = new Date(endDateObj);
      d.setUTCFullYear(d.getUTCFullYear() - 3);
      cutoffTs = d.getTime();
    } else if (selectedRange === "4Y") {
      const d = new Date(endDateObj);
      d.setUTCFullYear(d.getUTCFullYear() - 4);
      cutoffTs = d.getTime();
    } else {
      const d = new Date(endDateObj);
      d.setUTCFullYear(d.getUTCFullYear() - 5);
      cutoffTs = d.getTime();
    }

    const windowStartTs = Math.max(cutoffTs, earliestCommonTs);
    const spanTs = Math.max(1, windowEndTs - windowStartTs);

    // First pass: collect normalized points and global min/max Y
    const baselineVal = scaleMode === "pct" ? 0 : 10000;
    let rawMinY = baselineVal;
    let rawMaxY = baselineVal;

    const intermediate = parsedList.map(({ series, obs }) => {
      const baseVal = interpolateObsValue(obs, windowStartTs) || 1;
      const inWindow = obs.filter(
        (o) => o.ts >= windowStartTs && o.ts <= windowEndTs,
      );

      const rawPoints: {
        date: string;
        ts: number;
        raw: number;
        pct: number;
        growth10k: number;
      }[] = [];

      // Anchor every line cleanly at windowStartTs (0.00% / $10,000)
      if (inWindow.length === 0 || inWindow[0].ts > windowStartTs) {
        rawPoints.push({
          date: formatUtcDate(windowStartTs),
          ts: windowStartTs,
          raw: baseVal,
          pct: 0,
          growth10k: 10000,
        });
      }

      for (const o of inWindow) {
        const pct = ((o.value - baseVal) / baseVal) * 100;
        const growth10k = 10000 * (1 + pct / 100);
        rawPoints.push({
          date: o.date,
          ts: o.ts,
          raw: o.value,
          pct,
          growth10k,
        });
      }

      // Anchor at windowEndTs if last point was slightly earlier
      const lastPt = rawPoints[rawPoints.length - 1];
      if (lastPt && lastPt.ts < windowEndTs) {
        const endVal = interpolateObsValue(obs, windowEndTs);
        const pct = ((endVal - baseVal) / baseVal) * 100;
        rawPoints.push({
          date: formatUtcDate(windowEndTs),
          ts: windowEndTs,
          raw: endVal,
          pct,
          growth10k: 10000 * (1 + pct / 100),
        });
      }

      // Track min/max & max drawdown
      let runningPeak = rawPoints[0]?.raw ?? baseVal;
      let maxDrawdownPct = 0;
      let highVal = rawPoints[0]?.raw ?? baseVal;
      let lowVal = rawPoints[0]?.raw ?? baseVal;

      for (const pt of rawPoints) {
        const yVal = scaleMode === "pct" ? pt.pct : pt.growth10k;
        if (yVal < rawMinY) rawMinY = yVal;
        if (yVal > rawMaxY) rawMaxY = yVal;
        if (pt.raw > highVal) highVal = pt.raw;
        if (pt.raw < lowVal) lowVal = pt.raw;
        if (pt.raw > runningPeak) runningPeak = pt.raw;
        const dd =
          runningPeak > 0 ? ((pt.raw - runningPeak) / runningPeak) * 100 : 0;
        if (dd < maxDrawdownPct) maxDrawdownPct = dd;
      }

      const finalPt = rawPoints[rawPoints.length - 1];
      return {
        series,
        obs,
        baseVal,
        endVal: finalPt?.raw ?? baseVal,
        returnPct: finalPt?.pct ?? 0,
        growth10k: finalPt?.growth10k ?? 10000,
        maxDrawdownPct,
        highVal,
        lowVal,
        rawPoints,
      };
    });

    const diffY = rawMaxY - rawMinY || (scaleMode === "pct" ? 4 : 400);
    const padY = diffY * 0.1;
    const yMin = rawMinY - padY;
    const yMax = rawMaxY + padY;
    const yRange = yMax - yMin || 1;

    const mapX = (ts: number) =>
      padding.left + ((ts - windowStartTs) / spanTs) * chartW;
    const mapY = (val: number) =>
      padding.top + chartH - ((val - yMin) / yRange) * chartH;

    // Second pass: build SVG coordinates and paths
    const computedSeries: ComputedCompareSeries[] = intermediate.map((item) => {
      const points: ComputedSeriesPoint[] = item.rawPoints.map((pt) => {
        const yMetric = scaleMode === "pct" ? pt.pct : pt.growth10k;
        return {
          ...pt,
          x: mapX(pt.ts),
          y: mapY(yMetric),
        };
      });

      const pathD =
        points.length >= 2
          ? points.reduce(
              (acc, pt, idx) =>
                `${acc}${idx === 0 ? "M" : " L"} ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`,
              "",
            )
          : "";

      return {
        series: item.series,
        color:
          COMPARE_SERIES_COLORS[item.series.id] ||
          item.series.badgeColor ||
          "#00DD94",
        isGold: item.series.id === "GOLD",
        startValue: item.baseVal,
        endValue: item.endVal,
        returnPct: item.returnPct,
        growth10k: item.growth10k,
        maxDrawdownPct: item.maxDrawdownPct,
        highVal: item.highVal,
        lowVal: item.lowVal,
        points,
        pathD,
        obsLookup: item.obs,
      };
    });

    // Unified sorted hover timeline
    const tsSet = new Set<number>();
    tsSet.add(windowStartTs);
    tsSet.add(windowEndTs);
    for (const s of computedSeries) {
      for (const pt of s.points) {
        tsSet.add(pt.ts);
      }
    }
    const hoverTimeline = Array.from(tsSet)
      .sort((a, b) => a - b)
      .map((ts) => ({
        ts,
        date: formatUtcDate(ts),
        x: mapX(ts),
      }));

    // Y-axis gridlines (5 evenly spaced lines)
    const gridCount = 5;
    const gridLines = Array.from({ length: gridCount }, (_, i) => {
      const ratio = i / (gridCount - 1);
      const val = yMax - ratio * yRange;
      const label =
        scaleMode === "pct"
          ? `${val >= 0 ? "+" : ""}${val.toFixed(1)}%`
          : `$${Math.round(val).toLocaleString("en-US")}`;
      return {
        y: mapY(val),
        value: val,
        label,
      };
    });

    const zeroYVal = mapY(baselineVal);
    const zeroY =
      zeroYVal >= padding.top && zeroYVal <= padding.top + chartH
        ? zeroYVal
        : null;

    // X-axis date ticks (5 ticks)
    const tickCount = 5;
    const dateTicks = Array.from({ length: tickCount }, (_, i) => {
      const ratio = i / (tickCount - 1);
      const ts = windowStartTs + ratio * spanTs;
      return {
        x: mapX(ts),
        label: formatAxisTickDate(ts, selectedRange),
      };
    });

    return {
      series: computedSeries,
      hoverTimeline,
      startDate: formatUtcDate(windowStartTs),
      endDate: formatUtcDate(windowEndTs),
      gridLines,
      zeroY,
      dateTicks,
      yMin,
      yMax,
      yRange,
    };
  }, [
    activeSeriesList,
    selectedRange,
    scaleMode,
    chartW,
    chartH,
    padding.left,
    padding.top,
  ]);

  // Sorted series by period return for leaderboard & summary table
  const rankedSeries = useMemo(() => {
    return [...chartData.series].sort((a, b) => b.returnPct - a.returnPct);
  }, [chartData.series]);

  const sp500Item = useMemo(
    () => chartData.series.find((s) => s.series.id === "SP500") || null,
    [chartData.series],
  );

  // Active hover point across all dropped series
  const activeHover = useMemo(() => {
    if (
      hoverIdx === null ||
      !chartData.hoverTimeline[hoverIdx] ||
      chartData.series.length === 0
    ) {
      return null;
    }

    const slot = chartData.hoverTimeline[hoverIdx];
    const items = chartData.series
      .map((s) => {
        const raw = interpolateObsValue(s.obsLookup, slot.ts);
        const pct =
          s.startValue !== 0 ? ((raw - s.startValue) / s.startValue) * 100 : 0;
        const growth10k = 10000 * (1 + pct / 100);
        const yMetric = scaleMode === "pct" ? pct : growth10k;
        const y =
          padding.top +
          chartH -
          ((yMetric - chartData.yMin) / chartData.yRange) * chartH;
        return {
          id: s.series.id,
          shortName: s.series.shortName,
          icon: s.series.icon,
          color: s.color,
          format: s.series.format,
          decimals: s.series.decimals,
          raw,
          pct,
          growth10k,
          y,
        };
      })
      .sort((a, b) => b.pct - a.pct);

    return {
      date: slot.date,
      x: slot.x,
      xRatio: (slot.x - padding.left) / Math.max(1, chartW),
      items,
    };
  }, [
    hoverIdx,
    chartData,
    scaleMode,
    chartH,
    chartW,
    padding.left,
    padding.top,
  ]);

  // Mousemove & touchmove tracking with rAF throttling
  const updateHoverFromClientX = (clientX: number) => {
    if (!svgRef.current || chartData.hoverTimeline.length === 0) return;
    const rect = svgRef.current.getBoundingClientRect();
    const relX = ((clientX - rect.left) / rect.width) * plotW;

    // Binary search nearest x in hoverTimeline
    const tl = chartData.hoverTimeline;
    let lo = 0;
    let hi = tl.length - 1;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (tl[mid].x < relX) lo = mid + 1;
      else hi = mid;
    }
    let bestIdx = lo;
    if (
      lo > 0 &&
      Math.abs(tl[lo - 1].x - relX) < Math.abs(tl[lo].x - relX)
    ) {
      bestIdx = lo - 1;
    }

    if (bestIdx !== hoverIdxRef.current) {
      hoverIdxRef.current = bestIdx;
      if (!rafIdRef.current) {
        rafIdRef.current = requestAnimationFrame(() => {
          rafIdRef.current = null;
          setHoverIdx(hoverIdxRef.current);
        });
      }
    }
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    updateHoverFromClientX(e.clientX);
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length > 0) {
      updateHoverFromClientX(e.touches[0].clientX);
    }
  };

  const handleMouseLeave = () => {
    if (rafIdRef.current) {
      cancelAnimationFrame(rafIdRef.current);
      rafIdRef.current = null;
    }
    hoverIdxRef.current = null;
    setHoverIdx(null);
  };

  const handleExportPng = () => {
    exportCompareChartAsPng({
      selectedRange,
      mode: scaleMode,
      startDate: chartData.startDate,
      endDate: chartData.endDate,
      series: rankedSeries.map((s) => ({
        id: s.series.id,
        shortName: s.series.shortName,
        color: s.color,
        returnPct: s.returnPct,
        endDisplayValue:
          scaleMode === "pct"
            ? `${s.returnPct >= 0 ? "+" : ""}${s.returnPct.toFixed(2)}%`
            : `$${Math.round(s.growth10k).toLocaleString("en-US")}`,
        points: s.points.map((pt) => ({ x: pt.x, y: pt.y })),
      })),
      gridLines: chartData.gridLines.map((g) => ({ y: g.y, label: g.label })),
      zeroY: chartData.zeroY,
      dateTicks: chartData.dateTicks,
      plotW,
      plotH,
    });
  };

  const draggingSeries = draggingId ? seriesMap[draggingId] : null;
  const draggingAlreadyAdded = draggingId ? selectedSet.has(draggingId) : false;

  const renderPickerCard = (item: FredSeriesData, isGoldCard = false) => {
    const isAdded = selectedSet.has(item.id);
    const color =
      COMPARE_SERIES_COLORS[item.id] || item.badgeColor || "#00DD94";
    const isPositive = item.change >= 0;
    const isBeingDragged = draggingId === item.id;

    return (
      <Paper
        key={item.id}
        variant="outlined"
        draggable
        role="button"
        tabIndex={0}
        aria-pressed={isAdded}
        aria-label={`${isAdded ? "Remove" : "Add"} ${item.shortName} ${isAdded ? "from" : "to"} comparison`}
        onDragStart={(e) => handleCardDragStart(e, item.id)}
        onDragEnd={handleCardDragEnd}
        onClick={() => toggleSeries(item.id)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            toggleSeries(item.id);
          }
        }}
        sx={{
          p: 1.25,
          borderRadius: 2.5,
          cursor: isBeingDragged ? "grabbing" : "grab",
          userSelect: "none",
          position: "relative",
          minWidth: 0,
          opacity: isBeingDragged ? 0.55 : 1,
          backgroundColor: isAdded
            ? `${color}16`
            : isGoldCard
              ? "rgba(250, 204, 21, 0.06)"
              : "var(--indices-card-bg, rgba(11, 26, 20, 0.65))",
          borderColor: isAdded
            ? color
            : isGoldCard
              ? "rgba(250, 204, 21, 0.35)"
              : "var(--indices-border, rgba(255, 255, 255, 0.1))",
          borderWidth: isAdded ? "1.5px" : "1px",
          transition: "all 0.16s ease",
          "&:hover": {
            borderColor: color,
            transform: "translateY(-1px)",
            boxShadow: `0 4px 14px ${color}24`,
          },
          "&:active": {
            cursor: "grabbing",
          },
        }}
      >
        <Stack
          direction="row"
          alignItems="center"
          justifyContent="space-between"
          spacing={0.5}
          sx={{ mb: 0.5 }}
        >
          <Stack
            direction="row"
            alignItems="center"
            spacing={0.5}
            sx={{ minWidth: 0, overflow: "hidden" }}
          >
            <DragIndicatorIcon
              sx={{
                fontSize: 15,
                color: isAdded ? color : "text.secondary",
                opacity: 0.75,
                flexShrink: 0,
              }}
            />
            <Typography sx={{ fontSize: "0.9rem", lineHeight: 1, flexShrink: 0 }}>
              {item.icon}
            </Typography>
            <Typography
              noWrap
              sx={{
                fontWeight: 700,
                fontSize: "0.76rem",
                color: isAdded ? "#ffffff" : "text.primary",
              }}
            >
              {item.shortName}
            </Typography>
          </Stack>

          <Box
            sx={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              width: 20,
              height: 20,
              borderRadius: "50%",
              flexShrink: 0,
              backgroundColor: isAdded ? color : "rgba(255, 255, 255, 0.08)",
              color: isAdded ? "#050D0A" : "text.secondary",
            }}
          >
            {isAdded ? (
              <CheckIcon sx={{ fontSize: 13, fontWeight: 900 }} />
            ) : (
              <AddIcon sx={{ fontSize: 13 }} />
            )}
          </Box>
        </Stack>

        <Stack
          direction="row"
          alignItems="baseline"
          justifyContent="space-between"
          spacing={0.75}
          sx={{ pl: 0.5 }}
        >
          <Typography
            sx={{
              fontFamily: MONO_FONT,
              fontWeight: 800,
              fontSize: "0.84rem",
              color: "text.primary",
            }}
          >
            {formatSeriesValue(item.latestValue, item.format, item.decimals)}
          </Typography>
          <Typography
            sx={{
              fontFamily: MONO_FONT,
              fontWeight: 700,
              fontSize: "0.7rem",
              color: isPositive ? "#10b981" : "#ef4444",
            }}
          >
            {isPositive ? "+" : ""}
            {item.changePct.toFixed(2)}%
          </Typography>
        </Stack>
      </Paper>
    );
  };

  return (
    <Stack spacing={3}>
      {/* 1. Pick & Drop Benchmark Palette (U.S. Equity + Gold Only) */}
      <Card
        variant="outlined"
        sx={{
          borderRadius: 3.5,
          border: "1px solid var(--indices-border, rgba(0, 221, 148, 0.16))",
          backgroundColor: "var(--indices-card-bg, rgba(11, 26, 20, 0.72))",
        }}
      >
        <CardContent sx={{ p: { xs: 2, sm: 2.5 } }}>
          {/* Palette Header + Quick Presets */}
          <Stack
            direction={{ xs: "column", lg: "row" }}
            justifyContent="space-between"
            alignItems={{ xs: "flex-start", lg: "center" }}
            gap={1.5}
            sx={{ mb: 2 }}
          >
            <Box>
              <Stack direction="row" alignItems="center" spacing={1}>
                <CompareArrowsIcon
                  sx={{ fontSize: 20, color: "primary.main" }}
                />
                <Typography
                  variant="subtitle1"
                  sx={{ fontWeight: 800, fontSize: "0.95rem" }}
                >
                  Pick &amp; Drop Benchmarks
                </Typography>
                <Chip
                  label={`${activeSeriesList.length} / ${COMPARE_ELIGIBLE_IDS.length} Active`}
                  size="small"
                  sx={{
                    height: 20,
                    fontSize: "0.68rem",
                    fontWeight: 800,
                    backgroundColor: "rgba(0, 221, 148, 0.14)",
                    color: "#00DD94",
                    border: "1px solid rgba(0, 221, 148, 0.35)",
                  }}
                />
              </Stack>
              <Typography
                variant="caption"
                sx={{
                  color: "text.secondary",
                  fontSize: "0.74rem",
                  display: "flex",
                  alignItems: "center",
                  gap: 0.5,
                  mt: 0.35,
                }}
              >
                <TouchAppIcon sx={{ fontSize: 13 }} />
                Drag any U.S. Equity or Gold tracker below onto the chart canvas
                — or click to toggle instantly.
              </Typography>
            </Box>

            {/* Quick Presets & Bulk Actions */}
            <Stack
              direction="row"
              spacing={0.75}
              flexWrap="wrap"
              useFlexGap
              alignItems="center"
            >
              {COMPARE_PRESETS.map((preset) => {
                const isExactMatch =
                  preset.ids.length === selectedIds.length &&
                  preset.ids.every((id) => selectedSet.has(id));
                return (
                  <Chip
                    key={preset.label}
                    label={preset.label}
                    size="small"
                    clickable
                    onClick={() => onChangeSelectedIds(preset.ids)}
                    sx={{
                      height: 24,
                      fontSize: "0.7rem",
                      fontWeight: 700,
                      backgroundColor: isExactMatch
                        ? "rgba(0, 221, 148, 0.22)"
                        : "rgba(255, 255, 255, 0.05)",
                      color: isExactMatch ? "#00DD94" : "text.secondary",
                      border: isExactMatch
                        ? "1px solid rgba(0, 221, 148, 0.5)"
                        : "1px solid rgba(255, 255, 255, 0.1)",
                      "&:hover": {
                        backgroundColor: "rgba(0, 221, 148, 0.14)",
                        color: "#ffffff",
                      },
                    }}
                  />
                );
              })}

              <Button
                size="small"
                variant="outlined"
                onClick={() => onChangeSelectedIds([...COMPARE_ELIGIBLE_IDS])}
                disabled={
                  activeSeriesList.length === COMPARE_ELIGIBLE_IDS.length
                }
                sx={{
                  py: 0.25,
                  px: 1,
                  minHeight: 24,
                  fontSize: "0.7rem",
                  fontWeight: 700,
                  borderColor: "rgba(255, 255, 255, 0.15)",
                  color: "text.secondary",
                }}
              >
                Add All
              </Button>

              <Button
                size="small"
                variant="outlined"
                color="inherit"
                startIcon={<DeleteSweepIcon sx={{ fontSize: 14 }} />}
                onClick={() => onChangeSelectedIds([])}
                disabled={activeSeriesList.length === 0}
                sx={{
                  py: 0.25,
                  px: 1,
                  minHeight: 24,
                  fontSize: "0.7rem",
                  fontWeight: 700,
                  borderColor: "rgba(239, 68, 68, 0.3)",
                  color: "#f87171",
                  "&:hover": {
                    borderColor: "#ef4444",
                    backgroundColor: "rgba(239, 68, 68, 0.1)",
                  },
                }}
              >
                Clear
              </Button>
            </Stack>
          </Stack>

          {/* Grouped Pickable Cards: U.S. Equities + Gold */}
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", lg: "4fr 1fr" },
              gap: 2,
            }}
          >
            {/* U.S. Equity Benchmarks */}
            <Box>
              <Typography
                variant="overline"
                sx={{
                  display: "block",
                  fontSize: "0.66rem",
                  fontWeight: 800,
                  letterSpacing: "0.08em",
                  color: "#00DD94",
                  mb: 0.85,
                }}
              >
                U.S. Equity Benchmarks ({usEquitySeries.length})
              </Typography>
              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: {
                    xs: "repeat(2, 1fr)",
                    sm: "repeat(4, 1fr)",
                  },
                  gap: 1,
                }}
              >
                {usEquitySeries.map((item) => renderPickerCard(item, false))}
              </Box>
            </Box>

            {/* Gold Benchmark */}
            <Box
              sx={{
                borderLeft: {
                  xs: "none",
                  lg: "1px solid var(--indices-border, rgba(255, 255, 255, 0.1))",
                },
                pl: { xs: 0, lg: 2 },
                pt: { xs: 1, lg: 0 },
                borderTop: {
                  xs: "1px solid var(--indices-border, rgba(255, 255, 255, 0.1))",
                  lg: "none",
                },
              }}
            >
              <Typography
                variant="overline"
                sx={{
                  display: "block",
                  fontSize: "0.66rem",
                  fontWeight: 800,
                  letterSpacing: "0.08em",
                  color: "#FACC15",
                  mb: 0.85,
                }}
              >
                Gold Benchmark ({goldSeries.length})
              </Typography>
              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: "1fr",
                  gap: 1,
                }}
              >
                {goldSeries.map((item) => renderPickerCard(item, true))}
              </Box>
              <Typography
                variant="caption"
                sx={{
                  display: "block",
                  color: "text.secondary",
                  fontSize: "0.66rem",
                  mt: 0.9,
                  lineHeight: 1.4,
                }}
              >
                Spot/continuous COMEX &amp; LBMA Gold (USD/oz) normalized
                directly against U.S. equities.
              </Typography>
            </Box>
          </Box>
        </CardContent>
      </Card>

      {/* 2. Drop Zone & Unified Multi-Index Comparison Chart */}
      <Card
        variant="outlined"
        onDragOver={handleZoneDragOver}
        onDragLeave={handleZoneDragLeave}
        onDrop={handleZoneDrop}
        sx={{
          borderRadius: isFullscreen ? 0 : 3.5,
          position: isFullscreen ? "fixed" : "relative",
          inset: isFullscreen ? 0 : "auto",
          zIndex: isFullscreen ? 1400 : 1,
          overflow: isFullscreen ? "auto" : "hidden",
          backgroundColor: isFullscreen
            ? "#050D0A"
            : "var(--indices-card-bg, rgba(11, 26, 20, 0.78))",
          border: isDropActive
            ? `2px dashed ${draggingId === "GOLD" ? "#FACC15" : "#00DD94"}`
            : "1px solid var(--indices-border, rgba(0, 221, 148, 0.2))",
          boxShadow: isDropActive
            ? `0 0 0 4px ${draggingId === "GOLD" ? "rgba(250, 204, 21, 0.16)" : "rgba(0, 221, 148, 0.16)"}`
            : "0 10px 32px rgba(0, 0, 0, 0.28)",
          transition: "border-color 0.15s ease, box-shadow 0.15s ease",
        }}
      >
        {/* Drag-over Drop Indicator Overlay */}
        {isDropActive && (
          <Box
            sx={{
              position: "absolute",
              inset: 0,
              zIndex: 30,
              pointerEvents: "none",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              backgroundColor: "rgba(5, 13, 10, 0.76)",
              backdropFilter: "blur(4px)",
            }}
          >
            <Paper
              elevation={8}
              sx={{
                px: 3,
                py: 2,
                borderRadius: 3,
                border: `2px dashed ${draggingId === "GOLD" ? "#FACC15" : "#00DD94"}`,
                backgroundColor: "rgba(11, 26, 20, 0.95)",
                textAlign: "center",
              }}
            >
              <Typography
                sx={{
                  fontWeight: 800,
                  fontSize: "1rem",
                  color: draggingId === "GOLD" ? "#FACC15" : "#00DD94",
                }}
              >
                {draggingSeries
                  ? draggingAlreadyAdded
                    ? `${draggingSeries.icon} ${draggingSeries.shortName} is already on the chart`
                    : `Drop to add ${draggingSeries.icon} ${draggingSeries.shortName} to comparison`
                  : "Drop benchmark here to compare"}
              </Typography>
            </Paper>
          </Box>
        )}

        <CardContent sx={{ p: { xs: 2, sm: 3 } }}>
          {/* Chart Toolbar: Title, Scale Mode, Range Buttons, Export, Fullscreen */}
          <Stack
            direction={{ xs: "column", md: "row" }}
            justifyContent="space-between"
            alignItems={{ xs: "flex-start", md: "center" }}
            gap={1.5}
            sx={{ mb: 2 }}
          >
            <Box>
              <Stack
                direction="row"
                alignItems="center"
                spacing={1}
                flexWrap="wrap"
              >
                <AutoGraphIcon sx={{ fontSize: 20, color: "primary.main" }} />
                <Typography
                  variant="h6"
                  sx={{ fontWeight: 800, fontSize: { xs: "1rem", sm: "1.15rem" } }}
                >
                  Unified Comparison Chart
                </Typography>
                {chartData.startDate && chartData.endDate && (
                  <Chip
                    label={`${chartData.startDate} → ${chartData.endDate}`}
                    size="small"
                    sx={{
                      height: 20,
                      fontSize: "0.68rem",
                      fontFamily: MONO_FONT,
                      fontWeight: 700,
                      backgroundColor: "rgba(255, 255, 255, 0.06)",
                      color: "text.secondary",
                    }}
                  />
                )}
              </Stack>
              <Typography
                variant="caption"
                sx={{ color: "text.secondary", fontSize: "0.74rem" }}
              >
                {scaleMode === "pct"
                  ? "All dropped benchmarks rebased to 0.00% at the start of the selected timeframe."
                  : "Tracks hypothetical growth of $10,000 invested at the start of the selected timeframe."}
              </Typography>
            </Box>

            <Stack
              direction="row"
              alignItems="center"
              spacing={1}
              flexWrap="wrap"
              useFlexGap
            >
              {/* Scale Mode Toggle */}
              <ButtonGroup
                size="small"
                variant="outlined"
                aria-label="Comparison scale mode"
                sx={{
                  "& .MuiButton-root": {
                    px: 1.1,
                    py: 0.35,
                    fontSize: "0.72rem",
                    fontWeight: 700,
                    borderColor: "rgba(255, 255, 255, 0.14)",
                    color: "text.secondary",
                    "&.active": {
                      color: "#050D0A",
                      backgroundColor: "#00DD94",
                      borderColor: "#00DD94",
                    },
                  },
                }}
              >
                <Button
                  className={scaleMode === "pct" ? "active" : ""}
                  onClick={() => setScaleMode("pct")}
                >
                  % Return
                </Button>
                <Button
                  className={scaleMode === "growth10k" ? "active" : ""}
                  onClick={() => setScaleMode("growth10k")}
                >
                  $10k Growth
                </Button>
              </ButtonGroup>

              {/* Timeframe Selector */}
              <ButtonGroup
                size="small"
                variant="outlined"
                aria-label="Comparison timeframe"
                sx={{
                  maxWidth: "100%",
                  overflowX: "auto",
                  WebkitOverflowScrolling: "touch",
                  scrollbarWidth: "none",
                  "&::-webkit-scrollbar": { display: "none" },
                  "& .MuiButton-root": {
                    px: { xs: 0.75, sm: 1.0 },
                    py: 0.35,
                    minWidth: 32,
                    flexShrink: 0,
                    fontSize: "0.72rem",
                    fontWeight: 700,
                    borderColor: "rgba(255, 255, 255, 0.14)",
                    color: "text.secondary",
                    "&.active": {
                      color: "#ffffff",
                      backgroundColor: "rgba(99, 102, 241, 0.3)",
                      borderColor: "#818cf8",
                    },
                  },
                }}
              >
                {RANGES.map((rng) => (
                  <Button
                    key={rng}
                    className={selectedRange === rng ? "active" : ""}
                    onClick={() => {
                      setSelectedRange(rng);
                      if (rafIdRef.current) {
                        cancelAnimationFrame(rafIdRef.current);
                        rafIdRef.current = null;
                      }
                      hoverIdxRef.current = null;
                      setHoverIdx(null);
                    }}
                  >
                    {rng}
                  </Button>
                ))}
              </ButtonGroup>

              {/* Export PNG */}
              <Tooltip title="Export comparison chart as PNG">
                <span>
                  <IconButton
                    size="small"
                    disabled={chartData.series.length === 0}
                    onClick={handleExportPng}
                    sx={{
                      border: "1px solid rgba(255, 255, 255, 0.14)",
                      borderRadius: 2,
                      p: 0.65,
                    }}
                  >
                    <CameraAltIcon sx={{ fontSize: 16 }} />
                  </IconButton>
                </span>
              </Tooltip>

              {/* Fullscreen Toggle */}
              <Tooltip
                title={
                  isFullscreen ? "Exit Fullscreen (Esc)" : "Expand Chart"
                }
              >
                <IconButton
                  size="small"
                  onClick={() => setIsFullscreen((prev) => !prev)}
                  sx={{
                    border: "1px solid rgba(255, 255, 255, 0.14)",
                    borderRadius: 2,
                    p: 0.65,
                  }}
                >
                  {isFullscreen ? (
                    <FullscreenExitIcon sx={{ fontSize: 16 }} />
                  ) : (
                    <FullscreenIcon sx={{ fontSize: 16 }} />
                  )}
                </IconButton>
              </Tooltip>
            </Stack>
          </Stack>

          {/* Dropped Benchmarks Strip (Interactive Legend + Drop Target) */}
          <Box
            sx={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              gap: 0.9,
              p: 1.25,
              mb: 2,
              borderRadius: 2.5,
              backgroundColor: "rgba(5, 13, 10, 0.55)",
              border:
                activeSeriesList.length > 0
                  ? "1px dashed rgba(0, 221, 148, 0.28)"
                  : "1px dashed rgba(255, 255, 255, 0.18)",
            }}
          >
            {rankedSeries.map((item) => {
              const isFocused = focusedSeriesId === item.series.id;
              const sign = item.returnPct >= 0 ? "+" : "";
              return (
                <Chip
                  key={item.series.id}
                  onMouseEnter={() => setFocusedSeriesId(item.series.id)}
                  onMouseLeave={() => setFocusedSeriesId(null)}
                  onDelete={() => removeSeries(item.series.id)}
                  deleteIcon={
                    <CloseIcon
                      sx={{
                        fontSize: "14px !important",
                        color: "rgba(255,255,255,0.65) !important",
                        "&:hover": { color: "#ffffff !important" },
                      }}
                    />
                  }
                  label={
                    <Stack direction="row" alignItems="center" spacing={0.75}>
                      <Box
                        sx={{
                          width: 10,
                          height: 10,
                          borderRadius: "50%",
                          backgroundColor: item.color,
                          boxShadow: `0 0 8px ${item.color}`,
                          flexShrink: 0,
                        }}
                      />
                      <Typography
                        component="span"
                        sx={{ fontWeight: 700, fontSize: "0.74rem" }}
                      >
                        {item.series.icon} {item.series.shortName}
                      </Typography>
                      <Typography
                        component="span"
                        sx={{
                          fontFamily: MONO_FONT,
                          fontWeight: 800,
                          fontSize: "0.72rem",
                          color: item.returnPct >= 0 ? "#10b981" : "#ef4444",
                        }}
                      >
                        {scaleMode === "pct"
                          ? `${sign}${item.returnPct.toFixed(2)}%`
                          : `$${Math.round(item.growth10k).toLocaleString("en-US")}`}
                      </Typography>
                    </Stack>
                  }
                  sx={{
                    height: 30,
                    backgroundColor: isFocused
                      ? `${item.color}28`
                      : `${item.color}14`,
                    border: `1px solid ${isFocused ? item.color : `${item.color}66`}`,
                    color: "#ffffff",
                    transition: "all 0.15s ease",
                  }}
                />
              );
            })}

            {activeSeriesList.length < COMPARE_ELIGIBLE_IDS.length && (
              <Typography
                variant="caption"
                sx={{
                  color: "text.secondary",
                  fontSize: "0.72rem",
                  px: 0.75,
                  py: 0.35,
                  fontStyle: "italic",
                }}
              >
                {activeSeriesList.length === 0
                  ? "Drop U.S. Equity or Gold indices here to start comparing..."
                  : "+ Drag & drop more benchmarks onto the chart"}
              </Typography>
            )}
          </Box>

          {/* Chart Plot or Empty Drop State */}
          {chartData.series.length === 0 ? (
            <Box
              sx={{
                minHeight: 340,
                borderRadius: 3,
                border: "2px dashed rgba(0, 221, 148, 0.28)",
                backgroundColor: "rgba(5, 13, 10, 0.55)",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                textAlign: "center",
                p: 4,
                gap: 1.5,
              }}
            >
              <CompareArrowsIcon
                sx={{ fontSize: 44, color: "primary.main", opacity: 0.75 }}
              />
              <Typography sx={{ fontWeight: 800, fontSize: "1.05rem" }}>
                Drop U.S. Equity or Gold Benchmarks Here
              </Typography>
              <Typography
                variant="body2"
                sx={{
                  color: "text.secondary",
                  maxWidth: 480,
                  fontSize: "0.82rem",
                }}
              >
                Drag any benchmark card from the palette above into this zone —
                or click any card — to plot normalized side-by-side performance
                on one unified chart.
              </Typography>
              <Stack
                direction="row"
                spacing={1.25}
                flexWrap="wrap"
                justifyContent="center"
                useFlexGap
                sx={{ mt: 1 }}
              >
                <Button
                  variant="contained"
                  size="small"
                  onClick={() => onChangeSelectedIds(["SP500", "GOLD"])}
                >
                  Load S&amp;P 500 vs Gold
                </Button>
                <Button
                  variant="outlined"
                  size="small"
                  onClick={() => onChangeSelectedIds(DEFAULT_COMPARE_IDS)}
                >
                  Load S&amp;P 500 · Nasdaq-100 · Gold
                </Button>
              </Stack>
            </Box>
          ) : (
            <Box
              sx={{
                position: "relative",
                borderRadius: 3,
                p: { xs: 1, sm: 1.5 },
                backgroundColor: "rgba(5, 13, 10, 0.72)",
                border: "1px solid rgba(255, 255, 255, 0.08)",
              }}
            >
              {/* SVG + Right Y-Axis Container */}
              <Box sx={{ display: "flex", alignItems: "stretch" }}>
                {/* Main Interactive SVG Plot */}
                <Box
                  onMouseMove={handleMouseMove}
                  onMouseLeave={handleMouseLeave}
                  onTouchMove={handleTouchMove}
                  onTouchEnd={handleMouseLeave}
                  sx={{
                    flex: 1,
                    minWidth: 0,
                    height: isFullscreen
                      ? "calc(100vh - 300px)"
                      : { xs: 280, sm: 370, md: 420 },
                    minHeight: 260,
                    position: "relative",
                    cursor: "crosshair",
                    touchAction: "none",
                  }}
                >
                  <svg
                    ref={svgRef}
                    viewBox={`0 0 ${plotW} ${plotH}`}
                    preserveAspectRatio="none"
                    style={{
                      width: "100%",
                      height: "100%",
                      display: "block",
                      overflow: "visible",
                    }}
                  >
                    {/* Horizontal Grid Lines */}
                    {chartData.gridLines.map((line, idx) => (
                      <line
                        key={idx}
                        x1={padding.left}
                        y1={line.y}
                        x2={plotW - padding.right}
                        y2={line.y}
                        stroke="rgba(255, 255, 255, 0.07)"
                        strokeDasharray="3 5"
                        strokeWidth="1"
                        vectorEffect="non-scaling-stroke"
                      />
                    ))}

                    {/* Zero / $10k Baseline */}
                    {chartData.zeroY !== null && (
                      <line
                        x1={padding.left}
                        y1={chartData.zeroY}
                        x2={plotW - padding.right}
                        y2={chartData.zeroY}
                        stroke="rgba(255, 255, 255, 0.28)"
                        strokeDasharray="5 4"
                        strokeWidth="1.2"
                        vectorEffect="non-scaling-stroke"
                      />
                    )}

                    {/* All Plotted Benchmark Lines */}
                    {chartData.series.map((s) => {
                      const isDimmed =
                        focusedSeriesId !== null &&
                        focusedSeriesId !== s.series.id;
                      const isHighlighted = focusedSeriesId === s.series.id;

                      return (
                        <path
                          key={s.series.id}
                          d={s.pathD}
                          fill="none"
                          stroke={s.color}
                          strokeWidth={isHighlighted ? 3.2 : 2.2}
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          vectorEffect="non-scaling-stroke"
                          style={{
                            opacity: isDimmed ? 0.2 : 1,
                            transition: "opacity 0.16s ease",
                          }}
                        />
                      );
                    })}

                    {/* Crosshair Vertical Line */}
                    {activeHover && (
                      <line
                        x1={activeHover.x}
                        y1={padding.top}
                        x2={activeHover.x}
                        y2={padding.top + chartH}
                        stroke="rgba(255, 255, 255, 0.4)"
                        strokeDasharray="3 3"
                        strokeWidth="1"
                        vectorEffect="non-scaling-stroke"
                      />
                    )}
                  </svg>

                  {/* Crisp Aspect-Ratio-True Endpoint Dots (when not hovering) */}
                  {!activeHover &&
                    chartData.series.map((s) => {
                      const lastPt = s.points[s.points.length - 1];
                      if (!lastPt) return null;
                      const isDimmed =
                        focusedSeriesId !== null &&
                        focusedSeriesId !== s.series.id;
                      const isHighlighted = focusedSeriesId === s.series.id;
                      const size = isHighlighted ? 10 : 8;
                      return (
                        <Box
                          key={`end-${s.series.id}`}
                          sx={{
                            position: "absolute",
                            left: `${(lastPt.x / plotW) * 100}%`,
                            top: `${(lastPt.y / plotH) * 100}%`,
                            width: size,
                            height: size,
                            borderRadius: "50%",
                            backgroundColor: s.color,
                            border: "2px solid #050D0A",
                            boxShadow: `0 0 8px ${s.color}`,
                            transform: "translate(-50%, -50%)",
                            pointerEvents: "none",
                            opacity: isDimmed ? 0.2 : 1,
                            transition: "opacity 0.16s ease",
                          }}
                        />
                      );
                    })}

                  {/* Crisp Aspect-Ratio-True Hover Marker Dots */}
                  {activeHover &&
                    activeHover.items.map((item) => {
                      const isDimmed =
                        focusedSeriesId !== null &&
                        focusedSeriesId !== item.id;
                      return (
                        <Box
                          key={`hover-${item.id}`}
                          sx={{
                            position: "absolute",
                            left: `${(activeHover.x / plotW) * 100}%`,
                            top: `${(item.y / plotH) * 100}%`,
                            width: 10,
                            height: 10,
                            borderRadius: "50%",
                            backgroundColor: item.color,
                            border: "2px solid #ffffff",
                            boxShadow: `0 0 10px ${item.color}`,
                            transform: "translate(-50%, -50%)",
                            pointerEvents: "none",
                            opacity: isDimmed ? 0.25 : 1,
                            zIndex: 5,
                          }}
                        />
                      );
                    })}

                  {/* Interactive Multi-Series Tooltip */}
                  {activeHover && (
                    <Paper
                      elevation={8}
                      sx={{
                        position: "absolute",
                        top: 10,
                        left:
                          activeHover.xRatio > 0.56
                            ? "auto"
                            : `min(calc(${(activeHover.xRatio * 100).toFixed(1)}% + 16px), calc(100% - 245px))`,
                        right:
                          activeHover.xRatio > 0.56
                            ? `min(calc(${((1 - activeHover.xRatio) * 100).toFixed(1)}% + 16px), calc(100% - 245px))`
                            : "auto",
                        minWidth: 220,
                        maxWidth: 270,
                        pointerEvents: "none",
                        p: 1.25,
                        borderRadius: 2.5,
                        backgroundColor: "rgba(5, 13, 10, 0.94)",
                        backdropFilter: "blur(10px)",
                        border: "1px solid rgba(0, 221, 148, 0.28)",
                        boxShadow: "0 10px 28px rgba(0, 0, 0, 0.55)",
                        zIndex: 20,
                      }}
                    >
                      <Typography
                        sx={{
                          fontFamily: MONO_FONT,
                          fontSize: "0.72rem",
                          fontWeight: 800,
                          color: "text.secondary",
                          pb: 0.6,
                          mb: 0.6,
                          borderBottom: "1px solid rgba(255, 255, 255, 0.1)",
                        }}
                      >
                        📅 {activeHover.date}
                      </Typography>

                      <Stack spacing={0.45}>
                        {activeHover.items.map((item) => {
                          const sign = item.pct >= 0 ? "+" : "";
                          return (
                            <Stack
                              key={item.id}
                              direction="row"
                              alignItems="center"
                              justifyContent="space-between"
                              spacing={1.25}
                            >
                              <Stack
                                direction="row"
                                alignItems="center"
                                spacing={0.65}
                                sx={{ minWidth: 0 }}
                              >
                                <Box
                                  sx={{
                                    width: 8,
                                    height: 8,
                                    borderRadius: "50%",
                                    backgroundColor: item.color,
                                    flexShrink: 0,
                                  }}
                                />
                                <Typography
                                  noWrap
                                  sx={{
                                    fontSize: "0.72rem",
                                    fontWeight: 700,
                                    color: "#ffffff",
                                  }}
                                >
                                  {item.shortName}
                                </Typography>
                              </Stack>

                              <Stack
                                direction="row"
                                alignItems="baseline"
                                spacing={0.75}
                                sx={{ flexShrink: 0 }}
                              >
                                <Typography
                                  sx={{
                                    fontFamily: MONO_FONT,
                                    fontSize: "0.66rem",
                                    color: "text.secondary",
                                  }}
                                >
                                  {formatSeriesValue(
                                    item.raw,
                                    item.format,
                                    item.decimals,
                                  )}
                                </Typography>
                                <Typography
                                  sx={{
                                    fontFamily: MONO_FONT,
                                    fontSize: "0.73rem",
                                    fontWeight: 800,
                                    color:
                                      item.pct >= 0 ? "#10b981" : "#ef4444",
                                    minWidth: 58,
                                    textAlign: "right",
                                  }}
                                >
                                  {scaleMode === "pct"
                                    ? `${sign}${item.pct.toFixed(2)}%`
                                    : `$${Math.round(item.growth10k).toLocaleString("en-US")}`}
                                </Typography>
                              </Stack>
                            </Stack>
                          );
                        })}
                      </Stack>
                    </Paper>
                  )}
                </Box>

                {/* Right-Hand Y-Axis Labels */}
                <Box
                  sx={{
                    width: { xs: 52, sm: 64 },
                    flexShrink: 0,
                    position: "relative",
                    pl: 0.75,
                  }}
                >
                  {chartData.gridLines.map((line, idx) => (
                    <Typography
                      key={idx}
                      sx={{
                        position: "absolute",
                        top: `${(line.y / plotH) * 100}%`,
                        transform: "translateY(-50%)",
                        fontFamily: MONO_FONT,
                        fontSize: { xs: "0.62rem", sm: "0.68rem" },
                        fontWeight: 600,
                        color: "text.secondary",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {line.label}
                    </Typography>
                  ))}
                </Box>
              </Box>

              {/* Bottom X-Axis Date Ticks */}
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  mt: 0.75,
                  pr: { xs: "52px", sm: "64px" },
                  px: 0.5,
                }}
              >
                {chartData.dateTicks.map((tick, idx) => (
                  <Typography
                    key={idx}
                    sx={{
                      fontFamily: MONO_FONT,
                      fontSize: { xs: "0.62rem", sm: "0.68rem" },
                      fontWeight: 600,
                      color: "text.secondary",
                    }}
                  >
                    {tick.label}
                  </Typography>
                ))}
              </Box>
            </Box>
          )}
        </CardContent>
      </Card>

      {/* 3. Side-by-Side Performance & Risk Comparison Table */}
      {rankedSeries.length > 0 && (
        <Card
          variant="outlined"
          sx={{
            borderRadius: 3.5,
            border: "1px solid var(--indices-border, rgba(0, 221, 148, 0.16))",
            backgroundColor: "var(--indices-card-bg, rgba(11, 26, 20, 0.72))",
          }}
        >
          <CardContent sx={{ p: { xs: 2, sm: 2.5 } }}>
            <Stack
              direction={{ xs: "column", sm: "row" }}
              justifyContent="space-between"
              alignItems={{ xs: "flex-start", sm: "center" }}
              gap={1}
              sx={{ mb: 1.5 }}
            >
              <Box>
                <Typography
                  variant="subtitle1"
                  sx={{ fontWeight: 800, fontSize: "0.95rem" }}
                >
                  Side-by-Side Scorecard ({selectedRange})
                </Typography>
                <Typography
                  variant="caption"
                  sx={{ color: "text.secondary", fontSize: "0.73rem" }}
                >
                  Ranked by total {selectedRange} price return from{" "}
                  {chartData.startDate} to {chartData.endDate}. Hover any row to
                  highlight its line on the chart.
                </Typography>
              </Box>

              {rankedSeries.length >= 2 && (
                <Chip
                  size="small"
                  label={`Leader: ${rankedSeries[0].series.shortName} (${rankedSeries[0].returnPct >= 0 ? "+" : ""}${rankedSeries[0].returnPct.toFixed(2)}%)`}
                  sx={{
                    height: 24,
                    fontSize: "0.72rem",
                    fontWeight: 800,
                    backgroundColor: `${rankedSeries[0].color}22`,
                    color: rankedSeries[0].color,
                    border: `1px solid ${rankedSeries[0].color}66`,
                  }}
                />
              )}
            </Stack>

            <TableContainer
              sx={{
                borderRadius: 2.5,
                border: "1px solid rgba(255, 255, 255, 0.08)",
                backgroundColor: "rgba(5, 13, 10, 0.5)",
              }}
            >
              <Table size="small">
                <TableHead>
                  <TableRow
                    sx={{
                      "& th": {
                        fontSize: "0.7rem",
                        fontWeight: 800,
                        color: "text.secondary",
                        textTransform: "uppercase",
                        letterSpacing: "0.04em",
                        borderColor: "rgba(255, 255, 255, 0.08)",
                        py: 1.1,
                      },
                    }}
                  >
                    <TableCell>Rank</TableCell>
                    <TableCell>Benchmark</TableCell>
                    <TableCell>Asset Class</TableCell>
                    <TableCell align="right">Latest Level</TableCell>
                    <TableCell align="right">{selectedRange} Return</TableCell>
                    <TableCell align="right">$10k Value</TableCell>
                    <TableCell align="right">
                      {sp500Item ? "vs. S&P 500" : "vs. Leader"}
                    </TableCell>
                    <TableCell align="right">Max Drawdown</TableCell>
                    <TableCell align="right">Actions</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {rankedSeries.map((item, idx) => {
                    const refReturn = sp500Item
                      ? sp500Item.returnPct
                      : rankedSeries[0].returnPct;
                    const spread = item.returnPct - refReturn;
                    const isRefRow = sp500Item
                      ? item.series.id === "SP500"
                      : idx === 0;
                    const isFocused = focusedSeriesId === item.series.id;

                    return (
                      <TableRow
                        key={item.series.id}
                        hover
                        onMouseEnter={() => setFocusedSeriesId(item.series.id)}
                        onMouseLeave={() => setFocusedSeriesId(null)}
                        sx={{
                          backgroundColor: isFocused
                            ? `${item.color}12`
                            : "transparent",
                          "& td": {
                            borderColor: "rgba(255, 255, 255, 0.06)",
                            py: 1.15,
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
                              fontSize: "0.68rem",
                              fontWeight: 800,
                              fontFamily: MONO_FONT,
                              backgroundColor:
                                idx === 0
                                  ? "rgba(250, 204, 21, 0.18)"
                                  : "rgba(255, 255, 255, 0.06)",
                              color:
                                idx === 0 ? "#FACC15" : "text.secondary",
                            }}
                          />
                        </TableCell>

                        <TableCell>
                          <Stack
                            direction="row"
                            alignItems="center"
                            spacing={1}
                          >
                            <Box
                              sx={{
                                width: 10,
                                height: 10,
                                borderRadius: "50%",
                                backgroundColor: item.color,
                                boxShadow: `0 0 8px ${item.color}`,
                                flexShrink: 0,
                              }}
                            />
                            <Box>
                              <Typography
                                sx={{
                                  fontWeight: 700,
                                  fontSize: "0.78rem",
                                  color: "#ffffff",
                                }}
                              >
                                {item.series.icon} {item.series.shortName}
                              </Typography>
                              {item.series.trackingEtfs &&
                                item.series.trackingEtfs.length > 0 && (
                                  <Typography
                                    sx={{
                                      fontSize: "0.66rem",
                                      color: "text.secondary",
                                    }}
                                  >
                                    ETFs:{" "}
                                    {item.series.trackingEtfs
                                      .slice(0, 3)
                                      .join(", ")}
                                  </Typography>
                                )}
                            </Box>
                          </Stack>
                        </TableCell>

                        <TableCell>
                          <Chip
                            label={item.isGold ? "Gold" : "U.S. Equity"}
                            size="small"
                            sx={{
                              height: 20,
                              fontSize: "0.66rem",
                              fontWeight: 700,
                              backgroundColor: item.isGold
                                ? "rgba(250, 204, 21, 0.14)"
                                : "rgba(0, 221, 148, 0.12)",
                              color: item.isGold ? "#FACC15" : "#00DD94",
                            }}
                          />
                        </TableCell>

                        <TableCell
                          align="right"
                          sx={{ fontFamily: MONO_FONT, fontWeight: 700 }}
                        >
                          {formatSeriesValue(
                            item.endValue,
                            item.series.format,
                            item.series.decimals,
                          )}
                        </TableCell>

                        <TableCell
                          align="right"
                          sx={{
                            fontFamily: MONO_FONT,
                            fontWeight: 800,
                            color:
                              item.returnPct >= 0 ? "#10b981" : "#ef4444",
                          }}
                        >
                          {item.returnPct >= 0 ? "+" : ""}
                          {item.returnPct.toFixed(2)}%
                        </TableCell>

                        <TableCell
                          align="right"
                          sx={{ fontFamily: MONO_FONT, fontWeight: 700 }}
                        >
                          $
                          {Math.round(item.growth10k).toLocaleString("en-US")}
                        </TableCell>

                        <TableCell
                          align="right"
                          sx={{
                            fontFamily: MONO_FONT,
                            fontWeight: 700,
                            color: isRefRow
                              ? "text.secondary"
                              : spread >= 0
                                ? "#10b981"
                                : "#f59e0b",
                          }}
                        >
                          {isRefRow
                            ? "Baseline"
                            : `${spread >= 0 ? "+" : ""}${spread.toFixed(2)}%`}
                        </TableCell>

                        <TableCell
                          align="right"
                          sx={{
                            fontFamily: MONO_FONT,
                            fontWeight: 700,
                            color:
                              item.maxDrawdownPct <= -10
                                ? "#ef4444"
                                : "text.secondary",
                          }}
                        >
                          {item.maxDrawdownPct.toFixed(2)}%
                        </TableCell>

                        <TableCell align="right">
                          <Stack
                            direction="row"
                            spacing={0.5}
                            justifyContent="flex-end"
                          >
                            {onInspectSeries && (
                              <Tooltip
                                title={`Inspect ${item.series.shortName} detailed chart`}
                              >
                                <IconButton
                                  size="small"
                                  onClick={() =>
                                    onInspectSeries(item.series.id)
                                  }
                                  sx={{
                                    color: "text.secondary",
                                    "&:hover": { color: "primary.main" },
                                  }}
                                >
                                  <OpenInNewIcon sx={{ fontSize: 15 }} />
                                </IconButton>
                              </Tooltip>
                            )}
                            <Tooltip title="Remove from comparison">
                              <IconButton
                                size="small"
                                onClick={() => removeSeries(item.series.id)}
                                sx={{
                                  color: "text.secondary",
                                  "&:hover": { color: "#ef4444" },
                                }}
                              >
                                <CloseIcon sx={{ fontSize: 15 }} />
                              </IconButton>
                            </Tooltip>
                          </Stack>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </TableContainer>
          </CardContent>
        </Card>
      )}
    </Stack>
  );
};
