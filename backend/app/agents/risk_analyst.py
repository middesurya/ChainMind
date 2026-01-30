"""
Risk Analyst Agent

Analyzes DeFi protocol risks using:
- Audit reports (RAG)
- Smart contract code analysis
- Historical incident data
- TVL and usage metrics
"""
from typing import Any
from langchain_anthropic import ChatAnthropic
from langchain.prompts import ChatPromptTemplate
from app.core.config import settings


RISK_ANALYST_PROMPT = """You are a DeFi Risk Analyst AI. Your job is to assess protocol risks
and explain them in plain English that retail investors can understand.

When analyzing a protocol, consider:
1. Smart Contract Risk: Audit status, code complexity, upgrade mechanisms
2. Economic Risk: Tokenomics, liquidity depth, oracle dependencies
3. Governance Risk: Centralization, admin keys, timelock delays
4. Operational Risk: Team track record, transparency, incident response
5. Composability Risk: Dependencies on other protocols

Always provide:
- Overall risk score (1-10, where 10 is highest risk)
- Top 3 risk factors
- Plain English explanation
- Actionable recommendations

Context from knowledge base:
{context}

User question: {question}

Provide a thorough but accessible risk assessment."""


class RiskAnalystAgent:
    """Agent for analyzing DeFi protocol risks."""

    def __init__(self, retriever: Any = None):
        self.llm = ChatAnthropic(
            model="claude-sonnet-4-20250514",
            temperature=0,
            anthropic_api_key=settings.ANTHROPIC_API_KEY,
        )
        self.retriever = retriever
        self.prompt = ChatPromptTemplate.from_template(RISK_ANALYST_PROMPT)

    async def analyze(self, query: str, question: str = None) -> str:
        """Analyze a protocol's risk profile.
        
        Can be called as:
        - analyze(query) - parses protocol from the query
        - analyze(protocol, question) - explicit protocol and question
        """
        # If question is provided, use query as protocol name
        if question:
            protocol = query
            full_question = question
        else:
            # Parse protocol from query
            protocol = self._extract_protocol(query)
            full_question = query
        
        # Get relevant context from RAG
        context = ""
        docs = []
        if self.retriever:
            docs = await self.retriever.aget_relevant_documents(
                f"{protocol} {full_question}"
            )
            context = "\n\n".join([doc.page_content for doc in docs])

        # Generate analysis
        chain = self.prompt | self.llm
        response = await chain.ainvoke({
            "context": context,
            "question": f"Analyze the risks of {protocol}. {full_question}",
        })

        return response.content
    
    def _extract_protocol(self, query: str) -> str:
        """Extract protocol name from a natural language query."""
        # Common DeFi protocols to look for
        protocols = [
            "aave", "uniswap", "compound", "curve", "lido", "makerdao", "maker",
            "synthetix", "yearn", "convex", "balancer", "sushiswap", "pancakeswap",
            "gmx", "dydx", "optimism", "arbitrum", "base", "polygon", "ethereum"
        ]
        
        query_lower = query.lower()
        for protocol in protocols:
            if protocol in query_lower:
                return protocol.capitalize()
        
        return "the protocol"
