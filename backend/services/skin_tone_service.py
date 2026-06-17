"""
Skin Tone Detection Service — OpenCV only (no MediaPipe)
Uses Haar Cascade face detection (built into OpenCV, no DLL issues on Windows)
"""
import cv2
import numpy as np

# ── Color recommendations ─────────────────────────────────────────────────────

SKIN_TONE_COLORS = {
    "female": {
        "Fair":   ["Soft Pink", "Lavender", "Powder Blue", "Mint Green", "Peach", "Rose Gold"],
        "Light":  ["Coral", "Sky Blue", "Lilac", "Blush Pink", "Sage Green", "Champagne"],
        "Medium": ["Emerald Green", "Lavender", "Navy Blue", "Coral", "Terracotta", "Mauve"],
        "Olive":  ["Burnt Orange", "Forest Green", "Mustard Yellow", "Deep Purple", "Brick Red", "Teal"],
        "Tan":    ["Cobalt Blue", "Fuchsia", "Golden Yellow", "Turquoise", "Deep Red", "Lime Green"],
        "Deep":   ["Electric Blue", "Bright Yellow", "Hot Pink", "Tangerine", "Bright White", "Fuchsia"],
        "Dark":   ["Vivid Orange", "Royal Blue", "Bright Red", "Gold", "Emerald", "Magenta"],
    },
    "male": {
        "Fair":   ["Navy Blue", "Charcoal Grey", "Forest Green", "Burgundy", "Stone", "Slate Blue"],
        "Light":  ["Light Blue", "Khaki", "Olive Green", "Grey", "Dusty Rose", "Cream"],
        "Medium": ["Navy Blue", "Olive Green", "Charcoal", "Burgundy", "Rust", "Teal"],
        "Olive":  ["Dark Brown", "Camel", "Deep Navy", "Forest Green", "Rust Orange", "Slate"],
        "Tan":    ["White", "Cobalt Blue", "Mustard", "Deep Green", "Wine Red", "Caramel"],
        "Deep":   ["Bright White", "Cobalt Blue", "Yellow", "Orange", "Lime", "Fuchsia"],
        "Dark":   ["Gold", "Royal Blue", "Bright Orange", "Ivory White", "Jade Green", "Scarlet"],
    },
}

def _get_face_cascade():
    return cv2.CascadeClassifier(
        cv2.data.haarcascades + "haarcascade_frontalface_default.xml"
    )

def _classify_tone(L: float) -> str:
    if L > 200:   return "Fair"
    elif L > 175: return "Light"
    elif L > 150: return "Medium"
    elif L > 130: return "Olive"
    elif L > 110: return "Tan"
    elif L > 85:  return "Deep"
    else:          return "Dark"

def _dominant_skin_color(region_bgr: np.ndarray):
    hsv = cv2.cvtColor(region_bgr, cv2.COLOR_BGR2HSV)
    lower = np.array([0, 20, 70], dtype=np.uint8)
    upper = np.array([30, 170, 255], dtype=np.uint8)
    mask = cv2.inRange(hsv, lower, upper)

    if cv2.countNonZero(mask) < 80:
        h, w = region_bgr.shape[:2]
        region_bgr = region_bgr[h // 4: 3 * h // 4, w // 4: 3 * w // 4]
        mean_bgr = cv2.mean(region_bgr)[:3]
    else:
        mean_bgr = cv2.mean(region_bgr, mask=mask)[:3]

    pixel = np.uint8([[list(mean_bgr)]])
    lab = cv2.cvtColor(pixel, cv2.COLOR_BGR2LAB)
    L = float(lab[0][0][0])
    return L, mean_bgr

def analyze_skin_tone(image_bytes: bytes, gender: str) -> dict:
    gender = gender.lower()
    if gender not in ("male", "female"):
        gender = "female"

    arr = np.frombuffer(image_bytes, np.uint8)
    img = cv2.imdecode(arr, cv2.IMREAD_COLOR)
    if img is None:
        raise ValueError("Invalid image file. Please upload a valid JPEG or PNG.")

    gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)
    cascade = _get_face_cascade()
    faces = cascade.detectMultiScale(gray, scaleFactor=1.1, minNeighbors=5, minSize=(60, 60))

    face_detected = len(faces) > 0
    if face_detected:
        x, y, w, h = faces[0]
        region = img[y: y + int(h * 0.75), x: x + w]
    else:
        ih, iw = img.shape[:2]
        region = img[ih // 4: 3 * ih // 4, iw // 4: 3 * iw // 4]

    L, mean_bgr = _dominant_skin_color(region)
    tone = _classify_tone(L)

    b, g, r = [int(x) for x in mean_bgr]
    hex_color = "#{:02X}{:02X}{:02X}".format(r, g, b)
    colors = SKIN_TONE_COLORS.get(gender, SKIN_TONE_COLORS["female"]).get(tone, [])

    return {
        "skin_tone": tone,
        "recommended_colors": colors,
        "detected_skin_hex": hex_color,
        "face_detected": face_detected,
        "gender": gender,
    }
