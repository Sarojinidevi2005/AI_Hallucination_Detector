"""
Groq LLM integration.

Responsibilities:
1. Generate an AI answer to the user's question.
2. Extract discrete, independently-checkable factual claims.
3. Judge each claim using evidence.
"""

import json
import logging
import re
from typing import List, Dict, Any

from groq import Groq

from config import settings

logger = logging.getLogger("uvicorn.error")

client = Groq(api_key=settings.GROQ_API_KEY)


def _extract_json(text: str) -> Any:
    """Extract JSON even if wrapped in markdown."""
    cleaned = text.strip()
    cleaned = re.sub(
        r"^```json\s*|^```\s*|```$",
        "",
        cleaned,
        flags=re.MULTILINE,
    ).strip()

    try:
        return json.loads(cleaned)
    except json.JSONDecodeError:
        match = re.search(r"(\{.*\}|\[.*\])", cleaned, flags=re.DOTALL)
        if match:
            return json.loads(match.group(1))
        raise


async def generate_answer(question: str) -> str:
    prompt = (
        "You are a knowledgeable assistant. "
        "Answer the following question clearly, factually, "
        "and concisely in 3-6 sentences.\n\n"
        f"Question: {question}"
    )

    response = client.chat.completions.create(
        model=settings.GROQ_MODEL,
        messages=[
            {
                "role": "user",
                "content": prompt,
            }
        ],
    )

    return response.choices[0].message.content.strip()


async def extract_claims(question: str, answer: str) -> List[str]:
    prompt = (
        "Extract every distinct factual claim from the AI answer below.\n"
        "Return ONLY a JSON array of strings.\n\n"
        f"Question: {question}\n\n"
        f"AI Answer: {answer}"
    )

    response = client.chat.completions.create(
        model=settings.GROQ_MODEL,
        messages=[
            {
                "role": "user",
                "content": prompt,
            }
        ],
    )

    try:
        claims = _extract_json(
            response.choices[0].message.content
        )

        if isinstance(claims, list):
            return [
                str(c).strip()
                for c in claims
                if str(c).strip()
            ]

    except Exception as exc:
        logger.warning(f"Failed to parse claims JSON: {exc}")

    sentences = re.split(r"(?<=[.!?])\s+", answer.strip())
    return [s for s in sentences if len(s) > 15]


async def judge_claim(
    claim: str,
    evidence: List[Dict[str, str]],
) -> Dict[str, Any]:

    evidence_text = "\n".join(
        [
            f"- ({e.get('source_type')}) "
            f"{e.get('title')}: "
            f"{e.get('snippet','')}"
            for e in evidence
        ]
    ) or "No evidence found."

    prompt = (
        "You are a fact-checking engine.\n\n"
        "Return ONLY JSON:\n"
        "{"
        "\"status\":\"verified|partially_verified|hallucinated|unverifiable\","
        "\"confidence\":95,"
        "\"explanation\":\"short explanation\""
        "}\n\n"
        f"CLAIM:\n{claim}\n\n"
        f"EVIDENCE:\n{evidence_text}"
    )

    response = client.chat.completions.create(
        model=settings.GROQ_MODEL,
        messages=[
            {
                "role": "user",
                "content": prompt,
            }
        ],
    )

    try:
        result = _extract_json(
            response.choices[0].message.content
        )

        status = result.get("status", "unverifiable")
        confidence = float(result.get("confidence", 50))
        explanation = result.get(
            "explanation",
            "No explanation provided.",
        )

        if status not in (
            "verified",
            "partially_verified",
            "hallucinated",
            "unverifiable",
        ):
            status = "unverifiable"

        confidence = max(0, min(100, confidence))

        return {
            "status": status,
            "confidence": confidence,
            "explanation": explanation,
        }

    except Exception as exc:
        logger.warning(f"JSON parse failed: {exc}")

        return {
            "status": "unverifiable",
            "confidence": 40,
            "explanation": "Automatic judgement failed.",
        }