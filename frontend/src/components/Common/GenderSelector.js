import React from "react";

export default function GenderSelector({ value, onChange }) {
  return (
    <div>
      <p className="eyebrow" style={{ marginBottom: 12 }}>Select Gender</p>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
        {[
          { v: "female", e: "👩", l: "Female" },
          { v: "male",   e: "👨", l: "Male"   },
        ].map(g => (
          <button key={g.v} type="button" onClick={() => onChange(g.v)} style={{
            padding: "18px 16px", borderRadius: 16, cursor: "pointer",
            textAlign: "center",
            border: value === g.v ? "2px solid var(--p500)" : "1.5px solid var(--bdr)",
            background: value === g.v
              ? "linear-gradient(135deg,var(--p50),var(--p100))"
              : "var(--surf)",
            transition: "all var(--tr)",
            boxShadow: value === g.v ? "0 4px 18px rgba(147,51,234,0.18)" : "none",
          }}>
            <div style={{ fontSize: "2rem", marginBottom: 6 }}>{g.e}</div>
            <p style={{
              fontSize: "0.9rem", fontWeight: 600, margin: 0,
              color: value === g.v ? "var(--p700)" : "var(--txt2)",
            }}>{g.l}</p>
          </button>
        ))}
      </div>
    </div>
  );
}
