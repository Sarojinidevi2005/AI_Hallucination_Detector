from typing import List, Optional
from pydantic import BaseModel


class HistoryListItem(BaseModel):
    id: str
    question: str
    ai_answer: str
    trust_score: float
    confidence_score: float
    verified_count: int
    partially_verified_count: int
    hallucinated_count: int
    unverifiable_count: int
    created_at: str


class HistoryListResponse(BaseModel):
    total: int
    items: List[HistoryListItem]


class AnalyticsResponse(BaseModel):
    total_questions: int
    verified_percentage: float
    hallucinated_percentage: float
    partially_verified_percentage: float
    average_confidence: float
    average_trust_score: float
    daily_usage: List[dict]  # [{date, count}]


class ProfileUpdateRequest(BaseModel):
    name: Optional[str] = None
    dark_mode: Optional[bool] = None
    language: Optional[str] = None
    notifications_enabled: Optional[bool] = None


class PasswordChangeRequest(BaseModel):
    current_password: str
    new_password: str


class ProfileResponse(BaseModel):
    id: str
    name: str
    email: str
    plan: str
    created_at: str
    settings: dict
