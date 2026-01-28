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
            model="claude-3-5-sonnet-20241022",
            temperature=0,
        )
        self.retriever = retriever
        self.prompt = ChatPromptTemplate.from_template(RISK_ANALYST_PROMPT)

    async def analyze(self, protocol: str, question: str) -> dict:
        """Analyze a protocol's risk profile."""
        # Get relevant context from RAG
        context = ""
        if self.retriever:
            docs = await self.retriever.aget_relevant_documents(
                f"{protocol} {question}"
            )
            context = "\n\n".join([doc.page_content for doc in docs])

        # Generate analysis
        chain = self.prompt | self.llm
        response = await chain.ainvoke({
            "context": context,
            "question": f"Analyze the risks of {protocol}. {question}",
        })

        return {
            "protocol": protocol,
            "analysis": response.content,
            "sources": [doc.metadata for doc in docs] if self.retriever else [],
        }
