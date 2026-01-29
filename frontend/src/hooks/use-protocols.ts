"use client";

import { useQuery } from "@tanstack/react-query";
import type { Protocol, RiskAnalysis } from "@/types";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

// Mock data for development
const mockProtocols: Protocol[] = [
  {
    id: "aave-v3",
    name: "Aave V3",
    slug: "aave-v3",
    category: "lending",
    description: "Decentralized non-custodial liquidity protocol",
    tvl: 12500000000,
    tvlChange24h: 2.5,
    riskScore: 3,
    chain: {
      id: 1,
      name: "Ethereum",
      slug: "ethereum",
      nativeCurrency: { name: "Ether", symbol: "ETH", decimals: 18 },
      rpcUrls: [],
    },
    logo: "/protocols/aave.svg",
    website: "https://aave.com",
  },
  {
    id: "uniswap-v3",
    name: "Uniswap V3",
    slug: "uniswap-v3",
    category: "dex",
    description: "Decentralized trading protocol",
    tvl: 5800000000,
    tvlChange24h: -1.2,
    riskScore: 2,
    chain: {
      id: 1,
      name: "Ethereum",
      slug: "ethereum",
      nativeCurrency: { name: "Ether", symbol: "ETH", decimals: 18 },
      rpcUrls: [],
    },
    logo: "/protocols/uniswap.svg",
    website: "https://uniswap.org",
  },
  {
    id: "lido",
    name: "Lido",
    slug: "lido",
    category: "staking",
    description: "Liquid staking solution",
    tvl: 28000000000,
    tvlChange24h: 0.8,
    riskScore: 4,
    chain: {
      id: 1,
      name: "Ethereum",
      slug: "ethereum",
      nativeCurrency: { name: "Ether", symbol: "ETH", decimals: 18 },
      rpcUrls: [],
    },
    logo: "/protocols/lido.svg",
    website: "https://lido.fi",
  },
  {
    id: "compound-v3",
    name: "Compound V3",
    slug: "compound-v3",
    category: "lending",
    description: "Algorithmic money market protocol",
    tvl: 2100000000,
    tvlChange24h: 1.5,
    riskScore: 3,
    chain: {
      id: 1,
      name: "Ethereum",
      slug: "ethereum",
      nativeCurrency: { name: "Ether", symbol: "ETH", decimals: 18 },
      rpcUrls: [],
    },
    logo: "/protocols/compound.svg",
    website: "https://compound.finance",
  },
  {
    id: "gmx",
    name: "GMX",
    slug: "gmx",
    category: "derivatives",
    description: "Decentralized perpetual exchange",
    tvl: 680000000,
    tvlChange24h: -0.5,
    riskScore: 5,
    chain: {
      id: 42161,
      name: "Arbitrum",
      slug: "arbitrum",
      nativeCurrency: { name: "Ether", symbol: "ETH", decimals: 18 },
      rpcUrls: [],
    },
    logo: "/protocols/gmx.svg",
    website: "https://gmx.io",
  },
];

async function fetchProtocols(): Promise<Protocol[]> {
  try {
    const response = await fetch(`${API_URL}/api/v1/protocols`);
    if (!response.ok) {
      throw new Error("Failed to fetch protocols");
    }
    return response.json();
  } catch {
    // Return mock data in development
    return mockProtocols;
  }
}

async function fetchProtocolRisk(protocolId: string): Promise<RiskAnalysis> {
  try {
    const response = await fetch(
      `${API_URL}/api/v1/protocols/${protocolId}/risk`
    );
    if (!response.ok) {
      throw new Error("Failed to fetch protocol risk");
    }
    return response.json();
  } catch {
    // Return mock data
    return {
      overallScore: 3,
      factors: [
        {
          name: "Smart Contract Security",
          category: "smart_contract",
          score: 2,
          maxScore: 10,
          description: "Multiple audits, battle-tested code",
        },
        {
          name: "Economic Model",
          category: "economic",
          score: 3,
          maxScore: 10,
          description: "Sound tokenomics with minor centralization risks",
        },
        {
          name: "Governance",
          category: "governance",
          score: 4,
          maxScore: 10,
          description: "DAO governance with reasonable decentralization",
        },
      ],
      summary:
        "This protocol has been thoroughly audited and has a strong track record.",
      recommendations: [
        "Consider the smart contract upgrade risks",
        "Monitor governance proposals closely",
      ],
      lastUpdated: new Date(),
    };
  }
}

export function useProtocols() {
  return useQuery({
    queryKey: ["protocols"],
    queryFn: fetchProtocols,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
}

export function useProtocolRisk(protocolId: string) {
  return useQuery({
    queryKey: ["protocol-risk", protocolId],
    queryFn: () => fetchProtocolRisk(protocolId),
    enabled: !!protocolId,
    staleTime: 10 * 60 * 1000, // 10 minutes
  });
}

export function useProtocol(protocolId: string) {
  const { data: protocols } = useProtocols();
  return protocols?.find((p) => p.id === protocolId);
}
