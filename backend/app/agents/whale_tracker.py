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
            model="claude-3-5-sonnet-20241022",
            temperature=0,
        )
        self.retriever = retriever
        self.prompt = ChatPromptTemplate.from_template(WHALE_TRACKER_PROMPT)

    async def explain_transaction(
        self, 
        wallet: str, 
        transaction_data: dict,
        question: str = ""
    ) -> dict:
        """Explain a whale's transaction in plain English."""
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

        return {
            "wallet": wallet,
            "explanation": response.content,
            "transaction": transaction_data,
        }

    async def track_wallet(self, wallet: str) -> dict:
        """Get recent activity summary for a wallet."""
        # TODO: Integrate with Etherscan/on-chain data
        return {
            "wallet": wallet,
            "status": "tracking",
            "recent_activity": [],
        }
