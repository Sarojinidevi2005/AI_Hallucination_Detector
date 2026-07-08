"""
Fact verification service.

Queries multiple trusted external sources concurrently for a given claim and
returns normalized evidence snippets + source links that can be handed to
Gemini for judgement, and displayed to the user.
"""
import asyncio
import logging
from typing import List, Dict, Any

import httpx
from duckduckgo_search import DDGS

from config import settings

logger = logging.getLogger("uvicorn.error")

TIMEOUT = httpx.Timeout(8.0, connect=5.0)


async def search_wikipedia(query: str) -> List[Dict[str, Any]]:
    results = []
    try:
        async with httpx.AsyncClient(timeout=TIMEOUT) as client:
            params = {
                "action": "query",
                "list": "search",
                "srsearch": query,
                "format": "json",
                "srlimit": 3,
            }
            resp = await client.get(settings.WIKIPEDIA_API_URL, params=params)
            resp.raise_for_status()
            data = resp.json()
            for item in data.get("query", {}).get("search", []):
                title = item.get("title", "")
                snippet = (
                    item.get("snippet", "")
                    .replace('<span class="searchmatch">', "")
                    .replace("</span>", "")
                )
                url = f"https://en.wikipedia.org/wiki/{title.replace(' ', '_')}"
                results.append(
                    {
                        "title": title,
                        "url": url,
                        "snippet": snippet,
                        "source_type": "wikipedia",
                    }
                )
    except Exception as exc:
        logger.warning(f"Wikipedia search failed: {exc}")
    return results


async def search_wikidata(query: str) -> List[Dict[str, Any]]:
    results = []
    try:
        async with httpx.AsyncClient(timeout=TIMEOUT) as client:
            params = {
                "action": "wbsearchentities",
                "search": query,
                "language": "en",
                "format": "json",
                "limit": 3,
            }
            resp = await client.get(settings.WIKIDATA_API_URL, params=params)
            resp.raise_for_status()
            data = resp.json()
            for item in data.get("search", []):
                results.append(
                    {
                        "title": item.get("label", ""),
                        "url": item.get("concepturi", ""),
                        "snippet": item.get("description", ""),
                        "source_type": "wikidata",
                    }
                )
    except Exception as exc:
        logger.warning(f"Wikidata search failed: {exc}")
    return results


async def search_crossref(query: str) -> List[Dict[str, Any]]:
    results = []
    try:
        async with httpx.AsyncClient(timeout=TIMEOUT) as client:
            params = {"query": query, "rows": 2}
            resp = await client.get(settings.CROSSREF_API_URL, params=params)
            resp.raise_for_status()
            data = resp.json()
            for item in data.get("message", {}).get("items", []):
                title_list = item.get("title", [])
                title = title_list[0] if title_list else "Untitled work"
                results.append(
                    {
                        "title": title,
                        "url": item.get("URL", ""),
                        "snippet": item.get("abstract", "") or "Academic reference found via Crossref.",
                        "source_type": "crossref",
                    }
                )
    except Exception as exc:
        logger.warning(f"Crossref search failed: {exc}")
    return results


async def search_news(query: str) -> List[Dict[str, Any]]:
    results = []
    if not settings.NEWS_API_KEY:
        return results
    try:
        async with httpx.AsyncClient(timeout=TIMEOUT) as client:
            params = {
                "q": query,
                "apiKey": settings.NEWS_API_KEY,
                "pageSize": 3,
                "sortBy": "relevancy",
                "language": "en",
            }
            resp = await client.get(settings.NEWS_API_URL, params=params)
            resp.raise_for_status()
            data = resp.json()
            for item in data.get("articles", []):
                results.append(
                    {
                        "title": item.get("title", ""),
                        "url": item.get("url", ""),
                        "snippet": item.get("description", "") or "",
                        "source_type": "news",
                    }
                )
    except Exception as exc:
        logger.warning(f"News API search failed: {exc}")
    return results


async def search_duckduckgo(query: str) -> List[Dict[str, Any]]:
    results = []
    try:
        loop = asyncio.get_event_loop()

        def _run_search():
            with DDGS() as ddgs:
                return list(ddgs.text(query, max_results=3))

        raw_results = await loop.run_in_executor(None, _run_search)
        for item in raw_results:
            results.append(
                {
                    "title": item.get("title", ""),
                    "url": item.get("href", ""),
                    "snippet": item.get("body", ""),
                    "source_type": "duckduckgo",
                }
            )
    except Exception as exc:
        logger.warning(f"DuckDuckGo search failed: {exc}")
    return results


async def gather_evidence(claim: str) -> List[Dict[str, Any]]:
    """
    Query all trusted sources concurrently for a given claim and merge
    the results into a single evidence list.
    """
    tasks = [
        search_wikipedia(claim),
        search_wikidata(claim),
        search_crossref(claim),
        search_news(claim),
        search_duckduckgo(claim),
    ]
    results_lists = await asyncio.gather(*tasks, return_exceptions=False)

    evidence: List[Dict[str, Any]] = []
    for result_list in results_lists:
        evidence.extend(result_list)
    return evidence
