"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Brain,
  Shield,
  Fish,
  Radio,
  Briefcase,
  MessageCircle,
  ArrowRight,
  Sparkles,
  TrendingUp,
  Lock,
  Zap,
  Check,
  ChevronRight,
} from "lucide-react";
import { Header } from "@/components/layouts/header";
import { Footer } from "@/components/layouts/footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { FEATURES, PRICING_TIERS, EXAMPLE_QUESTIONS } from "@/lib/constants";

const iconMap: Record<string, React.ElementType> = {
  Shield,
  Fish,
  Radio,
  Briefcase,
  MessageCircle,
};

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 },
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white dark:from-gray-950 dark:to-gray-900">
      <Header />

      <main>
        {/* Hero Section */}
        <section className="relative overflow-hidden px-4 py-20 sm:px-6 lg:px-8 lg:py-32">
          {/* Background decoration */}
          <div className="absolute inset-0 -z-10">
            <div className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2">
              <div className="h-[600px] w-[600px] rounded-full bg-gradient-to-br from-blue-500/20 to-purple-500/20 blur-3xl" />
            </div>
          </div>

          <div className="mx-auto max-w-7xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center"
            >
              <Badge variant="info" className="mb-6">
                <Sparkles className="mr-1 h-3 w-3" />
                AI-Powered DeFi Intelligence
              </Badge>

              <h1 className="mx-auto max-w-4xl text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl lg:text-7xl dark:text-white">
                Make{" "}
                <span className="gradient-text">smarter DeFi decisions</span>{" "}
                with AI
              </h1>

              <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-600 sm:text-xl dark:text-gray-400">
                ChainMind democratizes DeFi intelligence. Analyze protocol risks,
                track whale movements, and get answers in plain English. No more
                information asymmetry.
              </p>

              <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <Link href="/chat">
                  <Button size="xl" className="group">
                    Start Chatting Free
                    <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                  </Button>
                </Link>
                <Link href="/dashboard">
                  <Button variant="outline" size="xl">
                    View Dashboard
                  </Button>
                </Link>
              </div>

              {/* Example Questions */}
              <div className="mt-16">
                <p className="mb-4 text-sm font-medium text-gray-500 dark:text-gray-400">
                  Try asking questions like:
                </p>
                <div className="flex flex-wrap justify-center gap-2">
                  {EXAMPLE_QUESTIONS.slice(0, 4).map((question, index) => (
                    <motion.div
                      key={question}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.5 + index * 0.1 }}
                    >
                      <Link href={`/chat?q=${encodeURIComponent(question)}`}>
                        <button className="rounded-full border border-gray-200 bg-white px-4 py-2 text-sm text-gray-700 shadow-sm transition-all hover:border-blue-300 hover:shadow-md dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300 dark:hover:border-blue-600">
                          &ldquo;{question}&rdquo;
                        </button>
                      </Link>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="mx-auto mt-20 grid max-w-4xl grid-cols-2 gap-8 md:grid-cols-4"
            >
              {[
                { label: "Protocols Analyzed", value: "500+" },
                { label: "Whale Wallets Tracked", value: "10K+" },
                { label: "Risk Assessments", value: "1M+" },
                { label: "Uptime", value: "99.9%" },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="text-3xl font-bold text-gray-900 dark:text-white">
                    {stat.value}
                  </div>
                  <div className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <Badge variant="secondary" className="mb-4">
                Features
              </Badge>
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl dark:text-white">
                Everything you need for DeFi intelligence
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-600 dark:text-gray-400">
                Powered by advanced AI agents that analyze, explain, and predict
                across the entire DeFi ecosystem.
              </p>
            </motion.div>

            <motion.div
              variants={staggerContainer}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3"
            >
              {FEATURES.map((feature) => {
                const Icon = iconMap[feature.icon] || Shield;
                return (
                  <motion.div key={feature.id} variants={fadeInUp}>
                    <Card hover gradient className="h-full">
                      <CardHeader>
                        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 shadow-lg shadow-blue-500/25">
                          <Icon className="h-6 w-6 text-white" />
                        </div>
                        <CardTitle>{feature.title}</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-gray-600 dark:text-gray-400">
                          {feature.description}
                        </p>
                      </CardContent>
                    </Card>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        </section>

        {/* How It Works Section */}
        <section className="bg-gray-50 px-4 py-20 sm:px-6 lg:px-8 dark:bg-gray-900">
          <div className="mx-auto max-w-7xl">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <Badge variant="secondary" className="mb-4">
                How It Works
              </Badge>
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl dark:text-white">
                Three steps to smarter DeFi
              </h2>
            </motion.div>

            <div className="mt-16 grid gap-8 md:grid-cols-3">
              {[
                {
                  step: "01",
                  title: "Ask a Question",
                  description:
                    "Type any DeFi question in plain English. No technical jargon required.",
                  icon: MessageCircle,
                },
                {
                  step: "02",
                  title: "AI Analyzes",
                  description:
                    "Our specialized agents analyze protocols, transactions, and sentiment in real-time.",
                  icon: Brain,
                },
                {
                  step: "03",
                  title: "Get Insights",
                  description:
                    "Receive actionable intelligence with risk scores, explanations, and recommendations.",
                  icon: TrendingUp,
                },
              ].map((item, index) => (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2 }}
                  className="relative"
                >
                  {index < 2 && (
                    <div className="absolute right-0 top-12 hidden h-0.5 w-full bg-gradient-to-r from-blue-500/50 to-transparent md:block" />
                  )}
                  <div className="relative rounded-2xl border border-gray-200 bg-white p-8 dark:border-gray-800 dark:bg-gray-950">
                    <span className="absolute -top-4 left-6 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 px-4 py-1 text-sm font-bold text-white">
                      {item.step}
                    </span>
                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 dark:bg-blue-950">
                      <item.icon className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                    </div>
                    <h3 className="mb-2 text-xl font-semibold text-gray-900 dark:text-white">
                      {item.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Trust Section */}
        <section className="px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="grid items-center gap-12 lg:grid-cols-2">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <Badge variant="secondary" className="mb-4">
                  Why ChainMind
                </Badge>
                <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl dark:text-white">
                  Built for trust and transparency
                </h2>
                <p className="mt-4 text-lg text-gray-600 dark:text-gray-400">
                  We believe everyone deserves access to the same intelligence
                  that whales and institutions have. Our AI agents are designed
                  to be transparent, explainable, and always acting in your best
                  interest.
                </p>

                <div className="mt-8 space-y-4">
                  {[
                    {
                      icon: Lock,
                      title: "Privacy First",
                      description: "Your queries and wallets stay private. No data selling.",
                    },
                    {
                      icon: Zap,
                      title: "Real-time Analysis",
                      description: "Get insights as fast as the blockchain moves.",
                    },
                    {
                      icon: Shield,
                      title: "Audited AI",
                      description: "Our models are regularly tested for accuracy and bias.",
                    },
                  ].map((item) => (
                    <div key={item.title} className="flex gap-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 dark:bg-blue-950">
                        <item.icon className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900 dark:text-white">
                          {item.title}
                        </h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="relative"
              >
                <div className="animated-border rounded-2xl bg-gradient-to-br from-gray-900 to-gray-800 p-8 text-white shadow-2xl dark:from-gray-800 dark:to-gray-900">
                  <div className="mb-6 flex items-center gap-2">
                    <Brain className="h-6 w-6 text-blue-400" />
                    <span className="font-semibold">ChainMind Analysis</span>
                  </div>
                  <div className="space-y-4 font-mono text-sm">
                    <div className="flex items-start gap-2">
                      <ChevronRight className="mt-0.5 h-4 w-4 text-green-400" />
                      <span className="text-gray-300">
                        Analyzing Aave v3 on Ethereum...
                      </span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Check className="mt-0.5 h-4 w-4 text-green-400" />
                      <span>
                        <span className="text-green-400">Low Risk (2/10)</span> -
                        Multiple audits, $12B TVL
                      </span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Check className="mt-0.5 h-4 w-4 text-green-400" />
                      <span>
                        Smart contracts verified, no critical findings
                      </span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Check className="mt-0.5 h-4 w-4 text-yellow-400" />
                      <span>
                        <span className="text-yellow-400">Note:</span> Governance
                        token concentration detected
                      </span>
                    </div>
                    <div className="mt-4 rounded-lg bg-blue-500/20 p-4">
                      <p className="text-blue-300">
                        Recommendation: Safe for deposits up to your risk
                        tolerance. Consider diversifying across multiple lending
                        protocols.
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Pricing Section */}
        <section
          id="pricing"
          className="bg-gray-50 px-4 py-20 sm:px-6 lg:px-8 dark:bg-gray-900"
        >
          <div className="mx-auto max-w-7xl">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <Badge variant="secondary" className="mb-4">
                Pricing
              </Badge>
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl dark:text-white">
                Choose your intelligence level
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-600 dark:text-gray-400">
                Start free and upgrade as you need more power. All plans include
                access to our core AI features.
              </p>
            </motion.div>

            <div className="mt-16 grid gap-8 md:grid-cols-3">
              {PRICING_TIERS.map((tier, index) => (
                <motion.div
                  key={tier.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card
                    className={`relative h-full ${
                      tier.highlighted
                        ? "border-2 border-blue-500 shadow-xl shadow-blue-500/10"
                        : ""
                    }`}
                  >
                    {tier.highlighted && (
                      <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                        <Badge variant="default">Most Popular</Badge>
                      </div>
                    )}
                    <CardHeader className="text-center">
                      <CardTitle className="text-xl">{tier.name}</CardTitle>
                      <div className="mt-4">
                        <span className="text-4xl font-bold text-gray-900 dark:text-white">
                          ${tier.price}
                        </span>
                        {tier.price > 0 && (
                          <span className="text-gray-500 dark:text-gray-400">
                            /month
                          </span>
                        )}
                      </div>
                      <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                        {tier.description}
                      </p>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-3">
                        {tier.features.map((feature) => (
                          <li key={feature} className="flex items-start gap-2">
                            <Check className="mt-0.5 h-5 w-5 shrink-0 text-green-500" />
                            <span className="text-sm text-gray-600 dark:text-gray-400">
                              {feature}
                            </span>
                          </li>
                        ))}
                      </ul>
                      <div className="mt-8">
                        <Button
                          variant={tier.highlighted ? "default" : "outline"}
                          className="w-full"
                        >
                          {tier.cta}
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-blue-600 to-indigo-600 px-8 py-16 text-center text-white shadow-2xl sm:px-16"
            >
              <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10" />
              <div className="relative">
                <h2 className="text-3xl font-bold sm:text-4xl">
                  Ready to outsmart the market?
                </h2>
                <p className="mx-auto mt-4 max-w-xl text-lg text-blue-100">
                  Join thousands of DeFi users who are making smarter decisions
                  with ChainMind. Start for free, no credit card required.
                </p>
                <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
                  <Link href="/chat">
                    <Button
                      size="xl"
                      variant="secondary"
                      className="bg-white text-blue-600 hover:bg-gray-100"
                    >
                      Get Started Free
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Button>
                  </Link>
                  <Link href="/docs">
                    <Button
                      size="xl"
                      variant="ghost"
                      className="text-white hover:bg-white/10"
                    >
                      Read Documentation
                    </Button>
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
