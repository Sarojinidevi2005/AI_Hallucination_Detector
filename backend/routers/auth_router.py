"""
Authentication endpoints: register, login, logout.
"""
from datetime import timedelta

from bson import ObjectId
from fastapi import APIRouter, HTTPException, status, Depends

from config import settings
from database.mongodb import get_database
from schemas.auth_schema import RegisterRequest, LoginRequest, TokenResponse
from services.security import hash_password, verify_password, create_access_token
from services.deps import get_current_user

router = APIRouter(tags=["Authentication"])


def _serialize_user(user: dict) -> dict:
    return {
        "id": str(user["_id"]),
        "name": user["name"],
        "email": user["email"],
        "plan": user.get("plan", "free"),
        "settings": user.get(
            "settings", {"dark_mode": True, "language": "en", "notifications_enabled": True}
        ),
    }


@router.post("/register", response_model=TokenResponse, status_code=status.HTTP_201_CREATED)
async def register(payload: RegisterRequest):
    db = get_database()

    existing = await db.users.find_one({"email": payload.email.lower()})
    if existing:
        raise HTTPException(status_code=400, detail="An account with this email already exists.")

    user_doc = {
        "name": payload.name.strip(),
        "email": payload.email.lower(),
        "hashed_password": hash_password(payload.password),
        "plan": "free",
        "settings": {"dark_mode": True, "language": "en", "notifications_enabled": True},
    }
    result = await db.users.insert_one(user_doc)
    user_doc["_id"] = result.inserted_id

    token = create_access_token(
        {"sub": str(result.inserted_id)},
        expires_delta=timedelta(minutes=settings.JWT_ACCESS_TOKEN_EXPIRE_MINUTES),
    )

    return TokenResponse(access_token=token, user=_serialize_user(user_doc))


@router.post("/login", response_model=TokenResponse)
async def login(payload: LoginRequest):
    db = get_database()
    user = await db.users.find_one({"email": payload.email.lower()})

    if not user or not verify_password(payload.password, user["hashed_password"]):
        raise HTTPException(status_code=401, detail="Invalid email or password.")

    token = create_access_token(
        {"sub": str(user["_id"])},
        expires_delta=timedelta(minutes=settings.JWT_ACCESS_TOKEN_EXPIRE_MINUTES),
    )

    return TokenResponse(access_token=token, user=_serialize_user(user))


@router.post("/logout")
async def logout(current_user: dict = Depends(get_current_user)):
    # JWT is stateless; logout is handled client-side by discarding the token.
    # Endpoint provided for completeness / future token blacklisting.
    return {"message": "Logged out successfully."}
