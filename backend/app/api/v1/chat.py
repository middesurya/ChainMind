"""
Chat API router for AI-powered conversations.
"""
import asyncio
from typing import List, Optional
from datetime import datetime

from fastapi import APIRouter, HTTPException
from fastapi.responses import StreamingResponse
from pydantic import BaseModel
import json

from app.core.config import settings
from app.agents import RiskAnalystAgent, WhaleTrackerAgent

router = APIRouter()


class ChatMessage(BaseModel):
    """Chat message model."""

    role: str  # "user" or "assistant"
    content: str


class ChatRequest(BaseModel):
    """Chat request model."""

    message: str
    history: Optional[List[ChatMessage]] = []


class ChatResponse(BaseModel):
    """Chat response model."""

    success: bool
    data: dict
    meta: dict


# Initialize agents
risk_agent = None
whale_agent = None


def get_risk_agent() -> RiskAnalystAgent:
    """Get or create risk analyst agent."""
    global risk_agent
    if risk_agent is None and settings.ANTHROPIC_API_KEY:
        risk_agent = RiskAnalystAgent()
    return risk_agent


def get_whale_agent() -> WhaleTrackerAgent:
    """Get or create whale tracker agent."""
    global whale_agent
    if whale_agent is None and settings.ANTHROPIC_API_KEY:
        whale_agent = WhaleTrackerAgent()
    return whale_agent


def route_query(message: str) -> str:
    """Route query to appropriate agent based on content."""
    message_lower = message.lower()

    # Risk-related keywords
    risk_keywords = [
        "risk",
        "safe",
        "audit",
        "security",
        "hack",
        "exploit",
        "vulnerability",
        "deposit",
        "protocol",
        "tvl",
    ]

    # Whale-related keywords
    whale_keywords = [
        "whale",
        "wallet",
        "transaction",
        "move",
        "transfer",
        "accumulate",
        "dump",
        "smart money",
    ]

    risk_score = sum(1 for keyword in risk_keywords if keyword in message_lower)
    whale_score = sum(1 for keyword in whale_keywords if keyword in message_lower)

    if whale_score > risk_score:
        return "whale"
    elif risk_score > 0:
        return "risk"
    else:
        return "general"


async def generate_response(message: str, history: List[ChatMessage]) -> str:
    """Generate response using appropriate agent."""
    agent_type = route_query(message)

    # Build context from history
    context = "\n".join(
        [f"{msg.role}: {msg.content}" for msg in (history or [])[-5:]]
    )

    if agent_type == "risk":
        agent = get_risk_agent()
        if agent:
            try:
                result = await agent.analyze(message)
                return result
            except Exception as e:
                return f"I encountered an error analyzing the protocol: {str(e)}"

    elif agent_type == "whale":
        agent = get_whale_agent()
        if agent:
            try:
                result = await agent.explain_transaction(message)
                return result
            except Exception as e:
                return f"I encountered an error tracking whale activity: {str(e)}"

    # Default response for general queries or when agents aren't configured
    return generate_fallback_response(message)


def generate_fallback_response(message: str) -> str:
    """Generate a fallback response when agents aren't available."""
    message_lower = message.lower()

    if "aave" in message_lower:
        return """**Aave V3 Risk Analysis**

**Risk Score: 2/10 (Low Risk)**

Aave V3 is one of the most battle-tested DeFi protocols with:

**Strengths:**
- Multiple security audits from Trail of Bits, OpenZeppelin, and Certora
- $12B+ TVL demonstrating market confidence
- Formal verification of core contracts
- Bug bounty program with $250K+ rewards

**Considerations:**
- Smart contract risk always exists in DeFi
- Oracle dependencies (Chainlink)
- Governance token concentration in early investors

**Recommendation:** Generally considered safe for deposits. The protocol has proven resilience through multiple market cycles. Consider diversifying across multiple protocols for additional safety."""

    elif "uniswap" in message_lower:
        return """**Uniswap V3 Risk Analysis**

**Risk Score: 2/10 (Low Risk)**

Uniswap V3 is the leading DEX protocol:

**Strengths:**
- Most audited DEX in DeFi
- $5B+ TVL
- Immutable core contracts (no admin keys)
- Open source with formal verification

**Considerations:**
- Impermanent loss risk for LPs
- MEV exposure on trades
- Concentrated liquidity requires active management

**Recommendation:** The protocol itself is very secure. The main risks come from the positions you take (impermanent loss) rather than smart contract vulnerabilities."""

    elif "whale" in message_lower or "transaction" in message_lower:
        return """**Whale Activity Analysis**

I can help you understand whale movements! To track specific whale activity, I need:

1. **Wallet address** - The address you want to track
2. **Transaction hash** - For specific transaction analysis
3. **Token/Protocol** - What you're interested in monitoring

Recent notable whale movements typically include:
- Large accumulation before major announcements
- Rotation between protocols for yield optimization
- Strategic positioning ahead of governance votes

Would you like me to analyze a specific wallet or transaction?"""

    else:
        return """**ChainMind AI Assistant**

I'm here to help you with DeFi intelligence! I can assist with:

**Protocol Risk Analysis**
- Security audits and vulnerability assessment
- TVL and economic model analysis
- Governance and centralization risks

**Whale Tracking**
- Large transaction explanations
- Smart money movement patterns
- Wallet activity monitoring

**Market Intelligence**
- Sentiment analysis
- Narrative tracking
- Yield opportunities

What would you like to explore? Try asking:
- "Is Aave V3 safe for deposits?"
- "Why did this whale move $10M?"
- "What's the risk of providing liquidity on Uniswap?" """


@router.post("/stream")
async def chat_stream(request: ChatRequest):
    """Stream chat response using Server-Sent Events."""

    async def generate():
        try:
            response = await generate_response(request.message, request.history or [])

            # Simulate streaming by chunking the response
            words = response.split(" ")
            for i, word in enumerate(words):
                chunk = word + (" " if i < len(words) - 1 else "")
                yield f"data: {json.dumps({'content': chunk})}\n\n"
                await asyncio.sleep(0.02)  # Simulate typing delay

            yield "data: [DONE]\n\n"
        except Exception as e:
            yield f"data: {json.dumps({'error': str(e)})}\n\n"
            yield "data: [DONE]\n\n"

    return StreamingResponse(
        generate(),
        media_type="text/event-stream",
        headers={
            "Cache-Control": "no-cache",
            "Connection": "keep-alive",
        },
    )


@router.post("")
async def chat(request: ChatRequest) -> ChatResponse:
    """Non-streaming chat endpoint."""
    try:
        response = await generate_response(request.message, request.history or [])

        return ChatResponse(
            success=True,
            data={"message": response},
            meta={
                "timestamp": datetime.utcnow().isoformat(),
                "request_id": "placeholder",
            },
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
