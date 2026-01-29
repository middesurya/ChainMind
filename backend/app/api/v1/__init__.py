"""API v1 routers."""
from fastapi import APIRouter

from .chat import router as chat_router
from .protocols import router as protocols_router
from .whales import router as whales_router
from .portfolio import router as portfolio_router

router = APIRouter(prefix="/api/v1")

router.include_router(chat_router, prefix="/chat", tags=["chat"])
router.include_router(protocols_router, prefix="/protocols", tags=["protocols"])
router.include_router(whales_router, prefix="/whales", tags=["whales"])
router.include_router(portfolio_router, prefix="/portfolio", tags=["portfolio"])
