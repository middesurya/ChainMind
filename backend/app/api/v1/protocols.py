"""
Protocols API router for DeFi protocol data and risk analysis.
"""
from typing import List, Optional
from datetime import datetime

from fastapi import APIRouter, HTTPException, Query
from pydantic import BaseModel

router = APIRouter()


class Protocol(BaseModel):
    """Protocol data model."""

    id: str
    name: str
    slug: str
    category: str
    description: str
    tvl: float
    tvl_change_24h: float
    risk_score: int
    chain: str
    logo: Optional[str] = None
    website: Optional[str] = None


class RiskFactor(BaseModel):
    """Risk factor model."""

    name: str
    category: str
    score: int
    max_score: int
    description: str


class RiskAnalysis(BaseModel):
    """Risk analysis response model."""

    overall_score: int
    factors: List[RiskFactor]
    summary: str
    recommendations: List[str]
    last_updated: datetime


class ProtocolResponse(BaseModel):
    """Protocol API response."""

    success: bool
    data: Protocol
    meta: dict


class ProtocolsListResponse(BaseModel):
    """Protocols list API response."""

    success: bool
    data: List[Protocol]
    meta: dict


class RiskAnalysisResponse(BaseModel):
    """Risk analysis API response."""

    success: bool
    data: RiskAnalysis
    meta: dict


# Mock data for development
MOCK_PROTOCOLS = [
    Protocol(
        id="aave-v3",
        name="Aave V3",
        slug="aave-v3",
        category="Lending",
        description="Decentralized non-custodial liquidity protocol",
        tvl=12500000000,
        tvl_change_24h=2.5,
        risk_score=2,
        chain="Ethereum",
        logo="/protocols/aave.svg",
        website="https://aave.com",
    ),
    Protocol(
        id="uniswap-v3",
        name="Uniswap V3",
        slug="uniswap-v3",
        category="DEX",
        description="Decentralized trading protocol",
        tvl=5800000000,
        tvl_change_24h=-1.2,
        risk_score=2,
        chain="Ethereum",
        logo="/protocols/uniswap.svg",
        website="https://uniswap.org",
    ),
    Protocol(
        id="lido",
        name="Lido",
        slug="lido",
        category="Staking",
        description="Liquid staking solution for Ethereum",
        tvl=28000000000,
        tvl_change_24h=0.8,
        risk_score=4,
        chain="Ethereum",
        logo="/protocols/lido.svg",
        website="https://lido.fi",
    ),
    Protocol(
        id="compound-v3",
        name="Compound V3",
        slug="compound-v3",
        category="Lending",
        description="Algorithmic money market protocol",
        tvl=2100000000,
        tvl_change_24h=1.5,
        risk_score=3,
        chain="Ethereum",
        logo="/protocols/compound.svg",
        website="https://compound.finance",
    ),
    Protocol(
        id="gmx",
        name="GMX",
        slug="gmx",
        category="Derivatives",
        description="Decentralized perpetual exchange",
        tvl=680000000,
        tvl_change_24h=-0.5,
        risk_score=5,
        chain="Arbitrum",
        logo="/protocols/gmx.svg",
        website="https://gmx.io",
    ),
    Protocol(
        id="curve",
        name="Curve Finance",
        slug="curve",
        category="DEX",
        description="Stablecoin exchange optimized for low slippage",
        tvl=2400000000,
        tvl_change_24h=0.3,
        risk_score=3,
        chain="Ethereum",
        logo="/protocols/curve.svg",
        website="https://curve.fi",
    ),
    Protocol(
        id="maker",
        name="MakerDAO",
        slug="maker",
        category="CDP",
        description="Decentralized stablecoin protocol",
        tvl=7800000000,
        tvl_change_24h=1.1,
        risk_score=3,
        chain="Ethereum",
        logo="/protocols/maker.svg",
        website="https://makerdao.com",
    ),
]


MOCK_RISK_ANALYSES = {
    "aave-v3": RiskAnalysis(
        overall_score=2,
        factors=[
            RiskFactor(
                name="Smart Contract Security",
                category="smart_contract",
                score=2,
                max_score=10,
                description="Multiple audits from Trail of Bits, OpenZeppelin, Certora. Formal verification completed.",
            ),
            RiskFactor(
                name="Economic Model",
                category="economic",
                score=2,
                max_score=10,
                description="Battle-tested liquidation mechanism. Conservative collateral factors.",
            ),
            RiskFactor(
                name="Governance",
                category="governance",
                score=3,
                max_score=10,
                description="DAO governance with timelock. Some token concentration in early investors.",
            ),
            RiskFactor(
                name="Oracle Risk",
                category="operational",
                score=2,
                max_score=10,
                description="Chainlink price feeds with fallback mechanisms.",
            ),
        ],
        summary="Aave V3 is one of the most secure DeFi protocols with extensive auditing and formal verification.",
        recommendations=[
            "Safe for most deposit sizes",
            "Consider diversifying across multiple protocols",
            "Monitor governance proposals for protocol changes",
        ],
        last_updated=datetime.utcnow(),
    ),
    "lido": RiskAnalysis(
        overall_score=4,
        factors=[
            RiskFactor(
                name="Smart Contract Security",
                category="smart_contract",
                score=3,
                max_score=10,
                description="Audited contracts but complexity in validator management.",
            ),
            RiskFactor(
                name="Centralization Risk",
                category="governance",
                score=5,
                max_score=10,
                description="High market share raises systemic concerns. Node operator concentration.",
            ),
            RiskFactor(
                name="Slashing Risk",
                category="operational",
                score=4,
                max_score=10,
                description="Validator slashing insurance but exposure remains.",
            ),
            RiskFactor(
                name="Liquidity Risk",
                category="economic",
                score=3,
                max_score=10,
                description="stETH liquidity generally good but can depeg in stress.",
            ),
        ],
        summary="Lido is the dominant liquid staking protocol but carries centralization and systemic risks.",
        recommendations=[
            "Consider exposure limits given market dominance",
            "Monitor stETH/ETH peg during market stress",
            "Diversify across liquid staking providers",
        ],
        last_updated=datetime.utcnow(),
    ),
}


@router.get("", response_model=ProtocolsListResponse)
async def get_protocols(
    category: Optional[str] = Query(None, description="Filter by category"),
    chain: Optional[str] = Query(None, description="Filter by chain"),
    limit: int = Query(20, ge=1, le=100, description="Number of results"),
    offset: int = Query(0, ge=0, description="Pagination offset"),
):
    """Get list of DeFi protocols with optional filters."""
    protocols = MOCK_PROTOCOLS

    if category:
        protocols = [p for p in protocols if p.category.lower() == category.lower()]

    if chain:
        protocols = [p for p in protocols if p.chain.lower() == chain.lower()]

    # Apply pagination
    paginated = protocols[offset : offset + limit]

    return ProtocolsListResponse(
        success=True,
        data=paginated,
        meta={
            "timestamp": datetime.utcnow().isoformat(),
            "total": len(protocols),
            "limit": limit,
            "offset": offset,
        },
    )


@router.get("/{protocol_id}", response_model=ProtocolResponse)
async def get_protocol(protocol_id: str):
    """Get protocol details by ID."""
    protocol = next((p for p in MOCK_PROTOCOLS if p.id == protocol_id), None)

    if not protocol:
        raise HTTPException(status_code=404, detail=f"Protocol {protocol_id} not found")

    return ProtocolResponse(
        success=True,
        data=protocol,
        meta={"timestamp": datetime.utcnow().isoformat()},
    )


@router.get("/{protocol_id}/risk", response_model=RiskAnalysisResponse)
async def get_protocol_risk(protocol_id: str):
    """Get risk analysis for a protocol."""
    # Check if protocol exists
    protocol = next((p for p in MOCK_PROTOCOLS if p.id == protocol_id), None)
    if not protocol:
        raise HTTPException(status_code=404, detail=f"Protocol {protocol_id} not found")

    # Get risk analysis or generate default
    risk_analysis = MOCK_RISK_ANALYSES.get(
        protocol_id,
        RiskAnalysis(
            overall_score=protocol.risk_score,
            factors=[
                RiskFactor(
                    name="Smart Contract Security",
                    category="smart_contract",
                    score=protocol.risk_score,
                    max_score=10,
                    description="Risk assessment based on available audit data.",
                ),
                RiskFactor(
                    name="Economic Model",
                    category="economic",
                    score=protocol.risk_score,
                    max_score=10,
                    description="Economic model analysis pending.",
                ),
            ],
            summary=f"Risk analysis for {protocol.name}. Overall score: {protocol.risk_score}/10.",
            recommendations=["Detailed analysis in progress", "Exercise standard DeFi caution"],
            last_updated=datetime.utcnow(),
        ),
    )

    return RiskAnalysisResponse(
        success=True,
        data=risk_analysis,
        meta={"timestamp": datetime.utcnow().isoformat()},
    )
