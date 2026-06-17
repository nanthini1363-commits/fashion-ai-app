import cloudinary
import cloudinary.uploader
from dotenv import load_dotenv
import os

load_dotenv()


def init_cloudinary():
    cloudinary.config(
        cloud_name=os.getenv("CLOUDINARY_CLOUD_NAME"),
        api_key=os.getenv("CLOUDINARY_API_KEY"),
        api_secret=os.getenv("CLOUDINARY_API_SECRET"),
        secure=True,
    )


def upload_image(file_path_or_buffer, folder="fashion_ai", public_id=None):
    """Upload image to Cloudinary and return secure URL."""
    init_cloudinary()
    options = {"folder": folder, "resource_type": "image"}
    if public_id:
        options["public_id"] = public_id
    result = cloudinary.uploader.upload(file_path_or_buffer, **options)
    return result.get("secure_url")
