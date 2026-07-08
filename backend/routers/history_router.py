"""
Chat / verification history endpoints: list, search, delete, export.
"""
import json

from bson import ObjectId
from bson.errors import InvalidId
from fastapi import APIRouter, Depends, HTTPException, Query
from fastapi.responses import StreamingResponse
import io

from database.mongodb import get_database
from schemas.history_schema import HistoryListResponse, HistoryListItem
from services.deps import get_current_user
from services.pdf_service import build_pdf_report

router = APIRouter(tags=["History"])


def _serialize_history(doc: dict) -> dict:
    return {
        "id": str(doc["_id"]),
        "question": doc["question"],
        "ai_answer": doc["ai_answer"],
        "trust_score": doc.get("trust_score", 0),
        "confidence_score": doc.get("confidence_score", 0),
        "verified_count": doc.get("verified_count", 0),
        "partially_verified_count": doc.get("partially_verified_count", 0),
        "hallucinated_count": doc.get("hallucinated_count", 0),
        "unverifiable_count": doc.get("unverifiable_count", 0),
        "created_at": doc["created_at"].isoformat(),
    }


@router.get("/history", response_model=HistoryListResponse)
async def get_history(
    search: str = Query(default=""),
    limit: int = Query(default=50, ge=1, le=200),
    skip: int = Query(default=0, ge=0),
    current_user: dict = Depends(get_current_user),
):
    db = get_database()
    query = {"user_id": current_user["id"]}
    if search:
        query["question"] = {"$regex": search, "$options": "i"}

    total = await db.history.count_documents(query)
    cursor = db.history.find(query).sort("created_at", -1).skip(skip).limit(limit)
    docs = await cursor.to_list(length=limit)

    items = [HistoryListItem(**_serialize_history(doc)) for doc in docs]
    return HistoryListResponse(total=total, items=items)


@router.delete("/history/{item_id}")
async def delete_history_item(item_id: str, current_user: dict = Depends(get_current_user)):
    db = get_database()
    try:
        obj_id = ObjectId(item_id)
    except InvalidId:
        raise HTTPException(status_code=400, detail="Invalid history id.")

    result = await db.history.delete_one({"_id": obj_id, "user_id": current_user["id"]})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="History item not found.")

    return {"message": "History item deleted."}


@router.get("/history/{item_id}/export/json")
async def export_history_json(item_id: str, current_user: dict = Depends(get_current_user)):
    db = get_database()
    try:
        obj_id = ObjectId(item_id)
    except InvalidId:
        raise HTTPException(status_code=400, detail="Invalid history id.")

    doc = await db.history.find_one({"_id": obj_id, "user_id": current_user["id"]})
    if not doc:
        raise HTTPException(status_code=404, detail="History item not found.")

    doc["_id"] = str(doc["_id"])
    doc["created_at"] = doc["created_at"].isoformat()

    json_bytes = json.dumps(doc, indent=2, default=str).encode("utf-8")
    return StreamingResponse(
        io.BytesIO(json_bytes),
        media_type="application/json",
        headers={"Content-Disposition": f"attachment; filename=verification_{item_id}.json"},
    )


@router.get("/history/{item_id}/export/pdf")
async def export_history_pdf(item_id: str, current_user: dict = Depends(get_current_user)):
    db = get_database()
    try:
        obj_id = ObjectId(item_id)
    except InvalidId:
        raise HTTPException(status_code=400, detail="Invalid history id.")

    doc = await db.history.find_one({"_id": obj_id, "user_id": current_user["id"]})
    if not doc:
        raise HTTPException(status_code=404, detail="History item not found.")

    pdf_bytes = build_pdf_report(doc)
    return StreamingResponse(
        io.BytesIO(pdf_bytes),
        media_type="application/pdf",
        headers={"Content-Disposition": f"attachment; filename=verification_{item_id}.pdf"},
    )
