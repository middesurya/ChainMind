"""
Whale Tracker Agent

Tracks and explains smart money movements:
- Large wallet monitoring
- Transaction pattern analysis
- Natural language explanations of whale activity
"""
from typing import Any
from langchain_anthropic import ChatAnthropic
from langchain.prompts import ChatPromptTemplate
from app.core.config import settings


WHALE_TRACKER_PROMPT = """You are a Whale Intelligence Analyst. Your job is to track
and explain smart money movements in DeFi.

When analyzing whale activity:
1. Identify the likely intent (accumulation, distribution, rotation, hedging)
2. Consider market context and timing
3. Look for patterns across multiple transactions
4. Explain implications for retail investors

Transaction data:
{transaction_data}

Historical context:
{context}

User question: {question}

Provide insights in plain English. Be specific but accessible."""


class WhaleTrackerAgent:
    """Agent for tracking and explaining whale movements."""

    def __init__(self, retriever: Any = None):
        self.llm = ChatAnthropic(
            model="claude-sonnet-4-20250514",
            temperature=0,
            anthropic_api_key=settings.ANTHROPIC_API_KEY,
        )
        self.retriever = retriever
        self.prompt = ChatPromptTemplate.from_template(WHALE_TRACKER_PROMPT)

    async def explain_transaction(
        self, 
        query: str, 
        transaction_data: dict = None,
        question: str = ""
    ) -> str:
        """Explain whale activity in plain English.
        
        Can be called as:
        - explain_transaction(query) - natural language query about whale activity
        - explain_transaction(wallet, transaction_data, question) - specific transaction
        """
        # If no transaction_data, treat query as a natural language question
        if transaction_data is None:
            wallet = self._extract_wallet(query)
            transaction_data = {"query": query}
            question = query
        else:
            wallet = query
            
        context = ""
        if self.retriever:
            docs = await self.retriever.aget_relevant_documents(
                f"whale activity {wallet}"
            )
            context = "\n\n".join([doc.page_content for doc in docs])

        chain = self.prompt | self.llm
        response = await chain.ainvoke({
            "transaction_data": str(transaction_data),
            "context": context,
            "question": question or "What is this whale doing and why?",
        })

        return response.content
    
    def _extract_wallet(self, query: str) -> str:
        """Extract wallet address or name from query."""
        import re
        # Look for Ethereum addresses
        eth_match = re.search(r'0x[a-fA-F0-9]{40}', query)
        if eth_match:
            return eth_match.group(0)
        
        # Look for known whale names
        known_whales = ["jump trading", "wintermute", "galaxy digital", "alameda"]
        query_lower = query.lower()
        for whale in known_whales:
            if whale in query_lower:
                return whale.title()
        
        return "unknown whale"

    async def track_wallet(self, wallet: str) -> dict:
        """Get recent activity summary for a wallet."""
        # TODO: Integrate with Etherscan/on-chain data
        return {
            "wallet": wallet,
            "status": "tracking",
            "recent_activity": [],
        }
