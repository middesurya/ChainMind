"""
Portfolio Agent - Analyzes portfolio risk and provides recommendations.
"""
from typing import Optional, List, Dict, Any
from langchain_anthropic import ChatAnthropic
from langchain_core.prompts import ChatPromptTemplate
from langchain_core.output_parsers import StrOutputParser

from app.core.config import settings


class PortfolioAgent:
    """
    Specialized agent for portfolio analysis and risk management.

    Capabilities:
    - Analyze portfolio composition and risk
    - Cross-protocol exposure analysis
    - Stress testing scenarios
    - Yield optimization recommendations
    - Correlation analysis with market conditions
    """

    def __init__(self):
        """Initialize the Portfolio Agent with Claude."""
        self.llm = ChatAnthropic(
            model=settings.DEFAULT_MODEL,
            anthropic_api_key=settings.ANTHROPIC_API_KEY,
            temperature=0.5,  # Lower temperature for more consistent analysis
            max_tokens=settings.MAX_TOKENS,
        )

        self.analysis_prompt = ChatPromptTemplate.from_messages([
            (
                "system",
                """You are a DeFi Portfolio Analyst AI. Your job is to analyze
cryptocurrency portfolios and provide risk assessment and recommendations.

When analyzing a portfolio, evaluate:
1. **Asset Allocation**: Distribution across different asset types
2. **Protocol Exposure**: Risk from individual protocol dependencies
3. **Chain Exposure**: Multi-chain diversification
4. **Correlation Risk**: Assets that move together
5. **Smart Contract Risk**: Exposure to potential exploits
6. **Liquidity Risk**: Ability to exit positions

Provide your analysis with:
- Overall Risk Score (1-10)
- Key Risk Factors
- Diversification Assessment
- Specific Recommendations

Always explain complex concepts in plain English."""
            ),
            (
                "human",
                """Analyze this portfolio:

{portfolio_data}

Consider:
- Current market conditions
- Protocol-specific risks
- Potential cascading failures
- Yield vs risk tradeoffs

Provide a comprehensive risk assessment and recommendations."""
            ),
        ])

        self.stress_test_prompt = ChatPromptTemplate.from_messages([
            (
                "system",
                """You are a DeFi Risk Modeling AI. Your specialty is stress testing
portfolios under various market scenarios.

You should model scenarios including:
1. Major asset price crashes (-30%, -50%, -80%)
2. Stablecoin depegs
3. Protocol exploits/hacks
4. Liquidity crises
5. Regulatory events
6. Black swan events

For each scenario, estimate:
- Portfolio value impact
- Liquidation risks
- Recovery timeline
- Mitigation strategies"""
            ),
            (
                "human",
                """Run stress tests on this portfolio:

{portfolio_data}

Analyze the following scenarios:
1. ETH drops 30%
2. BTC drops 40% triggering market panic
3. Major stablecoin loses peg
4. Top 3 protocol exploit
5. Bull market rally +50%

For each, provide impact analysis and recommendations."""
            ),
        ])

        self.optimize_prompt = ChatPromptTemplate.from_messages([
            (
                "system",
                """You are a DeFi Yield Optimization AI. Your goal is to help users
maximize risk-adjusted returns on their portfolios.

Consider:
1. Current yield opportunities across protocols
2. Risk/reward tradeoffs
3. Gas efficiency
4. Lock-up periods and flexibility
5. Protocol reputation and security
6. Tax implications (general guidance only)

Provide specific, actionable recommendations with expected APY ranges
and associated risks."""
            ),
            (
                "human",
                """Optimize this portfolio for better yield:

{portfolio_data}

Risk tolerance: {risk_tolerance}

Suggest specific actions to improve returns while managing risk.
Include specific protocols, strategies, and expected improvements."""
            ),
        ])

        self.analysis_chain = self.analysis_prompt | self.llm | StrOutputParser()
        self.stress_chain = self.stress_test_prompt | self.llm | StrOutputParser()
        self.optimize_chain = self.optimize_prompt | self.llm | StrOutputParser()

    async def analyze_portfolio(self, portfolio_data: Dict[str, Any]) -> str:
        """
        Analyze a portfolio's risk and composition.

        Args:
            portfolio_data: Dictionary containing portfolio holdings

        Returns:
            Detailed portfolio analysis
        """
        try:
            # Format portfolio data for the prompt
            formatted_data = self._format_portfolio(portfolio_data)
            result = await self.analysis_chain.ainvoke({"portfolio_data": formatted_data})
            return result
        except Exception as e:
            return f"Error analyzing portfolio: {str(e)}"

    async def run_stress_test(self, portfolio_data: Dict[str, Any]) -> str:
        """
        Run stress tests on a portfolio.

        Args:
            portfolio_data: Dictionary containing portfolio holdings

        Returns:
            Stress test results and recommendations
        """
        try:
            formatted_data = self._format_portfolio(portfolio_data)
            result = await self.stress_chain.ainvoke({"portfolio_data": formatted_data})
            return result
        except Exception as e:
            return f"Error running stress test: {str(e)}"

    async def optimize_portfolio(
        self,
        portfolio_data: Dict[str, Any],
        risk_tolerance: str = "moderate"
    ) -> str:
        """
        Provide yield optimization recommendations.

        Args:
            portfolio_data: Dictionary containing portfolio holdings
            risk_tolerance: User's risk tolerance (low, moderate, high)

        Returns:
            Optimization recommendations
        """
        try:
            formatted_data = self._format_portfolio(portfolio_data)
            result = await self.optimize_chain.ainvoke({
                "portfolio_data": formatted_data,
                "risk_tolerance": risk_tolerance,
            })
            return result
        except Exception as e:
            return f"Error optimizing portfolio: {str(e)}"

    def _format_portfolio(self, portfolio_data: Dict[str, Any]) -> str:
        """Format portfolio data for prompt consumption."""
        if isinstance(portfolio_data, str):
            return portfolio_data

        lines = [
            f"Total Value: ${portfolio_data.get('total_value', 0):,.2f}",
            "",
            "Holdings:",
        ]

        holdings = portfolio_data.get("holdings", [])
        for holding in holdings:
            token = holding.get("symbol", holding.get("token", "Unknown"))
            value = holding.get("usd_value", 0)
            percentage = holding.get("percentage", 0)
            protocol = holding.get("protocol", "")
            chain = holding.get("chain", "Ethereum")

            line = f"- {token}: ${value:,.2f} ({percentage:.1f}%)"
            if protocol:
                line += f" via {protocol}"
            line += f" on {chain}"
            lines.append(line)

        protocol_exposures = portfolio_data.get("protocol_exposures", [])
        if protocol_exposures:
            lines.append("")
            lines.append("Protocol Exposures:")
            for exposure in protocol_exposures:
                lines.append(
                    f"- {exposure.get('protocol', 'Unknown')}: "
                    f"${exposure.get('value', 0):,.2f} "
                    f"({exposure.get('percentage', 0):.1f}%) "
                    f"- Risk: {exposure.get('risk_score', 'N/A')}/10"
                )

        return "\n".join(lines)

    async def get_recommendations(self, portfolio_data: Dict[str, Any]) -> List[Dict[str, str]]:
        """
        Get specific recommendations for a portfolio.

        Args:
            portfolio_data: Dictionary containing portfolio holdings

        Returns:
            List of recommendation dictionaries
        """
        analysis = await self.analyze_portfolio(portfolio_data)

        # Parse recommendations from analysis (in production, use structured output)
        recommendations = [
            {
                "type": "diversification",
                "priority": "high",
                "title": "Diversify Protocol Exposure",
                "description": "Consider spreading positions across multiple protocols",
            },
            {
                "type": "risk_management",
                "priority": "medium",
                "title": "Set Stop-Loss Levels",
                "description": "Define exit points for volatile positions",
            },
            {
                "type": "yield",
                "priority": "low",
                "title": "Optimize Idle Assets",
                "description": "Consider staking or lending idle assets",
            },
        ]

        return recommendations
