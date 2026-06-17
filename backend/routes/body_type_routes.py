from flask import Blueprint, request, jsonify
from flask_jwt_extended import get_jwt_identity
from middleware.auth_middleware import jwt_required_custom
from services.body_type_service import analyze_body_type
from models.result_model import ResultModel
from models.user_model import UserModel
from config.cloudinary_config import upload_image
import io

body_bp = Blueprint("body", __name__, url_prefix="/body-type")


@body_bp.post("/analyze")
@jwt_required_custom
def analyze():
    user_id = get_jwt_identity()
    gender = request.form.get("gender", "female").strip().lower()
    image_file = request.files.get("image")

    if not image_file:
        return jsonify({"error": "Image file is required"}), 400

    image_bytes = image_file.read()

    try:
        result = analyze_body_type(image_bytes, gender)
    except ValueError as e:
        return jsonify({"error": str(e)}), 422
    except Exception as e:
        return jsonify({"error": "Analysis failed", "detail": str(e)}), 500

    image_url = None
    try:
        image_url = upload_image(io.BytesIO(image_bytes), folder="fashion_ai/body_type")
    except Exception:
        pass

    saved = ResultModel.save_body_type(
        user_id=user_id,
        gender=gender,
        body_type=result["body_type"],
        recommendations=result["recommended_outfits"],
        image_url=image_url,
    )
    UserModel.update_last_analysis(user_id, {"body_type": result["body_type"], "gender": gender})

    return jsonify({**result, "id": saved["_id"], "image_url": image_url}), 200


@body_bp.get("/history")
@jwt_required_custom
def history():
    user_id = get_jwt_identity()
    docs = ResultModel.get_body_type_by_user(user_id)
    return jsonify({"results": docs}), 200
