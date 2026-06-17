import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import Navbar from "../components/Common/Navbar";
import GenderSelector from "../components/Common/GenderSelector";
import ImageUploader from "../components/Common/ImageUploader";
import StepIndicator from "../components/Common/StepIndicator";
import ViewSampleModal from "../components/Common/ViewSampleModal";
import { stylingService, skinToneService, bodyTypeService } from "../services/api";
import { ArrowLeft, ArrowRight, RotateCcw, Sparkles, ShoppingBag, ExternalLink } from "lucide-react";

const STEPS = ["Gender", "Photos", "Occasion", "Results"];
const OCCASIONS = ["Casual", "Party", "Office", "Wedding", "Sports", "Date"];
const OCC_ICONS = { Casual:"👕", Party:"🎉", Office:"💼", Wedding:"💒", Sports:"🏃", Date:"🌹" };

// ── Color map ─────────────────────────────────────────────────────────────────
const COLOR_MAP = {
  "Soft Pink":"#FFB6C1","Blush Pink":"#FFB7C5","Hot Pink":"#FF69B4","Pink":"#FF69B4",
  "Rose Pink":"#FF66CC","Baby Pink":"#F4C2C2","Dusty Rose":"#DCAE96","Rose Gold":"#B76E79",
  "Mauve":"#E0B0C8","Fuchsia":"#FF00FF","Magenta":"#FF00FF","Deep Pink":"#FF1493",
  "Lavender":"#B57BEE","Lilac":"#C8A2C8","Purple":"#9B59B6","Deep Purple":"#6A0DAD",
  "Violet":"#8F00FF","Plum":"#8E4585","Bright Purple":"#8A2BE2",
  "Navy Blue":"#001F5B","Navy":"#001F5B","Royal Blue":"#4169E1","Cobalt Blue":"#0047AB",
  "Sky Blue":"#87CEEB","Powder Blue":"#B0CFE0","Light Blue":"#ADD8E6",
  "Electric Blue":"#0066FF","Midnight Blue":"#191970","Steel Blue":"#4682B4",
  "Turquoise":"#40E0D0","Teal":"#008080","Cyan":"#00BCD4","Aqua":"#00FFFF","Indigo":"#4B0082",
  "Mint Green":"#98FF98","Mint":"#98FF98","Lime":"#32CD32","Lime Green":"#32CD32",
  "Sage Green":"#8FAD88","Olive Green":"#6B7C3A","Forest Green":"#228B22",
  "Emerald":"#50C878","Emerald Green":"#50C878","Deep Green":"#006400","Green":"#2E7D32",
  "Jade Green":"#00A86B",
  "Red":"#FF0000","Bright Red":"#FF0000","Deep Red":"#8B0000","Scarlet":"#FF2400",
  "Crimson":"#DC143C","Burgundy":"#800020","Wine Red":"#722F37","Coral":"#FF7F50",
  "Orange":"#FF8C00","Rust":"#B7410E","Terracotta":"#CC6633","Burnt Orange":"#CC5500",
  "Peach":"#FFCBA4","Tangerine":"#F28500",
  "Yellow":"#FFD700","Bright Yellow":"#FFD700","Golden Yellow":"#FFD700","Gold":"#FFD700",
  "Mustard":"#E1AA3E","Mustard Yellow":"#E1AA3E","Amber":"#FFBF00","Saffron":"#FF9933",
  "Caramel":"#C68642","Camel":"#C19A6B","Champagne":"#F7E7CE",
  "White":"#F5F5F5","Bright White":"#FFFFFF","Ivory":"#FFFFF0","Cream":"#FFFDD0",
  "Off White":"#FAF9F6","Pearl":"#F0EAD6","Beige":"#F5F5DC",
  "Charcoal":"#36454F","Charcoal Grey":"#36454F","Grey":"#808080","Gray":"#808080",
  "Slate":"#708090","Silver":"#C0C0C0","Stone":"#928E85","Dark Grey":"#555555",
  "Black":"#2A2A2A","Jet Black":"#1A1A1A",
  "Brown":"#8B4513","Dark Brown":"#4A2C2A","Chocolate":"#7B3F00","Tan":"#D2B48C",
  "Taupe":"#483C32","Khaki":"#C3B091","Bronze":"#CD7F32","Copper":"#B87333",
};

function cHex(n) {
  if (!n) return "#9B59B6";
  if (/^#[0-9A-Fa-f]{6}$/.test(n)) return n;
  if (COLOR_MAP[n]) return COLOR_MAP[n];
  const l = n.toLowerCase().trim();
  for (const [k,v] of Object.entries(COLOR_MAP)) { if (k.toLowerCase()===l) return v; }
  for (const [k,v] of Object.entries(COLOR_MAP)) { if (l.includes(k.toLowerCase())) return v; }
  for (const [k,v] of Object.entries(COLOR_MAP)) { if (k.toLowerCase().includes(l)) return v; }
  return "#9B59B6";
}

// Shopping platforms
const SHOPS = [
  { name:"Myntra",   e:"👗", c:"#FF3F6C", url:(q,g)=>`https://www.myntra.com/${encodeURIComponent((g==="male"?"men-":"women-")+q.replace(/\s+/g,"-"))}` },
  { name:"Amazon",   e:"📦", c:"#FF9900", url:(q,g)=>`https://www.amazon.in/s?k=${encodeURIComponent((g==="male"?"men ":"women ")+q)}&i=apparel` },
  { name:"Flipkart", e:"🛒", c:"#2874F0", url:(q,g)=>`https://www.flipkart.com/search?q=${encodeURIComponent((g==="male"?"men ":"women ")+q)}` },
  { name:"Ajio",     e:"✨", c:"#E84393", url:(q,g)=>`https://www.ajio.com/search/?text=${encodeURIComponent((g==="male"?"men ":"women ")+q)}` },
  { name:"Meesho",   e:"🏷️", c:"#9B2FAE", url:(q,g)=>`https://www.meesho.com/search?q=${encodeURIComponent((g==="male"?"men ":"women ")+q)}` },
];


// ── Quick shop links for accessories and footwear ─────────────────────────
const ACC_SHOPS = [
  { name:"Myntra",   c:"#FF3F6C", url: q => `https://www.myntra.com/${encodeURIComponent(q).replace(/%20/g,"-")}` },
  { name:"Amazon",   c:"#FF9900", url: q => `https://www.amazon.in/s?k=${encodeURIComponent(q)}` },
  { name:"Flipkart", c:"#2874F0", url: q => `https://www.flipkart.com/search?q=${encodeURIComponent(q)}` },
  { name:"Meesho",   c:"#9B2FAE", url: q => `https://www.meesho.com/search?q=${encodeURIComponent(q)}` },
];

function ShopTag({ item, gender }) {
  const [open, setOpen] = React.useState(false);
  const g = (gender === "male" || gender === "men") ? "men " : "women ";
  const q = g + item;
  return (
    <div style={{ marginBottom: 4 }}>
      <div style={{ display:"flex", alignItems:"center", gap:6, flexWrap:"wrap" }}>
        <span style={{
          padding:"5px 12px", borderRadius:20,
          border:"1px solid var(--bdr)", background:"var(--surf)",
          fontSize:"0.78rem", color:"var(--txt2)",
        }}>{item}</span>
        <button onClick={() => setOpen(!open)} style={{
          display:"flex", alignItems:"center", gap:4,
          padding:"4px 10px", borderRadius:20, cursor:"pointer",
          background: open ? "linear-gradient(135deg,var(--p500),var(--p700))" : "var(--p50)",
          border:"1px solid var(--p300)",
          color: open ? "#fff" : "var(--p700)",
          fontSize:"0.7rem", fontWeight:600,
          fontFamily:"var(--fb)", transition:"all 0.2s",
        }}>
          🛒 {open ? "Hide" : "Shop"}
        </button>
      </div>
      {open && (
        <div style={{
          marginTop:6, marginLeft:4, display:"flex", flexWrap:"wrap", gap:5,
          padding:"8px 10px", borderRadius:10,
          background:"var(--bg2)", border:"1px solid var(--bdr)",
        }}>
          {ACC_SHOPS.map(s => (
            <a key={s.name} href={s.url(q)} target="_blank" rel="noreferrer" style={{
              display:"flex", alignItems:"center", gap:4,
              padding:"4px 10px", borderRadius:20,
              background:`${s.c}15`, border:`1px solid ${s.c}40`,
              textDecoration:"none", fontSize:"0.7rem",
              fontWeight:600, color:s.c, transition:"transform 0.15s",
            }}
            onMouseEnter={e=>e.currentTarget.style.transform="translateY(-1px)"}
            onMouseLeave={e=>e.currentTarget.style.transform="none"}>
              {s.name} ↗
            </a>
          ))}
        </div>
      )}
    </div>
  );
}

export default function StylingPage() {
  const navigate = useNavigate();
  const [step, setStep]       = useState(0);
  const [gender, setGender]   = useState("female");
  const [prevGender, setPrevGender] = useState(null);
  const [prevSkinTone, setPrevSkinTone] = useState(null);
  const [prevBodyType, setPrevBodyType] = useState(null);
  const [prevSkinHex, setPrevSkinHex]   = useState(null);
  const [usePrev, setUsePrev] = useState(null);
  const [faceF, setFaceF]     = useState(null);
  const [bodyF, setBodyF]     = useState(null);
  const [faceP, setFaceP]     = useState(null);
  const [bodyP, setBodyP]     = useState(null);
  const [occ,   setOcc]       = useState("Casual");
  const [loading, setLoading] = useState(false);
  const [result, setResult]   = useState(null);
  const [modal,  setModal]    = useState(false);
  const [shopOutfit, setShopOutfit] = useState(null);

  // ── Cross-verify gender + load previous results ────────────────────────────
  useEffect(() => {
    Promise.all([
      skinToneService.history().catch(()=>null),
      bodyTypeService.history().catch(()=>null),
    ]).then(([sd, bd]) => {
      const lastSkin = sd?.results?.[0];
      const lastBody = bd?.results?.[0];
      if (lastSkin?.gender) {
        setPrevGender(lastSkin.gender);
        setGender(lastSkin.gender);
      }
      if (lastSkin?.skin_tone)        setPrevSkinTone(lastSkin.skin_tone);
      if (lastSkin?.detected_skin_hex) setPrevSkinHex(lastSkin.detected_skin_hex);
      if (lastBody?.body_type)        setPrevBodyType(lastBody.body_type);
    });
  }, []);

  const canProceed = () => usePrev === true || (usePrev === false && faceF && bodyF);

  const analyze = async () => {
    setLoading(true);
    try {
      const data = await stylingService.analyze({
        gender, occasion: occ,
        usePrevious: usePrev,
        faceImage:   faceF,
        bodyImage:   bodyF,
      });
      setResult(data);
      setStep(3);
      toast.success("Your style is ready! ✨");
    } catch (e) {
      const msg = e.response?.data?.error || "Analysis failed.";
      if (e.response?.data?.requires_upload) {
        toast.error("No previous analysis found. Please upload photos.");
        setUsePrev(false); setStep(1);
      } else { toast.error(msg); }
    } finally { setLoading(false); }
  };

  const reset = () => {
    setStep(0); setUsePrev(null);
    setFaceF(null); setBodyF(null); setFaceP(null); setBodyP(null);
    setOcc("Casual"); setResult(null); setModal(false); setShopOutfit(null);
    if (prevGender) setGender(prevGender);
  };

  return (
    <div className="page-wrapper">
      <Navbar />
      <div className="container page-content">
        <div style={{ maxWidth: 760, margin: "0 auto" }}>

          {/* Header */}
          <div style={{ marginBottom: 32 }}>
            <button className="btn btn-ghost btn-sm"
              onClick={() => navigate("/dashboard")} style={{ marginBottom: 18 }}>
              <ArrowLeft size={14} /> Dashboard
            </button>
            <p className="eyebrow">Complete AI Stylist</p>
            <h2>Personal Styling</h2>
            <p style={{ marginTop: 6 }}>
              Get a complete outfit recommendation — Indian ethnic or Western/Korean styles.
            </p>
          </div>

          <StepIndicator steps={STEPS} current={step} />

          {/* ── Step 0: Gender ── */}
          {step === 0 && (
            <div className="card card-purple">
              {prevGender && (
                <div style={{
                  marginBottom: 18, padding: "10px 14px", borderRadius: 12,
                  background: "var(--p50)", border: "1px solid var(--p200)",
                  display: "flex", alignItems: "center", gap: 8,
                  fontSize: "0.82rem", color: "var(--p700)",
                }}>
                  <Sparkles size={13} />
                  Cross-verified from your skin tone analysis:{" "}
                  <strong style={{ textTransform: "capitalize" }}>{prevGender}</strong>
                </div>
              )}
              {prevSkinTone && (
                <div style={{
                  marginBottom: 16, padding: "10px 14px", borderRadius: 12,
                  background: "var(--bg2)", border: "1px solid var(--bdr)",
                  display: "flex", gap: 10, flexWrap: "wrap",
                }}>
                  {prevSkinTone && <span className="badge badge-purple">🎨 Skin: {prevSkinTone}</span>}
                  {prevBodyType && <span className="badge badge-blue">📐 Body: {prevBodyType}</span>}
                </div>
              )}
              <GenderSelector value={gender} onChange={setGender} />
              <div style={{ marginTop: 26, display: "flex", justifyContent: "flex-end" }}>
                <button className="btn btn-primary" onClick={() => setStep(1)}>
                  Continue <ArrowRight size={14} />
                </button>
              </div>
            </div>
          )}

          {/* ── Step 1: Photos ── */}
          {step === 1 && (
            <div className="card card-purple">
              <h4 style={{ marginBottom: 5 }}>Choose Photo Method</h4>
              <p style={{ marginBottom: 20, fontSize: "0.86rem" }}>
                Use previous results or upload fresh photos.
              </p>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 20 }}>
                {[
                  { v:true,  e:"🔄", t:"Use Previous", d:"Load saved skin & body results" },
                  { v:false, e:"📸", t:"Upload New",   d:"Upload face and body photos"    },
                ].map(o => (
                  <button key={String(o.v)} type="button" onClick={() => setUsePrev(o.v)} style={{
                    padding: "16px 14px", borderRadius: 14, cursor: "pointer", textAlign: "left",
                    border: usePrev===o.v ? "2px solid var(--p500)" : "1.5px solid var(--bdr)",
                    background: usePrev===o.v
                      ? "linear-gradient(135deg,var(--p50),var(--p100))"
                      : "var(--surf)",
                    transition: "all var(--tr)",
                    boxShadow: usePrev===o.v ? "0 4px 16px rgba(147,51,234,0.16)" : "none",
                    fontFamily: "var(--fb)",
                  }}>
                    <div style={{ fontSize: "1.4rem", marginBottom: 8 }}>{o.e}</div>
                    <p style={{
                      fontWeight: 600, fontSize: "0.88rem", marginBottom: 3,
                      color: usePrev===o.v ? "var(--p700)" : "var(--txt)",
                    }}>{o.t}</p>
                    <p style={{ fontSize: "0.76rem", color: "var(--txt3)" }}>{o.d}</p>
                  </button>
                ))}
              </div>

              {usePrev === false && (
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 16 }}>
                  <ImageUploader label="Face Photo" hint="Clear face photo"
                    onChange={f => { setFaceF(f); setFaceP(URL.createObjectURL(f)); }}
                    preview={faceP} onClear={() => { setFaceF(null); setFaceP(null); }} />
                  <ImageUploader label="Full Body Photo" hint="Head to feet visible"
                    onChange={f => { setBodyF(f); setBodyP(URL.createObjectURL(f)); }}
                    preview={bodyP} onClear={() => { setBodyF(null); setBodyP(null); }} />
                </div>
              )}

              <div style={{ display: "flex", gap: 10, justifyContent: "space-between" }}>
                <button className="btn btn-ghost" onClick={() => setStep(0)}>
                  <ArrowLeft size={13} /> Back
                </button>
                <button className="btn btn-primary" onClick={() => setStep(2)} disabled={!canProceed()}>
                  Continue <ArrowRight size={14} />
                </button>
              </div>
            </div>
          )}

          {/* ── Step 2: Occasion ── */}
          {step === 2 && (
            <div className="card card-purple">
              <h4 style={{ marginBottom: 5 }}>Select Occasion</h4>
              <p style={{ marginBottom: 20, fontSize: "0.86rem" }}>What are you dressing for?</p>
              <div style={{
                display: "grid", gridTemplateColumns: "repeat(3,1fr)",
                gap: 10, marginBottom: 22,
              }}>
                {OCCASIONS.map(o => (
                  <button key={o} type="button" onClick={() => setOcc(o)} style={{
                    padding: "15px 10px", borderRadius: 14,
                    cursor: "pointer", textAlign: "center",
                    border: occ===o ? "2px solid var(--p500)" : "1.5px solid var(--bdr)",
                    background: occ===o
                      ? "linear-gradient(135deg,var(--p50),var(--p100))"
                      : "var(--surf)",
                    transition: "all var(--tr)",
                    boxShadow: occ===o ? "0 4px 14px rgba(147,51,234,0.15)" : "none",
                    fontFamily: "var(--fb)",
                  }}>
                    <div style={{ fontSize: "1.5rem", marginBottom: 6 }}>{OCC_ICONS[o]}</div>
                    <p style={{
                      fontSize: "0.83rem", fontWeight: 600, margin: 0,
                      color: occ===o ? "var(--p700)" : "var(--txt2)",
                    }}>{o}</p>
                  </button>
                ))}
              </div>
              <div style={{ display: "flex", gap: 10, justifyContent: "space-between" }}>
                <button className="btn btn-ghost" onClick={() => setStep(1)}>
                  <ArrowLeft size={13} /> Back
                </button>
                <button className="btn btn-primary" onClick={analyze} disabled={loading}>
                  {loading
                    ? <><span className="spinner" style={{ width: 16, height: 16, borderWidth: 2 }} /> Styling…</>
                    : <><Sparkles size={14} /> Generate My Style</>}
                </button>
              </div>
            </div>
          )}

          {/* ── Step 3: Results ── */}
          {step === 3 && result && (
            <div>
              {/* Header card */}
              <div className="card card-purple" style={{ marginBottom: 18 }}>
                <div style={{
                  display: "flex", alignItems: "flex-start",
                  justifyContent: "space-between", flexWrap: "wrap",
                  gap: 14, marginBottom: 16,
                }}>
                  <div>
                    <p className="eyebrow">Personal Style Report</p>
                    <h3 style={{ marginBottom: 8 }}>
                      <span style={{ color: "var(--p600)" }}>{result.occasion}</span> Look
                    </h3>
                    <div style={{ display: "flex", gap: 7, flexWrap: "wrap" }}>
                      <span className="badge badge-purple">Body: {result.body_type}</span>
                      <span className="badge badge-purple">Skin: {result.skin_tone}</span>
                      <span className="badge badge-blue" style={{ textTransform: "capitalize" }}>
                        {result.gender}
                      </span>
                    </div>
                  </div>
                  <span style={{ fontSize: "2.2rem" }}>{OCC_ICONS[result.occasion]}</span>
                </div>

                {result.styling_tips && (
                  <div style={{
                    padding: "11px 14px", background: "var(--p50)",
                    border: "1px solid var(--p200)", borderRadius: 12, marginBottom: 18,
                  }}>
                    <p style={{ fontSize: "0.85rem", color: "var(--p700)", margin: 0 }}>
                      ✨ {result.styling_tips}
                    </p>
                  </div>
                )}

                {/* AI Outfit Visual CTA */}
                <div style={{
                  padding: "15px 18px",
                  background: "linear-gradient(135deg,var(--p50),var(--p100))",
                  border: "1px solid var(--p200)", borderRadius: 14,
                  display: "flex", alignItems: "center",
                  justifyContent: "space-between", flexWrap: "wrap", gap: 12,
                }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <span style={{ fontSize: "1.3rem" }}>🤖</span>
                    <div>
                      <p style={{ fontWeight: 700, color: "var(--p700)", marginBottom: 2, fontSize: "0.88rem" }}>
                        See AI-Generated Outfit Visuals
                      </p>
                      <p style={{ fontSize: "0.74rem", color: "var(--txt3)" }}>
                        3 custom looks with Indian/Korean styles + shopping links
                      </p>
                    </div>
                  </div>
                  <button className="btn btn-primary btn-sm" onClick={() => setModal(true)}>
                    <Sparkles size={13} /> View Sample Outfits
                  </button>
                </div>
              </div>

              {/* Outfits + Colors grid */}
              <div style={{
                display: "grid", gridTemplateColumns: "1fr 1fr",
                gap: 16, marginBottom: 16,
              }}>
                {/* Recommended Outfits with shopping */}
                <div className="card">
                  <p className="eyebrow" style={{ marginBottom: 12 }}>Recommended Outfits</p>
                  <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                    {result.recommended_outfits?.map((o, i) => (
                      <div key={o}>
                        <div style={{
                          display: "flex", alignItems: "center",
                          justifyContent: "space-between", gap: 8,
                        }}>
                          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                            <span style={{
                              width: 22, height: 22, borderRadius: "50%",
                              background: "linear-gradient(135deg,var(--p400),var(--p600))",
                              display: "flex", alignItems: "center", justifyContent: "center",
                              fontSize: "0.65rem", color: "#fff", fontWeight: 700, flexShrink: 0,
                            }}>{i+1}</span>
                            <span style={{ fontSize: "0.84rem", color: "var(--txt2)" }}>{o}</span>
                          </div>
                          <button onClick={() => setShopOutfit(shopOutfit===o?null:o)} style={{
                            display: "flex", alignItems: "center", gap: 4,
                            padding: "3px 9px", borderRadius: 20, cursor: "pointer",
                            background: shopOutfit===o
                              ? "linear-gradient(135deg,var(--p500),var(--p700))"
                              : "var(--p50)",
                            border: "1px solid var(--p300)",
                            color: shopOutfit===o ? "#fff" : "var(--p700)",
                            fontSize: "0.68rem", fontWeight: 600,
                            fontFamily: "var(--fb)", transition: "all var(--tr)",
                          }}>
                            <ShoppingBag size={9} />
                            {shopOutfit===o ? "Hide" : "Shop"}
                          </button>
                        </div>

                        {/* Shopping links */}
                        {shopOutfit === o && (
                          <div style={{
                            marginTop: 6, padding: "10px 12px", borderRadius: 10,
                            background: "var(--bg2)", border: "1px solid var(--p200)",
                          }}>
                            <p style={{ fontSize: "0.65rem", color: "var(--txt3)", marginBottom: 7 }}>
                              🔍 "{(result.gender==="male"?"men ":"women ")+o}"
                            </p>
                            <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
                              {SHOPS.map(s => (
                                <a key={s.name} href={s.url(o, result.gender)}
                                  target="_blank" rel="noreferrer" style={{
                                    display: "flex", alignItems: "center", gap: 4,
                                    padding: "4px 9px", borderRadius: 20,
                                    background: `${s.c}15`, border: `1px solid ${s.c}40`,
                                    textDecoration: "none", transition: "transform 0.15s",
                                  }}
                                  onMouseEnter={e=>e.currentTarget.style.transform="translateY(-1px)"}
                                  onMouseLeave={e=>e.currentTarget.style.transform="none"}>
                                  <span style={{ fontSize: "0.75rem" }}>{s.e}</span>
                                  <span style={{ fontSize: "0.68rem", fontWeight: 600, color: s.c }}>
                                    {s.name}
                                  </span>
                                  <ExternalLink size={8} color={s.c} />
                                </a>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Color Palette */}
                <div className="card">
                  <p className="eyebrow" style={{ marginBottom: 12 }}>Color Palette</p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
                    {result.recommended_colors?.map(c => (
                      <div key={c} style={{
                        display: "flex", flexDirection: "column",
                        alignItems: "center", gap: 4,
                      }}>
                        <div style={{
                          width: 36, height: 36, borderRadius: "50%",
                          background: cHex(c),
                          border: "2.5px solid rgba(255,255,255,0.8)",
                          boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
                        }} title={c} />
                        <span style={{
                          fontSize: "0.62rem", color: "var(--txt3)",
                          maxWidth: 56, textAlign: "center", lineHeight: 1.2,
                        }}>{c}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Accessories + Footwear */}
              <div style={{
                display: "grid", gridTemplateColumns: "1fr 1fr",
                gap: 16, marginBottom: 18,
              }}>
                <div className="card">
                  <p className="eyebrow" style={{ marginBottom: 10 }}>Accessories</p>
                  <p style={{ fontSize:"0.72rem", color:"var(--txt3)", marginBottom:8 }}>
                    Click <strong style={{color:"var(--p600)"}}>Shop</strong> to buy on Myntra, Amazon, Flipkart, Meesho
                  </p>
                  <div style={{ display: "flex", flexDirection:"column", gap: 6 }}>
                    {result.accessories?.map(a => (
                      <ShopTag key={a} item={a} gender={result.gender || gender} />
                    ))}
                  </div>
                </div>
                <div className="card">
                  <p className="eyebrow" style={{ marginBottom: 10 }}>Footwear</p>
                  <p style={{ fontSize:"0.72rem", color:"var(--txt3)", marginBottom:8 }}>
                    Click <strong style={{color:"var(--p600)"}}>Shop</strong> to buy on Myntra, Amazon, Flipkart, Meesho
                  </p>
                  <div style={{ display: "flex", flexDirection:"column", gap: 6 }}>
                    {result.footwear?.map(f => (
                      <ShopTag key={f} item={f} gender={result.gender || gender} />
                    ))}
                  </div>
                </div>
              </div>

              <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                <button className="btn btn-outline" onClick={reset}>
                  <RotateCcw size={13} /> Style Again
                </button>
                <button className="btn btn-ghost" onClick={() => navigate("/history")}>
                  View History
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {result && (
        <ViewSampleModal
          isOpen={modal}
          onClose={() => setModal(false)}
          gender={result.gender || gender}
          skinTone={result.skin_tone || prevSkinTone || "Medium"}
          bodyType={result.body_type || prevBodyType || "Rectangle"}
          occasion={result.occasion || occ}
          skinHex={prevSkinHex || "#D2C1B8"}
        />
      )}
    </div>
  );
}
