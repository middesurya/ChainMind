// Chat Types
export interface Message {
  id: string;
  role: "user" | "assistant" | "system";
  content: string;
  timestamp: Date;
  sources?: string[];
  isStreaming?: boolean;
}

export interface Conversation {
  id: string;
  title: string;
  messages: Message[];
  createdAt: Date;
  updatedAt: Date;
}

// Protocol Types
export interface Protocol {
  id: string;
  name: string;
  slug: string;
  category: ProtocolCategory;
  description: string;
  tvl: number;
  tvlChange24h: number;
  riskScore: number;
  chain: Chain;
  chains?: Chain[];
  logo?: string;
  website?: string;
  twitter?: string;
  audits?: Audit[];
}

export type ProtocolCategory =
  | "lending"
  | "dex"
  | "yield"
  | "derivatives"
  | "bridge"
  | "staking"
  | "cdp"
  | "other";

export interface Audit {
  auditor: string;
  date: string;
  url?: string;
  findings: {
    critical: number;
    high: number;
    medium: number;
    low: number;
  };
}

export interface RiskAnalysis {
  overallScore: number;
  factors: RiskFactor[];
  summary: string;
  recommendations: string[];
  lastUpdated: Date;
}

export interface RiskFactor {
  name: string;
  category: RiskCategory;
  score: number;
  maxScore: number;
  description: string;
  details?: string;
}

export type RiskCategory =
  | "smart_contract"
  | "economic"
  | "governance"
  | "operational"
  | "composability";

// Chain Types
export interface Chain {
  id: number;
  name: string;
  slug: string;
  icon?: string;
  nativeCurrency: {
    name: string;
    symbol: string;
    decimals: number;
  };
  rpcUrls: string[];
  blockExplorerUrl?: string;
}

// Whale Types
export interface WhaleWallet {
  address: string;
  label?: string;
  totalValue: number;
  holdings: WalletHolding[];
  recentActivity: WhaleTransaction[];
  tags?: string[];
}

export interface WalletHolding {
  token: Token;
  balance: number;
  usdValue: number;
  percentage: number;
}

export interface WhaleTransaction {
  id: string;
  hash: string;
  wallet: string;
  walletLabel?: string;
  type: TransactionType;
  action: TransactionAction;
  token: Token;
  amount: number;
  usdValue: number;
  protocol?: string;
  timestamp: Date;
  blockNumber: number;
  explanation?: string;
  significance?: "low" | "medium" | "high";
}

export type TransactionType = "in" | "out" | "swap" | "stake" | "unstake";
export type TransactionAction =
  | "transfer"
  | "swap"
  | "deposit"
  | "withdraw"
  | "borrow"
  | "repay"
  | "stake"
  | "unstake";

// Token Types
export interface Token {
  address: string;
  symbol: string;
  name: string;
  decimals: number;
  logoURI?: string;
  price?: number;
  priceChange24h?: number;
}

// Portfolio Types
export interface Portfolio {
  address: string;
  totalValue: number;
  totalValueChange24h: number;
  riskScore: number;
  holdings: PortfolioHolding[];
  exposures: ProtocolExposure[];
  chains: ChainExposure[];
}

export interface PortfolioHolding {
  token: Token;
  balance: number;
  usdValue: number;
  percentage: number;
  protocol?: string;
  chain: Chain;
  riskContribution: number;
}

export interface ProtocolExposure {
  protocol: string;
  value: number;
  percentage: number;
  riskScore: number;
  category: ProtocolCategory;
}

export interface ChainExposure {
  chain: Chain;
  value: number;
  percentage: number;
}

export interface StressTest {
  scenario: string;
  description: string;
  impact: number;
  newValue: number;
  affectedHoldings: {
    token: string;
    currentValue: number;
    newValue: number;
    change: number;
  }[];
}

// Sentiment Types
export interface SentimentData {
  overall: SentimentScore;
  topics: TopicSentiment[];
  influencers: InfluencerMention[];
  trending: TrendingNarrative[];
}

export interface SentimentScore {
  score: number; // -100 to 100
  label: "very_negative" | "negative" | "neutral" | "positive" | "very_positive";
  change24h: number;
}

export interface TopicSentiment {
  topic: string;
  mentions: number;
  sentiment: SentimentScore;
  trend: "rising" | "falling" | "stable";
}

export interface InfluencerMention {
  handle: string;
  name: string;
  followers: number;
  content: string;
  sentiment: "positive" | "neutral" | "negative";
  timestamp: Date;
  url: string;
}

export interface TrendingNarrative {
  narrative: string;
  description: string;
  strength: number;
  relatedTokens: string[];
  sources: string[];
}

// User Types
export interface User {
  id: string;
  address: string;
  tier: "free" | "pro" | "whale";
  createdAt: Date;
  settings: UserSettings;
}

export interface UserSettings {
  notifications: {
    email: boolean;
    telegram: boolean;
    discord: boolean;
  };
  watchlist: string[];
  trackedWallets: string[];
  preferredChains: number[];
}

// API Response Types
export interface APIResponse<T> {
  success: boolean;
  data?: T;
  error?: APIError;
  meta?: {
    timestamp: string;
    requestId: string;
    pagination?: Pagination;
  };
}

export interface APIError {
  code: string;
  message: string;
  details?: Record<string, unknown>;
}

export interface Pagination {
  page: number;
  limit: number;
  total: number;
  hasMore: boolean;
}
