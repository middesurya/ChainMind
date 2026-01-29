"""
SQLAlchemy database models for ChainMind.
"""
from datetime import datetime
from typing import Optional, List
from sqlalchemy import (
    String,
    Text,
    Integer,
    Float,
    Boolean,
    DateTime,
    ForeignKey,
    JSON,
    Index,
)
from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column, relationship


class Base(DeclarativeBase):
    """Base class for all models."""

    pass


class User(Base):
    """User model for authentication and preferences."""

    __tablename__ = "users"

    id: Mapped[int] = mapped_column(primary_key=True)
    address: Mapped[str] = mapped_column(String(42), unique=True, index=True)
    tier: Mapped[str] = mapped_column(String(20), default="free")  # free, pro, whale
    created_at: Mapped[datetime] = mapped_column(DateTime, default=datetime.utcnow)
    updated_at: Mapped[datetime] = mapped_column(
        DateTime, default=datetime.utcnow, onupdate=datetime.utcnow
    )

    # Settings stored as JSON
    settings: Mapped[Optional[dict]] = mapped_column(JSON, default=dict)

    # Relationships
    conversations: Mapped[List["Conversation"]] = relationship(
        back_populates="user", cascade="all, delete-orphan"
    )
    watchlist: Mapped[List["WatchlistItem"]] = relationship(
        back_populates="user", cascade="all, delete-orphan"
    )

    def __repr__(self) -> str:
        return f"<User(id={self.id}, address={self.address[:10]}...)>"


class Conversation(Base):
    """Conversation model for chat history."""

    __tablename__ = "conversations"

    id: Mapped[int] = mapped_column(primary_key=True)
    user_id: Mapped[int] = mapped_column(ForeignKey("users.id"), index=True)
    title: Mapped[str] = mapped_column(String(255), default="New Chat")
    created_at: Mapped[datetime] = mapped_column(DateTime, default=datetime.utcnow)
    updated_at: Mapped[datetime] = mapped_column(
        DateTime, default=datetime.utcnow, onupdate=datetime.utcnow
    )

    # Relationships
    user: Mapped["User"] = relationship(back_populates="conversations")
    messages: Mapped[List["Message"]] = relationship(
        back_populates="conversation", cascade="all, delete-orphan"
    )

    def __repr__(self) -> str:
        return f"<Conversation(id={self.id}, title={self.title})>"


class Message(Base):
    """Message model for individual chat messages."""

    __tablename__ = "messages"

    id: Mapped[int] = mapped_column(primary_key=True)
    conversation_id: Mapped[int] = mapped_column(
        ForeignKey("conversations.id"), index=True
    )
    role: Mapped[str] = mapped_column(String(20))  # user, assistant, system
    content: Mapped[str] = mapped_column(Text)
    sources: Mapped[Optional[List[str]]] = mapped_column(JSON, default=list)
    created_at: Mapped[datetime] = mapped_column(DateTime, default=datetime.utcnow)

    # Relationships
    conversation: Mapped["Conversation"] = relationship(back_populates="messages")

    __table_args__ = (Index("ix_messages_conversation_created", "conversation_id", "created_at"),)

    def __repr__(self) -> str:
        return f"<Message(id={self.id}, role={self.role})>"


class Protocol(Base):
    """Protocol model for DeFi protocols."""

    __tablename__ = "protocols"

    id: Mapped[int] = mapped_column(primary_key=True)
    protocol_id: Mapped[str] = mapped_column(String(100), unique=True, index=True)
    name: Mapped[str] = mapped_column(String(100))
    slug: Mapped[str] = mapped_column(String(100), index=True)
    category: Mapped[str] = mapped_column(String(50), index=True)
    description: Mapped[Optional[str]] = mapped_column(Text)
    tvl: Mapped[float] = mapped_column(Float, default=0)
    tvl_change_24h: Mapped[float] = mapped_column(Float, default=0)
    risk_score: Mapped[int] = mapped_column(Integer, default=5)
    chain: Mapped[str] = mapped_column(String(50), index=True)
    website: Mapped[Optional[str]] = mapped_column(String(255))
    logo: Mapped[Optional[str]] = mapped_column(String(255))

    # Risk analysis stored as JSON
    risk_analysis: Mapped[Optional[dict]] = mapped_column(JSON)

    # Metadata
    created_at: Mapped[datetime] = mapped_column(DateTime, default=datetime.utcnow)
    updated_at: Mapped[datetime] = mapped_column(
        DateTime, default=datetime.utcnow, onupdate=datetime.utcnow
    )

    __table_args__ = (Index("ix_protocols_category_chain", "category", "chain"),)

    def __repr__(self) -> str:
        return f"<Protocol(id={self.protocol_id}, name={self.name})>"


class WatchlistItem(Base):
    """Watchlist items for tracking protocols and wallets."""

    __tablename__ = "watchlist_items"

    id: Mapped[int] = mapped_column(primary_key=True)
    user_id: Mapped[int] = mapped_column(ForeignKey("users.id"), index=True)
    item_type: Mapped[str] = mapped_column(String(20))  # protocol, wallet
    item_id: Mapped[str] = mapped_column(String(100))  # protocol_id or wallet address
    label: Mapped[Optional[str]] = mapped_column(String(100))
    alerts_enabled: Mapped[bool] = mapped_column(Boolean, default=True)
    alert_settings: Mapped[Optional[dict]] = mapped_column(JSON, default=dict)
    created_at: Mapped[datetime] = mapped_column(DateTime, default=datetime.utcnow)

    # Relationships
    user: Mapped["User"] = relationship(back_populates="watchlist")

    __table_args__ = (
        Index("ix_watchlist_user_type", "user_id", "item_type"),
        Index("ix_watchlist_unique", "user_id", "item_type", "item_id", unique=True),
    )

    def __repr__(self) -> str:
        return f"<WatchlistItem(type={self.item_type}, id={self.item_id})>"


class WhaleTransaction(Base):
    """Whale transaction model for tracking large movements."""

    __tablename__ = "whale_transactions"

    id: Mapped[int] = mapped_column(primary_key=True)
    tx_hash: Mapped[str] = mapped_column(String(66), unique=True, index=True)
    wallet: Mapped[str] = mapped_column(String(42), index=True)
    wallet_label: Mapped[Optional[str]] = mapped_column(String(100))
    tx_type: Mapped[str] = mapped_column(String(20))  # in, out
    action: Mapped[str] = mapped_column(String(20))  # transfer, swap, deposit, etc.
    token: Mapped[str] = mapped_column(String(20))
    amount: Mapped[float] = mapped_column(Float)
    usd_value: Mapped[float] = mapped_column(Float)
    protocol: Mapped[Optional[str]] = mapped_column(String(100))
    chain: Mapped[str] = mapped_column(String(50), default="ethereum")
    block_number: Mapped[int] = mapped_column(Integer, index=True)
    timestamp: Mapped[datetime] = mapped_column(DateTime, index=True)

    # AI explanation stored as JSON
    explanation: Mapped[Optional[dict]] = mapped_column(JSON)

    __table_args__ = (
        Index("ix_whale_tx_wallet_time", "wallet", "timestamp"),
        Index("ix_whale_tx_value", "usd_value"),
    )

    def __repr__(self) -> str:
        return f"<WhaleTransaction(hash={self.tx_hash[:10]}..., value=${self.usd_value:,.0f})>"
