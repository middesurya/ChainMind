"""
ChainMind Agents

Specialized AI agents for DeFi intelligence:
- RiskAnalystAgent: Protocol risk assessment
- WhaleTrackerAgent: Smart money tracking
- SentimentAgent: Social media analysis
- PortfolioAgent: Portfolio risk analysis
"""

from .risk_analyst import RiskAnalystAgent
from .whale_tracker import WhaleTrackerAgent

__all__ = ["RiskAnalystAgent", "WhaleTrackerAgent"]
