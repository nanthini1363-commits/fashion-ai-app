import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import toast from "react-hot-toast";
import { Eye, EyeOff, Zap, Sparkles, Check } from "lucide-react";

export default function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm]     = useState({ name: "", email: "", password: "", confirm: "" });
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);

  const handle = e => setForm(p => ({ ...p, [e.target.name]: e.target.value }));
  const strength = form.password.length >= 8 ? "strong" : form.password.length >= 5 ? "medium" : form.password.length > 0 ? "weak" : "";

  const submit = async e => {
    e.preventDefault();
    if (!form.name || !form.email || !form.password) return toast.error("All fields required");
    if (form.password !== form.confirm) return toast.error("Passwords do not match");
    if (form.password.length < 6) return toast.error("Password must be at least 6 characters");
    setLoading(true);
    try {
      await register(form.name, form.email, form.password);
      toast.success("Account created! ✨");
      navigate("/dashboard");
    } catch (err) {
      toast.error(err.response?.data?.error || "Registration failed");
    } finally { setLoading(false); }
  };

  return (
    <div style={{ minHeight: "100vh", display: "flex", overflow: "hidden", position: "relative", background: "var(--bg)" }}>

      {/* Orbs */}
      {[
        { s: "480px", t: "-100px", r: "-120px", c: "radial-gradient(circle,rgba(192,132,252,0.5),rgba(147,51,234,0.12))", a: "orb2" },
        { s: "360px", b: "-80px",  l: "-80px",  c: "radial-gradient(circle,rgba(240,171,252,0.45),transparent)",          a: "orb1" },
        { s: "240px", t: "35%",    l: "40%",    c: "radial-gradient(circle,rgba(129,140,248,0.35),transparent)",           a: "orb3" },
      ].map((o, i) => (
        <div key={i} style={{
          position: "absolute", width: o.s, height: o.s, borderRadius: "50%",
          background: o.c, top: o.t, left: o.l, right: o.r, bottom: o.b,
          filter: "blur(64px)", opacity: 0.65, pointerEvents: "none",
          animation: `${o.a} ${12 + i * 3}s ease-in-out infinite`,
          animationDelay: `${i * 1.2}s`,
        }} />
      ))}

      <div style={{
        position: "absolute", inset: 0,
        backgroundImage: "linear-gradient(rgba(168,85,247,0.04) 1px,transparent 1px),linear-gradient(90deg,rgba(168,85,247,0.04) 1px,transparent 1px)",
        backgroundSize: "44px 44px", pointerEvents: "none",
      }} />

      <div style={{
        flex: 1, display: "flex", alignItems: "center", justifyContent: "center",
        padding: "40px 24px", position: "relative", zIndex: 10,
      }}>
        <div style={{ width: "100%", maxWidth: 440, animation: "fadeUp 0.55s ease forwards" }}>

          <div style={{ textAlign: "center", marginBottom: 32 }}>
            <div style={{
              display: "inline-flex", alignItems: "center", justifyContent: "center",
              width: 50, height: 50, borderRadius: 16,
              background: "linear-gradient(135deg,var(--p400),var(--p700))",
              boxShadow: "0 8px 24px rgba(147,51,234,0.38)", marginBottom: 14,
            }}>
              <Zap size={22} color="#fff" />
            </div>
            <h1 style={{
              fontFamily: "var(--fh)", fontSize: "2.4rem",
              background: "linear-gradient(135deg,var(--p700),var(--p400),#f0abfc)",
              backgroundClip: "text", WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent", marginBottom: 6,
            }}>Fashion<em>AI</em></h1>
            <p style={{ fontSize: "0.78rem", color: "var(--txt3)",
              letterSpacing: "0.14em", textTransform: "uppercase", fontWeight: 600 }}>
              Create your account
            </p>
          </div>

          <div style={{
            background: "rgba(255,255,255,0.78)",
            backdropFilter: "blur(32px)", WebkitBackdropFilter: "blur(32px)",
            border: "1px solid rgba(168,85,247,0.22)", borderRadius: 24, padding: 36,
            boxShadow: "0 20px 60px rgba(147,51,234,0.14),0 0 0 1px rgba(255,255,255,0.6) inset",
          }}>
            <h3 style={{ marginBottom: 4 }}>Get started 🚀</h3>
            <p style={{ fontSize: "0.86rem", color: "var(--txt3)", marginBottom: 26 }}>
              Begin your style journey today
            </p>

            <form onSubmit={submit} style={{ display: "flex", flexDirection: "column", gap: 18 }}>
              <div className="form-group">
                <label className="form-label">Full Name</label>
                <input className="form-input" type="text" name="name"
                  placeholder="Your name" value={form.name} onChange={handle} />
              </div>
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
                    name="password" placeholder="Min. 6 characters"
                    value={form.password} onChange={handle} style={{ paddingRight: 44 }} />
                  <button type="button" onClick={() => setShowPw(!showPw)} style={{
                    position: "absolute", right: 14, top: "50%", transform: "translateY(-50%)",
                    background: "none", border: "none", color: "var(--txt3)",
                    cursor: "pointer", display: "flex", alignItems: "center",
                  }}>
                    {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
                {strength && (
                  <div style={{ display: "flex", gap: 4, marginTop: 4 }}>
                    {["weak", "medium", "strong"].map((s, i) => (
                      <div key={s} style={{
                        flex: 1, height: 3, borderRadius: 4,
                        background:
                          strength === "weak" && i === 0 ? "var(--err)" :
                          strength === "medium" && i <= 1 ? "var(--warn)" :
                          strength === "strong" ? "var(--ok)" : "var(--bdr)",
                        transition: "background 0.3s",
                      }} />
                    ))}
                  </div>
                )}
              </div>
              <div className="form-group">
                <label className="form-label">Confirm Password</label>
                <div style={{ position: "relative" }}>
                  <input className="form-input" type="password" name="confirm"
                    placeholder="Repeat password" value={form.confirm} onChange={handle} />
                  {form.confirm && form.password === form.confirm && (
                    <div style={{
                      position: "absolute", right: 14, top: "50%", transform: "translateY(-50%)",
                      width: 20, height: 20, borderRadius: "50%", background: "var(--ok)",
                      display: "flex", alignItems: "center", justifyContent: "center",
                    }}>
                      <Check size={12} color="#fff" />
                    </div>
                  )}
                </div>
              </div>
              <button type="submit" className="btn btn-primary btn-lg"
                disabled={loading} style={{ width: "100%", marginTop: 4 }}>
                {loading
                  ? <><span className="spinner" style={{ width: 18, height: 18, borderWidth: 2, borderColor: "rgba(255,255,255,0.3)", borderTopColor: "#fff" }} /> Creating…</>
                  : <><Sparkles size={16} /> Create Account</>}
              </button>
            </form>

            <div style={{ display: "flex", alignItems: "center", gap: 12, margin: "20px 0" }}>
              <div style={{ flex: 1, height: 1, background: "var(--bdr)" }} />
              <span style={{ fontSize: "0.75rem", color: "var(--txt4)" }}>or</span>
              <div style={{ flex: 1, height: 1, background: "var(--bdr)" }} />
            </div>
            <p style={{ textAlign: "center", fontSize: "0.87rem", color: "var(--txt3)" }}>
              Already have an account?{" "}
              <Link to="/login" style={{
                fontWeight: 700,
                background: "linear-gradient(90deg,var(--p600),var(--p400))",
                backgroundClip: "text", WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}>Sign in →</Link>
            </p>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes orb1{0%,100%{transform:translate(0,0) scale(1)}33%{transform:translate(45px,-35px) scale(1.12)}66%{transform:translate(-22px,22px) scale(0.94)}}
        @keyframes orb2{0%,100%{transform:translate(0,0) scale(1)}33%{transform:translate(-35px,45px) scale(1.08)}66%{transform:translate(28px,-18px) scale(0.92)}}
        @keyframes orb3{0%,100%{transform:translate(0,0) scale(1)}33%{transform:translate(22px,32px) scale(1.06)}66%{transform:translate(-38px,-22px) scale(0.96)}}
        @keyframes fadeUp{from{opacity:0;transform:translateY(22px)}to{opacity:1;transform:translateY(0)}}
      `}</style>
    </div>
  );
}
