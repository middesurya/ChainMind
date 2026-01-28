# ChainMind 🧠⛓️

## AI-Powered DeFi Intelligence Platform

> "Making DeFi risk transparent through AI"

---

## The Problem

DeFi has $50B+ locked across hundreds of protocols, but:

1. **Information Asymmetry**: Whales and insiders have better intel than retail
2. **Risk is Opaque**: Most users don't read audits, can't analyze contracts
3. **Signal vs Noise**: Crypto Twitter is 90% noise, 10% alpha
4. **Cross-Protocol Risk**: Composability = cascading failure risk (see: LUNA, FTX contagion)
5. **No Plain English**: Everything is technical jargon

**Result**: Retail gets rekt. Smart money wins.

---

## The Solution: ChainMind

An AI-native intelligence platform that democratizes DeFi alpha.

### Core Features

#### 1. 🔍 Protocol Risk Scanner
- RAG pipeline over audit reports, documentation, GitHub repos
- LLM-powered vulnerability pattern detection
- Risk scoring with plain English explanations
- Real-time monitoring for contract upgrades/changes

#### 2. 🐋 Whale Intelligence
- Track smart money wallets across chains
- Natural language explanations of whale movements
- "Why did this wallet just move $10M to Aave?"
- Pattern detection: accumulation, distribution, rotation

#### 3. 📡 Sentiment Radar
- Multi-source ingestion: CT, Discord, Telegram, news
- Narrative detection: what's the meta shifting to?
- Influencer signal extraction (filter noise)
- Early warning for FUD/FOMO cycles

#### 4. 💼 Portfolio Risk Analyzer
- Connect wallet or input holdings
- Cross-protocol exposure analysis
- "What happens to my portfolio if ETH drops 30%?"
- Correlation analysis with macro events

#### 5. 💬 Ask ChainMind (Natural Language)
- "Is Aave v3 safe to deposit my ETH?"
- "What's the risk of impermanent loss on this Uniswap pool?"
- "Explain the recent Euler hack in simple terms"
- "Which L2 has the best risk-adjusted yield right now?"

---

## Technical Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                     ChainMind Frontend                       │
│              Next.js 15 + React 19 + TailwindCSS            │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                    API Gateway (FastAPI)                     │
│              Authentication + Rate Limiting                  │
└─────────────────────────────────────────────────────────────┘
                              │
          ┌───────────────────┼───────────────────┐
          ▼                   ▼                   ▼
┌─────────────────┐ ┌─────────────────┐ ┌─────────────────┐
│  Agent Router   │ │   RAG Engine    │ │  Data Pipeline  │
│   (LangGraph)   │ │  (LlamaIndex)   │ │   (Prefect)     │
└─────────────────┘ └─────────────────┘ └─────────────────┘
          │                   │                   │
          ▼                   ▼                   ▼
┌─────────────────┐ ┌─────────────────┐ ┌─────────────────┐
│  Specialized    │ │  Vector Store   │ │  On-Chain Data  │
│    Agents       │ │   (Pinecone)    │ │    Sources      │
│                 │ │                 │ │                 │
│ • Risk Analyst  │ │ • Audit reports │ │ • Etherscan     │
│ • Whale Tracker │ │ • Protocol docs │ │ • DeFiLlama     │
│ • Sentiment     │ │ • Historical    │ │ • The Graph     │
│ • Portfolio     │ │   incidents     │ │ • Dune          │
└─────────────────┘ └─────────────────┘ └─────────────────┘
```

---

## Tech Stack

### Backend
- **Python 3.12** - Core backend
- **FastAPI** - API framework
- **LangChain/LangGraph** - Agent orchestration
- **LlamaIndex** - RAG pipelines
- **Prefect** - Data pipeline orchestration
- **PostgreSQL** - Relational data
- **Redis** - Caching + queues
- **Pinecone** - Vector store

### Frontend
- **Next.js 15** - React framework
- **React 19** - UI library
- **TailwindCSS** - Styling
- **Framer Motion** - Animations
- **Recharts** - Data visualization
- **wagmi/viem** - Wallet connection

### Data Sources
- **Etherscan/Basescan APIs** - On-chain data
- **DeFiLlama API** - TVL, yields
- **The Graph** - Subgraph queries
- **Twitter API** - Social sentiment
- **CoinGecko** - Price data

### AI/ML
- **Claude 3.5 Sonnet** - Primary LLM
- **GPT-4** - Fallback/comparison
- **Embeddings** - text-embedding-3-large

---

## Monetization

### Freemium Model

**Free Tier**
- 5 protocol scans/month
- Basic risk scores
- Limited chat queries
- Public wallet tracking

**Pro ($29/month)**
- Unlimited scans
- Real-time alerts
- Custom watchlists
- Portfolio analysis
- Priority support

**Whale ($99/month)**
- Everything in Pro
- API access
- Custom agent training
- White-label reports
- Telegram/Discord bot

### B2B
- Protocol risk audits
- DAO treasury analysis
- Fund due diligence

---

## MVP Scope (4 weeks)

### Week 1: Foundation
- [ ] Project setup (monorepo, CI/CD)
- [ ] Database schema
- [ ] Basic auth (wallet connect)
- [ ] Landing page

### Week 2: RAG Pipeline
- [ ] Ingest top 20 protocol docs
- [ ] Audit report parser
- [ ] Vector store setup
- [ ] Basic Q&A working

### Week 3: Agents
- [ ] Risk analyst agent
- [ ] Whale tracker (basic)
- [ ] Agent router
- [ ] Chat interface

### Week 4: Polish
- [ ] Dashboard UI
- [ ] Risk score visualizations
- [ ] Mobile responsive
- [ ] Deploy to Vercel/Railway

---

## Why This Showcases Skills

| Skill | How ChainMind Demonstrates It |
|-------|------------------------------|
| **RAG Pipelines** | Protocol docs, audits, incident reports |
| **Multi-Agent Systems** | Specialized agents with router |
| **LLM Orchestration** | LangGraph for complex workflows |
| **Real-time Data** | On-chain monitoring, WebSocket updates |
| **Full-Stack** | Next.js frontend + FastAPI backend |
| **Data Engineering** | ETL pipelines for multi-source data |
| **Product Thinking** | Solves real problem, clear monetization |

---

## Competitive Edge

Existing tools are either:
- **Too technical**: Dune, Nansen (SQL required)
- **Too shallow**: Basic portfolio trackers
- **No AI**: Manual analysis only

ChainMind = **AI-native from day one** + **natural language interface**

---

## Getting Started

```bash
# Clone
git clone https://github.com/middesurya/ChainMind.git
cd ChainMind

# Backend
cd backend
python -m venv venv
source venv/bin/activate  # or venv\Scripts\activate on Windows
pip install -r requirements.txt
cp .env.example .env
# Add your API keys to .env

# Frontend
cd ../frontend
pnpm install
pnpm dev
```

---

## License

MIT

---

*Built by Surya Midde | AI Engineer*
