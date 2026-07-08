"""
Fact verification endpoint.
"""
from datetime import datetime, timezone

from fastapi import APIRouter, Depends, HTTPException

from database.mongodb import get_database
from schemas.verify_schema import VerifyRequest, VerifyResponse
from services.deps import get_current_user
from services.verification_service import run_verification

router = APIRouter(tags=["Verification"])


@router.post("/verify", response_model=VerifyResponse)
async def verify_question(payload: VerifyRequest, current_user: dict = Depends(get_current_user)):
    try:
        result = await run_verification(payload.question)
    except Exception as exc:
        raise HTTPException(status_code=502, detail=f"Verification pipeline failed: {exc}")

    db = get_database()
    now = datetime.now(timezone.utc)

    history_doc = {
        "user_id": current_user["id"],
        "question": payload.question,
        "ai_answer": result["ai_answer"],
        "claims": result["claims"],
        "verified_count": result["verified_count"],
        "partially_verified_count": result["partially_verified_count"],
        "hallucinated_count": result["hallucinated_count"],
        "unverifiable_count": result["unverifiable_count"],
        "trust_score": result["trust_score"],
        "confidence_score": result["confidence_score"],
        "created_at": now,
    }

    insert_result = await db.history.insert_one(history_doc)

    return VerifyResponse(
        id=str(insert_result.inserted_id),
        question=payload.question,
        ai_answer=result["ai_answer"],
        claims=result["claims"],
        verified_count=result["verified_count"],
        partially_verified_count=result["partially_verified_count"],
        hallucinated_count=result["hallucinated_count"],
        unverifiable_count=result["unverifiable_count"],
        trust_score=result["trust_score"],
        confidence_score=result["confidence_score"],
        created_at=now.isoformat(),
    )
