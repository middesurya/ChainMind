const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

export class APIError extends Error {
  constructor(
    public status: number,
    public code: string,
    message: string
  ) {
    super(message);
    this.name = "APIError";
  }
}

interface APIResponse<T> {
  success: boolean;
  data?: T;
  error?: {
    code: string;
    message: string;
    details?: Record<string, unknown>;
  };
  meta?: {
    timestamp: string;
    request_id: string;
  };
}

async function request<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const url = `${API_BASE_URL}${endpoint}`;

  const response = await fetch(url, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
  });

  const data: APIResponse<T> = await response.json();

  if (!response.ok || !data.success) {
    throw new APIError(
      response.status,
      data.error?.code || "UNKNOWN_ERROR",
      data.error?.message || "An unexpected error occurred"
    );
  }

  return data.data as T;
}

export const api = {
  get: <T>(endpoint: string) => request<T>(endpoint, { method: "GET" }),

  post: <T>(endpoint: string, body: unknown) =>
    request<T>(endpoint, {
      method: "POST",
      body: JSON.stringify(body),
    }),

  put: <T>(endpoint: string, body: unknown) =>
    request<T>(endpoint, {
      method: "PUT",
      body: JSON.stringify(body),
    }),

  delete: <T>(endpoint: string) => request<T>(endpoint, { method: "DELETE" }),
};

// Chat API
export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

export interface ChatResponse {
  message: string;
  sources?: string[];
}

export async function sendChatMessage(
  message: string,
  history: ChatMessage[]
): Promise<ChatResponse> {
  return api.post<ChatResponse>("/api/v1/chat", { message, history });
}

// Protocol API
export interface Protocol {
  id: string;
  name: string;
  category: string;
  tvl: number;
  riskScore: number;
  chain: string;
  logo?: string;
}

export interface ProtocolRisk {
  score: number;
  factors: {
    name: string;
    score: number;
    description: string;
  }[];
  summary: string;
  recommendations: string[];
}

export async function getProtocols(): Promise<Protocol[]> {
  return api.get<Protocol[]>("/api/v1/protocols");
}

export async function getProtocolRisk(protocolId: string): Promise<ProtocolRisk> {
  return api.get<ProtocolRisk>(`/api/v1/protocols/${protocolId}/risk`);
}

// Whale API
export interface WhaleTransaction {
  id: string;
  wallet: string;
  type: "in" | "out";
  token: string;
  amount: number;
  usdValue: number;
  protocol?: string;
  timestamp: Date;
  explanation?: string;
}

export async function getWhaleTransactions(): Promise<WhaleTransaction[]> {
  return api.get<WhaleTransaction[]>("/api/v1/whales/transactions");
}

export async function explainTransaction(
  txHash: string
): Promise<{ explanation: string }> {
  return api.get<{ explanation: string }>(
    `/api/v1/whales/explain/${txHash}`
  );
}

// Portfolio API
export interface PortfolioHolding {
  token: string;
  balance: number;
  usdValue: number;
  protocol?: string;
  riskScore?: number;
}

export interface PortfolioAnalysis {
  totalValue: number;
  riskScore: number;
  holdings: PortfolioHolding[];
  exposures: {
    category: string;
    percentage: number;
    risk: string;
  }[];
  recommendations: string[];
}

export async function analyzePortfolio(
  address: string
): Promise<PortfolioAnalysis> {
  return api.get<PortfolioAnalysis>(`/api/v1/portfolio/analyze?address=${address}`);
}
