"""
Body Type Detection Service — Robust Version
=============================================
Fixes:
1. Removed strict _check_full_body — no more "not full image" error
2. Three fallback segmentation methods (GrabCut → Edge → Column)
3. Better measurement at multiple scan lines for accuracy
4. Specific outfit recommendations per body type
"""
import cv2
import numpy as np

BODY_TYPE_RECOMMENDATIONS = {
    "female": {
        "Hourglass": {
            "description": "Balanced bust and hips with a well-defined waist. Classic feminine silhouette.",
            "outfits": ["Wrap dress with V-neckline","Fitted bodycon midi dress","High-waist jeans with tucked crop top","Belted blazer with straight trousers","A-line skirt with fitted blouse","Peplum top with skinny jeans"],
            "avoid": ["Boxy oversized tops","Drop-waist dresses","Shapeless tunics"],
            "tips": "Always highlight your waist with belts, wrap styles, and fitted cuts.",
            "accessories": ["Wide belt","Statement necklace","Hoop earrings","Fitted handbag"],
        },
        "Rectangle": {
            "description": "Bust, waist, and hips are similar in width. Athletic lean silhouette.",
            "outfits": ["Peplum top with flared skirt","Ruffled blouse with slim trousers","Off-shoulder dress with fitted waist","High-waist wide-leg trousers with crop top","Belted trench coat with skinny jeans","Wrap top with layered necklace"],
            "avoid": ["Straight tube dresses","Shapeless oversized shirts"],
            "tips": "Create the illusion of curves using ruffles, peplum cuts, and strategic belting.",
            "accessories": ["Wide waist belt","Layered necklaces","Statement earrings","Structured bag"],
        },
        "Triangle": {
            "description": "Hips wider than bust — also called pear shape.",
            "outfits": ["A-line midi skirt with off-shoulder top","Bootcut jeans with structured blazer","Empire waist dress with bold neckline","Boat neck top with dark flared trousers","Embellished top with plain wide-leg pants","Wrap top with straight-leg jeans"],
            "avoid": ["Pencil skirts","Tight-fitting bottoms","Hip pockets","Horizontal stripes on hips"],
            "tips": "Draw attention upward with bold necklines, bright tops, and statement shoulders.",
            "accessories": ["Statement necklace","Bold earrings","Embellished top","Bright scarf"],
        },
        "Inverted Triangle": {
            "description": "Shoulders and bust wider than hips. Strong athletic upper body.",
            "outfits": ["Flared midi skirt with simple fitted top","Wide-leg palazzo trousers with V-neck top","A-line dress with delicate neckline","Peplum dress adding volume at hips","Wrap skirt with fitted plain blouse","High-waist flared jeans with simple tee"],
            "avoid": ["Boat necklines","Shoulder pads","Strapless tops","Horizontal stripes on upper body"],
            "tips": "Add volume and interest below the waist to balance broad shoulders.",
            "accessories": ["Long pendant necklace","Waist belt","Flowy scarf"],
        },
        "Oval": {
            "description": "Fuller midsection with narrower shoulders and hips.",
            "outfits": ["Empire waist flowy maxi dress","Wrap dress in vertical print","Dark monochrome tunic with straight-leg pants","V-neck longline cardigan with slim trousers","A-line dress with ruched sides","Flowy blouse with well-fitted straight pants"],
            "avoid": ["Cropped tops","Clingy fabrics","Tight belts at waist","Horizontal stripes"],
            "tips": "Empire waist, V-necks, and vertical patterns elongate and slim the silhouette.",
            "accessories": ["Long pendant necklace","V-neck collar","Pointed heels","Structured handbag"],
        },
    },
    "male": {
        "Rectangle": {
            "description": "Shoulders, chest, and waist are similar width. Versatile athletic build.",
            "outfits": ["Double-breasted blazer with slim trousers","Layered outfit shirt over fitted tee","Bold horizontal stripe shirt with chinos","Varsity jacket with dark jeans","Structured cargo pants with fitted shirt","Turtleneck sweater with tailored trousers"],
            "avoid": ["Shapeless hoodies alone","Completely oversized fits"],
            "tips": "Add visual definition with layers, texture, and structured clothing.",
            "accessories": ["Leather belt","Watch","Structured bag","Cap"],
        },
        "Triangle": {
            "description": "Hips or thighs wider than shoulders.",
            "outfits": ["Padded shoulder structured blazer","Crew neck sweater with dark slim trousers","Horizontal stripe top with straight-cut pants","Bold color shirt with dark bottoms","Double-breasted jacket with slim chinos","Denim jacket over plain tee"],
            "avoid": ["Low-rise pants","Tight fitting bottoms","Light colored trousers"],
            "tips": "Broaden shoulders with structured jackets and bold upper wear.",
            "accessories": ["Scarf","Bold watch","Lapel pin","Cap"],
        },
        "Inverted Triangle": {
            "description": "Broad shoulders with narrower hips. Classic V-shape athletic build.",
            "outfits": ["Straight-cut regular fit trousers","Bootcut or straight leg jeans","Untucked casual shirts with slim fit","V-neck tees with regular chinos","Jogger pants with simple fitted shirt","Slim fit suit with minimal shoulder padding"],
            "avoid": ["Shoulder pads","Bulky jackets","Very slim tapered trousers"],
            "tips": "Balance broad shoulders with fuller-cut trousers and minimal upper body detail.",
            "accessories": ["Simple watch","Minimal chain","Clean sneakers"],
        },
        "Oval": {
            "description": "Fuller midsection — waist wider than shoulders and hips.",
            "outfits": ["Dark monochrome suit or outfit","Vertical stripe shirt with straight trousers","Well-fitted V-neck blazer","Longline shirt over dark tee","Structured jacket with straight-leg pants","Dark slim trousers with V-neck top"],
            "avoid": ["Horizontal stripes","Tight clothing","Short tops","Belt at waist"],
            "tips": "Vertical patterns and dark monochrome outfits create a slimming elongating effect.",
            "accessories": ["Vertical-stripe tie","Minimal belt","Classic watch"],
        },
        "Trapezoid": {
            "description": "Slightly wider shoulders tapering to waist — ideal balanced athletic build.",
            "outfits": ["Well-fitted slim suit","Chinos with fitted button-down shirt","Slim-fit jeans with polo shirt","Fitted joggers with structured zip jacket","Classic blazer with dark slim jeans","Fitted turtleneck with tailored trousers"],
            "avoid": ["Extremely oversized shapeless clothing"],
            "tips": "Most styles work well on you. Focus on good fit — not too tight, not too loose.",
            "accessories": ["Classic watch","Leather belt","Clean minimal sneakers","Simple chain"],
        },
    },
}


def _preprocess(img_bgr):
    h, w = img_bgr.shape[:2]
    target_h = 640
    scale = target_h / h
    return cv2.resize(img_bgr, (max(int(w * scale), 1), target_h))


def _grabcut_mask(img_bgr):
    h, w = img_bgr.shape[:2]
    rect = (max(1, w // 12), max(1, h // 20), w - max(2, w // 6), h - max(2, h // 12))
    try:
        mask = np.zeros((h, w), np.uint8)
        bgd = np.zeros((1, 65), np.float64)
        fgd = np.zeros((1, 65), np.float64)
        cv2.grabCut(img_bgr, mask, rect, bgd, fgd, 8, cv2.GC_INIT_WITH_RECT)
        result = np.where((mask == cv2.GC_FGD) | (mask == cv2.GC_PR_FGD), 255, 0).astype(np.uint8)
        if np.count_nonzero(result) > h * w * 0.04:
            return result
    except Exception:
        pass
    return None


def _edge_mask(img_bgr):
    gray = cv2.cvtColor(img_bgr, cv2.COLOR_BGR2GRAY)
    blurred = cv2.GaussianBlur(gray, (7, 7), 0)
    edges = cv2.Canny(blurred, 25, 90)
    kernel = cv2.getStructuringElement(cv2.MORPH_RECT, (18, 18))
    dilated = cv2.dilate(edges, kernel, iterations=3)
    cnts, _ = cv2.findContours(dilated, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
    mask = np.zeros(img_bgr.shape[:2], np.uint8)
    if cnts:
        largest = max(cnts, key=cv2.contourArea)
        cv2.fillPoly(mask, [largest], 255)
        if np.count_nonzero(mask) > img_bgr.shape[0] * img_bgr.shape[1] * 0.03:
            return mask
    return None


def _column_mask(img_bgr):
    h, w = img_bgr.shape[:2]
    mask = np.zeros((h, w), np.uint8)
    mask[:, int(w * 0.20):int(w * 0.80)] = 255
    return mask


def _get_mask(img_bgr):
    m = _grabcut_mask(img_bgr)
    if m is not None: return m
    m = _edge_mask(img_bgr)
    if m is not None: return m
    return _column_mask(img_bgr)


def _width_at(mask, frac):
    h = mask.shape[0]
    row = max(0, min(int(h * frac), h - 1))
    cols = np.where(mask[row, :] > 127)[0]
    return float(cols[-1] - cols[0]) if len(cols) >= 2 else 0.0


def _best(mask, fracs):
    return max(_width_at(mask, f) for f in fracs)


def _least(mask, fracs):
    ws = [_width_at(mask, f) for f in fracs if _width_at(mask, f) > 0]
    return min(ws) if ws else 0.0


def _classify_female(sw, ww, hw):
    if sw == 0 and hw == 0: return "Rectangle"
    sw = max(sw, 1); ww = max(ww, 1); hw = max(hw, 1)
    sh = sw / hw
    wr = ww / max(sw, hw)
    if 0.87 <= sh <= 1.13 and wr < 0.76: return "Hourglass"
    if sh > 1.18: return "Inverted Triangle"
    if sh < 0.82: return "Triangle"
    if wr > 0.90: return "Oval"
    return "Rectangle"


def _classify_male(sw, ww, hw):
    if sw == 0 and hw == 0: return "Trapezoid"
    sw = max(sw, 1); ww = max(ww, 1); hw = max(hw, 1)
    sh = sw / hw
    ws = ww / sw
    if sh > 1.12 and ws < 0.84: return "Trapezoid"
    if sh > 1.28: return "Inverted Triangle"
    if sh < 0.88: return "Triangle"
    if ws > 0.93: return "Oval"
    return "Rectangle"


def analyze_body_type(image_bytes: bytes, gender: str) -> dict:
    gender = gender.lower().strip()
    if gender not in ("male", "female"):
        gender = "female"

    arr = np.frombuffer(image_bytes, np.uint8)
    img = cv2.imdecode(arr, cv2.IMREAD_COLOR)
    if img is None:
        raise ValueError("Invalid image file. Please upload a JPG or PNG photo.")

    img  = _preprocess(img)
    mask = _get_mask(img)

    sw = _best (mask, [0.18, 0.21, 0.24, 0.27])
    ww = _least(mask, [0.44, 0.47, 0.50, 0.53, 0.56])
    hw = _best (mask, [0.60, 0.63, 0.66, 0.69, 0.72])

    body_type = _classify_female(sw, ww, hw) if gender == "female" else _classify_male(sw, ww, hw)
    recs = BODY_TYPE_RECOMMENDATIONS[gender][body_type]

    return {
        "body_type":           body_type,
        "gender":              gender,
        "description":         recs["description"],
        "recommended_outfits": recs["outfits"],
        "avoid":               recs.get("avoid", []),
        "tips":                recs.get("tips", ""),
        "accessories":         recs.get("accessories", []),
        "measurements": {
            "shoulder_width": round(sw, 1),
            "waist_width":    round(ww, 1),
            "hip_width":      round(hw, 1),
        },
    }
