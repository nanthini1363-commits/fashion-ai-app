from flask import Flask, jsonify
from flask_cors import CORS
from flask_jwt_extended import JWTManager
from dotenv import load_dotenv
import os
from gemini_route import gemini_bp
load_dotenv()

from routes.auth_routes import auth_bp
from routes.skin_tone_routes import skin_bp
from routes.body_type_routes import body_bp
from routes.styling_routes import styling_bp
from routes.admin_routes import admin_bp

app = Flask(__name__)

# ── Config ─────────────────────────────────────────────────────────────────
app.config["JWT_SECRET_KEY"] = os.getenv("JWT_SECRET_KEY", "fallback_secret")
app.config["JWT_ACCESS_TOKEN_EXPIRES"] = int(os.getenv("JWT_ACCESS_TOKEN_EXPIRES", 86400))
app.config["MAX_CONTENT_LENGTH"] = 16 * 1024 * 1024  # 16 MB max upload

CORS(app, resources={r"/*": {"origins": "*"}}, supports_credentials=True)
jwt = JWTManager(app)

# ── Blueprints ──────────────────────────────────────────────────────────────
app.register_blueprint(auth_bp)
app.register_blueprint(skin_bp)
app.register_blueprint(body_bp)
app.register_blueprint(styling_bp)
app.register_blueprint(admin_bp)
app.register_blueprint(gemini_bp)

@app.get("/")
def health():
    return jsonify({"status": "ok", "message": "Fashion AI API is running"}), 200


@app.errorhandler(404)
def not_found(e):
    return jsonify({"error": "Route not found"}), 404


@app.errorhandler(413)
def too_large(e):
    return jsonify({"error": "File too large. Max 16MB allowed."}), 413


@app.errorhandler(500)
def server_error(e):
    return jsonify({"error": "Internal server error"}), 500


if __name__ == "__main__":
    port = int(os.getenv("PORT", 5000))
    debug = os.getenv("FLASK_DEBUG", "True").lower() == "true"
    print(f"🚀 Fashion AI backend running on http://localhost:{port}")
    app.run(host="0.0.0.0", port=port, debug=debug)
