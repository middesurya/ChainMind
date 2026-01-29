"""
Portfolio API router for wallet analysis and risk assessment.
"""
from typing import List, Optional
from datetime import datetime
import random

from fastapi import APIRouter, HTTPException, Query
from pydantic import BaseModel

router = APIRouter()


class PortfolioHolding(BaseModel):
    """Portfolio holding model."""

    token: str
    symbol: str
    balance: float
    usd_value: float
    percentage: float
    protocol: Optional[str] = None
    chain: str
    risk_contribution: float


class ProtocolExposure(BaseModel):
    """Protocol exposure model."""

    protocol: str
    value: float
    percentage: float
    risk_score: int
    category: str


class ChainExposure(BaseModel):
    """Chain exposure model."""

    chain: str
    value: float
    percentage: float


class StressTest(BaseModel):
    """Stress test scenario model."""

    scenario: str
    description: str
    impact_percentage: float
    new_value: float
    affected_holdings: List[dict]


class Portfolio(BaseModel):
    """Portfolio model."""

    address: str
    total_value: float
    total_value_change_24h: float
    risk_score: int
    holdings: List[PortfolioHolding]
    protocol_exposures: List[ProtocolExposure]
    chain_exposures: List[ChainExposure]


class PortfolioResponse(BaseModel):
    """Portfolio API response."""

    success: bool
    data: Portfolio
    meta: dict


class StressTestResponse(BaseModel):
    """Stress test API response."""

    success: bool
    data: List[StressTest]
    meta: dict


def generate_mock_portfolio(address: str) -> Portfolio:
    """Generate mock portfolio data for development."""
    # Generate random holdings
    holdings_data = [
        ("Ethereum", "ETH", 2000, None, "Ethereum"),
        ("USD Coin", "USDC", 1, None, "Ethereum"),
        ("Wrapped Bitcoin", "WBTC", 40000, None, "Ethereum"),
        ("Lido Staked ETH", "stETH", 2010, "Lido", "Ethereum"),
        ("Aave", "AAVE", 85, "Aave", "Ethereum"),
        ("Uniswap", "UNI", 6, "Uniswap", "Ethereum"),
        ("Arbitrum", "ARB", 0.8, None, "Arbitrum"),
    ]

    holdings = []
    total_value = 0

    for name, symbol, price, protocol, chain in holdings_data:
        balance = random.uniform(0.1, 100)
        value = balance * price
        total_value += value

        holdings.append(
            PortfolioHolding(
                token=name,
                symbol=symbol,
                balance=balance,
                usd_value=value,
                percentage=0,  # Will calculate after
                protocol=protocol,
                chain=chain,
                risk_contribution=random.uniform(0, 20),
            )
        )

    # Calculate percentages
    for holding in holdings:
        holding.percentage = (holding.usd_value / total_value) * 100

    # Protocol exposures
    protocol_values = {}
    for holding in holdings:
        if holding.protocol:
            protocol_values[holding.protocol] = protocol_values.get(holding.protocol, 0) + holding.usd_value

    protocol_exposures = [
        ProtocolExposure(
            protocol=protocol,
            value=value,
            percentage=(value / total_value) * 100,
            risk_score=random.randint(2, 6),
            category=random.choice(["Lending", "DEX", "Staking"]),
        )
        for protocol, value in protocol_values.items()
    ]

    # Chain exposures
    chain_values = {}
    for holding in holdings:
        chain_values[holding.chain] = chain_values.get(holding.chain, 0) + holding.usd_value

    chain_exposures = [
        ChainExposure(
            chain=chain,
            value=value,
            percentage=(value / total_value) * 100,
        )
        for chain, value in chain_values.items()
    ]

    return Portfolio(
        address=address,
        total_value=total_value,
        total_value_change_24h=random.uniform(-5, 5),
        risk_score=random.randint(3, 6),
        holdings=sorted(holdings, key=lambda x: x.usd_value, reverse=True),
        protocol_exposures=protocol_exposures,
        chain_exposures=chain_exposures,
    )


@router.get("/analyze", response_model=PortfolioResponse)
async def analyze_portfolio(
    address: str = Query(..., description="Wallet address to analyze"),
):
    """Analyze a wallet's portfolio and calculate risk metrics."""
    if not address.startswith("0x") or len(address) != 42:
        raise HTTPException(status_code=400, detail="Invalid Ethereum address format")

    portfolio = generate_mock_portfolio(address)

    return PortfolioResponse(
        success=True,
        data=portfolio,
        meta={
            "timestamp": datetime.utcnow().isoformat(),
            "analysis_version": "1.0",
        },
    )


@router.get("/stress-test", response_model=StressTestResponse)
async def run_stress_test(
    address: str = Query(..., description="Wallet address to stress test"),
):
    """Run stress test scenarios on a portfolio."""
    if not address.startswith("0x") or len(address) != 42:
        raise HTTPException(status_code=400, detail="Invalid Ethereum address format")

    portfolio = generate_mock_portfolio(address)
    total_value = portfolio.total_value

    scenarios = [
        StressTest(
            scenario="ETH -30%",
            description="Ethereum price drops 30% in a market correction",
            impact_percentage=-18.5,
            new_value=total_value * 0.815,
            affected_holdings=[
                {"token": "ETH", "change": -30, "value_impact": -total_value * 0.15},
                {"token": "stETH", "change": -30, "value_impact": -total_value * 0.035},
            ],
        ),
        StressTest(
            scenario="BTC -40%",
            description="Bitcoin crashes 40% triggering market panic",
            impact_percentage=-25.2,
            new_value=total_value * 0.748,
            affected_holdings=[
                {"token": "WBTC", "change": -40, "value_impact": -total_value * 0.12},
                {"token": "ETH", "change": -25, "value_impact": -total_value * 0.132},
            ],
        ),
        StressTest(
            scenario="Stablecoin Depeg",
            description="Major stablecoin loses peg (like UST event)",
            impact_percentage=-8.5,
            new_value=total_value * 0.915,
            affected_holdings=[
                {"token": "USDC", "change": -50, "value_impact": -total_value * 0.085},
            ],
        ),
        StressTest(
            scenario="DeFi Exploit",
            description="Smart contract exploit affects major protocols",
            impact_percentage=-15.0,
            new_value=total_value * 0.85,
            affected_holdings=[
                {"token": "stETH", "change": -20, "value_impact": -total_value * 0.07},
                {"token": "AAVE", "change": -40, "value_impact": -total_value * 0.08},
            ],
        ),
        StressTest(
            scenario="Market Rally +50%",
            description="Bull market scenario with 50% appreciation",
            impact_percentage=35.0,
            new_value=total_value * 1.35,
            affected_holdings=[
                {"token": "ETH", "change": 50, "value_impact": total_value * 0.25},
                {"token": "WBTC", "change": 50, "value_impact": total_value * 0.1},
            ],
        ),
    ]

    return StressTestResponse(
        success=True,
        data=scenarios,
        meta={
            "timestamp": datetime.utcnow().isoformat(),
            "portfolio_value": total_value,
        },
    )


@router.get("/recommendations")
async def get_recommendations(
    address: str = Query(..., description="Wallet address"),
):
    """Get personalized portfolio recommendations."""
    portfolio = generate_mock_portfolio(address)

    recommendations = [
        {
            "type": "diversification",
            "priority": "medium",
            "title": "Increase Stablecoin Allocation",
            "description": "Your portfolio is heavily weighted towards volatile assets. Consider allocating 15-20% to stablecoins for risk management.",
            "action": "Swap some ETH to USDC or DAI",
        },
        {
            "type": "risk_reduction",
            "priority": "high" if portfolio.risk_score > 5 else "low",
            "title": "Protocol Concentration Risk",
            "description": "High exposure to a single protocol. Consider spreading across multiple protocols to reduce smart contract risk.",
            "action": "Diversify lending positions across Aave, Compound, and Morpho",
        },
        {
            "type": "yield_optimization",
            "priority": "low",
            "title": "Optimize Idle Assets",
            "description": "Some assets are sitting idle. Consider staking or providing liquidity to generate yield.",
            "action": "Stake ETH via Lido or provide liquidity on Uniswap",
        },
        {
            "type": "security",
            "priority": "medium",
            "title": "Multi-sig Consideration",
            "description": f"With ${portfolio.total_value:,.0f} in assets, consider using a multi-signature wallet for added security.",
            "action": "Set up a Safe (Gnosis Safe) multi-sig wallet",
        },
    ]

    return {
        "success": True,
        "data": {
            "recommendations": recommendations,
            "risk_score": portfolio.risk_score,
            "total_value": portfolio.total_value,
        },
        "meta": {"timestamp": datetime.utcnow().isoformat()},
    }
