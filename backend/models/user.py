"""
User domain model — represents how a user is stored in MongoDB.
"""
from datetime import datetime, timezone
from typing import Optional
from pydantic import BaseModel, EmailStr, Field


class UserSettings(BaseModel):
    dark_mode: bool = True
    language: str = "en"
    notifications_enabled: bool = True


class UserModel(BaseModel):
    id: Optional[str] = Field(default=None, alias="_id")
    name: str
    email: EmailStr
    hashed_password: str
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    updated_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    settings: UserSettings = Field(default_factory=UserSettings)
    plan: str = "free"

    class Config:
        populate_by_name = True
        arbitrary_types_allowed = True
