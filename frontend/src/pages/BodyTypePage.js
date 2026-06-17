import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import Navbar from "../components/Common/Navbar";
import GenderSelector from "../components/Common/GenderSelector";
import ImageUploader from "../components/Common/ImageUploader";
import StepIndicator from "../components/Common/StepIndicator";
import ViewSampleModal from "../components/Common/ViewSampleModal";
import { bodyTypeService, skinToneService } from "../services/api";
import { ArrowLeft, ArrowRight, RotateCcw, AlertCircle,
         ShoppingBag, ExternalLink, Sparkles } from "lucide-react";

const STEPS = ["Gender", "Upload Photo", "Results"];

// Shopping platforms for each outfit
const SHOPS = [
  { name:"Myntra",   e:"👗", c:"#FF3F6C", url:(q,g)=>`https://www.myntra.com/${encodeURIComponent((g==="male"?"men ":"women ")+q).replace(/\s+/g,"-")}` },
  { name:"Amazon",   e:"📦", c:"#FF9900", url:(q,g)=>`https://www.amazon.in/s?k=${encodeURIComponent((g==="male"?"men ":"women ")+q)}&i=apparel` },
  { name:"Flipkart", e:"🛒", c:"#2874F0", url:(q,g)=>`https://www.flipkart.com/search?q=${encodeURIComponent((g==="male"?"men ":"women ")+q)}` },
  { name:"Ajio",     e:"✨", c:"#E84393", url:(q,g)=>`https://www.ajio.com/search/?text=${encodeURIComponent((g==="male"?"men ":"women ")+q)}` },
  { name:"Meesho",   e:"🏷️", c:"#9B2FAE", url:(q,g)=>`https://www.meesho.com/search?q=${encodeURIComponent((g==="male"?"men ":"women ")+q)}` },
];


// ── Shopping platforms for accessories ───────────────────────────────────────
const ACC_SHOPS = [
  { name:"Myntra",   c:"#FF3F6C", url: q => `https://www.myntra.com/${encodeURIComponent(q).replace(/%20/g,"-")}` },
  { name:"Amazon",   c:"#FF9900", url: q => `https://www.amazon.in/s?k=${encodeURIComponent(q)}` },
  { name:"Flipkart", c:"#2874F0", url: q => `https://www.flipkart.com/search?q=${encodeURIComponent(q)}` },
  { name:"Meesho",   c:"#9B2FAE", url: q => `https://www.meesho.com/search?q=${encodeURIComponent(q)}` },
];

function AccShopCard({ acc, gender }) {
  const [open, setOpen] = React.useState(false);
  const g = (gender === "male" || gender === "men") ? "men " : "women ";
  const q = g + acc;
  return (
    <div style={{
      display:"flex", flexDirection:"column", alignItems:"center", gap:6,
      padding:"10px", borderRadius:12,
      border: open ? "1px solid var(--p300)" : "1px solid var(--bdr)",
      background: open ? "var(--p50)" : "var(--bg2)",
      minWidth:90, transition:"all 0.2s",
    }}>
      {/* image */}
      {(() => {
        const img = getAccessoryImg(acc);
        return img ? (
          <img src={img} alt={acc} style={{ width:56,height:56,borderRadius:10,objectFit:"cover",border:"1px solid var(--bdr)" }}/>
        ) : (
          <div style={{width:56,height:56,borderRadius:10,background:"var(--p100)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"1.6rem"}}>💎</div>
        );
      })()}
      <span style={{fontSize:"0.72rem",color:"var(--txt2)",textAlign:"center",lineHeight:1.2}}>{acc}</span>
      {/* shop button */}
      <button onClick={()=>setOpen(!open)} style={{
        padding:"3px 10px", borderRadius:20, cursor:"pointer",
        background: open ? "linear-gradient(135deg,var(--p500),var(--p700))" : "var(--p50)",
        border:"1px solid var(--p300)",
        color: open ? "#fff" : "var(--p700)",
        fontSize:"0.65rem", fontWeight:600, fontFamily:"var(--fb)", transition:"all 0.2s",
      }}>🛒 Shop</button>
      {/* shop links */}
      {open && (
        <div style={{display:"flex",flexDirection:"column",gap:4,width:"100%"}}>
          {ACC_SHOPS.map(s => (
            <a key={s.name} href={s.url(q)} target="_blank" rel="noreferrer" style={{
              display:"flex",alignItems:"center",justifyContent:"center",gap:4,
              padding:"4px 8px",borderRadius:20,
              background:`${s.c}15`,border:`1px solid ${s.c}40`,
              textDecoration:"none",fontSize:"0.65rem",fontWeight:600,color:s.c,
            }}>{s.name} ↗</a>
          ))}
        </div>
      )}
    </div>
  );
}

// Accessories image search via Unsplash (free, no key needed for display)
const ACCESSORY_IMAGES = {
  "Watch":         "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=200&q=80",
  "Sunglasses":    "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=200&q=80",
  "Handbag":       "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=200&q=80",
  "Belt":          "https://images.unsplash.com/photo-1624222247344-550fb60583dc?w=200&q=80",
  "Necklace":      "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=200&q=80",
  "Earrings":      "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=200&q=80",
  "Scarf":         "https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=200&q=80",
  "Cap":           "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=200&q=80",
  "Tie":           "https://images.unsplash.com/photo-1589756823695-278bc923f962?w=200&q=80",
  "Bracelet":      "https://images.unsplash.com/photo-1573408301185-9519f94816b5?w=200&q=80",
};

function getAccessoryImg(name) {
  for (const [k, v] of Object.entries(ACCESSORY_IMAGES)) {
    if (name.toLowerCase().includes(k.toLowerCase())) return v;
  }
  return null;
}

export default function BodyTypePage() {
  const navigate = useNavigate();
  const [step, setStep]       = useState(0);
  const [gender, setGender]   = useState("female");
  const [prevGender, setPrevGender] = useState(null); // from skin tone history
  const [file, setFile]       = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult]   = useState(null);
  const [modal, setModal]     = useState(false);
  const [shopOutfit, setShopOutfit] = useState(null);

  // ── Cross-verify gender from skin tone analysis ────────────────────────────
  useEffect(() => {
    skinToneService.history().then(d => {
      const last = d?.results?.[0];
      if (last?.gender) {
        setPrevGender(last.gender);
        setGender(last.gender); // auto-set to previous
      }
    }).catch(() => {});
  }, []);

  const analyze = async () => {
    if (!file) return toast.error("Please upload an image");
    setLoading(true);
    try {
      const data = await bodyTypeService.analyze(gender, file);
      setResult(data);
      setStep(2);
      toast.success("Body type detected! 📐");
    } catch (e) {
      toast.error(e.response?.data?.error || "Please upload a clear full-body image.");
    } finally { setLoading(false); }
  };

  const reset = () => {
    setStep(0); setFile(null); setPreview(null);
    setResult(null); setModal(false); setShopOutfit(null);
    if (prevGender) setGender(prevGender);
  };

  return (
    <div className="page-wrapper">
      <Navbar />
      <div className="container page-content">
        <div style={{ maxWidth: 720, margin: "0 auto" }}>

          {/* Header */}
          <div style={{ marginBottom: 32 }}>
            <button className="btn btn-ghost btn-sm"
              onClick={() => navigate("/dashboard")}
              style={{ marginBottom: 18 }}>
              <ArrowLeft size={14} /> Dashboard
            </button>
            <p className="eyebrow">AI Shape Analysis</p>
            <h2>Body Type Detection</h2>
            <p style={{ marginTop: 6 }}>
              Upload a full-body photo for AI-powered body proportion analysis and outfit recommendations.
            </p>
          </div>

          <StepIndicator steps={STEPS} current={step} />

          {/* ── Step 0: Gender (with cross-verify notice) ── */}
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
                  Auto-filled from your skin tone analysis:{" "}
                  <strong style={{ textTransform: "capitalize" }}>{prevGender}</strong>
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

          {/* ── Step 1: Upload ── */}
          {step === 1 && (
            <div className="card card-purple">
              <div style={{
                display: "flex", gap: 10, padding: "12px 14px", borderRadius: 12,
                background: "rgba(245,158,11,0.08)", border: "1px solid rgba(245,158,11,0.25)",
                marginBottom: 18,
              }}>
                <AlertCircle size={15} color="var(--warn)" style={{ flexShrink: 0, marginTop: 2 }} />
                <p style={{ fontSize: "0.8rem", color: "var(--warn)", margin: 0 }}>
                  Stand straight, arms slightly away from body. Head to feet must be fully visible.
                </p>
              </div>
              <ImageUploader
                label="Full Body Photo"
                hint="Head to feet must be visible for accurate analysis"
                onChange={f => { setFile(f); setPreview(URL.createObjectURL(f)); }}
                preview={preview}
                onClear={() => { setFile(null); setPreview(null); }}
              />
              <div style={{ marginTop: 22, display: "flex", gap: 10, justifyContent: "space-between" }}>
                <button className="btn btn-ghost" onClick={() => setStep(0)}>
                  <ArrowLeft size={13} /> Back
                </button>
                <button className="btn btn-primary" onClick={analyze} disabled={!file || loading}>
                  {loading
                    ? <><span className="spinner" style={{ width: 16, height: 16, borderWidth: 2 }} /> Analyzing…</>
                    : <>Analyze <ArrowRight size={14} /></>}
                </button>
              </div>
            </div>
          )}

          {/* ── Step 2: Results ── */}
          {step === 2 && result && (
            <div>
              {/* Main result card */}
              <div className="card card-purple" style={{ marginBottom: 18 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 20 }}>
                  <div className="result-icon">📐</div>
                  <div>
                    <p className="eyebrow">Detection Result</p>
                    <h3 style={{ marginBottom: 2 }}>
                      Body Type: <span style={{ color: "var(--p600)" }}>{result.body_type}</span>
                    </h3>
                    <p style={{ fontSize: "0.82rem", color: "var(--txt3)" }}>
                      {result.description}
                    </p>
                  </div>
                </div>

                {result.tips && (
                  <div style={{
                    padding: "12px 14px", background: "var(--p50)",
                    border: "1px solid var(--p200)", borderRadius: 12, marginBottom: 18,
                  }}>
                    <p style={{ fontSize: "0.84rem", color: "var(--p700)", margin: 0 }}>
                      💡 {result.tips}
                    </p>
                  </div>
                )}
                <hr className="divider" />

                {/* ── Recommended Outfits with Shopping Links ── */}
                <p className="eyebrow" style={{ marginBottom: 14 }}>Recommended Outfits</p>
                <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 20 }}>
                  {result.recommended_outfits?.map((outfit, i) => (
                    <div key={i}>
                      <div style={{
                        display: "flex", alignItems: "center",
                        justifyContent: "space-between", flexWrap: "wrap", gap: 8,
                        padding: "10px 14px", borderRadius: 12,
                        background: "var(--bg2)", border: "1px solid var(--bdr)",
                      }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                          <span style={{
                            width: 24, height: 24, borderRadius: "50%",
                            background: "linear-gradient(135deg,var(--p400),var(--p600))",
                            display: "flex", alignItems: "center", justifyContent: "center",
                            fontSize: "0.68rem", color: "#fff", fontWeight: 700, flexShrink: 0,
                          }}>{i + 1}</span>
                          <span style={{ fontSize: "0.88rem", color: "var(--txt2)" }}>{outfit}</span>
                        </div>
                        <button
                          onClick={() => setShopOutfit(shopOutfit === outfit ? null : outfit)}
                          style={{
                            display: "flex", alignItems: "center", gap: 5,
                            padding: "5px 12px", borderRadius: 20,
                            background: shopOutfit === outfit
                              ? "linear-gradient(135deg,var(--p500),var(--p700))"
                              : "var(--p50)",
                            border: "1px solid var(--p300)",
                            color: shopOutfit === outfit ? "#fff" : "var(--p700)",
                            fontSize: "0.75rem", fontWeight: 600,
                            cursor: "pointer", fontFamily: "var(--fb)",
                            transition: "all var(--tr)",
                          }}>
                          <ShoppingBag size={11} />
                          {shopOutfit === outfit ? "Hide" : "Shop"}
                        </button>
                      </div>

                      {/* Shopping links for this outfit */}
                      {shopOutfit === outfit && (
                        <div style={{
                          marginTop: 8, padding: "12px 14px", borderRadius: 12,
                          background: "var(--surf)", border: "1px solid var(--p200)",
                          animation: "fadeUp 0.2s ease",
                        }}>
                          <p style={{ fontSize: "0.7rem", color: "var(--txt3)", marginBottom: 10 }}>
                            🔍 Searching: <em style={{ color: "var(--p600)" }}>"{(gender === "male" ? "men " : "women ") + outfit}"</em>
                          </p>
                          <div style={{ display: "flex", flexWrap: "wrap", gap: 7 }}>
                            {SHOPS.map(s => (
                              <a key={s.name} href={s.url(outfit, gender)}
                                target="_blank" rel="noreferrer"
                                style={{
                                  display: "flex", alignItems: "center", gap: 6,
                                  padding: "6px 12px", borderRadius: 20,
                                  background: `${s.c}15`,
                                  border: `1px solid ${s.c}40`,
                                  textDecoration: "none", transition: "all 0.18s",
                                }}
                                onMouseEnter={e => e.currentTarget.style.transform = "translateY(-2px)"}
                                onMouseLeave={e => e.currentTarget.style.transform = "none"}>
                                <span style={{ fontSize: "0.85rem" }}>{s.e}</span>
                                <span style={{ fontSize: "0.75rem", fontWeight: 600, color: s.c }}>
                                  {s.name}
                                </span>
                                <ExternalLink size={9} color={s.c} />
                              </a>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                {/* ── Styles to Avoid ── */}
                {result.avoid?.length > 0 && (
                  <>
                    <p className="eyebrow" style={{ marginBottom: 10, color: "var(--err)" }}>
                      Styles to Avoid
                    </p>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 7, marginBottom: 20 }}>
                      {result.avoid.map(a => (
                        <span key={a} style={{
                          padding: "5px 12px", borderRadius: 20,
                          border: "1px solid rgba(239,68,68,0.25)",
                          background: "rgba(239,68,68,0.06)",
                          fontSize: "0.8rem", color: "var(--err)",
                        }}>✕ {a}</span>
                      ))}
                    </div>
                  </>
                )}

                {/* ── AI Outfit Visual CTA ── */}
                <div style={{
                  padding: "15px 18px",
                  background: "linear-gradient(135deg,var(--p50),var(--p100))",
                  border: "1px solid var(--p200)", borderRadius: 14,
                  display: "flex", alignItems: "center",
                  justifyContent: "space-between", flexWrap: "wrap", gap: 12,
                }}>
                  <div>
                    <p style={{ fontWeight: 700, color: "var(--p700)", marginBottom: 2, fontSize: "0.88rem" }}>
                      🤖 See AI-Generated Outfit Visuals
                    </p>
                    <p style={{ fontSize: "0.74rem", color: "var(--txt3)" }}>
                      3 custom looks with Indian/Korean styles + shopping links
                    </p>
                  </div>
                  <button className="btn btn-primary btn-sm" onClick={() => setModal(true)}>
                    <Sparkles size={13} /> View Sample Outfits
                  </button>
                </div>
              </div>

              {/* ── Accessories with images ── */}
              {result.accessories?.length > 0 && (
                <div className="card" style={{ marginBottom: 18 }}>
                  <p className="eyebrow" style={{ marginBottom: 14 }}>Recommended Accessories</p>
                  <p style={{ fontSize:"0.72rem", color:"var(--txt3)", marginBottom:8 }}>
                    Click <strong style={{color:"var(--p600)"}}>Shop</strong> on each accessory to buy
                  </p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
                    {result.accessories.map(acc => (
                      <AccShopCard key={acc} acc={acc} gender={gender} />
                    ))}
                  </div>
                </div>
              )}

              {/* Action buttons */}
              <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                <button className="btn btn-outline" onClick={reset}>
                  <RotateCcw size={13} /> Analyze Again
                </button>
                <button className="btn btn-primary" onClick={() => navigate("/styling")}>
                  Get Full Styling <ArrowRight size={13} />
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
          skinTone="Medium"
          bodyType={result.body_type}
          occasion="Casual"
          skinHex="#D2C1B8"
        />
      )}

      <style>{`@keyframes fadeUp{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}}`}</style>
    </div>
  );
}
