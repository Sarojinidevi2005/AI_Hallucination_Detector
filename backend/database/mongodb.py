"""
MongoDB Atlas connection manager using Motor (async driver).
"""
import logging
from motor.motor_asyncio import AsyncIOMotorClient, AsyncIOMotorDatabase

from config import settings

logger = logging.getLogger("uvicorn.error")


class MongoDB:
    client: AsyncIOMotorClient = None
    db: AsyncIOMotorDatabase = None


mongodb = MongoDB()


async def connect_to_mongo():
    """Initialize MongoDB connection and ensure indexes exist."""
    logger.info("Connecting to MongoDB Atlas...")
    mongodb.client = AsyncIOMotorClient(settings.MONGODB_URI)
    mongodb.db = mongodb.client[settings.MONGODB_DB_NAME]

    # Ensure indexes
    await mongodb.db.users.create_index("email", unique=True)
    await mongodb.db.history.create_index("user_id")
    await mongodb.db.history.create_index("created_at")

    logger.info("MongoDB connection established.")


async def close_mongo_connection():
    logger.info("Closing MongoDB connection...")
    if mongodb.client:
        mongodb.client.close()


def get_database() -> AsyncIOMotorDatabase:
    return mongodb.db
