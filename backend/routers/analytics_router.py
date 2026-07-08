"""
Analytics endpoint: aggregate statistics about a user's verification history.
"""
from datetime import datetime, timedelta, timezone

from fastapi import APIRouter, Depends

from database.mongodb import get_database
from schemas.history_schema import AnalyticsResponse
from services.deps import get_current_user

router = APIRouter(tags=["Analytics"])


@router.get("/analytics", response_model=AnalyticsResponse)
async def get_analytics(current_user: dict = Depends(get_current_user)):
    db = get_database()
    query = {"user_id": current_user["id"]}

    docs = await db.history.find(query).to_list(length=10000)
    total_questions = len(docs)

    if total_questions == 0:
        return AnalyticsResponse(
            total_questions=0,
            verified_percentage=0,
            hallucinated_percentage=0,
            partially_verified_percentage=0,
            average_confidence=0,
            average_trust_score=0,
            daily_usage=[],
        )

    total_verified = sum(d.get("verified_count", 0) for d in docs)
    total_partial = sum(d.get("partially_verified_count", 0) for d in docs)
    total_hallucinated = sum(d.get("hallucinated_count", 0) for d in docs)
    total_claims = total_verified + total_partial + total_hallucinated + sum(
        d.get("unverifiable_count", 0) for d in docs
    )
    total_claims = total_claims or 1

    avg_confidence = round(sum(d.get("confidence_score", 0) for d in docs) / total_questions, 1)
    avg_trust = round(sum(d.get("trust_score", 0) for d in docs) / total_questions, 1)

    # Daily usage for the last 14 days
    today = datetime.now(timezone.utc).date()
    daily_counts = {(today - timedelta(days=i)): 0 for i in range(13, -1, -1)}

    for d in docs:
        created = d["created_at"]
        if isinstance(created, datetime):
            day = created.date()
            if day in daily_counts:
                daily_counts[day] += 1

    daily_usage = [
        {"date": day.isoformat(), "count": count} for day, count in daily_counts.items()
    ]

    return AnalyticsResponse(
        total_questions=total_questions,
        verified_percentage=round(total_verified / total_claims * 100, 1),
        hallucinated_percentage=round(total_hallucinated / total_claims * 100, 1),
        partially_verified_percentage=round(total_partial / total_claims * 100, 1),
        average_confidence=avg_confidence,
        average_trust_score=avg_trust,
        daily_usage=daily_usage,
    )
