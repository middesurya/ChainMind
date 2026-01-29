export const APP_NAME = "ChainMind";
export const APP_DESCRIPTION = "AI-Powered DeFi Intelligence Platform";
export const APP_URL = "https://chainmind.ai";

export const SUPPORTED_CHAINS = [
  { id: 1, name: "Ethereum", icon: "/chains/ethereum.svg" },
  { id: 137, name: "Polygon", icon: "/chains/polygon.svg" },
  { id: 42161, name: "Arbitrum", icon: "/chains/arbitrum.svg" },
  { id: 10, name: "Optimism", icon: "/chains/optimism.svg" },
  { id: 8453, name: "Base", icon: "/chains/base.svg" },
] as const;

export const RISK_LEVELS = {
  LOW: { label: "Low Risk", color: "green", maxScore: 3 },
  MEDIUM: { label: "Medium Risk", color: "yellow", maxScore: 6 },
  HIGH: { label: "High Risk", color: "red", maxScore: 10 },
} as const;

export const FEATURES = [
  {
    id: "protocol-scanner",
    title: "Protocol Risk Scanner",
    description:
      "AI-powered analysis of audits, documentation, and smart contracts to assess protocol safety.",
    icon: "Shield",
  },
  {
    id: "whale-tracker",
    title: "Whale Intelligence",
    description:
      "Track smart money movements and understand what the whales are doing with natural language explanations.",
    icon: "Fish",
  },
  {
    id: "sentiment-radar",
    title: "Sentiment Radar",
    description:
      "Filter signal from noise on Crypto Twitter. Detect narratives before they become mainstream.",
    icon: "Radio",
  },
  {
    id: "portfolio-analyzer",
    title: "Portfolio Analyzer",
    description:
      "Connect your wallet and get cross-protocol risk assessment with stress testing scenarios.",
    icon: "Briefcase",
  },
  {
    id: "chat",
    title: "Ask ChainMind",
    description:
      "Ask anything about DeFi in plain English. No jargon, no complexity, just answers.",
    icon: "MessageCircle",
  },
] as const;

export const PRICING_TIERS = [
  {
    name: "Free",
    price: 0,
    description: "Get started with basic DeFi intelligence",
    features: [
      "5 protocol scans per month",
      "Basic risk scores",
      "Limited chat queries",
      "Public wallet tracking",
    ],
    cta: "Get Started",
    highlighted: false,
  },
  {
    name: "Pro",
    price: 29,
    description: "For serious DeFi users who want an edge",
    features: [
      "Unlimited protocol scans",
      "Real-time alerts",
      "Custom watchlists",
      "Full portfolio analysis",
      "Priority support",
      "API access (1000 calls/mo)",
    ],
    cta: "Start Pro Trial",
    highlighted: true,
  },
  {
    name: "Whale",
    price: 99,
    description: "Enterprise-grade intelligence for power users",
    features: [
      "Everything in Pro",
      "Unlimited API access",
      "Custom agent training",
      "White-label reports",
      "Telegram/Discord bots",
      "Dedicated support",
    ],
    cta: "Contact Sales",
    highlighted: false,
  },
] as const;

export const EXAMPLE_QUESTIONS = [
  "Is Aave v3 safe to deposit my ETH?",
  "Why did this whale just move $10M to Uniswap?",
  "What's my portfolio risk if ETH drops 30%?",
  "Which L2 has the best risk-adjusted yield?",
  "Explain the recent Euler hack in simple terms",
  "What protocols have the highest TVL on Base?",
] as const;

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/dashboard", label: "Dashboard" },
  { href: "/chat", label: "Chat" },
  { href: "/protocols", label: "Protocols" },
  { href: "/whales", label: "Whales" },
] as const;
