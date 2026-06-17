import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import Navbar from "../components/Common/Navbar";
import { adminService } from "../services/api";
import { ArrowLeft, RefreshCw, Users, Palette, Ruler, Sparkles } from "lucide-react";

function StatCard({ icon: Icon, label, value, color }) {
  return (
    <div className="card" style={{ display: "flex", alignItems: "center", gap: 18 }}>
      <div style={{
        width: 52, height: 52, borderRadius: 14,
        background: `${color}18`, border: `1px solid ${color}35`,
        display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
      }}>
        <Icon size={22} color={color} />
      </div>
      <div>
        <p style={{ fontSize: "0.72rem", color: "var(--txt3)", marginBottom: 4,
          textTransform: "uppercase", letterSpacing: "0.08em" }}>{label}</p>
        <p style={{ fontSize: "1.9rem", fontFamily: "var(--fh)", color: "var(--txt)", lineHeight: 1 }}>
          {value ?? "—"}
        </p>
      </div>
    </div>
  );
}

function fmtDate(d) {
  if (!d) return "—";
  return new Date(d).toLocaleDateString("en-US", { day: "numeric", month: "short", year: "numeric" });
}

const TABS = ["Overview", "Users", "Skin Tone", "Body Type", "Styling"];

export default function AdminPage() {
  const navigate  = useNavigate();
  const [tab, setTab]     = useState("Overview");
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [results, setResults] = useState({ skin_tone: [], body_type: [], styling: [] });
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    try {
      const [s, u, r] = await Promise.all([
        adminService.stats(),
        adminService.users(),
        adminService.results(),
      ]);
      setStats(s);
      setUsers(u.users || []);
      setResults(r);
    } catch (e) {
      toast.error("Failed to load admin data");
    } finally { setLoading(false); }
  };

  useEffect(() => { load(); }, []);

  return (
    <div className="page-wrapper">
      <Navbar />
      <div className="container page-content">

        <div style={{ marginBottom: 36 }}>
          <button className="btn btn-ghost btn-sm" onClick={() => navigate("/dashboard")} style={{ marginBottom: 18 }}>
            <ArrowLeft size={14} /> Dashboard
          </button>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
            <div>
              <p className="eyebrow">Admin Panel</p>
              <h2>System Overview</h2>
            </div>
            <button className="btn btn-ghost btn-sm" onClick={load} disabled={loading}>
              <RefreshCw size={14} /> Refresh
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div style={{
          display: "flex", gap: 6, marginBottom: 28, flexWrap: "wrap",
          background: "var(--bg2)", padding: 5, borderRadius: 20,
          border: "1px solid var(--bdr)", width: "fit-content",
        }}>
          {TABS.map(t => (
            <button key={t} onClick={() => setTab(t)} style={{
              padding: "8px 16px", borderRadius: 20, border: "none", cursor: "pointer",
              background: tab === t ? "linear-gradient(135deg,var(--p500),var(--p700))" : "transparent",
              color: tab === t ? "#fff" : "var(--txt2)",
              fontFamily: "var(--fb)", fontSize: "0.83rem", fontWeight: tab === t ? 600 : 500,
              transition: "all var(--tr)",
              boxShadow: tab === t ? "0 4px 12px rgba(147,51,234,0.3)" : "none",
            }}>{t}</button>
          ))}
        </div>

        {loading ? (
          <div style={{ textAlign: "center", padding: "60px 0" }}>
            <div className="spinner" style={{ width: 32, height: 32, margin: "0 auto" }} />
          </div>
        ) : (
          <>
            {/* Overview */}
            {tab === "Overview" && stats && (
              <div>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: 16, marginBottom: 32 }}>
                  <StatCard icon={Users}    label="Total Users"          value={stats.total_users}                color="var(--p500)" />
                  <StatCard icon={Palette}  label="Skin Tone Analyses"   value={stats.total_skin_tone_analyses}   color="#3b82f6" />
                  <StatCard icon={Ruler}    label="Body Type Analyses"   value={stats.total_body_type_analyses}   color="#22c55e" />
                  <StatCard icon={Sparkles} label="Styling Sessions"     value={stats.total_styling_analyses}     color="#f97316" />
                </div>
                <div className="card">
                  <h4 style={{ marginBottom: 18 }}>Recent Users</h4>
                  <div style={{ overflowX: "auto" }}>
                    <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.85rem" }}>
                      <thead>
                        <tr style={{ borderBottom: "1px solid var(--bdr)" }}>
                          {["Name", "Email", "Role", "Joined"].map(h => (
                            <th key={h} style={{ padding: "10px 12px", textAlign: "left",
                              color: "var(--txt3)", fontWeight: 600, fontSize: "0.72rem",
                              textTransform: "uppercase", letterSpacing: "0.06em" }}>{h}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {users.slice(0, 10).map(u => (
                          <tr key={u._id} style={{ borderBottom: "1px solid var(--bdr)" }}>
                            <td style={{ padding: "12px 12px", color: "var(--txt)" }}>{u.name}</td>
                            <td style={{ padding: "12px 12px", color: "var(--txt2)" }}>{u.email}</td>
                            <td style={{ padding: "12px 12px" }}>
                              <span className={`badge ${u.role === "admin" ? "badge-purple" : "badge-blue"}`}>{u.role}</span>
                            </td>
                            <td style={{ padding: "12px 12px", color: "var(--txt3)" }}>{fmtDate(u.created_at)}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {/* Users */}
            {tab === "Users" && (
              <div className="card">
                <h4 style={{ marginBottom: 18 }}>All Users ({users.length})</h4>
                <div style={{ overflowX: "auto" }}>
                  <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.85rem" }}>
                    <thead>
                      <tr style={{ borderBottom: "1px solid var(--bdr)" }}>
                        {["Name", "Email", "Role", "Joined"].map(h => (
                          <th key={h} style={{ padding: "10px 12px", textAlign: "left",
                            color: "var(--txt3)", fontWeight: 600, fontSize: "0.72rem",
                            textTransform: "uppercase" }}>{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {users.map(u => (
                        <tr key={u._id} style={{ borderBottom: "1px solid var(--bdr)" }}>
                          <td style={{ padding: "13px 12px", color: "var(--txt)" }}>{u.name}</td>
                          <td style={{ padding: "13px 12px", color: "var(--txt2)" }}>{u.email}</td>
                          <td style={{ padding: "13px 12px" }}>
                            <span className={`badge ${u.role === "admin" ? "badge-purple" : "badge-blue"}`}>{u.role}</span>
                          </td>
                          <td style={{ padding: "13px 12px", color: "var(--txt3)" }}>{fmtDate(u.created_at)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Skin Tone */}
            {tab === "Skin Tone" && (
              <div>
                <p style={{ marginBottom: 16, color: "var(--txt3)", fontSize: "0.86rem" }}>
                  {results.skin_tone.length} total analyses
                </p>
                {results.skin_tone.length === 0 ? (
                  <div style={{ textAlign: "center", padding: "40px", border: "1.5px dashed var(--bdr)", borderRadius: 16 }}>
                    <p style={{ color: "var(--txt3)" }}>No data yet.</p>
                  </div>
                ) : (
                  <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                    {results.skin_tone.map(r => (
                      <div key={r._id} className="card" style={{ display: "flex", gap: 16, alignItems: "center", flexWrap: "wrap", padding: "16px 20px" }}>
                        <div style={{ flex: 1 }}>
                          <p style={{ fontSize: "0.75rem", color: "var(--txt3)", marginBottom: 6 }}>User: {r.user_id?.slice(-8)}</p>
                          <div style={{ display: "flex", gap: 7 }}>
                            <span className="badge badge-purple" style={{ fontSize: "0.7rem" }}>{r.skin_tone}</span>
                            <span className="badge badge-blue" style={{ fontSize: "0.7rem", textTransform: "capitalize" }}>{r.gender}</span>
                          </div>
                        </div>
                        <p style={{ fontSize: "0.75rem", color: "var(--txt3)" }}>{fmtDate(r.created_at)}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Body Type */}
            {tab === "Body Type" && (
              <div>
                <p style={{ marginBottom: 16, color: "var(--txt3)", fontSize: "0.86rem" }}>
                  {results.body_type.length} total analyses
                </p>
                {results.body_type.length === 0 ? (
                  <div style={{ textAlign: "center", padding: "40px", border: "1.5px dashed var(--bdr)", borderRadius: 16 }}>
                    <p style={{ color: "var(--txt3)" }}>No data yet.</p>
                  </div>
                ) : (
                  <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                    {results.body_type.map(r => (
                      <div key={r._id} className="card" style={{ display: "flex", gap: 16, alignItems: "center", flexWrap: "wrap", padding: "16px 20px" }}>
                        <div style={{ flex: 1 }}>
                          <p style={{ fontSize: "0.75rem", color: "var(--txt3)", marginBottom: 6 }}>User: {r.user_id?.slice(-8)}</p>
                          <div style={{ display: "flex", gap: 7 }}>
                            <span className="badge badge-purple" style={{ fontSize: "0.7rem" }}>{r.body_type}</span>
                            <span className="badge badge-blue" style={{ fontSize: "0.7rem", textTransform: "capitalize" }}>{r.gender}</span>
                          </div>
                        </div>
                        <p style={{ fontSize: "0.75rem", color: "var(--txt3)" }}>{fmtDate(r.created_at)}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Styling */}
            {tab === "Styling" && (
              <div>
                <p style={{ marginBottom: 16, color: "var(--txt3)", fontSize: "0.86rem" }}>
                  {results.styling.length} total sessions
                </p>
                {results.styling.length === 0 ? (
                  <div style={{ textAlign: "center", padding: "40px", border: "1.5px dashed var(--bdr)", borderRadius: 16 }}>
                    <p style={{ color: "var(--txt3)" }}>No data yet.</p>
                  </div>
                ) : (
                  <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                    {results.styling.map(r => (
                      <div key={r._id} className="card" style={{ padding: "16px 20px" }}>
                        <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 10, marginBottom: 10 }}>
                          <div style={{ display: "flex", gap: 7, flexWrap: "wrap" }}>
                            <span className="badge badge-purple" style={{ fontSize: "0.7rem" }}>{r.occasion}</span>
                            <span className="badge badge-green" style={{ fontSize: "0.7rem" }}>{r.body_type}</span>
                            <span className="badge badge-blue" style={{ fontSize: "0.7rem" }}>{r.skin_tone}</span>
                          </div>
                          <p style={{ fontSize: "0.75rem", color: "var(--txt3)" }}>{fmtDate(r.created_at)}</p>
                        </div>
                        <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                          {r.recommended_outfits?.slice(0, 3).map(o => (
                            <span key={o} className="otag" style={{ fontSize: "0.75rem" }}>{o}</span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
