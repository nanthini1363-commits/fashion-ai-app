"""
AI Visual Recommendation Route - Complete Final Fix
=====================================================
- No duplicate images (unique seed per outfit)
- Better Unsplash image queries
- Strict occasion rules (Sports = sportswear ONLY)
- Complete Indian + Western + Korean vocab
- Color names not hex codes
- No Nykaa
"""

from flask import Blueprint, request, jsonify
from flask_jwt_extended import verify_jwt_in_request
from groq import Groq
import os, json, re, requests, random
from dotenv import load_dotenv
load_dotenv()

gemini_bp    = Blueprint("gemini", __name__, url_prefix="/api")
GROQ_API_KEY = os.getenv("GROQ_API_KEY", "")
UNSPLASH_KEY = os.getenv("UNSPLASH_ACCESS_KEY", "")

# ── Complete outfit vocabulary ────────────────────────────────────────────────
OUTFITS = {
    "Casual": {
        "indian": {
            "female": ["Cotton kurti with leggings","Printed kurti with jeans",
                       "Simple salwar suit","Kurta with palazzo pants","Short kurti with skirt"],
            "male":   ["Casual kurta with pajama","Short kurta with jeans","Cotton kurta with chinos"],
        },
        "western": {
            "female": ["Oversized T-shirt with straight jeans","Crop top with high-waist jeans",
                       "Hoodie with joggers","Loose shirt with wide-leg pants Korean style",
                       "Tank top with denim shorts","Casual co-ord set"],
            "male":   ["T-shirt with jeans","Polo T-shirt with chinos",
                       "Oversized T-shirt with cargo pants Korean street style",
                       "Hoodie with joggers","Shirt with denim",
                       "Layered outfit T-shirt with open shirt"],
        },
    },
    "Office": {
        "indian": {
            "female": ["Plain Anarkali suit","Straight kurta with cigarette pants",
                       "Cotton saree with simple blouse","Formal kurti with trousers"],
            "male":   ["Formal kurta with churidar","Nehru jacket with kurta set",
                       "Simple kurta with formal pants"],
        },
        "western": {
            "female": ["Formal shirt with trousers","Blazer with pants",
                       "Pencil skirt with blouse","Korean monochrome outfit",
                       "Turtleneck with long coat and trousers"],
            "male":   ["Formal shirt with trousers","Business suit blazer with pants",
                       "Shirt with tie and formal pants","Korean slim-fit suit",
                       "Turtleneck with blazer and trousers"],
        },
    },
    "Wedding": {
        "indian": {
            "female": ["Lehenga choli","Designer saree","Heavy Anarkali",
                       "Sharara suit","Silk saree with embellished blouse"],
            "male":   ["Sherwani","Kurta with dhoti","Kurta pajama with Nehru jacket",
                       "Indo-western sherwani"],
        },
        "western": {
            "female": ["Evening gown","Bodycon dress","Off-shoulder dress",
                       "Korean elegant midi dress","Satin long dress"],
            "male":   ["Suit or tuxedo","Blazer with trousers",
                       "Korean formal minimal suit","Shirt with vest and pants"],
        },
    },
    "Party": {
        "indian": {
            "female": ["Sharara set","Designer Anarkali","Festive party kurti set",
                       "Indo-western party dress"],
            "male":   ["Indo-western kurta","Designer Nehru jacket set",
                       "Festive party kurta set"],
        },
        "western": {
            "female": ["Bodycon dress","Sequin midi dress","Off-shoulder top with skirt",
                       "Korean soft aesthetic outfit","Top with high-waist pants"],
            "male":   ["Printed shirt with chinos","T-shirt with blazer",
                       "Korean pastel shirt with trousers","Slim-fit shirt with jeans"],
        },
    },
    "Date": {
        "indian": {
            "female": ["Stylish kurti with skirt","Light saree","Indo-western dress"],
            "male":   ["Kurta with jeans","Semi-formal kurta"],
        },
        "western": {
            "female": ["Bodycon dress","Midi dress","Off-shoulder top with skirt",
                       "Korean soft aesthetic outfit","Top with high-waist pants"],
            "male":   ["Shirt with chinos","T-shirt with blazer",
                       "Korean soft style pastel shirt with trousers","Slim-fit shirt with jeans"],
        },
    },
    "Sports": {
        "indian": {
            "female": ["Leggings with long sports kurti","Athletic cotton salwar kurti set"],
            "male":   ["Loose cotton kurta with drawstring pants","Sports linen kurta"],
        },
        "western": {
            "female": ["Sports bra with leggings","Gym co-ord set",
                       "Tank top with shorts","Tracksuit","Yoga pants with crop top"],
            "male":   ["Gym T-shirt with shorts","Tracksuit",
                       "Tank top with joggers","Compression wear","Athletic co-ord set"],
        },
    },
}

# ── Occasion rules (strict) ───────────────────────────────────────────────────
RULES = {
    "Sports":  "SPORTS: ONLY athletic activewear. NEVER formal, silk, sherwani, lehenga, gown, suit.",
    "Wedding": "WEDDING: Grand formal celebratory. Rich fabrics, embellishments. Sherwani, Lehenga, Gown, Suit.",
    "Office":  "OFFICE: Professional, neat, conservative. Neutral colours. No heavy embellishments.",
    "Party":   "PARTY: Fun, stylish, eye-catching. Bold colours. Sequins, Indo-western, Korean soft.",
    "Date":    "DATE: Attractive, confident. Smart casual. Midi dress, Kurta+jeans, Korean soft style.",
    "Casual":  "CASUAL: Comfortable, relaxed, everyday. Cotton, linen, co-ord sets, jeans.",
}

# ── Colour guide per occasion ─────────────────────────────────────────────────
COLOURS = {
    "Casual":  "bright and light colours — pastels, whites, light blues, mint green",
    "Office":  "neutral professional — black, white, grey, navy blue, charcoal",
    "Wedding": "rich festive — gold, maroon, deep red, royal blue, ivory",
    "Party":   "bold vibrant — jewel tones, metallics, deep purple, hot pink",
    "Date":    "soft romantic — blush pink, lavender, dusty rose, coral, peach",
    "Sports":  "bold performance — black, navy, electric blue, dark grey, lime green",
}

# ── Unsplash image fetcher — unique query per outfit ─────────────────────────
def fetch_images(outfits, gender, style, occasion, body_type=""):
    """
    Fetch UNIQUE full-body dress/outfit images per outfit.
    - Uses fashion-specific search terms that return dress photos NOT face photos
    - Different query per outfit to ensure uniqueness
    - Full body outfit visibility enforced via search terms
    - Body-type specific styling terms included
    """
    if not UNSPLASH_KEY:
        return [None] * len(outfits)

    male   = gender.lower() in ("male", "men", "man")
    prefix = "men" if male else "women"

    # Body-type styling keywords to help search
    body_style_map = {
        "Hourglass":          "fitted waist dress",
        "Rectangle":          "belt waist structured outfit",
        "Triangle":           "A-line flare bottom dress",
        "Inverted Triangle":  "wide leg trouser outfit",
        "Oval":               "empire waist flowy dress",
        "Trapezoid":          "slim fit formal outfit",
        "Athletic":           "fitted athletic outfit",
    }
    body_style = ""
    for btype, hint in body_style_map.items():
        if btype.lower() in body_type.lower():
            body_style = hint
            break

    # FASHION-SPECIFIC suffixes that force full dress/outfit images (not face)
    # These terms make Unsplash return clothing/fashion photos
    fashion_suffixes = [
        "full outfit fashion",
        "fashion model full body",
        "outfit fashion photography",
        "fashion clothing full length",
        "editorial fashion lookbook",
    ]

    images = []
    used_queries = set()

    for i, outfit in enumerate(outfits):
        keywords = outfit.get("keywords", [])
        image    = None

        # Build progressively different queries for each outfit index
        suffix = fashion_suffixes[i % len(fashion_suffixes)]

        # Try each keyword for this outfit
        for kw_idx, kw in enumerate(keywords):
            # Clean the keyword
            kw_clean = kw.strip()
            if kw_clean.startswith("men ") or kw_clean.startswith("women "):
                base_q = kw_clean
            else:
                base_q = f"{prefix} {kw_clean}"

            # Build full query with fashion suffix and occasion
            # This forces full body dress photos instead of face photos
            q = f"{base_q} {suffix}"

            # Add body style hint for more targeted results
            if body_style and i == 0:
                q = f"{base_q} {body_style} fashion"

            # Ensure uniqueness — add variation if already used
            original_q = q
            if q in used_queries:
                q = f"{base_q} {occasion.lower()} fashion model"
                if q in used_queries:
                    q = f"{base_q} style outfit lookbook {i+1}"

            used_queries.add(q)

            try:
                resp = requests.get(
                    "https://api.unsplash.com/search/photos",
                    params={
                        "query":          q,
                        "per_page": 5,
                        "page":           i + 1,   # different page per outfit
                        "orientation":    "portrait",
                        "content_filter": "high",
                    },
                    headers={"Authorization": "Client-ID " + UNSPLASH_KEY},
                    timeout=10,
                )
                if resp.status_code == 200:
                    results = resp.json().get("results", [])
                    if results:
                        # Pick different index per outfit to maximize variety
                        pick_idx = (i + kw_idx) % len(results)
                        pick = results[pick_idx]
                        image = {
                            "url":          pick["urls"]["regular"],
                            "thumb":        pick["urls"]["small"],
                            "photographer": pick["user"]["name"],
                            "keyword":      q,
                        }
                        break  # Got a unique image
            except Exception:
                pass

        images.append(image)

    return images

def _build_prompt(gender, skin, body, occasion, hex_, style, hint, n):
    male   = gender.lower() in ("male", "men", "man")
    indian = style == "indian"
    seed   = random.randint(1000, 9999)

    # Get outfit options
    occ_data    = OUTFITS.get(occasion, OUTFITS["Casual"])
    style_key   = "indian" if indian else "western"
    gender_key  = "male" if male else "female"
    options     = occ_data.get(style_key, {}).get(gender_key, [])
    outfit_list = "\n".join(f"  - {o}" for o in options)

    rule        = RULES.get(occasion, RULES["Casual"])
    colour_hint = COLOURS.get(occasion, "complementary colours")

    korean_note = ""
    if not indian:
        if male:
            korean_note = (
                "KOREAN STYLES FOR MEN: Oversized T-shirt+Cargo pants, Korean airport style "
                "(long coat+sneakers), Korean slim-fit suit, Turtleneck+blazer, "
                "Pastel shirt+trousers (soft aesthetic), Layered outfits.\n\n"
            )
        else:
            korean_note = (
                "KOREAN STYLES FOR WOMEN: Loose shirt+wide-leg pants, Korean airport fashion "
                "(layered), Korean monochrome office, Korean elegant midi dress, "
                "Korean soft aesthetic outfit, Co-ord sets.\n\n"
            )

    variety_opts = [
        "Focus on 2026 trending styles available on Indian ecommerce.",
        "Focus on classic elegant styles on Myntra and Amazon.",
        "Focus on affordable trendy styles on Meesho and Flipkart.",
        "Focus on premium designer styles on Ajio.",
        "Focus on bold Gen Z statement styles 2026.",
        "Focus on minimalist comfortable everyday styles.",
    ]
    variety = hint or variety_opts[(n - 1) % len(variety_opts)]

    return (
        f"You are an expert fashion stylist for Indian ecommerce. "
        f"Request #{n} seed:{seed}\n\n"
        f"CLIENT:\n"
        f"- Gender: {'Male' if male else 'Female'}\n"
        f"- Skin Tone: {skin} (hex: {hex_})\n"
        f"- Body Type: {body}\n"
        f"- Occasion: {occasion}\n"
        f"- Style: {'Indian Ethnic' if indian else 'Western + Korean'}\n\n"
        f"OCCASION RULE (STRICTLY FOLLOW): {rule}\n\n"
        f"APPROVED OUTFITS FOR THIS COMBINATION:\n{outfit_list}\n\n"
        f"{korean_note}"
        f"COLOUR GUIDE: Use {colour_hint}\n\n"
        f"COLOUR RULE: In the colors array, use COLOUR NAMES ONLY like "
        f"'Navy Blue', 'Ivory', 'Gold', 'Blush Pink', 'Charcoal'. "
        f"NEVER use hex codes like #000000 or #FFFFFF in the colors array.\n\n"
        f"VARIETY: {variety}\n\n"
        f"KEYWORD RULES:\n"
        f"- Each keyword MUST start with 'men' or 'women'\n"
        f"- Include SPECIFIC outfit type + occasion + fabric/style detail\n"
        f"- All 3 keywords must be COMPLETELY DIFFERENT from each other\n"
        f"- Must be searchable on Myntra, Amazon India, Flipkart\n"
        f"- Good: 'women silk saree wedding bridal', 'women anarkali festive party', 'women lehenga choli bridal'\n"
        f"- Bad: 'elegant dress', 'stylish outfit', 'fashion wear' — TOO GENERIC, NEVER USE\n"
        f"- Each keyword should return DIFFERENT outfit images when searched\n\n"
        f"Recommend exactly 3 DIFFERENT {occasion}-appropriate outfits.\n"
        f"Return ONLY this JSON (no markdown, no extra text):\n"
        '{{"outfits":['
        '{{"name":"","description":"","colors":["","",""],'
        '"keywords":["","",""],"why_it_works":""}},'
        '{{"name":"","description":"","colors":["","",""],'
        '"keywords":["","",""],"why_it_works":""}},'
        '{{"name":"","description":"","colors":["","",""],'
        '"keywords":["","",""],"why_it_works":""}}'
        ']}}'
    )


def _parse(text):
    text = re.sub(r"```json\s*", "", text)
    text = re.sub(r"```\s*",     "", text).strip()
    m    = re.search(r"\{.*\}", text, re.DOTALL)
    return json.loads(m.group() if m else text)


@gemini_bp.post("/recommend-visuals")
def recommend_visuals():
    try:
        verify_jwt_in_request()
    except Exception:
        return jsonify({"error": "Please log in to use this feature"}), 401

    data     = request.get_json(silent=True) or {}
    gender   = data.get("gender",          "female").strip()
    skin     = data.get("skinTone",        "").strip()
    body     = data.get("bodyType",        "").strip()
    occasion = data.get("occasion",        "Casual").strip()
    hex_     = data.get("skinHex",         "#D2C1B8").strip()
    style    = data.get("stylePreference", "indian").strip().lower()
    hint     = data.get("varietyHint",     "").strip()
    n        = int(data.get("callNumber",  1))

    if not all([gender, skin, body, occasion]):
        return jsonify({"error": "gender, skinTone, bodyType, occasion required"}), 400
    if not GROQ_API_KEY:
        return jsonify({"error": "Groq API key missing. Add GROQ_API_KEY to .env"}), 500

    try:
        client = Groq(api_key=GROQ_API_KEY)
        prompt = _build_prompt(gender, skin, body, occasion, hex_, style, hint, n)

        resp = client.chat.completions.create(
            messages=[
                {
                    "role": "system",
                    "content": (
                        "You are an expert fashion stylist AI for Indian ecommerce. "
                        "Respond ONLY with valid JSON — no markdown, no extra text. "
                        "STRICT RULES: "
                        "1. Sports occasion = sportswear ONLY. "
                        "2. Always include Korean styles in western column. "
                        "3. Colors must be names like 'Navy Blue', NEVER hex codes. "
                        "4. All 3 keywords must be different from each other. "
                        "5. Only suggest outfits from the approved list."
                    ),
                },
                {"role": "user", "content": prompt},
            ],
            model="llama-3.3-70b-versatile",
            temperature=0.92,
            max_tokens=2000,
            seed=random.randint(1, 99999),
        )

        parsed  = _parse(resp.choices[0].message.content)
        outfits = parsed.get("outfits", [])
        if not outfits:
            return jsonify({"error": "AI returned no outfits. Please try again."}), 502

    except json.JSONDecodeError:
        return jsonify({"error": "AI format error. Please try again."}), 502
    except Exception as e:
        s = str(e).lower()
        if "api_key" in s or "auth" in s:
            return jsonify({"error": "Invalid Groq API key. Check your .env file."}), 500
        if "rate" in s or "limit" in s or "quota" in s:
            return jsonify({"error": "API quota exceeded. Groq free tier resets daily at midnight UTC (5:30 AM IST). Please wait and try again, or get a new free key at console.groq.com"}), 429
        return jsonify({"error": "AI error: " + str(e)}), 500

    # Fetch unique images — one different image per outfit
    images = fetch_images(outfits, gender, style, occasion, body)

    return jsonify({
        "success":  True,
        "outfits":  outfits,
        "images":   images,
        "meta": {
            "gender":   gender,
            "skin":     skin,
            "body":     body,
            "occasion": occasion,
            "style":    style,
            "call":     n,
        },
    }), 200
