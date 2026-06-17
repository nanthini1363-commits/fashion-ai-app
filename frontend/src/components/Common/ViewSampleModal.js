import React, { useState, useEffect, useRef } from "react";
import { X, Sparkles, RefreshCw, ShoppingBag, ExternalLink, ChevronDown, ChevronUp, Zap } from "lucide-react";
import api from "../../services/api";

// ── PERFECT Color name → hex map (every color the AI returns) ────────────────
const COLOR_HEX = {
  // Pinks
  "Soft Pink":       "#FFB6C1",
  "Blush Pink":      "#FFB7C5",
  "Hot Pink":        "#FF69B4",
  "Rose Pink":       "#FF66CC",
  "Baby Pink":       "#F4C2C2",
  "Dusty Pink":      "#DCAE96",
  "Dusty Rose":      "#DCAE96",
  "Rose Gold":       "#B76E79",
  "Mauve":           "#E0B0C8",
  "Fuchsia":         "#FF00FF",
  "Pink":            "#FF69B4",
  "Deep Pink":       "#FF1493",
  // Purples
  "Lavender":        "#B57BEE",
  "Light Lavender":  "#D8B4FE",
  "Lilac":           "#C8A2C8",
  "Purple":          "#9B59B6",
  "Deep Purple":     "#6A0DAD",
  "Violet":          "#8F00FF",
  "Plum":            "#8E4585",
  "Mauve Purple":    "#9B7099",
  "Pastel Purple":   "#C9B8E8",
  "Amethyst":        "#9966CC",
  // Blues
  "Navy Blue":       "#001F5B",
  "Navy":            "#001F5B",
  "Royal Blue":      "#4169E1",
  "Cobalt Blue":     "#0047AB",
  "Sky Blue":        "#87CEEB",
  "Powder Blue":     "#B0CFE0",
  "Slate Blue":      "#6A7FA8",
  "Steel Blue":      "#4682B4",
  "Light Blue":      "#ADD8E6",
  "Midnight Blue":   "#191970",
  "Deep Navy":       "#0D1B3E",
  "Electric Blue":   "#0066FF",
  "Teal Blue":       "#008080",
  "Indigo":          "#4B0082",
  "Blue":            "#1565C0",
  // Greens
  "Mint Green":      "#98FF98",
  "Sage Green":      "#8FAD88",
  "Forest Green":    "#228B22",
  "Olive Green":     "#6B7C3A",
  "Emerald Green":   "#50C878",
  "Emerald":         "#50C878",
  "Teal":            "#008080",
  "Deep Green":      "#006400",
  "Lime Green":      "#32CD32",
  "Jade Green":      "#00A86B",
  "Mint":            "#98FF98",
  "Green":           "#2E7D32",
  "Olive":           "#808000",
  // Reds
  "Red":             "#CC0000",
  "Deep Red":        "#8B0000",
  "Maroon":          "#800000",
  "Burgundy":        "#800020",
  "Wine Red":        "#722F37",
  "Wine":            "#722F37",
  "Scarlet":         "#FF2400",
  "Crimson":         "#DC143C",
  "Cherry Red":      "#990000",
  // Oranges & Yellows
  "Coral":           "#FF7F50",
  "Orange":          "#FF8C00",
  "Rust":            "#B7410E",
  "Rust Orange":     "#B7410E",
  "Terracotta":      "#CC6633",
  "Burnt Orange":    "#CC5500",
  "Peach":           "#FFCBA4",
  "Mustard":         "#E1AA3E",
  "Mustard Yellow":  "#E1AA3E",
  "Gold":            "#FFD700",
  "Golden Yellow":   "#FFD700",
  "Yellow":          "#FFD700",
  "Caramel":         "#C68642",
  "Camel":           "#C19A6B",
  "Amber":           "#FFBF00",
  "Saffron":         "#FF9933",
  "Tangerine":       "#F28500",
  // Neutrals
  "White":           "#F5F5F5",
  "Off White":       "#FAF9F6",
  "Ivory":           "#FFFFF0",
  "Cream":           "#FFFDD0",
  "Beige":           "#F5F5DC",
  "Champagne":       "#F7E7CE",
  "Light Beige":     "#F5EED6",
  "Linen":           "#FAF0E6",
  // Greys & Browns
  "Charcoal":        "#36454F",
  "Dark Grey":       "#555555",
  "Grey":            "#808080",
  "Gray":            "#808080",
  "Light Grey":      "#D3D3D3",
  "Slate":           "#708090",
  "Silver":          "#C0C0C0",
  "Brown":           "#8B4513",
  "Dark Brown":      "#4A2C2A",
  "Chocolate":       "#7B3F00",
  "Tan":             "#D2B48C",
  "Taupe":           "#483C32",
  "Khaki":           "#C3B091",
  // Blacks
  "Black":           "#2A2A2A",
  "Jet Black":       "#1A1A1A",
  "Off Black":       "#333333",
  // Metallics
  "Rose Gold":       "#B76E79",
  "Copper":          "#B87333",
  "Bronze":          "#CD7F32",
  // Special
  "Turquoise":       "#40E0D0",
  "Aqua":            "#00FFFF",
  "Cyan":            "#00BCD4",
};

function getHex(name) {
  if (!name) return "#9B59B6";
  // Already a valid hex → return it directly
  if (/^#[0-9A-Fa-f]{6}$/.test(name)) return name;
  // Direct match (case-sensitive)
  if (COLOR_HEX[name]) return COLOR_HEX[name];
  // Case-insensitive exact match
  const lower = name.toLowerCase().trim();
  for (const [k, v] of Object.entries(COLOR_HEX)) {
    if (k.toLowerCase() === lower) return v;
  }
  // Partial match — name contains key
  for (const [k, v] of Object.entries(COLOR_HEX)) {
    if (lower.includes(k.toLowerCase())) return v;
  }
  // Partial match — key contains name
  for (const [k, v] of Object.entries(COLOR_HEX)) {
    if (k.toLowerCase().includes(lower)) return v;
  }
  return "#9B59B6"; // fallback purple
}

// Convert hex → readable name if AI returns hex
function getColorName(name) {
  if (!name) return "Color";
  if (!/^#[0-9A-Fa-f]{6}$/i.test(name)) return name; // already a name
  const hexLower = name.toLowerCase();
  for (const [k, v] of Object.entries(COLOR_HEX)) {
    if (v.toLowerCase() === hexLower) return k;
  }
  const common = {
    "#000000":"Black","#ffffff":"White","#ff0000":"Red",
    "#00ff00":"Green","#0000ff":"Blue","#ffff00":"Yellow",
  };
  return common[hexLower] || name;
}

// ── Style options ─────────────────────────────────────────────────────────────
const STYLES = [
  {
    key:"indian", label:"Indian 🇮🇳",
    sub:"Ethnic · Traditional",
    ex:{ female:"Saree, Lehenga, Anarkali, Kurti", male:"Kurta, Sherwani, Nehru Jacket" },
    color:"#ea580c", bg:"rgba(234,88,12,0.09)", bdr:"rgba(234,88,12,0.3)",
  },
  {
    key:"western", label:"Western 🌍",
    sub:"Modern · Korean · Y2K · 2026",
    ex:{ female:"Dress, Korean Set, Co-ord, Jumpsuit", male:"Suit, K-Fashion, Streetwear" },
    color:"#2563eb", bg:"rgba(37,99,235,0.09)", bdr:"rgba(37,99,235,0.3)",
  },
];

const OCC_I = { Wedding:"💒", Party:"🎉", Office:"💼", Casual:"👕", Sports:"🏃", Date:"🌹" };

function gSearch(kw, g) {
  const k = (kw || "").toLowerCase();
  const p = (g === "male" || g === "men") ? "men " : "women ";
  if (k.startsWith("men ") || k.startsWith("women ")) return kw;
  return p + kw;
}

function priceRange(platform, kw, g, style) {
  const k = (kw || "").toLowerCase();
  const ethnic = style === "indian";
  const male = g === "male" || g === "men";
  let base = 1000;
  if (ethnic) {
    if (k.includes("sherwani") || k.includes("achkan"))       base = 6000;
    else if (k.includes("lehenga") || k.includes("bridal"))   base = 4500;
    else if (k.includes("saree") || k.includes("silk"))       base = 2000;
    else if (k.includes("anarkali") || k.includes("sharara")) base = 2000;
    else if (k.includes("kurta"))                             base = male ? 800 : 700;
    else if (k.includes("kurti") || k.includes("salwar"))     base = 600;
    else                                                        base = 1200;
  } else {
    if (k.includes("suit") || k.includes("tuxedo"))           base = male ? 3500 : 2500;
    else if (k.includes("blazer"))                            base = 2000;
    else if (k.includes("korean") || k.includes("oversized")) base = 1500;
    else if (k.includes("sequin") || k.includes("bodycon"))   base = 1500;
    else if (k.includes("dress") || k.includes("midi"))       base = 1200;
    else if (k.includes("co-ord") || k.includes("set"))       base = 1400;
    else if (k.includes("track") || k.includes("jogger"))     base = 900;
    else if (k.includes("sports") || k.includes("gym"))       base = 800;
    else                                                        base = 1000;
  }
  const m = {
    myntra:  { min:0.85, max:1.9  },
    amazon:  { min:0.65, max:1.35 },
    flipkart:{ min:0.55, max:1.1  },
    ajio:    { min:1.0,  max:2.3  },
    meesho:  { min:0.28, max:0.65 },
  }[platform] || { min:0.8, max:1.5 };
  return {
    min: Math.round(base * m.min / 100) * 100,
    max: Math.round(base * m.max / 100) * 100,
  };
}
const fmt = n => "₹" + n.toLocaleString("en-IN");

const SHOPS = [
  { name:"Myntra",   e:"👗", c:"#FF3F6C", bg:"rgba(255,63,108,0.1)",  bdr:"rgba(255,63,108,0.3)",  k:"myntra",
    url:(kw,g)=>`https://www.myntra.com/${encodeURIComponent(gSearch(kw,g).replace(/\s+/g,"-"))}`, bdg:"🇮🇳 #1 India" },
  { name:"Amazon",   e:"📦", c:"#FF9900", bg:"rgba(255,153,0,0.1)",   bdr:"rgba(255,153,0,0.3)",   k:"amazon",
    url:(kw,g)=>`https://www.amazon.in/s?k=${encodeURIComponent(gSearch(kw,g))}&i=apparel`,        bdg:"🚀 Fast Ship" },
  { name:"Flipkart", e:"🛒", c:"#2874F0", bg:"rgba(40,116,240,0.1)",  bdr:"rgba(40,116,240,0.3)",  k:"flipkart",
    url:(kw,g)=>`https://www.flipkart.com/search?q=${encodeURIComponent(gSearch(kw,g))}`,          bdg:"💰 Best Deal" },
  { name:"Ajio",     e:"✨", c:"#E84393", bg:"rgba(232,67,147,0.1)",  bdr:"rgba(232,67,147,0.3)",  k:"ajio",
    url:(kw,g)=>`https://www.ajio.com/search/?text=${encodeURIComponent(gSearch(kw,g))}`,          bdg:"🎨 Premium" },
  { name:"Meesho",   e:"🏷️", c:"#9B2FAE", bg:"rgba(155,47,174,0.1)",  bdr:"rgba(155,47,174,0.3)",  k:"meesho",
    url:(kw,g)=>`https://www.meesho.com/search?q=${encodeURIComponent(gSearch(kw,g))}`,            bdg:"💸 Cheapest" },
];

function Sk({ w="100%", h=14, r=6 }) {
  return <div style={{ width:w, height:h, borderRadius:r,
    background:"linear-gradient(90deg,var(--p100) 25%,var(--p50) 50%,var(--p100) 75%)",
    backgroundSize:"200% 100%", animation:"shimmer 1.4s infinite" }} />;
}

function ShopCard({ site, kw, g, style }) {
  const p = priceRange(site.k, kw, g, style);
  return (
    <a href={site.url(kw, g)} target="_blank" rel="noreferrer"
      style={{ display:"flex", flexDirection:"column", gap:5, padding:"10px 12px",
        borderRadius:12, border:`1px solid ${site.bdr}`, background:site.bg,
        textDecoration:"none", cursor:"pointer", transition:"transform 0.18s" }}
      onMouseEnter={e=>{ e.currentTarget.style.transform="translateY(-2px)"; }}
      onMouseLeave={e=>{ e.currentTarget.style.transform="none"; }}>
      <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between" }}>
        <div style={{ display:"flex", alignItems:"center", gap:5 }}>
          <span style={{ fontSize:"0.9rem" }}>{site.e}</span>
          <span style={{ fontSize:"0.8rem", fontWeight:700, color:site.c }}>{site.name}</span>
        </div>
        <ExternalLink size={10} color={site.c} />
      </div>
      <div>
        <p style={{ fontSize:"0.62rem", color:"var(--txt3)", marginBottom:1 }}>Est. price</p>
        <p style={{ fontSize:"0.9rem", fontWeight:700, color:"var(--txt)" }}>
          {fmt(p.min)} <span style={{ fontSize:"0.65rem", color:"var(--txt3)" }}>– {fmt(p.max)}</span>
        </p>
      </div>
      <span style={{ fontSize:"0.6rem", color:site.c, padding:"1px 6px",
        borderRadius:20, background:"rgba(255,255,255,0.5)", display:"inline-block" }}>
        {site.bdg}
      </span>
    </a>
  );
}

function OutfitCard({ outfit, image, idx, gender, style, occasion }) {
  const [loaded, setLoaded] = useState(false);
  const [imgErr, setImgErr] = useState(false);
  const [shop, setShop]     = useState(false);
  const kw   = outfit.keywords?.[0] || outfit.name || "dress";
  const male = gender === "male" || gender === "men";

  // Build color objects with correct hex
  const colors = (outfit.colors || []).map(c => ({
    name: getColorName(c),
    hex:  getHex(c),
  }));

  return (
    <div style={{ background:"var(--surf)", border:"1px solid var(--bdr)",
      borderRadius:18, overflow:"hidden", transition:"all 0.22s" }}
      onMouseEnter={e=>{ e.currentTarget.style.borderColor="var(--bdr-h)";
        e.currentTarget.style.transform="translateY(-4px)";
        e.currentTarget.style.boxShadow="0 16px 40px rgba(147,51,234,0.14)"; }}
      onMouseLeave={e=>{ e.currentTarget.style.borderColor="var(--bdr)";
        e.currentTarget.style.transform="none";
        e.currentTarget.style.boxShadow="none"; }}>

      {/* Image */}
      <div style={{ position:"relative", height:280,
        background:`linear-gradient(135deg,${
          ["var(--p100)","rgba(192,132,252,0.2)","var(--p50)"][idx%3]
        },var(--bg2))`, overflow:"hidden" }}>
        {image && !imgErr ? (
          <>
            {!loaded && (
              <div style={{ position:"absolute", inset:0, display:"flex",
                alignItems:"center", justifyContent:"center" }}>
                <div style={{ width:26, height:26, borderRadius:"50%",
                  border:"2.5px solid var(--p300)", borderTopColor:"var(--p600)",
                  animation:"spin 0.8s linear infinite" }} />
              </div>
            )}
            <img src={image.url} alt={outfit.name}
              onLoad={() => setLoaded(true)}
              onError={() => setImgErr(true)}
              style={{ width:"100%", height:"100%", objectFit:"cover",
                objectPosition:"center top",
                opacity:loaded ? 1 : 0, transition:"opacity 0.45s" }} />
            {loaded && image.photographer && (
              <div style={{ position:"absolute", bottom:7, right:7,
                background:"rgba(0,0,0,0.65)", borderRadius:6,
                padding:"2px 7px", fontSize:"0.58rem", color:"rgba(255,255,255,0.8)" }}>
                📷 {image.photographer}
              </div>
            )}
          </>
        ) : (
          <div style={{ position:"absolute", inset:0, display:"flex",
            flexDirection:"column", alignItems:"center", justifyContent:"center", gap:8 }}>
            <span style={{ fontSize:"3rem" }}>
              {style === "indian" ? (male ? "🧵" : "🥻") : (male ? "👔" : "👗")}
            </span>
            <p style={{ fontSize:"0.7rem", color:"var(--txt3)", textAlign:"center", padding:"0 20px" }}>
              {!image ? "Add Unsplash key to .env for real photos" : "Photo loading…"}
            </p>
          </div>
        )}

        {/* Number badge */}
        <div style={{ position:"absolute", top:10, left:10, width:26, height:26,
          borderRadius:"50%", background:"linear-gradient(135deg,var(--p500),var(--p700))",
          display:"flex", alignItems:"center", justifyContent:"center",
          fontSize:"0.72rem", fontWeight:700, color:"#fff",
          boxShadow:"0 2px 8px rgba(147,51,234,0.4)" }}>
          {idx + 1}
        </div>

        {/* Style badge */}
        <div style={{ position:"absolute", top:10, right:10, padding:"3px 9px", borderRadius:20,
          background:style === "indian" ? "rgba(234,88,12,0.9)" : "rgba(37,99,235,0.9)",
          fontSize:"0.6rem", fontWeight:700, color:"#fff" }}>
          {style === "indian" ? "🇮🇳 Indian" : "🌍 Western"}
        </div>

        {/* Occasion badge */}
        <div style={{ position:"absolute", bottom:8, left:8, padding:"3px 9px", borderRadius:20,
          background:"rgba(147,51,234,0.85)", fontSize:"0.6rem", fontWeight:600, color:"#fff" }}>
          {OCC_I[occasion]} {occasion}
        </div>
      </div>

      {/* Content */}
      <div style={{ padding:16 }}>
        <h4 style={{ marginBottom:5, fontSize:"0.96rem", color:"var(--p700)",
          fontFamily:"var(--fh)" }}>{outfit.name}</h4>
        <p style={{ fontSize:"0.79rem", lineHeight:1.6, marginBottom:10,
          color:"var(--txt2)" }}>{outfit.description}</p>

        {outfit.why_it_works && (
          <div style={{ padding:"7px 10px", borderRadius:10,
            background:"var(--p50)", border:"1px solid var(--p200)",
            fontSize:"0.72rem", color:"var(--p700)", marginBottom:10,
            display:"flex", gap:5, alignItems:"flex-start" }}>
            <Sparkles size={11} style={{ flexShrink:0, marginTop:2 }} />
            {outfit.why_it_works}
          </div>
        )}

        {/* ── Colors — FIXED: shows real colors not grey ── */}
        {colors.length > 0 && (
          <div style={{ marginBottom:12 }}>
            <p style={{ fontSize:"0.62rem", fontWeight:700, color:"var(--txt3)",
              textTransform:"uppercase", letterSpacing:"0.08em", marginBottom:8 }}>
              Color Palette
            </p>
            <div style={{ display:"flex", flexWrap:"wrap", gap:10 }}>
              {colors.map((c, i) => (
                <div key={i} style={{ display:"flex", flexDirection:"column",
                  alignItems:"center", gap:4 }}>
                  <div style={{
                    width: 32, height: 32, borderRadius:"50%",
                    background: c.hex,
                    border: "2.5px solid rgba(255,255,255,0.8)",
                    boxShadow: "0 2px 8px rgba(0,0,0,0.2)",
                    flexShrink: 0,
                  }} title={c.name} />
                  <span style={{ fontSize:"0.65rem", color:"var(--txt2)",
                    textAlign:"center", maxWidth:60, lineHeight:1.2 }}>
                    {c.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Shop button */}
        <button onClick={() => setShop(!shop)} style={{
          width:"100%", padding:"9px 14px", borderRadius:12, cursor:"pointer",
          background:shop
            ? "linear-gradient(135deg,var(--p500),var(--p700))"
            : "linear-gradient(135deg,var(--p100),var(--p200))",
          border:"1px solid var(--p300)",
          color:shop ? "#fff" : "var(--p700)",
          fontSize:"0.82rem", fontWeight:600,
          display:"flex", alignItems:"center", justifyContent:"center",
          gap:7, transition:"all 0.22s", marginBottom:shop ? 12 : 0,
          fontFamily:"var(--fb)",
        }}>
          <ShoppingBag size={13} />
          {shop ? "Hide Links" : "🛍️ Shop This Look"}
          {shop ? <ChevronUp size={11} /> : <ChevronDown size={11} />}
        </button>

        {shop && (
          <div>
            <div style={{ padding:"7px 10px", borderRadius:9,
              background:"var(--bg2)", border:"1px solid var(--bdr)", marginBottom:9 }}>
              <div style={{ display:"flex", alignItems:"center", gap:6, flexWrap:"wrap" }}>
                <span style={{ fontSize:"0.62rem", color:"var(--txt3)" }}>🔍 Searching:</span>
                <span style={{ fontSize:"0.68rem", color:"var(--p700)", fontStyle:"italic" }}>
                  "{gSearch(kw, gender)}"
                </span>
                <span style={{ fontSize:"0.62rem", padding:"1px 7px", borderRadius:20,
                  background:style === "indian" ? "rgba(234,88,12,0.12)" : "rgba(37,99,235,0.12)",
                  color:style === "indian" ? "#ea580c" : "#2563eb", fontWeight:600 }}>
                  {style === "indian" ? "Indian" : "Western"} · {gender}
                </span>
              </div>
            </div>
            <div style={{ display:"flex", alignItems:"center", gap:5, marginBottom:7 }}>
              <div style={{ flex:1, height:1, background:"var(--bdr)" }} />
              <span style={{ fontSize:"0.6rem", color:"var(--txt3)", whiteSpace:"nowrap" }}>
                💰 Price Comparison
              </span>
              <div style={{ flex:1, height:1, background:"var(--bdr)" }} />
            </div>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:6 }}>
              {SHOPS.map(s => (
                <ShopCard key={s.name} site={s} kw={kw} g={gender} style={style} />
              ))}
            </div>
            <p style={{ fontSize:"0.58rem", color:"var(--txt3)", marginTop:7, textAlign:"center" }}>
              * Estimated prices. Click to see real prices &amp; buy.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

function Loading() {
  return (
    <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(280px,1fr))", gap:20 }}>
      {[0,1,2].map(i => (
        <div key={i} style={{ background:"var(--surf)", border:"1px solid var(--bdr)",
          borderRadius:18, overflow:"hidden" }}>
          <div style={{ height:280,
            background:"linear-gradient(90deg,var(--p100) 25%,var(--p50) 50%,var(--p100) 75%)",
            backgroundSize:"200% 100%", animation:"shimmer 1.4s infinite" }} />
          <div style={{ padding:16, display:"flex", flexDirection:"column", gap:10 }}>
            <Sk h={15} w="65%" /><Sk /><Sk w="80%" /><Sk /><Sk h={34} r={12} />
          </div>
        </div>
      ))}
    </div>
  );
}

// ══ MAIN MODAL ════════════════════════════════════════════════════════════════
export default function ViewSampleModal({
  isOpen, onClose,
  gender, skinTone, bodyType, occasion, skinHex="#D2C1B8",
}) {
  const [style, setStyle]     = useState("indian");
  const [loading, setLoading] = useState(false);
  const [outfits, setOutfits] = useState([]);
  const [images,  setImages]  = useState([]);
  const [error,   setError]   = useState("");
  const [fetched, setFetched] = useState(false);
  const callN = useRef(0);

  const MSGS = [
    "Analyzing your profile…",
    "Finding 2026 trending outfits…",
    "Matching colours to your skin tone…",
    "Curating occasion-perfect looks…",
    "Almost ready ✨",
  ];
  const [mIdx, setMIdx] = useState(0);

  useEffect(() => {
    if (!loading) return;
    const t = setInterval(() => setMIdx(p => (p + 1) % MSGS.length), 1800);
    return () => clearInterval(t);
  }, [loading]); // eslint-disable-line

  useEffect(() => {
    if (isOpen && !fetched && !loading) go(style);
  }, [isOpen]); // eslint-disable-line

  useEffect(() => {
    const h = e => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [onClose]);

  const go = async s => {
    callN.current += 1;
    const hints = [
      "Focus on 2026 trending styles on Indian ecommerce.",
      "Focus on classic elegant styles on Myntra and Amazon.",
      "Focus on affordable trendy styles on Meesho and Flipkart.",
      "Focus on premium designer styles on Ajio.",
      "Focus on bold Gen Z statement styles 2026.",
      "Focus on minimalist comfortable everyday styles.",
    ];
    const hint = hints[(callN.current - 1) % hints.length];
    setLoading(true); setError(""); setOutfits([]); setImages([]); setMIdx(0);
    try {
      const res = await api.post("/api/recommend-visuals", {
        gender, skinTone, bodyType, occasion, skinHex,
        stylePreference: s || style,
        varietyHint: hint,
        callNumber: callN.current,
      });
      setOutfits(res.data.outfits || []);
      setImages(res.data.images  || []);
      setFetched(true);
    } catch (err) {
      const msg = err.response?.data?.error || "Failed to get recommendations.";
      // Show helpful message for quota errors
      if (msg.toLowerCase().includes("quota") || msg.toLowerCase().includes("rate") || msg.toLowerCase().includes("limit")) {
        setError("⏱️ Groq API daily limit reached. Please wait a few minutes and try again, or get a new free API key from console.groq.com");
      } else {
        setError(msg);
      }
    } finally { setLoading(false); }
  };

  const switchStyle = k => {
    if (k === style || loading) return;
    setStyle(k); setFetched(false); setOutfits([]); setImages([]);
    callN.current = 0;
    setTimeout(() => go(k), 40);
  };

  if (!isOpen) return null;

  const male = gender === "male" || gender === "men";
  const activeStyle = STYLES.find(s => s.key === style);

  return (
    <>
      <div onClick={onClose} style={{ position:"fixed", inset:0, zIndex:1000,
        background:"rgba(15,8,30,0.88)", backdropFilter:"blur(10px)",
        animation:"fadeIn 0.22s ease" }} />

      <div style={{ position:"fixed", inset:0, zIndex:1001,
        display:"flex", alignItems:"flex-start", justifyContent:"center",
        padding:"16px", overflowY:"auto", pointerEvents:"none" }}>
        <div style={{
          width:"100%", maxWidth:1060,
          background:"var(--surf)", borderRadius:24,
          border:"1px solid var(--bdr-h)",
          boxShadow:"0 0 0 1px rgba(168,85,247,0.08),0 30px 90px rgba(0,0,0,0.3)",
          overflow:"hidden",
          animation:"scaleIn 0.38s cubic-bezier(0.34,1.56,0.64,1)",
          pointerEvents:"all", marginTop:16, marginBottom:40,
        }}>

          {/* Header */}
          <div style={{ padding:"18px 24px",
            background:"linear-gradient(135deg,var(--p50),var(--bg2))",
            borderBottom:"1px solid var(--bdr)",
            display:"flex", alignItems:"center", justifyContent:"space-between",
            gap:12, flexWrap:"wrap" }}>
            <div style={{ display:"flex", alignItems:"center", gap:12 }}>
              <div style={{ width:40, height:40, borderRadius:12,
                background:"linear-gradient(135deg,var(--p500),var(--p700))",
                display:"flex", alignItems:"center", justifyContent:"center",
                boxShadow:"0 4px 14px rgba(147,51,234,0.38)" }}>
                <Zap size={18} color="#fff" />
              </div>
              <div>
                <h3 style={{ marginBottom:4, fontSize:"1.05rem", color:"var(--txt)" }}>
                  AI Style Recommendations
                </h3>
                <div style={{ display:"flex", gap:5, flexWrap:"wrap", alignItems:"center" }}>
                  {[{ l:skinTone, c:skinHex },{ l:bodyType },{ l:gender },{ l:occasion }].map((t,i) => (
                    <span key={i} style={{ display:"inline-flex", alignItems:"center", gap:3,
                      padding:"2px 9px", borderRadius:20,
                      background:"var(--p50)", border:"1px solid var(--p200)",
                      fontSize:"0.67rem", color:"var(--p700)", fontWeight:500 }}>
                      {t.c && <div style={{ width:8, height:8, borderRadius:"50%", background:t.c }} />}
                      {t.l}
                    </span>
                  ))}
                  <span style={{ fontSize:"0.88rem" }}>{OCC_I[occasion]}</span>
                </div>
              </div>
            </div>
            <div style={{ display:"flex", gap:8, alignItems:"center" }}>
              {!loading && fetched && (
                <button onClick={() => go(style)} style={{
                  display:"flex", alignItems:"center", gap:6,
                  padding:"8px 15px", borderRadius:20,
                  background:"var(--p50)", border:"1px solid var(--p300)",
                  color:"var(--p700)", fontSize:"0.8rem", fontWeight:600,
                  cursor:"pointer", fontFamily:"var(--fb)", transition:"all var(--tr)",
                }}>
                  <RefreshCw size={12} /> New Outfits
                </button>
              )}
              <button onClick={onClose} style={{ width:34, height:34, borderRadius:"50%",
                background:"var(--bg2)", border:"1px solid var(--bdr)",
                display:"flex", alignItems:"center", justifyContent:"center",
                cursor:"pointer", color:"var(--txt3)" }}>
                <X size={15} />
              </button>
            </div>
          </div>

          {/* Style selector */}
          <div style={{ padding:"14px 24px", background:"var(--bg2)",
            borderBottom:"1px solid var(--bdr)" }}>
            <p style={{ fontSize:"0.65rem", color:"var(--txt3)", marginBottom:9,
              textTransform:"uppercase", letterSpacing:"0.1em", fontWeight:700 }}>
              Choose Style Preference
            </p>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10, maxWidth:520 }}>
              {STYLES.map(opt => {
                const a = style === opt.key;
                return (
                  <button key={opt.key} onClick={() => switchStyle(opt.key)}
                    disabled={loading}
                    style={{ padding:"12px 14px", borderRadius:12,
                      cursor:loading ? "not-allowed" : "pointer", textAlign:"left",
                      border:a ? `2px solid ${opt.color}` : "1.5px solid var(--bdr)",
                      background:a ? opt.bg : "var(--surf)",
                      transition:"all var(--tr)", opacity:loading ? 0.6 : 1,
                      boxShadow:a ? `0 0 18px ${opt.bg}` : "none",
                      fontFamily:"var(--fb)" }}>
                    <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:3 }}>
                      <p style={{ fontSize:"0.88rem", fontWeight:700,
                        color:a ? opt.color : "var(--txt)", margin:0 }}>{opt.label}</p>
                      {a && <div style={{ marginLeft:"auto", width:16, height:16,
                        borderRadius:"50%", background:opt.color,
                        display:"flex", alignItems:"center", justifyContent:"center",
                        fontSize:"0.58rem", color:"#fff", fontWeight:700 }}>✓</div>}
                    </div>
                    <p style={{ fontSize:"0.65rem", color:"var(--txt3)", margin:"0 0 3px" }}>
                      {opt.sub}
                    </p>
                    <p style={{ fontSize:"0.65rem", color:"var(--txt3)", margin:0 }}>
                      {male ? opt.ex.male : opt.ex.female}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Body */}
          <div style={{ padding:24 }}>
            {loading && (
              <div>
                <div style={{ textAlign:"center", padding:"18px 0 26px" }}>
                  <div style={{ width:50, height:50, borderRadius:"50%",
                    margin:"0 auto 12px",
                    background:"linear-gradient(135deg,var(--p500),var(--p700))",
                    display:"flex", alignItems:"center", justifyContent:"center",
                    boxShadow:"0 0 24px rgba(147,51,234,0.4)",
                    animation:"pulse 2s ease infinite" }}>
                    <Sparkles size={20} color="#fff" />
                  </div>
                  <p style={{ color:"var(--p600)", fontSize:"0.9rem",
                    fontWeight:600, marginBottom:3 }}>{MSGS[mIdx]}</p>
                  <p style={{ color:"var(--txt3)", fontSize:"0.74rem" }}>
                    Finding {style === "indian" ? "🇮🇳 Indian ethnic" : "🌍 Western/Korean"} looks for {occasion}…
                  </p>
                </div>
                <Loading />
              </div>
            )}

            {!loading && error && (
              <div style={{ textAlign:"center", padding:"44px 24px",
                border:"1.5px dashed var(--bdr)", borderRadius:18 }}>
                <div style={{ fontSize:"2.5rem", marginBottom:12 }}>⚠️</div>
                <h4 style={{ marginBottom:7, color:"var(--err)" }}>Something went wrong</h4>
                <p style={{ color:"var(--txt3)", marginBottom:22,
                  maxWidth:460, margin:"0 auto 22px", lineHeight:1.6 }}>{error}</p>
                {error.includes("Groq") || error.includes("quota") ? (
                  <div style={{ marginBottom:16 }}>
                    <p style={{ fontSize:"0.8rem", color:"var(--p600)", fontWeight:600, marginBottom:8 }}>
                      🔑 Get a free Groq API key:
                    </p>
                    <a href="https://console.groq.com" target="_blank" rel="noreferrer"
                      style={{ padding:"8px 20px", borderRadius:20,
                        background:"linear-gradient(135deg,var(--p500),var(--p700))",
                        color:"#fff", fontSize:"0.82rem", fontWeight:600,
                        textDecoration:"none", display:"inline-block" }}>
                      console.groq.com →
                    </a>
                  </div>
                ) : null}
                <button onClick={() => go(style)} className="btn btn-primary">Try Again</button>
              </div>
            )}

            {!loading && !error && outfits.length > 0 && (
              <div>
                <div style={{ marginBottom:16, display:"flex", alignItems:"center",
                  justifyContent:"space-between", flexWrap:"wrap", gap:10 }}>
                  <div>
                    <p className="eyebrow" style={{ marginBottom:3 }}>
                      {activeStyle?.label} · {occasion} {OCC_I[occasion]} · 3 Looks
                    </p>
                    <h4 style={{ fontSize:"0.96rem", color:"var(--txt)" }}>
                      Click <span style={{ color:"var(--p600)" }}>"Shop This Look"</span> to compare prices
                    </h4>
                  </div>
                  <div style={{ display:"flex", gap:4, flexWrap:"wrap" }}>
                    {SHOPS.map(s => (
                      <span key={s.name} style={{ fontSize:"0.6rem", padding:"2px 7px",
                        borderRadius:20, background:s.bg, border:`1px solid ${s.bdr}`, color:s.c }}>
                        {s.e} {s.name}
                      </span>
                    ))}
                  </div>
                </div>

                <div style={{ display:"grid",
                  gridTemplateColumns:"repeat(auto-fit,minmax(290px,1fr))", gap:18 }}>
                  {outfits.map((o, i) => (
                    <OutfitCard key={i} outfit={o} image={images[i]}
                      idx={i} gender={gender} style={style} occasion={occasion} />
                  ))}
                </div>

                <div style={{ marginTop:16, padding:"10px 14px",
                  background:"var(--bg2)", borderRadius:12, border:"1px solid var(--bdr)",
                  display:"flex", alignItems:"center", gap:8,
                  fontSize:"0.72rem", color:"var(--txt3)", flexWrap:"wrap" }}>
                  <ShoppingBag size={12} color="var(--p500)" />
                  All links search{" "}
                  <strong style={{ color:"var(--p600)", textTransform:"capitalize" }}>
                    {gender}'s {style} clothing
                  </strong>
                  {" "}· Click{" "}
                  <strong style={{ color:"var(--p600)" }}>New Outfits</strong>
                  {" "}for fresh 2026 trends
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes shimmer{0%{background-position:-200% 0}100%{background-position:200% 0}}
        @keyframes spin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}
        @keyframes fadeIn{from{opacity:0}to{opacity:1}}
        @keyframes scaleIn{from{opacity:0;transform:scale(0.93)}to{opacity:1;transform:scale(1)}}
        @keyframes pulse{0%,100%{opacity:1}50%{opacity:0.8}}
      `}</style>
    </>
  );
}
