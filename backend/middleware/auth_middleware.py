from functools import wraps
from flask import jsonify
from flask_jwt_extended import verify_jwt_in_request, get_jwt_identity, get_jwt
from models.user_model import UserModel


def jwt_required_custom(fn):
    @wraps(fn)
    def wrapper(*args, **kwargs):
        try:
            verify_jwt_in_request()
        except Exception as e:
            return jsonify({"error": "Unauthorized", "message": str(e)}), 401
        return fn(*args, **kwargs)
    return wrapper


def admin_required(fn):
    @wraps(fn)
    def wrapper(*args, **kwargs):
        try:
            verify_jwt_in_request()
            claims = get_jwt()
            if claims.get("role") != "admin":
                return jsonify({"error": "Forbidden", "message": "Admin access required"}), 403
        except Exception as e:
            return jsonify({"error": "Unauthorized", "message": str(e)}), 401
        return fn(*args, **kwargs)
    return wrapper


def get_current_user():
    user_id = get_jwt_identity()
    return UserModel.find_by_id(user_id)
