from typing import List, Optional
from pydantic import BaseModel, Field


class VerifyRequest(BaseModel):
    question: str = Field(..., min_length=3, max_length=2000)


class SourceLink(BaseModel):
    title: str
    url: str
    source_type: str  # wikipedia | wikidata | crossref | news | duckduckgo


class ClaimResult(BaseModel):
    claim: str
    status: str
    confidence: float
    explanation: str
    sources: List[SourceLink] = Field(default_factory=list)


class VerifyResponse(BaseModel):
    id: str
    question: str
    ai_answer: str
    claims: List[ClaimResult]
    verified_count: int
    partially_verified_count: int
    hallucinated_count: int
    unverifiable_count: int
    trust_score: float
    confidence_score: float
    created_at: str
