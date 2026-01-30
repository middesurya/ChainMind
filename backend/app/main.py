"""
ChainMind API - AI-Powered DeFi Intelligence
"""
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api.v1 import router as api_v1_router

app = FastAPI(
    title="ChainMind API",
    description="AI-Powered DeFi Intelligence Platform - Democratizing DeFi intelligence through AI",
    version="0.1.0",
    docs_url="/docs",
    redoc_url="/redoc",
)

# CORS configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://localhost:3001",
        "http://127.0.0.1:3000",
        "http://127.0.0.1:3001",
        "https://chainmind.ai",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
async def root():
    """Root endpoint with API information."""
    return {
        "name": "ChainMind API",
        "version": "0.1.0",
        "status": "operational",
        "description": "AI-Powered DeFi Intelligence Platform",
        "docs": "/docs",
        "endpoints": {
            "chat": "/api/v1/chat",
            "protocols": "/api/v1/protocols",
            "whales": "/api/v1/whales",
            "portfolio": "/api/v1/portfolio",
        },
    }


@app.get("/health")
async def health():
    """Health check endpoint."""
    return {"status": "healthy"}


# Include API v1 router
app.include_router(api_v1_router)
