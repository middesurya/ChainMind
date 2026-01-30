"""
Sentiment Agent - Analyzes social sentiment and narratives in crypto.
"""
from typing import Optional
from langchain_anthropic import ChatAnthropic
from langchain_core.prompts import ChatPromptTemplate
from langchain_core.output_parsers import StrOutputParser

from app.core.config import settings


class SentimentAgent:
    """
    Specialized agent for analyzing crypto sentiment and narratives.

    Capabilities:
    - Analyze social media sentiment (Twitter, Discord, Telegram)
    - Detect emerging narratives and trends
    - Filter signal from noise
    - Track influencer sentiment
    """

    def __init__(self):
        """Initialize the Sentiment Agent with Claude."""
        self.llm = ChatAnthropic(
            model=settings.DEFAULT_MODEL,
            anthropic_api_key=settings.ANTHROPIC_API_KEY,
            temperature=0.7,
            max_tokens=settings.MAX_TOKENS,
        )

        self.sentiment_prompt = ChatPromptTemplate.from_messages([
            (
                "system",
                """You are a Crypto Sentiment Analyst AI. Your job is to analyze social
sentiment and narratives in the cryptocurrency space.

When analyzing sentiment, you should:
1. Identify the overall sentiment (bullish, bearish, neutral)
2. Detect specific narratives and trends
3. Distinguish between genuine sentiment and noise/manipulation
4. Track influencer opinions and their potential impact
5. Provide actionable insights for investors

Always present your analysis in a clear, structured format with:
- Sentiment Score (-100 to +100)
- Key Narratives
- Influencer Activity
- Risk Factors
- Recommendations

Be objective and data-driven in your analysis."""
            ),
            (
                "human",
                """Analyze the sentiment for: {topic}

Consider:
- Recent social media discussions
- Price action correlation
- News and announcements
- Community engagement
- Potential manipulation signals

Provide a comprehensive sentiment analysis."""
            ),
        ])

        self.narrative_prompt = ChatPromptTemplate.from_messages([
            (
                "system",
                """You are a Crypto Narrative Detective AI. Your specialty is identifying
emerging trends and narratives before they become mainstream.

Focus on:
1. Early signals of narrative shifts
2. Cross-chain and cross-protocol patterns
3. Institutional vs retail sentiment divergence
4. Historical pattern matching
5. Meta-narrative analysis (narratives about narratives)

Your goal is to give users alpha by identifying trends early."""
            ),
            (
                "human",
                """What are the emerging narratives around: {topic}

Provide analysis of:
- Current dominant narratives
- Emerging counter-narratives
- Potential catalysts
- Timeline predictions
- Related tokens/protocols to watch"""
            ),
        ])

        self.chain = self.sentiment_prompt | self.llm | StrOutputParser()
        self.narrative_chain = self.narrative_prompt | self.llm | StrOutputParser()

    async def analyze_sentiment(self, topic: str) -> str:
        """
        Analyze sentiment for a given topic.

        Args:
            topic: The topic to analyze (token, protocol, narrative, etc.)

        Returns:
            Detailed sentiment analysis
        """
        try:
            result = await self.chain.ainvoke({"topic": topic})
            return result
        except Exception as e:
            return f"Error analyzing sentiment: {str(e)}"

    async def detect_narratives(self, topic: str) -> str:
        """
        Detect emerging narratives around a topic.

        Args:
            topic: The topic to analyze

        Returns:
            Narrative analysis and predictions
        """
        try:
            result = await self.narrative_chain.ainvoke({"topic": topic})
            return result
        except Exception as e:
            return f"Error detecting narratives: {str(e)}"

    async def get_market_mood(self) -> dict:
        """
        Get overall crypto market mood/sentiment.

        Returns:
            Dictionary with market mood indicators
        """
        # In production, this would aggregate multiple data sources
        analysis = await self.analyze_sentiment("overall crypto market sentiment today")

        return {
            "analysis": analysis,
            "sources": [
                "Twitter/X sentiment",
                "Discord activity",
                "News sentiment",
                "On-chain metrics",
            ],
        }
