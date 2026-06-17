from flask import Blueprint, request, jsonify
from flask_jwt_extended import create_access_token, get_jwt_identity
from models.user_model import UserModel
from middleware.auth_middleware import jwt_required_custom, get_current_user

auth_bp = Blueprint("auth", __name__, url_prefix="/auth")


@auth_bp.post("/register")
def register():
    data = request.get_json()
    name = data.get("name", "").strip()
    email = data.get("email", "").strip()
    password = data.get("password", "")
    role = data.get("role", "user")

    if not name or not email or not password:
        return jsonify({"error": "Name, email and password are required"}), 400
    if len(password) < 6:
        return jsonify({"error": "Password must be at least 6 characters"}), 400
    if UserModel.find_by_email(email):
        return jsonify({"error": "Email already registered"}), 409

    user = UserModel.create(name, email, password, role)
    token = create_access_token(
        identity=str(user["_id"]),
        additional_claims={"role": user["role"]},
    )
    return jsonify({"token": token, "user": UserModel.serialize(user)}), 201


@auth_bp.post("/login")
def login():
    data = request.get_json()
    email = data.get("email", "").strip()
    password = data.get("password", "")

    user = UserModel.find_by_email(email)
    if not user or not UserModel.verify_password(password, user["password"]):
        return jsonify({"error": "Invalid email or password"}), 401

    token = create_access_token(
        identity=str(user["_id"]),
        additional_claims={"role": user["role"]},
    )
    return jsonify({"token": token, "user": UserModel.serialize(user)}), 200


@auth_bp.get("/me")
@jwt_required_custom
def me():
    user = get_current_user()
    if not user:
        return jsonify({"error": "User not found"}), 404
    return jsonify({"user": UserModel.serialize(user)}), 200
