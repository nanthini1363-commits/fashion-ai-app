"""
Personal Styling Engine
Combines skin tone + body type + occasion + gender into
curated outfit recommendations with styling notes.
"""

# ── Fashion Dataset ───────────────────────────────────────────────────────────
# Structured as: gender → body_type → occasion → { outfits, colors, accessories, tips }

FASHION_DATASET = {
    "female": {
        "Hourglass": {
            "Casual": {
                "outfits": ["Fitted Jeans + Wrap Top", "Sundress with Belt", "Bodycon Midi Dress", "High-waist Shorts + Tucked Tee"],
                "accessories": ["Delicate Gold Chain", "Hoop Earrings", "Crossbody Bag"],
                "footwear": ["White Sneakers", "Strappy Sandals", "Ankle Boots"],
                "tips": "Opt for fitted styles that highlight your natural curves.",
            },
            "Party": {
                "outfits": ["Sequin Wrap Dress", "Bodycon Midi Dress", "Satin Slip Dress", "Crop Top + High-waist Trousers"],
                "accessories": ["Statement Earrings", "Clutch Bag", "Layered Necklace"],
                "footwear": ["Block Heels", "Strappy Heels", "Metallic Pumps"],
                "tips": "Bold colors and fitted silhouettes will make you shine.",
            },
            "Office": {
                "outfits": ["Tailored Blazer + Trousers", "Sheath Dress", "Wrap Dress", "Pencil Skirt + Blouse"],
                "accessories": ["Simple Stud Earrings", "Structured Tote", "Classic Watch"],
                "footwear": ["Pointed Toe Heels", "Loafers", "Block Heel Pumps"],
                "tips": "Structured, fitted silhouettes project authority and elegance.",
            },
            "Wedding": {
                "outfits": ["Floral Maxi Dress", "Elegant Midi Dress", "Lace Wrap Dress", "Fit-and-Flare Gown"],
                "accessories": ["Pearl Jewelry", "Clutch Purse", "Floral Hair Pin"],
                "footwear": ["Kitten Heels", "Embellished Sandals", "Strappy Heels"],
                "tips": "Choose elegant fabrics and timeless silhouettes.",
            },
            "Sports": {
                "outfits": ["High-waist Yoga Pants + Fitted Top", "Athletic Dress", "Compression Leggings + Sports Bra", "Track Suit"],
                "accessories": ["Sports Watch", "Hair Tie", "Small Backpack"],
                "footwear": ["Running Shoes", "Training Sneakers", "Court Shoes"],
                "tips": "Fitted activewear enhances your athletic look.",
            },
            "Date": {
                "outfits": ["Little Black Dress", "Silky Wrap Dress", "Off-shoulder Top + Fitted Skirt", "Jumpsuit"],
                "accessories": ["Dainty Necklace", "Small Handbag", "Charm Bracelet"],
                "footwear": ["Block Heels", "Strappy Sandals", "Mules"],
                "tips": "Soft, feminine silhouettes create an effortlessly romantic look.",
            },
        },
        "Rectangle": {
            "Casual": {
                "outfits": ["Peplum Top + Skinny Jeans", "Ruffled Blouse + Straight Trousers", "Smocked Dress", "Belted Cardigan + Leggings"],
                "accessories": ["Layered Necklaces", "Wide Belt", "Bucket Bag"],
                "footwear": ["Platform Sneakers", "Ankle Boots", "Loafers"],
                "tips": "Add volume at bust and hips to create the illusion of curves.",
            },
            "Party": {
                "outfits": ["Wrap Dress", "Peplum Bodycon", "Satin Midi with Ruffle Hem", "High Waist Skirt + Crop Top"],
                "accessories": ["Statement Necklace", "Glitter Clutch", "Chandelier Earrings"],
                "footwear": ["Strappy Heels", "Platform Heels", "Metallic Boots"],
                "tips": "Ruffles, pleats, and texture create the curves you want.",
            },
            "Office": {
                "outfits": ["Belted Blazer Dress", "Flared Skirt + Tucked Blouse", "Peplum Blazer + Trousers", "Wrap Blouse + Wide-leg Pants"],
                "accessories": ["Bold Earrings", "Structured Bag", "Statement Belt"],
                "footwear": ["Heeled Loafers", "Pointed Pumps", "Block Heels"],
                "tips": "Waist definition through belting elevates any office look.",
            },
            "Wedding": {
                "outfits": ["Layered Tulle Dress", "Empire Waist Gown", "Floral A-Line Dress", "Sash-waist Maxi Dress"],
                "accessories": ["Floral Brooch", "Pearl Earrings", "Beaded Clutch"],
                "footwear": ["Block Heels", "Embellished Wedges", "Ballet Flats"],
                "tips": "Empire waists and A-lines create beautiful feminine silhouettes.",
            },
            "Sports": {
                "outfits": ["Color Block Leggings + Top", "Running Shorts + Sports Bra", "Athletic Set", "Zip-up + Leggings"],
                "accessories": ["Fitness Tracker", "Baseball Cap", "Gym Bag"],
                "footwear": ["Running Shoes", "Cross-trainers", "Athletic Sandals"],
                "tips": "Color blocking creates visual curves in activewear.",
            },
            "Date": {
                "outfits": ["Midi Wrap Dress", "Peplum Top + Fitted Skirt", "Belted Jumpsuit", "Off-shoulder Ruffle Dress"],
                "accessories": ["Delicate Bracelet", "Mini Bag", "Statement Ring"],
                "footwear": ["Strappy Heels", "Kitten Mules", "Ankle Strap Sandals"],
                "tips": "Cinch your waist and add feminine volume for a romantic look.",
            },
        },
        "Triangle": {
            "Casual": {
                "outfits": ["Off-shoulder Top + Dark Jeans", "Bright Blouse + Bootcut Jeans", "Structured Blazer + Leggings", "Boat Neck Tee + Wide Trousers"],
                "accessories": ["Statement Necklace", "Bold Earrings", "Shoulder Bag"],
                "footwear": ["Heeled Boots", "Platform Sneakers", "Wedges"],
                "tips": "Draw the eye upward with bold patterns and colors on top.",
            },
            "Party": {
                "outfits": ["Embellished Top + Flared Skirt", "Off-shoulder Dress", "Wrap Dress with Bold Print Top", "Sequin Blouse + Black Trousers"],
                "accessories": ["Chandelier Earrings", "Bold Necklace", "Wristlet"],
                "footwear": ["Strappy Heels", "Block Heels", "Embellished Sandals"],
                "tips": "A stunning top steals the show and balances your silhouette.",
            },
            "Office": {
                "outfits": ["Structured Blazer + Dark Trousers", "A-Line Skirt + Bold Blouse", "Empire Dress", "Tailored Jacket + Straight Pants"],
                "accessories": ["Statement Brooch", "Structured Tote", "Bold Earrings"],
                "footwear": ["Block Heels", "Pointed Pumps", "Knee-high Boots"],
                "tips": "Keep bottoms dark and structured; let your top make the statement.",
            },
            "Wedding": {
                "outfits": ["Empire Waist Dress", "A-Line Gown", "Off-shoulder Floral Dress", "Embellished Top + Flowy Skirt"],
                "accessories": ["Floral Hair Accessory", "Pearl Earrings", "Beaded Clutch"],
                "footwear": ["Kitten Heels", "Ballet Flats", "Wedge Sandals"],
                "tips": "Empire and A-line silhouettes are universally flattering.",
            },
            "Sports": {
                "outfits": ["Bold Sports Top + Dark Leggings", "Running Set (Top + Shorts)", "Athletic Dress", "Crop Sports Top + Compression Tights"],
                "accessories": ["Headband", "Sports Watch", "Gym Bag"],
                "footwear": ["Trail Runners", "Cross-trainers", "Court Shoes"],
                "tips": "Bold colored tops with dark bottoms balance your proportions.",
            },
            "Date": {
                "outfits": ["Off-shoulder Top + Flared Skirt", "Wrap Dress", "Embellished Blouse + Dark Trousers", "Cold Shoulder Dress"],
                "accessories": ["Layered Necklace", "Hoop Earrings", "Wristlet"],
                "footwear": ["Strappy Heels", "Mules", "Ankle Boots"],
                "tips": "An eye-catching top creates an effortlessly romantic look.",
            },
        },
        "Inverted Triangle": {
            "Casual": {
                "outfits": ["Flared Skirt + Simple Top", "Wide Leg Pants + V-neck Tee", "A-line Dress", "Palazzo Pants + Fitted Top"],
                "accessories": ["Long Pendant Necklace", "Belt Bag", "Hoop Earrings"],
                "footwear": ["Sneakers", "Sandals", "Loafers"],
                "tips": "Add volume to hips with flared and wide-leg silhouettes.",
            },
            "Party": {
                "outfits": ["Flowy Maxi Dress", "Palazzo + Embellished Top", "A-Line Party Dress", "Wrap Dress"],
                "accessories": ["Waist Belt", "Drop Earrings", "Clutch"],
                "footwear": ["Block Heels", "Strappy Sandals", "Wedges"],
                "tips": "Flowing fabrics at the bottom create perfect balance.",
            },
            "Office": {
                "outfits": ["Wide Leg Trousers + Simple Blouse", "A-Line Skirt + V-neck Top", "Flared Trousers + Structured Top", "Wrap Dress"],
                "accessories": ["Simple Earrings", "Leather Tote", "Minimalist Watch"],
                "footwear": ["Block Heels", "Loafers", "Pointed Flats"],
                "tips": "Wide-leg trousers are your best friend in professional settings.",
            },
            "Wedding": {
                "outfits": ["Flowy Maxi Dress", "A-Line Gown", "Empire Dress", "Flared Skirt + Embellished Top"],
                "accessories": ["Waist Belt", "Pearl Jewelry", "Clutch"],
                "footwear": ["Kitten Heels", "Flat Sandals", "Low Block Heels"],
                "tips": "Flowy, voluminous skirts balance your strong upper frame.",
            },
            "Sports": {
                "outfits": ["Flared Yoga Pants + Sports Bra", "Athletic Skirt + Top", "Wide Leg Track Pants + Zip-up", "Flared Leggings + Top"],
                "accessories": ["Sweatband", "Sports Watch", "Backpack"],
                "footwear": ["Running Shoes", "Cross-trainers"],
                "tips": "Flared athletic pants balance your silhouette beautifully.",
            },
            "Date": {
                "outfits": ["Wrap Midi Dress", "Flared Skirt + Simple Blouse", "Maxi Dress", "High Waist Flared Trousers + Top"],
                "accessories": ["Delicate Necklace", "Small Shoulder Bag", "Anklet"],
                "footwear": ["Block Heels", "Strappy Sandals", "Mules"],
                "tips": "Soft flowing fabrics create a romantic and balanced look.",
            },
        },
        "Oval": {
            "Casual": {
                "outfits": ["Longline Cardigan + Leggings", "Empire Waist Tunic + Straight Pants", "Flowy Maxi Dress", "V-neck Blouse + Dark Trousers"],
                "accessories": ["Long Necklace", "Scarf", "Crossbody Bag"],
                "footwear": ["Ballet Flats", "Low-heel Boots", "Slip-ons"],
                "tips": "Vertical lines and V-necks create a flattering elongated silhouette.",
            },
            "Party": {
                "outfits": ["Flowy Maxi Dress", "Empire Waist Dress", "Kaftan Style Dress", "V-neck Wrap Dress"],
                "accessories": ["Long Pendant Necklace", "Clutch", "Statement Earrings"],
                "footwear": ["Wedge Heels", "Block Heels", "Strappy Sandals"],
                "tips": "Flowing fabrics and empire waists are elegant and flattering.",
            },
            "Office": {
                "outfits": ["Straight Leg Trousers + V-neck Blouse", "Longline Blazer + Trousers", "Wrap Dress", "Empire Waist Dress"],
                "accessories": ["Simple Earrings", "Structured Bag", "Minimalist Watch"],
                "footwear": ["Block Heels", "Loafers", "Low Heels"],
                "tips": "Monochrome outfits with vertical details elongate your figure.",
            },
            "Wedding": {
                "outfits": ["Flowy Chiffon Maxi", "Empire Waist Gown", "Kaftan Dress", "A-Line Dress"],
                "accessories": ["Long Necklace", "Floral Brooch", "Beaded Clutch"],
                "footwear": ["Wedge Heels", "Embellished Flats", "Low Block Heels"],
                "tips": "Choose luxurious flowing fabrics for an elegant wedding guest look.",
            },
            "Sports": {
                "outfits": ["Loose Fit Track Suit", "Running Dress + Leggings", "Relaxed Fit Yoga Set", "Longline Sports Top + Leggings"],
                "accessories": ["Sports Watch", "Visor", "Gym Bag"],
                "footwear": ["Running Shoes", "Walking Shoes"],
                "tips": "Comfortable, well-fitted activewear that allows free movement.",
            },
            "Date": {
                "outfits": ["Wrap Dress", "V-neck Maxi Dress", "Empire Waist Midi", "Flowy Blouse + Dark Trousers"],
                "accessories": ["Long Necklace", "Wristlet", "Dainty Bracelet"],
                "footwear": ["Block Heels", "Wedge Sandals", "Mules"],
                "tips": "Flowing fabrics in deep jewel tones create an elegant date look.",
            },
        },
    },
    "male": {
        "Trapezoid": {
            "Casual": {
                "outfits": ["Fitted Crew-neck Tee + Slim Jeans", "Polo Shirt + Chinos", "Fitted Hoodie + Joggers", "Henley + Slim Pants"],
                "accessories": ["Minimalist Watch", "Leather Bracelet", "Cap"],
                "footwear": ["White Sneakers", "Loafers", "Chelsea Boots"],
                "tips": "Fitted styles showcase your ideal proportions — lean into them.",
            },
            "Party": {
                "outfits": ["Slim Fit Suit", "Fitted Dress Shirt + Dark Trousers", "Blazer + Turtleneck", "Smart Casual Jacket + Chinos"],
                "accessories": ["Dress Watch", "Pocket Square", "Cufflinks"],
                "footwear": ["Leather Oxford Shoes", "Derby Shoes", "Chelsea Boots"],
                "tips": "Slim or tailored suits will make you look impeccably sharp.",
            },
            "Office": {
                "outfits": ["Well-Tailored Suit", "Blazer + Dress Shirt + Trousers", "Smart Polo + Chinos", "Fitted Oxford + Dark Trousers"],
                "accessories": ["Classic Watch", "Leather Belt", "Structured Briefcase"],
                "footwear": ["Oxford Shoes", "Derby Shoes", "Monk Straps"],
                "tips": "Tailored clothing looks effortlessly professional on your frame.",
            },
            "Wedding": {
                "outfits": ["Slim Fit Suit + Tie", "Tuxedo", "Linen Suit (outdoor)", "Blazer + Dress Trousers"],
                "accessories": ["Bow Tie or Tie", "Pocket Square", "Dress Watch"],
                "footwear": ["Oxford Shoes", "Patent Leather Shoes", "Loafers"],
                "tips": "A well-fitted suit or tuxedo will make you the best-dressed guest.",
            },
            "Sports": {
                "outfits": ["Fitted Compression Top + Shorts", "Athletic Set", "Running Gear", "Training Clothes"],
                "accessories": ["Sports Watch", "Athletic Bag", "Headband"],
                "footwear": ["Running Shoes", "Training Shoes", "Court Shoes"],
                "tips": "Compression and performance fits highlight your athletic build.",
            },
            "Date": {
                "outfits": ["Smart Casual Blazer + Tee + Jeans", "Fitted Shirt + Dark Jeans", "Polo + Chinos", "Casual Suit"],
                "accessories": ["Simple Watch", "Leather Belt", "Slim Wallet"],
                "footwear": ["Chelsea Boots", "Clean Sneakers", "Loafers"],
                "tips": "Smart casual that fits well always makes a great first impression.",
            },
        },
        "Rectangle": {
            "Casual": {
                "outfits": ["Layered Look (Flannel + Tee)", "Patterned Shirt + Jeans", "Varsity Jacket + Joggers", "Horizontal Stripe Tee + Chinos"],
                "accessories": ["Chunky Watch", "Beanie", "Backpack"],
                "footwear": ["Chunky Sneakers", "Boots", "High-tops"],
                "tips": "Layers and horizontal patterns add visual dimension to your frame.",
            },
            "Party": {
                "outfits": ["Textured Blazer + Tee + Dark Jeans", "Bold Pattern Shirt + Trousers", "Double-breasted Blazer + Chinos", "Embellished Bomber + Dark Pants"],
                "accessories": ["Statement Watch", "Chain Necklace", "Clutch Wallet"],
                "footwear": ["Chunky Oxford", "Platform Boots", "Bold Sneakers"],
                "tips": "Textured and layered looks add interesting visual depth.",
            },
            "Office": {
                "outfits": ["Double-breasted Suit", "Pinstripe Suit", "Structured Blazer + Dress Shirt + Trousers", "Layered Sweater + Oxford Shirt + Trousers"],
                "accessories": ["Bold Watch", "Tie with Texture", "Structured Bag"],
                "footwear": ["Oxford Shoes", "Brogues", "Derby Shoes"],
                "tips": "Structure and layering create an authoritative professional presence.",
            },
            "Wedding": {
                "outfits": ["Textured Suit", "Three-piece Suit", "Double-breasted Blazer + Trousers", "Patterned Tie + Classic Suit"],
                "accessories": ["Lapel Pin", "Pocket Square", "Statement Watch"],
                "footwear": ["Oxford Shoes", "Two-tone Brogues"],
                "tips": "A three-piece suit adds visual bulk and creates great proportions.",
            },
            "Sports": {
                "outfits": ["Layered Athletic Wear", "Track Suit", "Compression + Loose Short", "Athletic Hoodie + Joggers"],
                "accessories": ["Sports Watch", "Athletic Cap", "Gym Bag"],
                "footwear": ["Chunky Running Shoes", "Training Shoes"],
                "tips": "Layered athletic wear adds visual dimension when active.",
            },
            "Date": {
                "outfits": ["Layered Look (Jacket + Shirt + Jeans)", "Patterned Shirt + Dark Jeans", "Casual Blazer + Tee + Chinos", "Bomber Jacket + Fitted Pants"],
                "accessories": ["Casual Watch", "Leather Bracelet", "Cap"],
                "footwear": ["Chelsea Boots", "Clean Sneakers", "Loafers"],
                "tips": "Layers create effortless style that reads as thoughtfully put-together.",
            },
        },
        "Inverted Triangle": {
            "Casual": {
                "outfits": ["V-neck Tee + Slim Jeans", "Untucked Shirt + Chinos", "Relaxed Hoodie + Tapered Pants", "Longline Tee + Slim Joggers"],
                "accessories": ["Simple Watch", "Cap", "Backpack"],
                "footwear": ["Slim Sneakers", "Low-top Shoes", "Sandals"],
                "tips": "Downplay width on top; add visual interest below the waist.",
            },
            "Party": {
                "outfits": ["Slim Trousers + Plain Dark Dress Shirt", "Patterned Bottoms + Dark Top", "V-neck Shirt + Wide-leg Trousers", "Loose Blazer + Slim Pants"],
                "accessories": ["Minimalist Watch", "Interesting Belt", "Ankle Bracelet"],
                "footwear": ["Statement Shoes", "Bold Sneakers", "Boots"],
                "tips": "Let your shoes and trousers make the statement tonight.",
            },
            "Office": {
                "outfits": ["Slim Fit Trousers + Plain Dress Shirt", "Unstructured Blazer + Wide Leg Pants", "Soft Suit", "V-neck Sweater + Wide Leg Trousers"],
                "accessories": ["Simple Watch", "Slim Tie", "Slim Briefcase"],
                "footwear": ["Slim Oxford Shoes", "Derby Shoes", "Loafers"],
                "tips": "Unstructured blazers and wide-leg trousers create a balanced silhouette.",
            },
            "Wedding": {
                "outfits": ["Unstructured Linen Suit", "Slim Trousers + Dress Shirt + No Jacket", "Soft Blazer + Wide Trousers", "Nehru Collar Jacket"],
                "accessories": ["Minimalist Watch", "Simple Tie", "Pocket Square"],
                "footwear": ["Low-profile Oxford", "Loafers", "Slim Chelsea Boots"],
                "tips": "Unstructured, soft tailoring keeps things elegant without adding bulk.",
            },
            "Sports": {
                "outfits": ["Dark Top + Bold Shorts", "Running Set with Flared Shorts", "Athletic Pants + Plain Top", "Track Pants + V-neck Tee"],
                "accessories": ["Sports Watch", "Athletic Bag"],
                "footwear": ["Running Shoes", "Training Shoes"],
                "tips": "Bold shorts or track pants draw the eye to your lower body.",
            },
            "Date": {
                "outfits": ["V-neck Shirt + Slim Chinos", "Untucked Shirt + Dark Jeans", "Minimal Jacket + Wide Trousers + Tee", "Longline Shirt + Joggers"],
                "accessories": ["Simple Watch", "Slim Wallet", "Subtle Chain"],
                "footwear": ["Clean Sneakers", "Chelsea Boots", "Loafers"],
                "tips": "Understated, well-fitted outfits let your personality shine through.",
            },
        },
        "Triangle": {
            "Casual": {
                "outfits": ["Padded Shoulder Shirt + Straight Jeans", "Structured Jacket + Dark Trousers", "Horizontal Stripe Top + Dark Pants", "Bold Color Top + Dark Bottoms"],
                "accessories": ["Bold Watch", "Chunky Necklace", "Backpack"],
                "footwear": ["Chunky Sneakers", "Boots", "Platform Shoes"],
                "tips": "Bold tops and structured shoulders create a more balanced silhouette.",
            },
            "Party": {
                "outfits": ["Padded Blazer + Dark Trousers", "Bold Pattern Jacket + Plain Trousers", "Structured Suit", "Statement Top + Dark Pants"],
                "accessories": ["Statement Watch", "Tie or Bow Tie", "Bold Pin"],
                "footwear": ["Oxford Shoes", "Boots", "Bold Sneakers"],
                "tips": "A structured blazer instantly broadens and balances your frame.",
            },
            "Office": {
                "outfits": ["Structured Blazer + Dark Trousers", "Padded Shoulder Suit", "Horizontal Stripe Dress Shirt + Dark Pants", "Double-breasted Jacket + Slim Pants"],
                "accessories": ["Power Watch", "Bold Tie", "Structured Bag"],
                "footwear": ["Oxford Shoes", "Brogues"],
                "tips": "Structured blazers project authority and create excellent proportions.",
            },
            "Wedding": {
                "outfits": ["Padded Shoulder Suit", "Double-breasted Suit", "Structured Tuxedo", "Classic Dark Suit + Bold Tie"],
                "accessories": ["Pocket Square", "Lapel Flower", "Bold Watch"],
                "footwear": ["Oxford Shoes", "Patent Leather Shoes"],
                "tips": "A well-tailored suit with shoulder structure is your best choice.",
            },
            "Sports": {
                "outfits": ["Structured Athletic Jacket + Shorts", "Compression Top + Track Pants", "Bold Athletic Set", "Zip-up + Shorts"],
                "accessories": ["Sports Watch", "Athletic Cap", "Gym Bag"],
                "footwear": ["Chunky Running Shoes", "Training Shoes"],
                "tips": "Structured athletic jackets balance your upper and lower body.",
            },
            "Date": {
                "outfits": ["Structured Casual Blazer + Tee + Dark Jeans", "Padded Shoulder Shirt + Slim Chinos", "Leather Jacket + Dark Jeans + Tee", "Bold Color Shirt + Dark Pants"],
                "accessories": ["Chunky Watch", "Leather Bracelet", "Wallet Chain"],
                "footwear": ["Chelsea Boots", "Boots", "Clean Sneakers"],
                "tips": "A structured jacket or blazer creates an immediate wow factor.",
            },
        },
        "Oval": {
            "Casual": {
                "outfits": ["Vertical Stripe Shirt + Dark Slim Jeans", "Monochrome Dark Outfit", "Longline Tee + Dark Trousers", "V-neck Sweater + Slim Pants"],
                "accessories": ["Minimalist Watch", "Cap", "Slim Crossbody Bag"],
                "footwear": ["Slim Sneakers", "Loafers", "Clean Boots"],
                "tips": "Monochrome dark outfits with vertical lines create a slimming effect.",
            },
            "Party": {
                "outfits": ["Dark Slim Suit", "Monochrome Dark Outfit + Blazer", "V-neck Turtleneck + Dark Trousers", "Dark Dress Shirt + Slim Trousers"],
                "accessories": ["Simple Watch", "Slim Tie", "Minimalist Accessories"],
                "footwear": ["Slim Oxford", "Chelsea Boots", "Pointed Shoes"],
                "tips": "Head-to-toe dark monochrome is your most elegant party choice.",
            },
            "Office": {
                "outfits": ["Dark Slim Suit", "Vertical Stripe Suit", "Monochrome Blazer + Dress Shirt + Trousers", "V-neck Sweater + Slim Dress Trousers"],
                "accessories": ["Classic Watch", "Dark Tie", "Slim Briefcase"],
                "footwear": ["Slim Oxford Shoes", "Derby Shoes"],
                "tips": "Vertical pinstripes and dark monochrome suits project gravitas.",
            },
            "Wedding": {
                "outfits": ["Dark Slim Suit", "Well-fitted Tuxedo", "Monochrome Dark Formal", "Nehru Collar Dark Suit"],
                "accessories": ["Simple Watch", "Dark Pocket Square", "Slim Tie"],
                "footwear": ["Oxford Shoes", "Slim Chelsea Boots"],
                "tips": "A well-fitted dark suit in quality fabric looks impeccably elegant.",
            },
            "Sports": {
                "outfits": ["Dark Athletic Set", "Longline Sports Top + Dark Shorts", "Running Gear in Dark Tones", "Dark Track Suit"],
                "accessories": ["Sports Watch", "Gym Bag"],
                "footwear": ["Running Shoes", "Walking Shoes"],
                "tips": "Dark athletic wear with vertical panel detailing is flattering.",
            },
            "Date": {
                "outfits": ["Monochrome Dark Outfit", "V-neck Shirt + Dark Slim Jeans", "Dark Casual Blazer + Tee + Dark Pants", "Longline Cardigan + Dark Slim Pants"],
                "accessories": ["Simple Watch", "Slim Wallet", "Minimal Jewelry"],
                "footwear": ["Chelsea Boots", "Clean Slim Sneakers", "Loafers"],
                "tips": "Dark, well-fitted monochrome outfits are effortlessly sophisticated.",
            },
        },
    },
}

OCCASIONS = ["Casual", "Party", "Office", "Wedding", "Sports", "Date"]


def get_style_recommendations(gender: str, body_type: str, skin_tone: str, occasion: str) -> dict:
    """
    Main styling engine entry point.
    Returns full outfit recommendation payload.
    """
    gender = gender.lower()
    if gender not in ("male", "female"):
        gender = "female"

    # Normalize occasion
    occasion = occasion.strip().title()
    if occasion not in OCCASIONS:
        occasion = "Casual"

    # Get data from dataset
    gender_data = FASHION_DATASET.get(gender, FASHION_DATASET["female"])
    body_data = gender_data.get(body_type, list(gender_data.values())[0])
    occ_data = body_data.get(occasion, list(body_data.values())[0])

    # Color recommendations by skin tone
    from services.skin_tone_service import SKIN_TONE_COLORS
    colors = SKIN_TONE_COLORS.get(gender, {}).get(skin_tone, ["Navy Blue", "White", "Black", "Grey"])

    return {
        "gender": gender,
        "body_type": body_type,
        "skin_tone": skin_tone,
        "occasion": occasion,
        "recommended_outfits": occ_data.get("outfits", []),
        "recommended_colors": colors,
        "accessories": occ_data.get("accessories", []),
        "footwear": occ_data.get("footwear", []),
        "styling_tips": occ_data.get("tips", ""),
        "available_occasions": OCCASIONS,
    }
