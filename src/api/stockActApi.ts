import { useQuery } from "@tanstack/react-query";
import { SMART_MONEY_CONSENSUS_TOP_25 } from "../data/institutional13FData";
import localStockActData from "../data/stockActData.json";
import type {
  StockActDataset,
  StockActMemberSummary,
  StockActTickerSummary,
  StockActTrade,
} from "../types/stockAct";

export function getInitialStockActDataset(): StockActDataset {
  return localStockActData as unknown as StockActDataset;
}

export function useStockActData() {
  return useQuery<StockActDataset>({
    queryKey: ["stock_act_dataset"],
    queryFn: async () => {
      try {
        const res = await fetch(`/data/stock-act-data.json?t=${Date.now()}`, {
          cache: "no-store",
        });
        if (res.ok) {
          const json = (await res.json()) as StockActDataset;
          if (json && Array.isArray(json.trades) && json.trades.length > 0) {
            return json;
          }
        }
      } catch {
        // Fall back to bundled JSON
      }
      return getInitialStockActDataset();
    },
    staleTime: 1000 * 60 * 10,
    refetchOnWindowFocus: false,
    initialData: getInitialStockActDataset(),
  });
}

export function isPurchaseTrade(txType: string): boolean {
  return txType === "Purchase";
}

export function isSaleTrade(txType: string): boolean {
  return txType === "Sale" || txType === "Sale (Partial)";
}

export function formatEstVolume(val: number): string {
  if (!val || isNaN(val)) return "$0";
  if (val >= 1_000_000_000) return `$${(val / 1_000_000_000).toFixed(2)}B`;
  if (val >= 1_000_000) return `$${(val / 1_000_000).toFixed(2)}M`;
  if (val >= 1_000) return `$${Math.round(val / 1_000).toLocaleString("en-US")}K`;
  return `$${Math.round(val).toLocaleString("en-US")}`;
}

export const CONSENSUS_13F_TICKER_SET = new Set(
  SMART_MONEY_CONSENSUS_TOP_25.map((c) => c.ticker.toUpperCase()),
);

export function buildTickerSummaries(
  trades: StockActTrade[],
): StockActTickerSummary[] {
  const map = new Map<
    string,
    {
      ticker: string;
      assetName: string;
      assetType: string;
      totalTrades: number;
      buys: number;
      sells: number;
      buyVolumeMid: number;
      sellVolumeMid: number;
      totalVolumeMid: number;
      members: Set<string>;
      latestFilingDate: string;
    }
  >();

  for (const t of trades) {
    if (!t.ticker) continue;
    const key = t.ticker.toUpperCase();
    let entry = map.get(key);
    if (!entry) {
      entry = {
        ticker: key,
        assetName: t.assetName,
        assetType: t.assetType,
        totalTrades: 0,
        buys: 0,
        sells: 0,
        buyVolumeMid: 0,
        sellVolumeMid: 0,
        totalVolumeMid: 0,
        members: new Set<string>(),
        latestFilingDate: t.filingDate,
      };
      map.set(key, entry);
    }

    entry.totalTrades += 1;
    entry.totalVolumeMid += t.amountMid || 0;
    entry.members.add(t.memberName);
    if (isPurchaseTrade(t.transactionType)) {
      entry.buys += 1;
      entry.buyVolumeMid += t.amountMid || 0;
    } else if (isSaleTrade(t.transactionType)) {
      entry.sells += 1;
      entry.sellVolumeMid += t.amountMid || 0;
    }
    if (t.filingDate > entry.latestFilingDate) {
      entry.latestFilingDate = t.filingDate;
    }
  }

  return Array.from(map.values())
    .map((e) => ({
      ticker: e.ticker,
      assetName: e.assetName,
      assetType: e.assetType,
      totalTrades: e.totalTrades,
      buys: e.buys,
      sells: e.sells,
      buyVolumeMid: e.buyVolumeMid,
      sellVolumeMid: e.sellVolumeMid,
      totalVolumeMid: e.totalVolumeMid,
      uniqueMembers: e.members.size,
      memberNames: Array.from(e.members),
      latestFilingDate: e.latestFilingDate,
      is13FConsensus: CONSENSUS_13F_TICKER_SET.has(e.ticker),
    }))
    .sort(
      (a, b) =>
        b.totalTrades - a.totalTrades ||
        b.uniqueMembers - a.uniqueMembers ||
        b.totalVolumeMid - a.totalVolumeMid,
    );
}

export function buildMemberSummaries(
  trades: StockActTrade[],
): StockActMemberSummary[] {
  const map = new Map<
    string,
    {
      memberName: string;
      party: StockActTrade["party"];
      state: string;
      district: string;
      chamber: StockActTrade["chamber"];
      totalTrades: number;
      buys: number;
      sells: number;
      totalVolumeMid: number;
      delaySum: number;
      latestFilingDate: string;
      tickerCounts: Map<string, number>;
      trades: StockActTrade[];
    }
  >();

  for (const t of trades) {
    let entry = map.get(t.memberName);
    if (!entry) {
      entry = {
        memberName: t.memberName,
        party: t.party,
        state: t.state,
        district: t.district,
        chamber: t.chamber,
        totalTrades: 0,
        buys: 0,
        sells: 0,
        totalVolumeMid: 0,
        delaySum: 0,
        latestFilingDate: t.filingDate,
        tickerCounts: new Map<string, number>(),
        trades: [],
      };
      map.set(t.memberName, entry);
    }

    entry.totalTrades += 1;
    entry.totalVolumeMid += t.amountMid || 0;
    entry.delaySum += t.reportingDelayDays || 0;
    entry.trades.push(t);
    if (isPurchaseTrade(t.transactionType)) entry.buys += 1;
    else if (isSaleTrade(t.transactionType)) entry.sells += 1;
    if (t.filingDate > entry.latestFilingDate) {
      entry.latestFilingDate = t.filingDate;
    }
    if (t.ticker) {
      entry.tickerCounts.set(
        t.ticker,
        (entry.tickerCounts.get(t.ticker) || 0) + 1,
      );
    }
  }

  return Array.from(map.values())
    .map((e) => ({
      memberName: e.memberName,
      party: e.party,
      state: e.state,
      district: e.district,
      chamber: e.chamber,
      totalTrades: e.totalTrades,
      buys: e.buys,
      sells: e.sells,
      totalVolumeMid: e.totalVolumeMid,
      avgDelayDays:
        e.totalTrades > 0 ? Math.round(e.delaySum / e.totalTrades) : 0,
      latestFilingDate: e.latestFilingDate,
      topTickers: Array.from(e.tickerCounts.entries())
        .sort((a, b) => b[1] - a[1])
        .slice(0, 5)
        .map(([ticker]) => ticker),
      trades: e.trades,
    }))
    .sort(
      (a, b) =>
        b.totalTrades - a.totalTrades || b.totalVolumeMid - a.totalVolumeMid,
    );
}
