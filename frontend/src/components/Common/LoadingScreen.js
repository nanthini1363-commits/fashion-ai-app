import React from "react";

export default function LoadingScreen() {
  return (
    <div style={{
      minHeight: "100vh",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      background: "linear-gradient(135deg,var(--p50),var(--p100))",
      gap: 20,
    }}>
      <div style={{
        width: 56, height: 56, borderRadius: 18,
        background: "linear-gradient(135deg,var(--p400),var(--p700))",
        display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: "1.6rem",
        boxShadow: "0 8px 24px rgba(147,51,234,0.38)",
      }}>
        ⚡
      </div>
      <div style={{
        width: 32, height: 32,
        border: "3px solid rgba(147,51,234,0.2)",
        borderTopColor: "var(--p500)",
        borderRadius: "50%",
        animation: "spin 0.7s linear infinite",
      }} />
      <p style={{ color: "var(--p600)", fontWeight: 600, fontSize: "0.9rem" }}>
        Loading Fashion AI…
      </p>
      <style>{`
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
      `}</style>
    </div>
  );
}
