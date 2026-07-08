"""
Profile / settings / account management endpoints.
"""
from bson import ObjectId
from fastapi import APIRouter, Depends, HTTPException

from database.mongodb import get_database
from schemas.history_schema import ProfileResponse, ProfileUpdateRequest, PasswordChangeRequest
from services.deps import get_current_user
from services.security import verify_password, hash_password

router = APIRouter(tags=["Profile"])


def _serialize_profile(user: dict) -> dict:
    return {
        "id": str(user["_id"]),
        "name": user["name"],
        "email": user["email"],
        "plan": user.get("plan", "free"),
        "created_at": user["created_at"].isoformat() if user.get("created_at") else "",
        "settings": user.get(
            "settings", {"dark_mode": True, "language": "en", "notifications_enabled": True}
        ),
    }


@router.get("/profile", response_model=ProfileResponse)
async def get_profile(current_user: dict = Depends(get_current_user)):
    return ProfileResponse(**_serialize_profile(current_user))


@router.put("/profile", response_model=ProfileResponse)
async def update_profile(
    payload: ProfileUpdateRequest, current_user: dict = Depends(get_current_user)
):
    db = get_database()
    update_fields = {}

    if payload.name is not None and payload.name.strip():
        update_fields["name"] = payload.name.strip()

    settings_update = {}
    if payload.dark_mode is not None:
        settings_update["settings.dark_mode"] = payload.dark_mode
    if payload.language is not None:
        settings_update["settings.language"] = payload.language
    if payload.notifications_enabled is not None:
        settings_update["settings.notifications_enabled"] = payload.notifications_enabled

    update_fields.update(settings_update)

    if update_fields:
        await db.users.update_one({"_id": ObjectId(current_user["id"])}, {"$set": update_fields})

    updated_user = await db.users.find_one({"_id": ObjectId(current_user["id"])})
    return ProfileResponse(**_serialize_profile(updated_user))


@router.put("/profile/password")
async def change_password(
    payload: PasswordChangeRequest, current_user: dict = Depends(get_current_user)
):
    db = get_database()

    if not verify_password(payload.current_password, current_user["hashed_password"]):
        raise HTTPException(status_code=400, detail="Current password is incorrect.")

    new_hashed = hash_password(payload.new_password)
    await db.users.update_one(
        {"_id": ObjectId(current_user["id"])}, {"$set": {"hashed_password": new_hashed}}
    )
    return {"message": "Password updated successfully."}


@router.delete("/profile")
async def delete_account(current_user: dict = Depends(get_current_user)):
    db = get_database()
    await db.users.delete_one({"_id": ObjectId(current_user["id"])})
    await db.history.delete_many({"user_id": current_user["id"]})
    return {"message": "Account and all associated data deleted."}
