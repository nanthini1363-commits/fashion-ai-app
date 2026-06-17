from datetime import datetime
from bson import ObjectId
from config.database import get_collection


class ResultModel:
    @staticmethod
    def _col(name):
        return get_collection(name)

    # ── Skin Tone ──────────────────────────────────────────────
    @classmethod
    def save_skin_tone(cls, user_id: str, gender: str, skin_tone: str, colors: list, image_url: str = None):
        doc = {
            "user_id": user_id,
            "gender": gender,
            "skin_tone": skin_tone,
            "recommended_colors": colors,
            "image_url": image_url,
            "created_at": datetime.utcnow(),
        }
        r = cls._col("skin_tone_results").insert_one(doc)
        doc["_id"] = str(r.inserted_id)
        return doc

    @classmethod
    def get_skin_tone_by_user(cls, user_id: str) -> list:
        docs = list(
            cls._col("skin_tone_results")
            .find({"user_id": user_id})
            .sort("created_at", -1)
        )
        for d in docs:
            d["_id"] = str(d["_id"])
        return docs

    # ── Body Type ──────────────────────────────────────────────
    @classmethod
    def save_body_type(cls, user_id: str, gender: str, body_type: str, recommendations: list, image_url: str = None):
        doc = {
            "user_id": user_id,
            "gender": gender,
            "body_type": body_type,
            "recommendations": recommendations,
            "image_url": image_url,
            "created_at": datetime.utcnow(),
        }
        r = cls._col("body_type_results").insert_one(doc)
        doc["_id"] = str(r.inserted_id)
        return doc

    @classmethod
    def get_body_type_by_user(cls, user_id: str) -> list:
        docs = list(
            cls._col("body_type_results")
            .find({"user_id": user_id})
            .sort("created_at", -1)
        )
        for d in docs:
            d["_id"] = str(d["_id"])
        return docs

    # ── Styling ────────────────────────────────────────────────
    @classmethod
    def save_styling(cls, user_id: str, payload: dict):
        payload["user_id"] = user_id
        payload["created_at"] = datetime.utcnow()
        r = cls._col("styling_results").insert_one(payload)
        payload["_id"] = str(r.inserted_id)
        return payload

    @classmethod
    def get_styling_by_user(cls, user_id: str) -> list:
        docs = list(
            cls._col("styling_results")
            .find({"user_id": user_id})
            .sort("created_at", -1)
        )
        for d in docs:
            d["_id"] = str(d["_id"])
        return docs

    # ── Latest combined analysis ───────────────────────────────
    @classmethod
    def get_latest_analysis(cls, user_id: str) -> dict:
        skin = cls._col("skin_tone_results").find_one(
            {"user_id": user_id}, sort=[("created_at", -1)]
        )
        body = cls._col("body_type_results").find_one(
            {"user_id": user_id}, sort=[("created_at", -1)]
        )
        return {
            "skin_tone": skin["skin_tone"] if skin else None,
            "gender": skin["gender"] if skin else None,
            "body_type": body["body_type"] if body else None,
        }

    # ── Admin ─────────────────────────────────────────────────
    @classmethod
    def get_all_results(cls) -> dict:
        def fetch(col):
            docs = list(cls._col(col).find().sort("created_at", -1).limit(100))
            for d in docs:
                d["_id"] = str(d["_id"])
            return docs

        return {
            "skin_tone": fetch("skin_tone_results"),
            "body_type": fetch("body_type_results"),
            "styling": fetch("styling_results"),
        }
