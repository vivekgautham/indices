export type StockActParty = "D" | "R" | "I" | "U";

export type StockActTransactionType =
  | "Purchase"
  | "Sale"
  | "Sale (Partial)"
  | "Exchange";

export interface StockActTrade {
  id: string;
  docId: string;
  chamber: "House" | "Senate";
  memberName: string;
  party: StockActParty;
  state: string;
  district: string;
  filingDate: string;
  transactionDate: string;
  notificationDate: string;
  reportingDelayDays: number;
  owner: string;
  ticker: string;
  assetName: string;
  assetType: string;
  transactionType: StockActTransactionType;
  amountRange: string;
  amountMin: number;
  amountMax: number;
  amountMid: number;
  pdfUrl: string;
}

export interface StockActDataset {
  updatedAt: string;
  source: string;
  chamberCoverage: string;
  latestFilingDate: string;
  oldestFilingDate: string;
  filingsCount: number;
  tradesCount: number;
  uniqueMembersCount: number;
  uniqueTickersCount: number;
  trades: StockActTrade[];
}

export interface StockActTickerSummary {
  ticker: string;
  assetName: string;
  assetType: string;
  totalTrades: number;
  buys: number;
  sells: number;
  buyVolumeMid: number;
  sellVolumeMid: number;
  totalVolumeMid: number;
  uniqueMembers: number;
  memberNames: string[];
  latestFilingDate: string;
  is13FConsensus: boolean;
}

export interface StockActMemberSummary {
  memberName: string;
  party: StockActParty;
  state: string;
  district: string;
  chamber: "House" | "Senate";
  totalTrades: number;
  buys: number;
  sells: number;
  totalVolumeMid: number;
  avgDelayDays: number;
  latestFilingDate: string;
  topTickers: string[];
  trades: StockActTrade[];
}
