"""
Central application configuration.
Loads values from environment variables / .env file using pydantic-settings.
"""
from functools import lru_cache
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    # MongoDB
    MONGODB_URI: str = "mongodb://localhost:27017"
    MONGODB_DB_NAME: str = "hallucination_detector"

    # JWT
    JWT_SECRET_KEY: str = "insecure_dev_secret_change_me"
    JWT_ALGORITHM: str = "HS256"
    JWT_ACCESS_TOKEN_EXPIRE_MINUTES: int = 1440

    # Generative AI (Gemini / Groq)
    GROQ_API_KEY: str = ""
    GROQ_MODEL: str = "llama-3.3-70b-versatile"

    # Fact verification
    NEWS_API_KEY: str = ""
    WIKIPEDIA_API_URL: str = "https://en.wikipedia.org/w/api.php"
    WIKIDATA_API_URL: str = "https://www.wikidata.org/w/api.php"
    CROSSREF_API_URL: str = "https://api.crossref.org/works"
    NEWS_API_URL: str = "https://newsapi.org/v2/everything"
    DUCKDUCKGO_API_URL: str = "https://api.duckduckgo.com/"

    # App
    FRONTEND_ORIGIN: str = "http://localhost:5173"
    ENVIRONMENT: str = "development"

    model_config = SettingsConfigDict(env_file=".env", env_file_encoding="utf-8", extra="ignore")


@lru_cache()
def get_settings() -> Settings:
    return Settings()


settings = get_settings()
