"""
AI Hallucination Detector — FastAPI application entry point.
"""
import os
from contextlib import asynccontextmanager

from dotenv import load_dotenv
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from config import settings
from database.mongodb import connect_to_mongo, close_mongo_connection
from routers import auth_router, verify_router, history_router, analytics_router, profile_router

load_dotenv()  # Load environment variables from .env file
print("API KEY:", os.getenv("GROQ_API_KEY"))
@asynccontextmanager
async def lifespan(app: FastAPI):
    await connect_to_mongo()
    yield
    await close_mongo_connection()


app = FastAPI(
    title="AI Hallucination Detector API",
    description="Backend API for verifying AI-generated answers against trusted sources.",
    version="1.0.0",
    lifespan=lifespan,
)

origins = [settings.FRONTEND_ORIGIN, "http://localhost:5173", "http://localhost:3000"]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth_router.router)
app.include_router(verify_router.router)
app.include_router(history_router.router)
app.include_router(analytics_router.router)
app.include_router(profile_router.router)


@app.get("/")
async def root():
    return {
        "name": "AI Hallucination Detector API",
        "status": "online",
        "version": "1.0.0",
    }


@app.get("/health")
async def health_check():
    return {"status": "healthy"}
