from datetime import datetime
from bson import ObjectId
import bcrypt
from config.database import get_collection


class UserModel:
    COLLECTION = "users"

    @classmethod
    def _col(cls):
        return get_collection(cls.COLLECTION)

    @classmethod
    def create(cls, name: str, email: str, password: str, role: str = "user") -> dict:
        hashed = bcrypt.hashpw(password.encode(), bcrypt.gensalt()).decode()
        doc = {
            "name": name,
            "email": email.lower().strip(),
            "password": hashed,
            "role": role,
            "created_at": datetime.utcnow(),
            "last_analysis": None,
        }
        result = cls._col().insert_one(doc)
        doc["_id"] = str(result.inserted_id)
        return doc

    @classmethod
    def find_by_email(cls, email: str) -> dict | None:
        return cls._col().find_one({"email": email.lower().strip()})

    @classmethod
    def find_by_id(cls, user_id: str) -> dict | None:
        try:
            return cls._col().find_one({"_id": ObjectId(user_id)})
        except Exception:
            return None

    @classmethod
    def verify_password(cls, plain: str, hashed: str) -> bool:
        return bcrypt.checkpw(plain.encode(), hashed.encode())

    @classmethod
    def update_last_analysis(cls, user_id: str, data: dict):
        cls._col().update_one(
            {"_id": ObjectId(user_id)},
            {"$set": {"last_analysis": data, "updated_at": datetime.utcnow()}},
        )

    @classmethod
    def all_users(cls) -> list:
        docs = list(cls._col().find({}, {"password": 0}))
        for d in docs:
            d["_id"] = str(d["_id"])
        return docs

    @staticmethod
    def serialize(doc: dict) -> dict:
        if doc:
            doc["_id"] = str(doc["_id"])
            doc.pop("password", None)
        return doc
