"""
History domain model — represents a single fact-verification session
stored in MongoDB for a given user.
"""
from datetime import datetime, timezone
from typing import List, Optional
from pydantic import BaseModel, Field


class ClaimVerification(BaseModel):
    claim: str
    status: str  # "verified" | "partially_verified" | "hallucinated" | "unverifiable"
    confidence: float  # 0-100
    explanation: str
    sources: List[dict] = Field(default_factory=list)  # [{title, url, source_type}]


class HistoryModel(BaseModel):
    id: Optional[str] = Field(default=None, alias="_id")
    user_id: str
    question: str
    ai_answer: str
    claims: List[ClaimVerification] = Field(default_factory=list)
    verified_count: int = 0
    partially_verified_count: int = 0
    hallucinated_count: int = 0
    unverifiable_count: int = 0
    trust_score: float = 0.0
    confidence_score: float = 0.0
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

    class Config:
        populate_by_name = True
        arbitrary_types_allowed = True
