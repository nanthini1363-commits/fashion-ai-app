import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import Navbar from "../components/Common/Navbar";
import { skinToneService, bodyTypeService, stylingService } from "../services/api";
import { ArrowLeft, Clock } from "lucide-react";

const TABS = [
  { k: "skin",    l: "Skin Tone", e: "🎨" },
  { k: "body",    l: "Body Type", e: "📐" },
  { k: "styling", l: "Styling",   e: "✨" },
];

const COLOR_MAP = {
  "Soft Pink":"#f4a7b9","Lavender":"#967bb6","Navy Blue":"#1a3a6b","Coral":"#e8735a",
  "Cobalt Blue":"#0047ab","Burgundy":"#800020","Forest Green":"#228b22","Teal":"#008080",
  "Gold":"#d4a017","Olive Green":"#6b7c3a","Charcoal":"#36454f","Mauve":"#9b7099",
};
function gc(n) {
  if (!n) return "#888";
  if (COLOR_MAP[n]) return COLOR_MAP[n];
  const l = n.toLowerCase();
  for (const [k, v] of Object.entries(COLOR_MAP)) {
    if (k.toLowerCase() === l || l.includes(k.toLowerCase())) return v;
  }
  return "#888";
}

function fmtDate(d) {
  if (!d) return "—";
  return new Date(d).toLocaleDateString("en-US", {
    day: "numeric", month: "short", year: "numeric",
    hour: "2-digit", minute: "2-digit",
  });
}

function Empty({ label }) {
  return (
    <div style={{
      textAlign: "center", padding: "56px 20px",
      border: "1.5px dashed var(--bdr)", borderRadius: 20,
    }}>
      <div style={{ fontSize: "2.5rem", marginBottom: 12 }}>
        {label === "skin" ? "🎨" : label === "body" ? "📐" : "✨"}
      </div>
      <p style={{ color: "var(--txt3)" }}>No {label} analysis yet.</p>
    </div>
  );
}

export default function HistoryPage() {
  const navigate = useNavigate();
  const [tab, setTab]       = useState("skin");
  const [data, setData]     = useState({ skin: [], body: [], styling: [] });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const [sr, br, str] = await Promise.all([
          skinToneService.history(),
          bodyTypeService.history(),
          stylingService.history(),
        ]);
        setData({ skin: sr.results || [], body: br.results || [], styling: str.results || [] });
      } catch (e) {
        toast.error("Failed to load history");
      } finally { setLoading(false); }
    };
    load();
  }, []);

  return (
    <div className="page-wrapper">
      <Navbar />
      <div className="container page-content">

        <div style={{ marginBottom: 32 }}>
          <button className="btn btn-ghost btn-sm" onClick={() => navigate("/dashboard")} style={{ marginBottom: 18 }}>
            <ArrowLeft size={14} /> Dashboard
          </button>
          <p className="eyebrow">Your Records</p>
          <h2>Analysis History</h2>
        </div>

        {/* Tabs */}
        <div style={{
          display: "flex", gap: 6, marginBottom: 24,
          background: "var(--bg2)", padding: 5, borderRadius: 20,
          border: "1px solid var(--bdr)", width: "fit-content",
        }}>
          {TABS.map(t => (
            <button key={t.k} onClick={() => setTab(t.k)} style={{
              display: "flex", alignItems: "center", gap: 6,
              padding: "8px 18px", borderRadius: 20, border: "none", cursor: "pointer",
              background: tab === t.k ? "linear-gradient(135deg,var(--p500),var(--p700))" : "transparent",
              color: tab === t.k ? "#fff" : "var(--txt2)",
              fontFamily: "var(--fb)", fontSize: "0.84rem", fontWeight: tab === t.k ? 600 : 500,
              transition: "all var(--tr)",
              boxShadow: tab === t.k ? "0 4px 12px rgba(147,51,234,0.3)" : "none",
            }}>
              {t.e} {t.l}
              <span style={{
                fontSize: "0.68rem", padding: "1px 6px", borderRadius: 10,
                background: tab === t.k ? "rgba(255,255,255,0.2)" : "var(--bdr)",
              }}>{data[t.k]?.length || 0}</span>
            </button>
          ))}
        </div>

        {loading ? (
          <div style={{ textAlign: "center", padding: "60px 0" }}>
            <div className="spinner" style={{ width: 32, height: 32, margin: "0 auto" }} />
          </div>
        ) : (
          <div>
            {/* Skin Tone tab */}
            {tab === "skin" && (
              data.skin.length === 0 ? <Empty label="skin" /> : (
                <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                  {data.skin.map(it => (
                    <div key={it._id} className="card" style={{
                      display: "flex", gap: 16, flexWrap: "wrap",
                      alignItems: "flex-start", padding: "18px 22px",
                    }}>
                      {it.image_url && (
                        <img src={it.image_url} alt="face" style={{
                          width: 64, height: 64, borderRadius: 12,
                          objectFit: "cover", border: "1.5px solid var(--bdr)", flexShrink: 0,
                        }} />
                      )}
                      <div style={{ flex: 1 }}>
                        <div style={{ display: "flex", gap: 7, flexWrap: "wrap", marginBottom: 8 }}>
                          <span className="badge badge-purple">{it.skin_tone}</span>
                          <span className="badge badge-blue" style={{ textTransform: "capitalize" }}>{it.gender}</span>
                        </div>
                        <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 8 }}>
                          {it.recommended_colors?.map(c => (
                            <div key={c} style={{ display: "flex", alignItems: "center", gap: 4 }}>
                              <div style={{
                                width: 18, height: 18, borderRadius: "50%",
                                background: gc(c),
                                border: "1.5px solid rgba(255,255,255,0.6)",
                                boxShadow: "0 1px 4px rgba(0,0,0,0.12)",
                              }} />
                              <span style={{ fontSize: "0.72rem", color: "var(--txt3)" }}>{c}</span>
                            </div>
                          ))}
                        </div>
                        <div style={{ display: "flex", gap: 4, color: "var(--txt3)", fontSize: "0.72rem", alignItems: "center" }}>
                          <Clock size={11} /> {fmtDate(it.created_at)}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )
            )}

            {/* Body Type tab */}
            {tab === "body" && (
              data.body.length === 0 ? <Empty label="body" /> : (
                <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                  {data.body.map(it => (
                    <div key={it._id} className="card" style={{ padding: "18px 22px" }}>
                      <div style={{ display: "flex", gap: 7, flexWrap: "wrap", marginBottom: 10 }}>
                        <span className="badge badge-purple">{it.body_type}</span>
                        <span className="badge badge-blue" style={{ textTransform: "capitalize" }}>{it.gender}</span>
                      </div>
                      <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 10 }}>
                        {it.recommendations?.slice(0, 4).map(r => (
                          <span key={r} className="otag" style={{ fontSize: "0.76rem" }}>{r}</span>
                        ))}
                      </div>
                      <div style={{ display: "flex", gap: 4, color: "var(--txt3)", fontSize: "0.72rem", alignItems: "center" }}>
                        <Clock size={11} /> {fmtDate(it.created_at)}
                      </div>
                    </div>
                  ))}
                </div>
              )
            )}

            {/* Styling tab */}
            {tab === "styling" && (
              data.styling.length === 0 ? <Empty label="styling" /> : (
                <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                  {data.styling.map(it => (
                    <div key={it._id} className="card" style={{ padding: "18px 22px" }}>
                      <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 10, marginBottom: 10 }}>
                        <div style={{ display: "flex", gap: 7, flexWrap: "wrap" }}>
                          <span className="badge badge-purple">{it.occasion}</span>
                          <span className="badge badge-green">{it.body_type}</span>
                          <span className="badge badge-blue">{it.skin_tone}</span>
                        </div>
                        <div style={{ display: "flex", gap: 4, color: "var(--txt3)", fontSize: "0.72rem", alignItems: "center" }}>
                          <Clock size={11} /> {fmtDate(it.created_at)}
                        </div>
                      </div>
                      <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                        {it.recommended_outfits?.slice(0, 3).map(o => (
                          <span key={o} className="otag" style={{ fontSize: "0.76rem" }}>{o}</span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )
            )}
          </div>
        )}
      </div>
    </div>
  );
}
