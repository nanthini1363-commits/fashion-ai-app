from pymongo import MongoClient
from dotenv import load_dotenv
import os

load_dotenv()

_client = None
_db = None


def get_db():
    global _client, _db
    if _db is None:
        _client = MongoClient(os.getenv("MONGO_URL"))
        _db = _client[os.getenv("MONGO_DB_NAME", "fashion_ai")]
    return _db


def get_collection(name: str):
    return get_db()[name]
