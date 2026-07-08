"""
Orchestrates the full hallucination-detection pipeline:

1. Gemini generates an answer to the user's question.
2. Gemini extracts atomic factual claims from that answer.
3. For each claim, trusted sources are queried concurrently for evidence.
4. Gemini judges each claim against the gathered evidence.
5. Aggregate scores (trust score, confidence score) are computed.
"""
import asyncio
import logging
from typing import Dict, Any, List

from services import gemini_service, fact_check_service

logger = logging.getLogger("uvicorn.error")

STATUS_WEIGHT = {
    "verified": 1.0,
    "partially_verified": 0.5,
    "hallucinated": 0.0,
    "unverifiable": 0.25,
}


async def _process_claim(claim: str) -> Dict[str, Any]:
    evidence = await fact_check_service.gather_evidence(claim)
    judgement = await gemini_service.judge_claim(claim, evidence)

    sources = [
        {"title": e["title"], "url": e["url"], "source_type": e["source_type"]}
        for e in evidence
        if e.get("url")
    ][:5]

    return {
        "claim": claim,
        "status": judgement["status"],
        "confidence": judgement["confidence"],
        "explanation": judgement["explanation"],
        "sources": sources,
    }


async def run_verification(question: str) -> Dict[str, Any]:
    ai_answer = await gemini_service.generate_answer(question)
    claim_texts = await gemini_service.extract_claims(question, ai_answer)

    if not claim_texts:
        claim_texts = [ai_answer]

    # Process claims concurrently for speed
    claim_results: List[Dict[str, Any]] = await asyncio.gather(
        *[_process_claim(c) for c in claim_texts]
    )

    verified_count = sum(1 for c in claim_results if c["status"] == "verified")
    partially_verified_count = sum(1 for c in claim_results if c["status"] == "partially_verified")
    hallucinated_count = sum(1 for c in claim_results if c["status"] == "hallucinated")
    unverifiable_count = sum(1 for c in claim_results if c["status"] == "unverifiable")

    total = len(claim_results) or 1

    trust_score = round(
        sum(STATUS_WEIGHT[c["status"]] for c in claim_results) / total * 100, 1
    )
    confidence_score = round(
        sum(c["confidence"] for c in claim_results) / total, 1
    )

    return {
        "ai_answer": ai_answer,
        "claims": claim_results,
        "verified_count": verified_count,
        "partially_verified_count": partially_verified_count,
        "hallucinated_count": hallucinated_count,
        "unverifiable_count": unverifiable_count,
        "trust_score": trust_score,
        "confidence_score": confidence_score,
    }
