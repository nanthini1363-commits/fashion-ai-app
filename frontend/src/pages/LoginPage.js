import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import toast from "react-hot-toast";
import { Eye, EyeOff, Zap, Sparkles } from "lucide-react";

export default function LoginPage() {
  const { login } = useAuth();
  const navigate  = useNavigate();
  const [form, setForm]     = useState({ email: "", password: "" });
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);

  const handle = e => setForm(p => ({ ...p, [e.target.name]: e.target.value }));

  const submit = async e => {
    e.preventDefault();
    if (!form.email || !form.password) return toast.error("All fields required");
    setLoading(true);
    try {
      await login(form.email, form.password);
      toast.success("Welcome back! ✨");
      navigate("/dashboard");
    } catch (err) {
      toast.error(err.response?.data?.error || "Login failed");
    } finally { setLoading(false); }
  };

  return (
    <div style={{ minHeight: "100vh", display: "flex", overflow: "hidden", position: "relative", background: "var(--bg)" }}>

      {/* Animated orbs */}
      {[
        { s: "520px", t: "-130px", l: "-160px", c: "radial-gradient(circle,rgba(192,132,252,0.55),rgba(147,51,234,0.15))", a: "orb1", d: "14s" },
        { s: "380px", b: "-90px",  r: "-100px", c: "radial-gradient(circle,rgba(240,171,252,0.5),rgba(168,85,247,0.12))",  a: "orb2", d: "17s" },
        { s: "280px", t: "40%",    l: "55%",    c: "radial-gradient(circle,rgba(129,140,248,0.38),transparent)",           a: "orb3", d: "11s" },
        { s: "220px", t: "18%",    r: "15%",    c: "radial-gradient(circle,rgba(216,180,254,0.48),transparent)",           a: "orb1", d: "13s" },
      ].map((o, i) => (
        <div key={i} style={{
          position: "absolute", width: o.s, height: o.s, borderRadius: "50%",
          background: o.c, top: o.t, left: o.l, right: o.r, bottom: o.b,
          filter: "blur(64px)", opacity: 0.7, pointerEvents: "none",
          animation: `${o.a} ${o.d} ease-in-out infinite`,
          animationDelay: `${i * 0.8}s`,
        }} />
      ))}

      {/* Grid pattern */}
      <div style={{
        position: "absolute", inset: 0,
        backgroundImage: "linear-gradient(rgba(168,85,247,0.04) 1px,transparent 1px),linear-gradient(90deg,rgba(168,85,247,0.04) 1px,transparent 1px)",
        backgroundSize: "44px 44px", pointerEvents: "none",
      }} />

      {/* Sparkle dots */}
      {[[12, 22, 0], [82, 12, 0.6], [88, 72, 1.1], [8, 78, 1.7], [52, 8, 0.9], [72, 88, 0.4]].map(([x, y, d], i) => (
        <div key={i} style={{
          position: "absolute", left: `${x}%`, top: `${y}%`,
          width: 6, height: 6, borderRadius: "50%", background: "var(--p400)",
          animation: `sparkle ${2 + d}s ease-in-out infinite`,
          animationDelay: `${d}s`, pointerEvents: "none",
        }} />
      ))}

      {/* Left hero panel — desktop only */}
      <div style={{
        width: "45%", flexShrink: 0,
        background: "linear-gradient(145deg,var(--p700) 0%,var(--p500) 50%,var(--pl) 100%)",
        backgroundSize: "300% 300%", animation: "grad 8s ease infinite",
        display: "flex", flexDirection: "column", justifyContent: "center",
        padding: "60px 56px", position: "relative", overflow: "hidden",
      }} className="hide-mob">
        <div style={{ position: "absolute", inset: 0,
          backgroundImage: "radial-gradient(circle at 30% 60%,rgba(255,255,255,0.08) 0%,transparent 50%)",
          pointerEvents: "none" }} />

        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 52 }}>
          <div style={{
            width: 46, height: 46, borderRadius: 14,
            background: "rgba(255,255,255,0.18)", backdropFilter: "blur(12px)",
            border: "1px solid rgba(255,255,255,0.3)",
            display: "flex", alignItems: "center", justifyContent: "center",
          }}>
            <Zap size={22} color="#fff" />
          </div>
          <span style={{ fontFamily: "var(--fh)", fontSize: "1.7rem", color: "#fff", fontWeight: 700 }}>
            Fashion<em>AI</em>
          </span>
        </div>

        <p style={{ fontSize: "0.72rem", color: "rgba(255,255,255,0.6)", fontWeight: 700,
          letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 16 }}>
          2026 Style Intelligence
        </p>
        <h2 style={{ color: "#fff", fontSize: "clamp(1.8rem,3vw,2.8rem)",
          fontFamily: "var(--fh)", marginBottom: 24, lineHeight: 1.15 }}>
          Your Personal<br /><em>AI Fashion Advisor</em>
        </h2>
        <p style={{ color: "rgba(255,255,255,0.75)", fontSize: "1rem", lineHeight: 1.7, marginBottom: 48 }}>
          Discover outfits tailored to your skin tone, body type, and occasion — with real shopping links.
        </p>

        {[
          { e: "🎨", t: "Skin Tone AI" },
          { e: "📐", t: "Body Type Analysis" },
          { e: "🇮🇳", t: "Indian Ethnic Styles" },
          { e: "🌍", t: "Korean & Western 2026" },
          { e: "🛍️", t: "Shop on Myntra, Amazon" },
        ].map((f, i) => (
          <div key={i} style={{
            display: "flex", alignItems: "center", gap: 10, marginBottom: 14,
            animation: "slideL 0.5s ease forwards",
            animationDelay: `${0.1 + i * 0.08}s`, opacity: 0,
          }}>
            <div style={{
              width: 34, height: 34, borderRadius: 10,
              background: "rgba(255,255,255,0.14)", backdropFilter: "blur(8px)",
              border: "1px solid rgba(255,255,255,0.2)",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: "1rem", flexShrink: 0,
            }}>{f.e}</div>
            <span style={{ color: "rgba(255,255,255,0.85)", fontSize: "0.88rem", fontWeight: 500 }}>{f.t}</span>
          </div>
        ))}
      </div>

      {/* Right form panel */}
      <div style={{
        flex: 1, display: "flex", alignItems: "center", justifyContent: "center",
        padding: "40px 24px", position: "relative", zIndex: 10,
      }}>
        <div style={{ width: "100%", maxWidth: 420, animation: "fadeUp 0.55s ease forwards" }}>

          <div style={{ textAlign: "center", marginBottom: 36 }}>
            <div style={{
              display: "inline-flex", alignItems: "center", justifyContent: "center",
              width: 52, height: 52, borderRadius: 16,
              background: "linear-gradient(135deg,var(--p400),var(--p700))",
              boxShadow: "0 8px 24px rgba(147,51,234,0.38)", marginBottom: 14,
            }}>
              <Zap size={24} color="#fff" />
            </div>
            <h1 style={{
              fontFamily: "var(--fh)", fontSize: "2.6rem",
              background: "linear-gradient(135deg,var(--p700),var(--p400),#f0abfc)",
              backgroundClip: "text", WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent", marginBottom: 6,
            }}>Fashion<em>AI</em></h1>
            <p style={{ fontSize: "0.78rem", color: "var(--txt3)",
              letterSpacing: "0.15em", textTransform: "uppercase", fontWeight: 600 }}>
              Sign in to continue
            </p>
          </div>

          <div style={{
            background: "rgba(255,255,255,0.78)",
            backdropFilter: "blur(32px)", WebkitBackdropFilter: "blur(32px)",
            border: "1px solid rgba(168,85,247,0.22)", borderRadius: 24, padding: 36,
            boxShadow: "0 20px 60px rgba(147,51,234,0.14),0 0 0 1px rgba(255,255,255,0.6) inset",
          }}>
            <h3 style={{ marginBottom: 4 }}>Welcome back 👋</h3>
            <p style={{ fontSize: "0.86rem", color: "var(--txt3)", marginBottom: 28 }}>
              Your style journey continues
            </p>

            <form onSubmit={submit} style={{ display: "flex", flexDirection: "column", gap: 20 }}>
              <div className="form-group">
                <label className="form-label">Email Address</label>
                <input className="form-input" type="email" name="email"
                  placeholder="you@example.com" value={form.email}
                  onChange={handle} autoComplete="email" />
              </div>
              <div className="form-group">
                <label className="form-label">Password</label>
                <div style={{ position: "relative" }}>
                  <input className="form-input" type={showPw ? "text" : "password"}
                    name="password" placeholder="••••••••"
                    value={form.password} onChange={handle}
                    autoComplete="current-password" style={{ paddingRight: 44 }} />
                  <button type="button" onClick={() => setShowPw(!showPw)} style={{
                    position: "absolute", right: 14, top: "50%", transform: "translateY(-50%)",
                    background: "none", border: "none", color: "var(--txt3)",
                    cursor: "pointer", display: "flex", alignItems: "center",
                  }}>
                    {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>
              <button type="submit" className="btn btn-primary btn-lg"
                disabled={loading} style={{ width: "100%", marginTop: 4 }}>
                {loading
                  ? <><span className="spinner" style={{ width: 18, height: 18, borderWidth: 2, borderColor: "rgba(255,255,255,0.3)", borderTopColor: "#fff" }} /> Signing in…</>
                  : <><Sparkles size={16} /> Sign In</>}
              </button>
            </form>

            <div style={{ display: "flex", alignItems: "center", gap: 12, margin: "22px 0" }}>
              <div style={{ flex: 1, height: 1, background: "var(--bdr)" }} />
              <span style={{ fontSize: "0.75rem", color: "var(--txt4)" }}>or</span>
              <div style={{ flex: 1, height: 1, background: "var(--bdr)" }} />
            </div>

            <p style={{ textAlign: "center", fontSize: "0.87rem", color: "var(--txt3)" }}>
              New here?{" "}
              <Link to="/register" style={{
                fontWeight: 700,
                background: "linear-gradient(90deg,var(--p600),var(--p400))",
                backgroundClip: "text", WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}>
                Create account →
              </Link>
            </p>
          </div>

          <div style={{ display: "flex", justifyContent: "center", gap: 7, flexWrap: "wrap", marginTop: 18 }}>
            {["✨ AI Styling", "🇮🇳 Indian Ethnic", "🌍 Korean Style", "💜 2026 Trends"].map(t => (
              <span key={t} style={{
                padding: "4px 12px", borderRadius: 20,
                background: "rgba(255,255,255,0.55)",
                border: "1px solid rgba(168,85,247,0.18)",
                fontSize: "0.7rem", color: "var(--p700)", fontWeight: 500,
                backdropFilter: "blur(8px)",
              }}>{t}</span>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes orb1{0%,100%{transform:translate(0,0) scale(1)}33%{transform:translate(45px,-35px) scale(1.12)}66%{transform:translate(-22px,22px) scale(0.94)}}
        @keyframes orb2{0%,100%{transform:translate(0,0) scale(1)}33%{transform:translate(-35px,45px) scale(1.08)}66%{transform:translate(28px,-18px) scale(0.92)}}
        @keyframes orb3{0%,100%{transform:translate(0,0) scale(1)}33%{transform:translate(22px,32px) scale(1.06)}66%{transform:translate(-38px,-22px) scale(0.96)}}
        @keyframes sparkle{0%,100%{opacity:0;transform:scale(0)}50%{opacity:1;transform:scale(1)}}
        @keyframes slideL{from{opacity:0;transform:translateX(-16px)}to{opacity:1;transform:translateX(0)}}
        @keyframes grad{0%{background-position:0% 50%}50%{background-position:100% 50%}100%{background-position:0% 50%}}
        @keyframes fadeUp{from{opacity:0;transform:translateY(22px)}to{opacity:1;transform:translateY(0)}}
      `}</style>
    </div>
  );
}
