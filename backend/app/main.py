"""
ChainMind API - AI-Powered DeFi Intelligence
"""
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(
    title="ChainMind API",
    description="AI-Powered DeFi Intelligence Platform",
    version="0.1.0",
)

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
async def root():
    return {
        "name": "ChainMind API",
        "version": "0.1.0",
        "status": "operational",
    }


@app.get("/health")
async def health():
    return {"status": "healthy"}


# TODO: Add routers
# from app.api import chat, protocols, whales, portfolio
# app.include_router(chat.router, prefix="/api/chat", tags=["chat"])
# app.include_router(protocols.router, prefix="/api/protocols", tags=["protocols"])
# app.include_router(whales.router, prefix="/api/whales", tags=["whales"])
# app.include_router(portfolio.router, prefix="/api/portfolio", tags=["portfolio"])
