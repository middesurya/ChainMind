"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Fish,
  TrendingUp,
  TrendingDown,
  Search,
  Filter,
  ExternalLink,
  Copy,
  Check,
  ArrowUpRight,
  ArrowDownRight,
  RefreshCw,
} from "lucide-react";
import Link from "next/link";
import { Header } from "@/components/layouts/header";
import { Footer } from "@/components/layouts/footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { formatCurrency } from "@/lib/utils";

// Mock whale data
const whaleTransactions = [
  {
    id: 1,
    wallet: "Jump Trading",
    address: "0x9B68c14e936104e9a7a24c712BEecdc220002984",
    action: "Deposit",
    amount: 15000000,
    token: "ETH",
    protocol: "Lido",
    chain: "Ethereum",
    time: "2 hours ago",
    timestamp: Date.now() - 2 * 60 * 60 * 1000,
    type: "bullish",
    txHash: "0x1234...5678",
  },
  {
    id: 2,
    wallet: "Wintermute",
    address: "0x0000000000000000000000000000000000000001",
    action: "Swap",
    amount: 8500000,
    token: "USDC → ETH",
    protocol: "Uniswap",
    chain: "Ethereum",
    time: "4 hours ago",
    timestamp: Date.now() - 4 * 60 * 60 * 1000,
    type: "neutral",
    txHash: "0xabcd...efgh",
  },
  {
    id: 3,
    wallet: "Galaxy Digital",
    address: "0x0000000000000000000000000000000000000002",
    action: "Withdraw",
    amount: 5200000,
    token: "stETH",
    protocol: "Aave",
    chain: "Ethereum",
    time: "6 hours ago",
    timestamp: Date.now() - 6 * 60 * 60 * 1000,
    type: "bearish",
    txHash: "0x5678...1234",
  },
  {
    id: 4,
    wallet: "Unknown Whale",
    address: "0x0000000000000000000000000000000000000003",
    action: "Deposit",
    amount: 3800000,
    token: "WBTC",
    protocol: "Compound",
    chain: "Ethereum",
    time: "8 hours ago",
    timestamp: Date.now() - 8 * 60 * 60 * 1000,
    type: "bullish",
    txHash: "0x9abc...def0",
  },
  {
    id: 5,
    wallet: "Three Arrows Capital (Liquidation)",
    address: "0x0000000000000000000000000000000000000004",
    action: "Liquidate",
    amount: 12000000,
    token: "ETH",
    protocol: "Aave",
    chain: "Ethereum",
    time: "12 hours ago",
    timestamp: Date.now() - 12 * 60 * 60 * 1000,
    type: "bearish",
    txHash: "0xdef0...1234",
  },
  {
    id: 6,
    wallet: "Paradigm",
    address: "0x0000000000000000000000000000000000000005",
    action: "Deposit",
    amount: 25000000,
    token: "USDC",
    protocol: "MakerDAO",
    chain: "Ethereum",
    time: "1 day ago",
    timestamp: Date.now() - 24 * 60 * 60 * 1000,
    type: "bullish",
    txHash: "0x4567...8901",
  },
  {
    id: 7,
    wallet: "Alameda Research",
    address: "0x0000000000000000000000000000000000000006",
    action: "Transfer",
    amount: 50000000,
    token: "USDT",
    protocol: "Bridge",
    chain: "Arbitrum",
    time: "1 day ago",
    timestamp: Date.now() - 26 * 60 * 60 * 1000,
    type: "neutral",
    txHash: "0x7890...2345",
  },
  {
    id: 8,
    wallet: "Cumberland",
    address: "0x0000000000000000000000000000000000000007",
    action: "Swap",
    amount: 18000000,
    token: "DAI → USDC",
    protocol: "Curve",
    chain: "Ethereum",
    time: "2 days ago",
    timestamp: Date.now() - 48 * 60 * 60 * 1000,
    type: "neutral",
    txHash: "0x2345...6789",
  },
];

const topWhales = [
  { name: "Jump Trading", balance: 2800000000, change24h: 5.2, transactions: 45 },
  { name: "Wintermute", balance: 1900000000, change24h: -2.1, transactions: 128 },
  { name: "Galaxy Digital", balance: 1500000000, change24h: 0.8, transactions: 23 },
  { name: "Paradigm", balance: 1200000000, change24h: 12.5, transactions: 8 },
  { name: "Cumberland", balance: 980000000, change24h: -0.5, transactions: 67 },
];

const actionTypes = ["All Actions", "Deposit", "Withdraw", "Swap", "Transfer", "Liquidate"];
const chains = ["All Chains", "Ethereum", "Arbitrum", "Base", "Optimism"];

export default function WhalesPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedAction, setSelectedAction] = useState("All Actions");
  const [selectedChain, setSelectedChain] = useState("All Chains");
  const [copiedAddress, setCopiedAddress] = useState<string | null>(null);

  const filteredTransactions = whaleTransactions.filter((tx) => {
    const matchesSearch = tx.wallet.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tx.address.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesAction = selectedAction === "All Actions" || tx.action === selectedAction;
    const matchesChain = selectedChain === "All Chains" || tx.chain === selectedChain;
    return matchesSearch && matchesAction && matchesChain;
  });

  const copyAddress = (address: string) => {
    navigator.clipboard.writeText(address);
    setCopiedAddress(address);
    setTimeout(() => setCopiedAddress(null), 2000);
  };

  const totalVolume24h = whaleTransactions
    .filter(tx => tx.timestamp > Date.now() - 24 * 60 * 60 * 1000)
    .reduce((sum, tx) => sum + tx.amount, 0);

  const bullishCount = whaleTransactions.filter(tx => tx.type === "bullish").length;
  const bearishCount = whaleTransactions.filter(tx => tx.type === "bearish").length;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      <Header />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
              <Fish className="h-8 w-8 text-purple-500" />
              Whale Tracker
            </h1>
            <p className="mt-1 text-gray-600 dark:text-gray-400">
              Monitor smart money movements in real-time
            </p>
          </div>
          <Button variant="outline" className="gap-2">
            <RefreshCw className="h-4 w-4" />
            Refresh
          </Button>
        </div>

        {/* Stats Summary */}
        <div className="mb-8 grid gap-4 sm:grid-cols-4">
          <Card>
            <CardContent className="p-6">
              <p className="text-sm font-medium text-gray-500">24h Whale Volume</p>
              <p className="mt-1 text-2xl font-bold text-gray-900 dark:text-white">
                {formatCurrency(totalVolume24h)}
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <p className="text-sm font-medium text-gray-500">Transactions (24h)</p>
              <p className="mt-1 text-2xl font-bold text-gray-900 dark:text-white">
                {whaleTransactions.filter(tx => tx.timestamp > Date.now() - 24 * 60 * 60 * 1000).length}
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <p className="text-sm font-medium text-gray-500">Bullish Signals</p>
              <p className="mt-1 text-2xl font-bold text-green-600 flex items-center gap-2">
                <ArrowUpRight className="h-5 w-5" />
                {bullishCount}
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <p className="text-sm font-medium text-gray-500">Bearish Signals</p>
              <p className="mt-1 text-2xl font-bold text-red-600 flex items-center gap-2">
                <ArrowDownRight className="h-5 w-5" />
                {bearishCount}
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Top Whales Sidebar */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-1"
          >
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Top Whales by Balance</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {topWhales.map((whale, index) => (
                    <div
                      key={whale.name}
                      className="flex items-center justify-between rounded-lg border border-gray-100 p-3 dark:border-gray-800"
                    >
                      <div className="flex items-center gap-3">
                        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-purple-100 text-sm font-bold text-purple-600 dark:bg-purple-900 dark:text-purple-400">
                          {index + 1}
                        </span>
                        <div>
                          <p className="font-medium text-gray-900 dark:text-white text-sm">
                            {whale.name}
                          </p>
                          <p className="text-xs text-gray-500">
                            {whale.transactions} txs today
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium text-gray-900 dark:text-white">
                          {formatCurrency(whale.balance)}
                        </p>
                        <p className={`text-xs ${whale.change24h >= 0 ? "text-green-600" : "text-red-600"}`}>
                          {whale.change24h >= 0 ? "+" : ""}{whale.change24h}%
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
                <Link href="/chat?q=Who are the most active whales today">
                  <Button variant="outline" className="mt-4 w-full">
                    Ask AI About Whales
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </motion.div>

          {/* Transactions Feed */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="lg:col-span-2"
          >
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Recent Transactions</CardTitle>
                {/* Filters */}
                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <div className="relative flex-1 min-w-[150px]">
                    <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Search wallet..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full rounded-lg border border-gray-200 bg-white py-2 pl-10 pr-4 text-sm focus:border-blue-500 focus:outline-none dark:border-gray-700 dark:bg-gray-900 dark:text-white"
                    />
                  </div>
                  <select
                    value={selectedAction}
                    onChange={(e) => setSelectedAction(e.target.value)}
                    className="rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm dark:border-gray-700 dark:bg-gray-900 dark:text-white"
                  >
                    {actionTypes.map((action) => (
                      <option key={action} value={action}>{action}</option>
                    ))}
                  </select>
                  <select
                    value={selectedChain}
                    onChange={(e) => setSelectedChain(e.target.value)}
                    className="rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm dark:border-gray-700 dark:bg-gray-900 dark:text-white"
                  >
                    {chains.map((chain) => (
                      <option key={chain} value={chain}>{chain}</option>
                    ))}
                  </select>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {filteredTransactions.map((tx, index) => (
                    <motion.div
                      key={tx.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className={`rounded-lg border p-4 ${
                        tx.type === "bullish"
                          ? "border-green-200 bg-green-50 dark:border-green-800 dark:bg-green-950"
                          : tx.type === "bearish"
                          ? "border-red-200 bg-red-50 dark:border-red-800 dark:bg-red-950"
                          : "border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900"
                      }`}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex items-start gap-3">
                          <div className={`mt-1 rounded-full p-2 ${
                            tx.type === "bullish"
                              ? "bg-green-200 dark:bg-green-800"
                              : tx.type === "bearish"
                              ? "bg-red-200 dark:bg-red-800"
                              : "bg-gray-200 dark:bg-gray-700"
                          }`}>
                            {tx.type === "bullish" ? (
                              <TrendingUp className="h-4 w-4 text-green-700 dark:text-green-300" />
                            ) : tx.type === "bearish" ? (
                              <TrendingDown className="h-4 w-4 text-red-700 dark:text-red-300" />
                            ) : (
                              <RefreshCw className="h-4 w-4 text-gray-700 dark:text-gray-300" />
                            )}
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="font-medium text-gray-900 dark:text-white">
                                {tx.wallet}
                              </span>
                              <button
                                onClick={() => copyAddress(tx.address)}
                                className="text-gray-400 hover:text-gray-600"
                              >
                                {copiedAddress === tx.address ? (
                                  <Check className="h-3 w-3 text-green-500" />
                                ) : (
                                  <Copy className="h-3 w-3" />
                                )}
                              </button>
                            </div>
                            <p className="text-sm text-gray-600 dark:text-gray-400">
                              <span className={`font-medium ${
                                tx.action === "Deposit" ? "text-green-600" :
                                tx.action === "Withdraw" ? "text-red-600" :
                                tx.action === "Liquidate" ? "text-red-600" :
                                "text-gray-600"
                              }`}>{tx.action}</span>
                              {" "}{formatCurrency(tx.amount)} {tx.token} on {tx.protocol}
                            </p>
                            <p className="text-xs text-gray-500 mt-1">
                              {tx.chain} • {tx.time}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Link href={`/chat?q=Explain this transaction: ${tx.wallet} ${tx.action} ${formatCurrency(tx.amount)} on ${tx.protocol}`}>
                            <Button size="sm" variant="ghost">
                              Ask AI
                            </Button>
                          </Link>
                          <a
                            href={`https://etherscan.io/tx/${tx.txHash}`}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <Button size="sm" variant="ghost">
                              <ExternalLink className="h-4 w-4" />
                            </Button>
                          </a>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {filteredTransactions.length === 0 && (
                  <div className="py-8 text-center text-gray-500">
                    No transactions found matching your filters.
                  </div>
                )}
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
