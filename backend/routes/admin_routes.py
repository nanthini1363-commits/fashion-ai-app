from flask import Blueprint, jsonify, request
from middleware.auth_middleware import admin_required
from models.user_model import UserModel
from models.result_model import ResultModel

admin_bp = Blueprint("admin", __name__, url_prefix="/admin")


@admin_bp.get("/users")
@admin_required
def get_users():
    users = UserModel.all_users()
    return jsonify({"users": users, "total": len(users)}), 200


@admin_bp.get("/results")
@admin_required
def get_results():
    results = ResultModel.get_all_results()
    return jsonify(results), 200


@admin_bp.get("/stats")
@admin_required
def get_stats():
    all_results = ResultModel.get_all_results()
    users = UserModel.all_users()
    return jsonify({
        "total_users": len(users),
        "total_skin_tone_analyses": len(all_results["skin_tone"]),
        "total_body_type_analyses": len(all_results["body_type"]),
        "total_styling_analyses": len(all_results["styling"]),
    }), 200
