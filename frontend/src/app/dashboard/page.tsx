"use client";

import { motion } from "framer-motion";
import {
  TrendingUp,
  TrendingDown,
  Shield,
  Fish,
  Wallet,
  AlertTriangle,
  ArrowRight,
  ExternalLink,
} from "lucide-react";
import Link from "next/link";
import { Header } from "@/components/layouts/header";
import { Footer } from "@/components/layouts/footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useProtocols } from "@/hooks/use-protocols";
import { formatCurrency, formatPercentage, getRiskColor, getRiskLabel } from "@/lib/utils";

// Mock data for visualizations
const marketStats = {
  totalTvl: 48500000000,
  tvlChange: 2.5,
  activeProtocols: 534,
  whaleTransactions: 1247,
};

const topProtocols = [
  { name: "Lido", tvl: 28000000000, change: 0.8, risk: 4 },
  { name: "Aave V3", tvl: 12500000000, change: 2.5, risk: 2 },
  { name: "MakerDAO", tvl: 7800000000, change: 1.1, risk: 3 },
  { name: "Uniswap V3", tvl: 5800000000, change: -1.2, risk: 2 },
  { name: "Curve", tvl: 2400000000, change: 0.3, risk: 3 },
];

const recentWhaleActivity = [
  {
    wallet: "Jump Trading",
    action: "Deposited",
    amount: 15000000,
    token: "ETH",
    protocol: "Lido",
    time: "2 hours ago",
    type: "bullish",
  },
  {
    wallet: "Wintermute",
    action: "Swapped",
    amount: 8500000,
    token: "USDC",
    protocol: "Uniswap",
    time: "4 hours ago",
    type: "neutral",
  },
  {
    wallet: "Galaxy Digital",
    action: "Withdrew",
    amount: 5200000,
    token: "stETH",
    protocol: "Aave",
    time: "6 hours ago",
    type: "bearish",
  },
  {
    wallet: "Unknown Whale",
    action: "Deposited",
    amount: 3800000,
    token: "WBTC",
    protocol: "Compound",
    time: "8 hours ago",
    type: "bullish",
  },
];

const alerts = [
  {
    type: "warning",
    title: "Large Outflow Detected",
    description: "Significant withdrawals from Curve pools in the last 24h",
    time: "1 hour ago",
  },
  {
    type: "info",
    title: "New Audit Published",
    description: "Aave V3.1 audit by Trail of Bits completed",
    time: "3 hours ago",
  },
  {
    type: "success",
    title: "TVL Milestone",
    description: "Lido surpassed $28B in total value locked",
    time: "5 hours ago",
  },
];

export default function DashboardPage() {
  const { data: protocols, isLoading } = useProtocols();

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      <Header />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Dashboard
          </h1>
          <p className="mt-1 text-gray-600 dark:text-gray-400">
            Real-time DeFi intelligence and market overview
          </p>
        </div>

        {/* Stats Grid */}
        <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                      Total TVL
                    </p>
                    <p className="mt-1 text-2xl font-bold text-gray-900 dark:text-white">
                      {formatCurrency(marketStats.totalTvl)}
                    </p>
                    <p className={`mt-1 flex items-center text-sm ${marketStats.tvlChange >= 0 ? "text-green-600" : "text-red-600"}`}>
                      {marketStats.tvlChange >= 0 ? (
                        <TrendingUp className="mr-1 h-4 w-4" />
                      ) : (
                        <TrendingDown className="mr-1 h-4 w-4" />
                      )}
                      {formatPercentage(marketStats.tvlChange)} (24h)
                    </p>
                  </div>
                  <div className="rounded-xl bg-blue-100 p-3 dark:bg-blue-900">
                    <TrendingUp className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                      Active Protocols
                    </p>
                    <p className="mt-1 text-2xl font-bold text-gray-900 dark:text-white">
                      {marketStats.activeProtocols}
                    </p>
                    <p className="mt-1 text-sm text-gray-500">
                      Across all chains
                    </p>
                  </div>
                  <div className="rounded-xl bg-green-100 p-3 dark:bg-green-900">
                    <Shield className="h-6 w-6 text-green-600 dark:text-green-400" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                      Whale Transactions
                    </p>
                    <p className="mt-1 text-2xl font-bold text-gray-900 dark:text-white">
                      {marketStats.whaleTransactions.toLocaleString()}
                    </p>
                    <p className="mt-1 text-sm text-gray-500">
                      Last 24 hours
                    </p>
                  </div>
                  <div className="rounded-xl bg-purple-100 p-3 dark:bg-purple-900">
                    <Fish className="h-6 w-6 text-purple-600 dark:text-purple-400" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                      Your Portfolio
                    </p>
                    <p className="mt-1 text-2xl font-bold text-gray-900 dark:text-white">
                      Connect Wallet
                    </p>
                    <p className="mt-1 text-sm text-gray-500">
                      To view analysis
                    </p>
                  </div>
                  <div className="rounded-xl bg-orange-100 p-3 dark:bg-orange-900">
                    <Wallet className="h-6 w-6 text-orange-600 dark:text-orange-400" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Top Protocols */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="lg:col-span-2"
          >
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Top Protocols by TVL</CardTitle>
                <Link href="/protocols">
                  <Button variant="ghost" size="sm">
                    View All
                    <ArrowRight className="ml-1 h-4 w-4" />
                  </Button>
                </Link>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {topProtocols.map((protocol, index) => (
                    <div
                      key={protocol.name}
                      className="flex items-center justify-between rounded-lg border border-gray-100 p-4 transition-colors hover:bg-gray-50 dark:border-gray-800 dark:hover:bg-gray-900"
                    >
                      <div className="flex items-center gap-4">
                        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-100 text-sm font-medium dark:bg-gray-800">
                          {index + 1}
                        </span>
                        <div>
                          <p className="font-medium text-gray-900 dark:text-white">
                            {protocol.name}
                          </p>
                          <p className="text-sm text-gray-500">
                            {formatCurrency(protocol.tvl)}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className={`flex items-center text-sm ${protocol.change >= 0 ? "text-green-600" : "text-red-600"}`}>
                          {protocol.change >= 0 ? (
                            <TrendingUp className="mr-1 h-4 w-4" />
                          ) : (
                            <TrendingDown className="mr-1 h-4 w-4" />
                          )}
                          {formatPercentage(protocol.change)}
                        </span>
                        <Badge
                          variant={protocol.risk <= 3 ? "success" : protocol.risk <= 6 ? "warning" : "danger"}
                        >
                          {getRiskLabel(protocol.risk)}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Alerts */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5 text-yellow-500" />
                  Alerts
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {alerts.map((alert, index) => (
                    <div
                      key={index}
                      className={`rounded-lg border p-4 ${
                        alert.type === "warning"
                          ? "border-yellow-200 bg-yellow-50 dark:border-yellow-800 dark:bg-yellow-950"
                          : alert.type === "success"
                          ? "border-green-200 bg-green-50 dark:border-green-800 dark:bg-green-950"
                          : "border-blue-200 bg-blue-50 dark:border-blue-800 dark:bg-blue-950"
                      }`}
                    >
                      <p className="font-medium text-gray-900 dark:text-white">
                        {alert.title}
                      </p>
                      <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
                        {alert.description}
                      </p>
                      <p className="mt-2 text-xs text-gray-500">{alert.time}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Whale Activity */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="mt-8"
        >
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <Fish className="h-5 w-5 text-purple-500" />
                Recent Whale Activity
              </CardTitle>
              <Link href="/whales">
                <Button variant="ghost" size="sm">
                  View All
                  <ArrowRight className="ml-1 h-4 w-4" />
                </Button>
              </Link>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200 text-left text-sm font-medium text-gray-500 dark:border-gray-800">
                      <th className="pb-3 pr-4">Wallet</th>
                      <th className="pb-3 pr-4">Action</th>
                      <th className="pb-3 pr-4">Amount</th>
                      <th className="pb-3 pr-4">Protocol</th>
                      <th className="pb-3">Time</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentWhaleActivity.map((activity, index) => (
                      <tr
                        key={index}
                        className="border-b border-gray-100 dark:border-gray-800"
                      >
                        <td className="py-4 pr-4">
                          <span className="font-medium text-gray-900 dark:text-white">
                            {activity.wallet}
                          </span>
                        </td>
                        <td className="py-4 pr-4">
                          <span className={`inline-flex items-center rounded-full px-2 py-1 text-xs font-medium ${
                            activity.type === "bullish"
                              ? "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300"
                              : activity.type === "bearish"
                              ? "bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300"
                              : "bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300"
                          }`}>
                            {activity.action}
                          </span>
                        </td>
                        <td className="py-4 pr-4">
                          <span className="text-gray-900 dark:text-white">
                            {formatCurrency(activity.amount)}
                          </span>
                          <span className="ml-1 text-gray-500">
                            {activity.token}
                          </span>
                        </td>
                        <td className="py-4 pr-4">
                          <span className="text-gray-600 dark:text-gray-400">
                            {activity.protocol}
                          </span>
                        </td>
                        <td className="py-4">
                          <span className="text-sm text-gray-500">
                            {activity.time}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          <Link href="/chat">
            <Card hover className="cursor-pointer">
              <CardContent className="flex items-center gap-4 p-6">
                <div className="rounded-xl bg-blue-100 p-3 dark:bg-blue-900">
                  <Shield className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                </div>
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">
                    Analyze Protocol
                  </p>
                  <p className="text-sm text-gray-500">
                    Get AI risk assessment
                  </p>
                </div>
              </CardContent>
            </Card>
          </Link>

          <Link href="/chat?q=Track%20whale%20activity">
            <Card hover className="cursor-pointer">
              <CardContent className="flex items-center gap-4 p-6">
                <div className="rounded-xl bg-purple-100 p-3 dark:bg-purple-900">
                  <Fish className="h-6 w-6 text-purple-600 dark:text-purple-400" />
                </div>
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">
                    Track Whales
                  </p>
                  <p className="text-sm text-gray-500">
                    Monitor smart money
                  </p>
                </div>
              </CardContent>
            </Card>
          </Link>

          <Link href="/chat?q=Analyze%20my%20portfolio">
            <Card hover className="cursor-pointer">
              <CardContent className="flex items-center gap-4 p-6">
                <div className="rounded-xl bg-green-100 p-3 dark:bg-green-900">
                  <Wallet className="h-6 w-6 text-green-600 dark:text-green-400" />
                </div>
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">
                    Portfolio Analysis
                  </p>
                  <p className="text-sm text-gray-500">
                    Check your risk exposure
                  </p>
                </div>
              </CardContent>
            </Card>
          </Link>

          <Link href="/chat?q=Market%20sentiment%20analysis">
            <Card hover className="cursor-pointer">
              <CardContent className="flex items-center gap-4 p-6">
                <div className="rounded-xl bg-orange-100 p-3 dark:bg-orange-900">
                  <TrendingUp className="h-6 w-6 text-orange-600 dark:text-orange-400" />
                </div>
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">
                    Sentiment Radar
                  </p>
                  <p className="text-sm text-gray-500">
                    Check market mood
                  </p>
                </div>
              </CardContent>
            </Card>
          </Link>
        </motion.div>
      </main>

      <Footer />
    </div>
  );
}
