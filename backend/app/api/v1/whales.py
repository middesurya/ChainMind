"""
Whales API router for tracking whale wallet activity.
"""
from typing import List, Optional
from datetime import datetime, timedelta
import random

from fastapi import APIRouter, HTTPException, Query
from pydantic import BaseModel

router = APIRouter()


class WhaleTransaction(BaseModel):
    """Whale transaction model."""

    id: str
    hash: str
    wallet: str
    wallet_label: Optional[str] = None
    type: str  # "in" or "out"
    action: str  # "transfer", "swap", "deposit", "withdraw", etc.
    token: str
    amount: float
    usd_value: float
    protocol: Optional[str] = None
    timestamp: datetime
    block_number: int
    explanation: Optional[str] = None
    significance: str  # "low", "medium", "high"


class WhaleWallet(BaseModel):
    """Whale wallet model."""

    address: str
    label: Optional[str] = None
    total_value: float
    last_active: datetime
    tags: List[str] = []


class TransactionsResponse(BaseModel):
    """Whale transactions API response."""

    success: bool
    data: List[WhaleTransaction]
    meta: dict


class WalletResponse(BaseModel):
    """Wallet API response."""

    success: bool
    data: WhaleWallet
    meta: dict


class ExplanationResponse(BaseModel):
    """Transaction explanation response."""

    success: bool
    data: dict
    meta: dict


# Mock data generator
def generate_mock_transactions(count: int = 10) -> List[WhaleTransaction]:
    """Generate mock whale transactions for development."""
    wallets = [
        ("0x7a16fF8270133F063aAb6C9977183D9e72835428", "Jump Trading", ["market_maker", "defi"]),
        ("0x56178a0d5F301bAf6CF3e1Cd53d9863437345Bf9", "Wintermute", ["market_maker"]),
        ("0x5f65f7b609678448494De4C87521CdF6cEf1e932", "Galaxy Digital", ["fund", "institutional"]),
        ("0x3DdfA8eC3052539b6C9549F12cEA2C295cFf5296", "Unknown Whale #1", ["whale"]),
        ("0x8103683202aa8DA10536036EDef04CDd865C225E", "Alameda (Legacy)", ["defunct", "historical"]),
    ]

    protocols = ["Aave", "Uniswap", "Lido", "Compound", "Curve", "MakerDAO", "GMX"]
    tokens = ["ETH", "USDC", "USDT", "WBTC", "stETH", "DAI", "LINK", "UNI"]
    actions = ["transfer", "swap", "deposit", "withdraw", "stake", "unstake"]

    transactions = []
    base_time = datetime.utcnow()

    for i in range(count):
        wallet_info = random.choice(wallets)
        token = random.choice(tokens)
        amount = random.uniform(100, 10000)
        price = {"ETH": 2000, "WBTC": 40000, "USDC": 1, "USDT": 1, "DAI": 1}.get(token, random.uniform(1, 100))

        tx = WhaleTransaction(
            id=f"tx_{i}",
            hash=f"0x{''.join(random.choices('0123456789abcdef', k=64))}",
            wallet=wallet_info[0],
            wallet_label=wallet_info[1],
            type=random.choice(["in", "out"]),
            action=random.choice(actions),
            token=token,
            amount=amount,
            usd_value=amount * price,
            protocol=random.choice(protocols) if random.random() > 0.3 else None,
            timestamp=base_time - timedelta(minutes=random.randint(1, 1440)),
            block_number=19000000 + random.randint(1, 100000),
            significance=random.choice(["low", "medium", "high"]),
        )
        transactions.append(tx)

    return sorted(transactions, key=lambda x: x.timestamp, reverse=True)


@router.get("/transactions", response_model=TransactionsResponse)
async def get_whale_transactions(
    token: Optional[str] = Query(None, description="Filter by token"),
    protocol: Optional[str] = Query(None, description="Filter by protocol"),
    min_value: Optional[float] = Query(None, description="Minimum USD value"),
    limit: int = Query(20, ge=1, le=100, description="Number of results"),
):
    """Get recent whale transactions with optional filters."""
    transactions = generate_mock_transactions(50)

    if token:
        transactions = [t for t in transactions if t.token.lower() == token.lower()]

    if protocol:
        transactions = [t for t in transactions if t.protocol and t.protocol.lower() == protocol.lower()]

    if min_value:
        transactions = [t for t in transactions if t.usd_value >= min_value]

    return TransactionsResponse(
        success=True,
        data=transactions[:limit],
        meta={
            "timestamp": datetime.utcnow().isoformat(),
            "total": len(transactions),
            "limit": limit,
        },
    )


@router.get("/explain/{tx_hash}", response_model=ExplanationResponse)
async def explain_transaction(tx_hash: str):
    """Get AI explanation for a whale transaction."""
    # In production, this would fetch the actual transaction and analyze it
    explanations = [
        {
            "summary": "Large accumulation detected",
            "explanation": "This whale appears to be accumulating ETH, likely in anticipation of positive market movement. The timing coincides with recent positive sentiment around Ethereum upgrades.",
            "intent": "accumulation",
            "confidence": 0.85,
            "implications": [
                "Bullish signal for ETH",
                "May indicate insider knowledge of upcoming developments",
                "Similar accumulation patterns preceded previous rallies",
            ],
        },
        {
            "summary": "Strategic yield rotation",
            "explanation": "The wallet is moving funds from one DeFi protocol to another, likely chasing higher yields. This is a common strategy among sophisticated DeFi users.",
            "intent": "yield_optimization",
            "confidence": 0.78,
            "implications": [
                "May indicate better opportunities in destination protocol",
                "Source protocol may see TVL decline",
                "Watch for similar rotations from other whales",
            ],
        },
        {
            "summary": "Potential distribution phase",
            "explanation": "This transaction appears to be part of a larger distribution pattern. The wallet has been consistently moving assets to exchanges over the past week.",
            "intent": "distribution",
            "confidence": 0.72,
            "implications": [
                "Bearish signal - whale may be preparing to sell",
                "Monitor exchange deposits for confirmation",
                "Consider reducing exposure if pattern continues",
            ],
        },
    ]

    explanation = random.choice(explanations)

    return ExplanationResponse(
        success=True,
        data={
            "transaction_hash": tx_hash,
            **explanation,
        },
        meta={"timestamp": datetime.utcnow().isoformat()},
    )


@router.get("/wallet/{address}", response_model=WalletResponse)
async def get_wallet_info(address: str):
    """Get information about a specific whale wallet."""
    # Mock wallet data
    wallet = WhaleWallet(
        address=address,
        label="Unknown Whale" if not address.startswith("0x7a16") else "Jump Trading",
        total_value=random.uniform(10000000, 500000000),
        last_active=datetime.utcnow() - timedelta(hours=random.randint(1, 72)),
        tags=["whale", "defi", "active"] if random.random() > 0.5 else ["whale"],
    )

    return WalletResponse(
        success=True,
        data=wallet,
        meta={"timestamp": datetime.utcnow().isoformat()},
    )


@router.get("/trending")
async def get_trending_wallets():
    """Get trending whale wallets based on recent activity."""
    wallets = [
        {
            "address": "0x7a16fF8270133F063aAb6C9977183D9e72835428",
            "label": "Jump Trading",
            "activity_score": 95,
            "recent_volume": 150000000,
            "notable_action": "Large ETH accumulation",
        },
        {
            "address": "0x56178a0d5F301bAf6CF3e1Cd53d9863437345Bf9",
            "label": "Wintermute",
            "activity_score": 88,
            "recent_volume": 89000000,
            "notable_action": "Stablecoin arbitrage",
        },
        {
            "address": "0x5f65f7b609678448494De4C87521CdF6cEf1e932",
            "label": "Galaxy Digital",
            "activity_score": 75,
            "recent_volume": 45000000,
            "notable_action": "DeFi yield farming",
        },
    ]

    return {
        "success": True,
        "data": wallets,
        "meta": {"timestamp": datetime.utcnow().isoformat()},
    }
