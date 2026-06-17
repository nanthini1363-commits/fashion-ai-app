from flask import Blueprint, request, jsonify
from flask_jwt_extended import get_jwt_identity
from middleware.auth_middleware import jwt_required_custom
from services.skin_tone_service import analyze_skin_tone
from models.result_model import ResultModel
from models.user_model import UserModel
from config.cloudinary_config import upload_image
import io

skin_bp = Blueprint("skin", __name__, url_prefix="/skin-tone")


@skin_bp.post("/analyze")
@jwt_required_custom
def analyze():
    user_id = get_jwt_identity()
    gender = request.form.get("gender", "female").strip().lower()
    image_file = request.files.get("image")

    if not image_file:
        return jsonify({"error": "Image file is required"}), 400

    image_bytes = image_file.read()

    try:
        result = analyze_skin_tone(image_bytes, gender)
    except ValueError as e:
        return jsonify({"error": str(e)}), 422
    except Exception as e:
        return jsonify({"error": "Analysis failed", "detail": str(e)}), 500

    # Upload image to Cloudinary
    image_url = None
    try:
        image_url = upload_image(io.BytesIO(image_bytes), folder="fashion_ai/skin_tone")
    except Exception:
        pass  # Non-fatal

    # Save to DB and update user's last analysis
    saved = ResultModel.save_skin_tone(
        user_id=user_id,
        gender=gender,
        skin_tone=result["skin_tone"],
        colors=result["recommended_colors"],
        image_url=image_url,
    )
    UserModel.update_last_analysis(user_id, {"skin_tone": result["skin_tone"], "gender": gender})

    return jsonify({**result, "id": saved["_id"], "image_url": image_url}), 200


@skin_bp.get("/history")
@jwt_required_custom
def history():
    user_id = get_jwt_identity()
    docs = ResultModel.get_skin_tone_by_user(user_id)
    return jsonify({"results": docs}), 200
