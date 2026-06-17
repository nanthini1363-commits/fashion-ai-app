from flask import Blueprint, request, jsonify
from flask_jwt_extended import get_jwt_identity
from middleware.auth_middleware import jwt_required_custom
from services.styling_service import get_style_recommendations, OCCASIONS
from services.skin_tone_service import analyze_skin_tone
from services.body_type_service import analyze_body_type
from models.result_model import ResultModel
from config.cloudinary_config import upload_image
import io

styling_bp = Blueprint("styling", __name__, url_prefix="/styling")


@styling_bp.post("/analyze")
@jwt_required_custom
def analyze():
    user_id = get_jwt_identity()
    gender = request.form.get("gender", "female").strip().lower()
    occasion = request.form.get("occasion", "Casual").strip()
    use_previous = request.form.get("use_previous", "false").lower() == "true"

    if use_previous:
        # Fetch latest skin tone + body type from DB
        latest = ResultModel.get_latest_analysis(user_id)
        skin_tone = latest.get("skin_tone")
        body_type = latest.get("body_type")
        if not skin_tone or not body_type:
            return jsonify({
                "error": "No previous analysis found. Please upload new images.",
                "requires_upload": True,
            }), 400
    else:
        face_file = request.files.get("face_image")
        body_file = request.files.get("body_image")
        if not face_file or not body_file:
            return jsonify({"error": "Both face and body images are required"}), 400

        face_bytes = face_file.read()
        body_bytes = body_file.read()

        try:
            skin_result = analyze_skin_tone(face_bytes, gender)
            skin_tone = skin_result["skin_tone"]
        except Exception as e:
            return jsonify({"error": f"Skin tone analysis failed: {str(e)}"}), 422

        try:
            body_result = analyze_body_type(body_bytes, gender)
            body_type = body_result["body_type"]
        except ValueError as e:
            return jsonify({"error": str(e)}), 422
        except Exception as e:
            return jsonify({"error": f"Body type analysis failed: {str(e)}"}), 422

        # Upload images
        for img_bytes, folder in [(face_bytes, "face"), (body_bytes, "body")]:
            try:
                upload_image(io.BytesIO(img_bytes), folder=f"fashion_ai/{folder}")
            except Exception:
                pass

    recs = get_style_recommendations(gender, body_type, skin_tone, occasion)
    saved = ResultModel.save_styling(user_id, {
        **recs,
        "gender": gender,
        "skin_tone": skin_tone,
        "body_type": body_type,
        "occasion": occasion,
    })

    return jsonify({**recs, "id": saved["_id"]}), 200


@styling_bp.get("/history")
@jwt_required_custom
def history():
    user_id = get_jwt_identity()
    docs = ResultModel.get_styling_by_user(user_id)
    return jsonify({"results": docs}), 200


@styling_bp.get("/occasions")
def occasions():
    return jsonify({"occasions": OCCASIONS}), 200
