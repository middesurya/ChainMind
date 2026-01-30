"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  TrendingUp,
  TrendingDown,
  Shield,
  Search,
  Filter,
  ExternalLink,
  ChevronDown,
} from "lucide-react";
import Link from "next/link";
import { Header } from "@/components/layouts/header";
import { Footer } from "@/components/layouts/footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { formatCurrency, formatPercentage, getRiskLabel } from "@/lib/utils";

// Mock data - will be replaced with real API data
const protocols = [
  { id: 1, name: "Lido", category: "Liquid Staking", chain: "Ethereum", tvl: 28000000000, change24h: 0.8, change7d: 3.2, risk: 4, audits: 5, url: "https://lido.fi" },
  { id: 2, name: "Aave V3", category: "Lending", chain: "Multi-chain", tvl: 12500000000, change24h: 2.5, change7d: 5.1, risk: 2, audits: 8, url: "https://aave.com" },
  { id: 3, name: "MakerDAO", category: "CDP", chain: "Ethereum", tvl: 7800000000, change24h: 1.1, change7d: -0.5, risk: 3, audits: 6, url: "https://makerdao.com" },
  { id: 4, name: "Uniswap V3", category: "DEX", chain: "Multi-chain", tvl: 5800000000, change24h: -1.2, change7d: 2.3, risk: 2, audits: 7, url: "https://uniswap.org" },
  { id: 5, name: "Curve Finance", category: "DEX", chain: "Multi-chain", tvl: 2400000000, change24h: 0.3, change7d: -2.1, risk: 3, audits: 4, url: "https://curve.fi" },
  { id: 6, name: "Compound V3", category: "Lending", chain: "Multi-chain", tvl: 2100000000, change24h: 1.8, change7d: 4.2, risk: 2, audits: 6, url: "https://compound.finance" },
  { id: 7, name: "Convex Finance", category: "Yield", chain: "Ethereum", tvl: 1900000000, change24h: -0.5, change7d: 1.1, risk: 4, audits: 3, url: "https://convexfinance.com" },
  { id: 8, name: "Rocket Pool", category: "Liquid Staking", chain: "Ethereum", tvl: 1800000000, change24h: 2.1, change7d: 6.3, risk: 3, audits: 5, url: "https://rocketpool.net" },
  { id: 9, name: "Eigenlayer", category: "Restaking", chain: "Ethereum", tvl: 1500000000, change24h: 5.2, change7d: 15.4, risk: 5, audits: 2, url: "https://eigenlayer.xyz" },
  { id: 10, name: "GMX", category: "Perps", chain: "Arbitrum", tvl: 1200000000, change24h: -2.3, change7d: -1.2, risk: 4, audits: 4, url: "https://gmx.io" },
  { id: 11, name: "dYdX", category: "Perps", chain: "dYdX Chain", tvl: 980000000, change24h: 1.5, change7d: 3.8, risk: 3, audits: 5, url: "https://dydx.exchange" },
  { id: 12, name: "Pendle", category: "Yield", chain: "Multi-chain", tvl: 850000000, change24h: 3.2, change7d: 8.5, risk: 4, audits: 3, url: "https://pendle.finance" },
];

const categories = ["All", "Lending", "DEX", "Liquid Staking", "Yield", "Perps", "CDP", "Restaking"];
const chains = ["All Chains", "Ethereum", "Multi-chain", "Arbitrum", "Base", "Optimism"];

export default function ProtocolsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedChain, setSelectedChain] = useState("All Chains");
  const [sortBy, setSortBy] = useState<"tvl" | "change24h" | "risk">("tvl");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc");

  const filteredProtocols = protocols
    .filter((p) => {
      const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === "All" || p.category === selectedCategory;
      const matchesChain = selectedChain === "All Chains" || p.chain === selectedChain;
      return matchesSearch && matchesCategory && matchesChain;
    })
    .sort((a, b) => {
      const multiplier = sortOrder === "desc" ? -1 : 1;
      if (sortBy === "tvl") return (a.tvl - b.tvl) * multiplier;
      if (sortBy === "change24h") return (a.change24h - b.change24h) * multiplier;
      return (a.risk - b.risk) * multiplier;
    });

  const totalTvl = filteredProtocols.reduce((sum, p) => sum + p.tvl, 0);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      <Header />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            DeFi Protocols
          </h1>
          <p className="mt-1 text-gray-600 dark:text-gray-400">
            Explore and analyze {protocols.length}+ protocols across multiple chains
          </p>
        </div>

        {/* Stats Summary */}
        <div className="mb-8 grid gap-4 sm:grid-cols-3">
          <Card>
            <CardContent className="p-6">
              <p className="text-sm font-medium text-gray-500">Total TVL (Filtered)</p>
              <p className="mt-1 text-2xl font-bold text-gray-900 dark:text-white">
                {formatCurrency(totalTvl)}
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <p className="text-sm font-medium text-gray-500">Protocols Shown</p>
              <p className="mt-1 text-2xl font-bold text-gray-900 dark:text-white">
                {filteredProtocols.length}
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <p className="text-sm font-medium text-gray-500">Avg Risk Score</p>
              <p className="mt-1 text-2xl font-bold text-gray-900 dark:text-white">
                {(filteredProtocols.reduce((sum, p) => sum + p.risk, 0) / filteredProtocols.length || 0).toFixed(1)}/10
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <div className="mb-6 flex flex-wrap items-center gap-4">
          {/* Search */}
          <div className="relative flex-1 min-w-[200px]">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search protocols..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-lg border border-gray-200 bg-white py-2 pl-10 pr-4 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-gray-700 dark:bg-gray-900 dark:text-white"
            />
          </div>

          {/* Category Filter */}
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm focus:border-blue-500 focus:outline-none dark:border-gray-700 dark:bg-gray-900 dark:text-white"
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>

          {/* Chain Filter */}
          <select
            value={selectedChain}
            onChange={(e) => setSelectedChain(e.target.value)}
            className="rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm focus:border-blue-500 focus:outline-none dark:border-gray-700 dark:bg-gray-900 dark:text-white"
          >
            {chains.map((chain) => (
              <option key={chain} value={chain}>{chain}</option>
            ))}
          </select>

          {/* Sort */}
          <select
            value={`${sortBy}-${sortOrder}`}
            onChange={(e) => {
              const [by, order] = e.target.value.split("-") as ["tvl" | "change24h" | "risk", "asc" | "desc"];
              setSortBy(by);
              setSortOrder(order);
            }}
            className="rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm focus:border-blue-500 focus:outline-none dark:border-gray-700 dark:bg-gray-900 dark:text-white"
          >
            <option value="tvl-desc">TVL: High to Low</option>
            <option value="tvl-asc">TVL: Low to High</option>
            <option value="change24h-desc">24h Change: High to Low</option>
            <option value="change24h-asc">24h Change: Low to High</option>
            <option value="risk-asc">Risk: Low to High</option>
            <option value="risk-desc">Risk: High to Low</option>
          </select>
        </div>

        {/* Protocols Table */}
        <Card>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200 bg-gray-50 text-left text-sm font-medium text-gray-500 dark:border-gray-800 dark:bg-gray-900">
                    <th className="px-6 py-4">#</th>
                    <th className="px-6 py-4">Protocol</th>
                    <th className="px-6 py-4">Category</th>
                    <th className="px-6 py-4">Chain</th>
                    <th className="px-6 py-4 text-right">TVL</th>
                    <th className="px-6 py-4 text-right">24h</th>
                    <th className="px-6 py-4 text-right">7d</th>
                    <th className="px-6 py-4 text-center">Risk</th>
                    <th className="px-6 py-4 text-center">Audits</th>
                    <th className="px-6 py-4"></th>
                  </tr>
                </thead>
                <tbody>
                  {filteredProtocols.map((protocol, index) => (
                    <motion.tr
                      key={protocol.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="border-b border-gray-100 hover:bg-gray-50 dark:border-gray-800 dark:hover:bg-gray-900"
                    >
                      <td className="px-6 py-4 text-sm text-gray-500">{index + 1}</td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-purple-600 text-sm font-bold text-white">
                            {protocol.name.charAt(0)}
                          </div>
                          <span className="font-medium text-gray-900 dark:text-white">
                            {protocol.name}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <Badge variant="outline">{protocol.category}</Badge>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600 dark:text-gray-400">
                        {protocol.chain}
                      </td>
                      <td className="px-6 py-4 text-right font-medium text-gray-900 dark:text-white">
                        {formatCurrency(protocol.tvl)}
                      </td>
                      <td className={`px-6 py-4 text-right text-sm ${protocol.change24h >= 0 ? "text-green-600" : "text-red-600"}`}>
                        <span className="flex items-center justify-end">
                          {protocol.change24h >= 0 ? <TrendingUp className="mr-1 h-3 w-3" /> : <TrendingDown className="mr-1 h-3 w-3" />}
                          {formatPercentage(protocol.change24h)}
                        </span>
                      </td>
                      <td className={`px-6 py-4 text-right text-sm ${protocol.change7d >= 0 ? "text-green-600" : "text-red-600"}`}>
                        {formatPercentage(protocol.change7d)}
                      </td>
                      <td className="px-6 py-4 text-center">
                        <Badge variant={protocol.risk <= 3 ? "success" : protocol.risk <= 6 ? "warning" : "danger"}>
                          {getRiskLabel(protocol.risk)}
                        </Badge>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <span className="inline-flex items-center gap-1 text-sm text-gray-600 dark:text-gray-400">
                          <Shield className="h-4 w-4 text-green-500" />
                          {protocol.audits}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <Link href={`/chat?q=Analyze ${protocol.name} risk`}>
                            <Button size="sm" variant="ghost">
                              Analyze
                            </Button>
                          </Link>
                          <a href={protocol.url} target="_blank" rel="noopener noreferrer">
                            <Button size="sm" variant="ghost">
                              <ExternalLink className="h-4 w-4" />
                            </Button>
                          </a>
                        </div>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {filteredProtocols.length === 0 && (
          <div className="mt-8 text-center">
            <p className="text-gray-500">No protocols found matching your filters.</p>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
